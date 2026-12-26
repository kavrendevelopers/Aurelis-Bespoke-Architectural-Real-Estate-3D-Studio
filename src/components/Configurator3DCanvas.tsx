import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  type CameraPreset,
  type ConfiguratorState,
  FACADE_OPTIONS,
  GLAZING_OPTIONS,
  TRIM_OPTIONS,
} from '../types/configurator';

interface Configurator3DCanvasProps {
  config: ConfiguratorState;
  cameraPreset: CameraPreset;
  presetVersion: number;
}

const CAMERA_PRESETS: Record<
  CameraPreset,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  exterior: { pos: [16, 7.2, 17], target: [0, 2, 0] },
  aerial: { pos: [18, 17, 18], target: [0, 1, 0] },
  poolside: { pos: [-11, 3.8, 15], target: [0, 1.8, 2] },
  courtyard: { pos: [8.5, 4.5, -13], target: [0, 2, 0] },
};

const LIGHTING_THEMES = {
  day: {
    sky: '#DCE8F2',
    fog: '#DCE8F2',
    sunColor: '#FFF8EB',
    sunIntensity: 2.3,
    sunPos: [18, 24, 14] as [number, number, number],
    hemiSky: '#F0F6FC',
    hemiGround: '#7C7466',
    hemiIntensity: 1.0,
    interiorIntensity: 0.6,
  },
  sunset: {
    sky: '#E8C5A5',
    fog: '#E8C5A5',
    sunColor: '#FFAC66',
    sunIntensity: 2.1,
    sunPos: [-20, 9, 16] as [number, number, number],
    hemiSky: '#F6D1B0',
    hemiGround: '#4A3F35',
    hemiIntensity: 0.85,
    interiorIntensity: 2.8,
  },
  night: {
    sky: '#141923',
    fog: '#141923',
    sunColor: '#7C98C8',
    sunIntensity: 0.65,
    sunPos: [-12, 18, -10] as [number, number, number],
    hemiSky: '#2A364B',
    hemiGround: '#101216',
    hemiIntensity: 0.5,
    interiorIntensity: 5.5,
  },
};

export function Configurator3DCanvas({
  config,
  cameraPreset,
  presetVersion,
}: Configurator3DCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglError, setWebglError] = useState(false);

  // Refs for live scene updates without rebuilding renderer
  const sceneRef = useRef<THREE.Scene | null>(null);
  const houseGroupRef = useRef<THREE.Group | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const sunLightRef = useRef<THREE.DirectionalLight | null>(null);
  const hemiLightRef = useRef<THREE.HemisphereLight | null>(null);
  const interiorLightRefs = useRef<THREE.PointLight[]>([]);
  const waterMeshRef = useRef<THREE.Mesh | null>(null);
  const autoRotateRef = useRef(config.autoRotate);
  const targetCameraAnim = useRef<{
    pos: THREE.Vector3;
    target: THREE.Vector3;
    active: boolean;
  }>({
    pos: new THREE.Vector3(...CAMERA_PRESETS.exterior.pos),
    target: new THREE.Vector3(...CAMERA_PRESETS.exterior.target),
    active: false,
  });

  useEffect(() => {
    autoRotateRef.current = config.autoRotate;
    if (controlsRef.current) {
      controlsRef.current.autoRotate = config.autoRotate;
    }
  }, [config.autoRotate]);

  // Trigger smooth camera transition when preset changes
  useEffect(() => {
    const preset = CAMERA_PRESETS[cameraPreset];
    targetCameraAnim.current = {
      pos: new THREE.Vector3(...preset.pos),
      target: new THREE.Vector3(...preset.target),
      active: true,
    };
  }, [cameraPreset, presetVersion]);

  // Initialize Three.js Scene once
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    } catch {
      setWebglError(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      200
    );
    camera.position.set(...CAMERA_PRESETS.exterior.pos);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.minDistance = 8;
    controls.maxDistance = 36;
    controls.autoRotateSpeed = 0.7;
    controls.target.set(...CAMERA_PRESETS.exterior.target);
    controlsRef.current = controls;

    // Lights
    const hemiLight = new THREE.HemisphereLight('#F6D1B0', '#4A3F35', 0.9);
    scene.add(hemiLight);
    hemiLightRef.current = hemiLight;

    const sunLight = new THREE.DirectionalLight('#FFAC66', 2.1);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 1;
    sunLight.shadow.camera.far = 65;
    const d = 18;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    sunLight.shadow.bias = -0.0005;
    scene.add(sunLight);
    sunLightRef.current = sunLight;

    // Ground & Site Environment
    const groundGeo = new THREE.CircleGeometry(65, 64);
    const groundMat = new THREE.MeshStandardMaterial({
      color: '#6A7559',
      roughness: 0.95,
      metalness: 0.0,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.02;
    ground.receiveShadow = true;
    scene.add(ground);

    // Architectural stone plinth
    const plinthGeo = new THREE.BoxGeometry(22, 0.3, 18);
    const plinthMat = new THREE.MeshStandardMaterial({
      color: '#D7CFC2',
      roughness: 0.85,
    });
    const plinth = new THREE.Mesh(plinthGeo, plinthMat);
    plinth.position.set(0, 0.12, 0.5);
    plinth.receiveShadow = true;
    plinth.castShadow = true;
    scene.add(plinth);

    // Entry walkway stepping stones
    const stepMat = new THREE.MeshStandardMaterial({ color: '#CFC6B8', roughness: 0.8 });
    for (let i = 0; i < 4; i++) {
      const step = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.08, 1.1), stepMat);
      step.position.set(-1.5, 0.04, 10.6 + i * 1.45);
      step.receiveShadow = true;
      scene.add(step);
    }

    // Perimeter architectural cypress/olive trees for scale
    const trunkMat = new THREE.MeshStandardMaterial({ color: '#4E4135', roughness: 0.9 });
    const leafMat = new THREE.MeshStandardMaterial({ color: '#4F6344', roughness: 0.85 });
    const treePositions: [number, number, number][] = [
      [-12.5, 0, -6.5],
      [-13.5, 0, 2.5],
      [13.5, 0, -7.0],
      [14.0, 0, 4.5],
      [-8.0, 0, -9.5],
      [8.5, 0, -9.5],
    ];
    treePositions.forEach(([tx, ty, tz], idx) => {
      const tree = new THREE.Group();
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 1.6, 8), trunkMat);
      trunk.position.y = 0.8;
      trunk.castShadow = true;
      const canopyHeight = idx % 2 === 0 ? 3.2 : 2.4;
      const canopy = new THREE.Mesh(
        new THREE.ConeGeometry(idx % 2 === 0 ? 0.95 : 1.25, canopyHeight, 10),
        leafMat
      );
      canopy.position.y = 1.6 + canopyHeight / 2 - 0.3;
      canopy.castShadow = true;
      tree.add(trunk, canopy);
      tree.position.set(tx, ty, tz);
      scene.add(tree);
    });

    // Dynamic House Group
    const houseGroup = new THREE.Group();
    scene.add(houseGroup);
    houseGroupRef.current = houseGroup;

    // ResizeObserver for responsive container
    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    // Animation loop
    let animFrame = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      animFrame = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      if (targetCameraAnim.current.active) {
        camera.position.lerp(targetCameraAnim.current.pos, 0.08);
        controls.target.lerp(targetCameraAnim.current.target, 0.08);
        if (camera.position.distanceTo(targetCameraAnim.current.pos) < 0.08) {
          targetCameraAnim.current.active = false;
        }
      }

      if (waterMeshRef.current) {
        waterMeshRef.current.position.y = 0.25 + Math.sin(elapsed * 1.8) * 0.012;
      }

      controls.autoRotate = autoRotateRef.current;
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animFrame);
      resizeObserver.disconnect();
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Update lighting theme
  useEffect(() => {
    const scene = sceneRef.current;
    const sun = sunLightRef.current;
    const hemi = hemiLightRef.current;
    if (!scene || !sun || !hemi) return;

    const theme = LIGHTING_THEMES[config.lighting];
    scene.background = new THREE.Color(theme.sky);
    scene.fog = new THREE.Fog(theme.fog, 32, 80);

    sun.color.set(theme.sunColor);
    sun.intensity = theme.sunIntensity;
    sun.position.set(...theme.sunPos);

    hemi.color.set(theme.hemiSky);
    hemi.groundColor.set(theme.hemiGround);
    hemi.intensity = theme.hemiIntensity;

    interiorLightRefs.current.forEach((pt) => {
      pt.intensity = theme.interiorIntensity;
    });
  }, [config.lighting]);

  // Rebuild architectural geometry when config changes
  useEffect(() => {
    const houseGroup = houseGroupRef.current;
    if (!houseGroup) return;

    // Clear previous geometry
    while (houseGroup.children.length > 0) {
      houseGroup.remove(houseGroup.children[0]);
    }
    interiorLightRefs.current = [];
    waterMeshRef.current = null;

    const facadeSpec = FACADE_OPTIONS.find((f) => f.id === config.facade)!;
    const trimSpec = TRIM_OPTIONS.find((t) => t.id === config.trim)!;
    const glazingSpec = GLAZING_OPTIONS.find((g) => g.id === config.glazing)!;

    const facadeMat = new THREE.MeshStandardMaterial({
      color: facadeSpec.swatch,
      roughness: facadeSpec.roughness,
      metalness: facadeSpec.metalness,
    });
    const trimMat = new THREE.MeshStandardMaterial({
      color: trimSpec.swatch,
      roughness: trimSpec.roughness,
      metalness: trimSpec.metalness,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: glazingSpec.color,
      transparent: true,
      opacity: glazingSpec.opacity,
      roughness: 0.12,
      metalness: 0.1,
      reflectivity: 0.9,
    });
    const interiorFloorMat = new THREE.MeshStandardMaterial({
      color: '#D5C7B2',
      roughness: 0.65,
    });
    const interiorGlowMat = new THREE.MeshStandardMaterial({
      color: '#FFF1D6',
      emissive: '#FFCC80',
      emissiveIntensity: config.lighting === 'day' ? 0.18 : 0.75,
      roughness: 0.8,
    });

    const addBox = (
      w: number,
      h: number,
      d: number,
      x: number,
      y: number,
      z: number,
      mat: THREE.Material,
      castShadow = true
    ) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      mesh.position.set(x, y, z);
      mesh.castShadow = castShadow;
      mesh.receiveShadow = true;
      houseGroup.add(mesh);
      return mesh;
    };

    const addInteriorLight = (x: number, y: number, z: number) => {
      const pt = new THREE.PointLight('#FFD08A', LIGHTING_THEMES[config.lighting].interiorIntensity, 14);
      pt.position.set(x, y, z);
      houseGroup.add(pt);
      interiorLightRefs.current.push(pt);
    };

    const addMullions = (startX: number, endX: number, y: number, h: number, z: number, count: number) => {
      const span = endX - startX;
      for (let i = 0; i <= count; i++) {
        const x = startX + (span / count) * i;
        addBox(0.08, h, 0.12, x, y, z, trimMat);
      }
    };

    // --- 1. MODEL MASSING ---
    if (config.model === 'pavilion') {
      // Single-story expansive horizontal glass & stone pavilion
      addBox(14, 0.2, 7.6, 0, 0.35, -1, interiorFloorMat);
      // Solid back & side core walls
      addBox(14, 3.3, 0.45, 0, 2.0, -4.6, facadeMat);
      addBox(0.45, 3.3, 7.6, -6.8, 2.0, -1, facadeMat);
      addBox(3.4, 3.3, 7.6, 5.3, 2.0, -1, facadeMat); // Right solid stone wing
      // Interior feature wall
      addBox(5.5, 3.1, 0.3, -1.2, 1.9, -1.5, interiorGlowMat);
      // Front & side glass curtain wall
      addBox(10.2, 3.1, 0.08, -1.5, 1.9, 2.7, glassMat, false);
      addMullions(-6.5, 3.5, 1.9, 3.1, 2.7, 5);
      // Overhanging flat roof + trim fascia
      addBox(15.6, 0.35, 9.2, 0, 3.82, -0.6, trimMat);
      addBox(15.2, 0.15, 8.8, 0, 3.6, -0.6, facadeMat);
      addInteriorLight(-1.5, 2.7, 0.2);
      addInteriorLight(2.0, 2.7, 0.2);
    } else if (config.model === 'cantilever') {
      // Ground floor core
      addBox(11.6, 0.2, 7.2, -0.5, 0.35, -1.2, interiorFloorMat);
      addBox(11.6, 3.1, 0.45, -0.5, 1.9, -4.6, facadeMat);
      addBox(0.45, 3.1, 7.2, -6.1, 1.9, -1.2, facadeMat);
      addBox(3.0, 3.1, 7.2, 3.8, 1.9, -1.2, facadeMat);
      addBox(4.8, 2.9, 0.3, -1.5, 1.8, -1.5, interiorGlowMat);
      addBox(8.4, 3.0, 0.08, -1.8, 1.9, 2.35, glassMat, false);
      addMullions(-5.9, 2.3, 1.9, 3.0, 2.35, 4);
      // First floor slab / overhang
      addBox(12.6, 0.3, 8.0, -0.4, 3.55, -1.0, trimMat);

      // Second story dramatic cantilever shifted right & forward
      addBox(10.8, 0.2, 6.4, 1.4, 3.8, -0.6, interiorFloorMat);
      addBox(10.8, 2.9, 0.4, 1.4, 5.25, -3.6, facadeMat);
      addBox(0.4, 2.9, 6.4, 6.6, 5.25, -0.6, facadeMat);
      addBox(3.2, 2.9, 6.4, -2.4, 5.25, -0.6, facadeMat);
      addBox(6.6, 2.8, 0.08, 2.8, 5.25, 2.55, glassMat, false);
      addMullions(-0.5, 6.1, 5.25, 2.8, 2.55, 4);
      // Upper cantilevered roof
      addBox(12.0, 0.35, 7.6, 1.4, 6.85, -0.4, trimMat);
      // Glass balcony railing
      addBox(6.8, 0.9, 0.06, 2.8, 4.15, 2.7, glassMat, false);

      addInteriorLight(-1.5, 2.5, 0.0);
      addInteriorLight(2.4, 5.6, 0.2);
    } else {
      // 'courtyard' - L-shaped sanctuary wrapping a central terrace
      // Main North wing
      addBox(13.2, 0.2, 5.2, 0, 0.35, -3.0, interiorFloorMat);
      addBox(13.2, 3.2, 0.45, 0, 1.95, -5.4, facadeMat);
      addBox(0.45, 3.2, 5.2, 6.4, 1.95, -3.0, facadeMat);
      addBox(12.0, 3.0, 0.08, 0.2, 1.9, -0.45, glassMat, false);
      addMullions(-5.7, 6.1, 1.9, 3.0, -0.45, 6);
      addBox(14.0, 0.32, 6.2, 0, 3.7, -2.9, trimMat);

      // West perpendicular wing
      addBox(4.8, 0.2, 7.2, -4.2, 0.35, 2.8, interiorFloorMat);
      addBox(0.45, 3.2, 7.2, -6.4, 1.95, 2.8, facadeMat);
      addBox(4.8, 3.2, 0.45, -4.2, 1.95, 6.2, facadeMat);
      addBox(0.08, 3.0, 6.4, -1.85, 1.9, 2.8, glassMat, false);
      addBox(5.6, 0.32, 8.0, -4.2, 3.7, 2.8, trimMat);

      // Interior glow
      addBox(5.0, 2.8, 0.28, 1.0, 1.8, -3.2, interiorGlowMat);
      addInteriorLight(0.5, 2.6, -2.2);
      addInteriorLight(-4.0, 2.6, 2.8);
    }

    // --- 2. ADD-ON: INFINITY POOL & DECK ---
    if (config.addons.pool) {
      const deckMat = new THREE.MeshStandardMaterial({ color: '#9C734B', roughness: 0.78 });
      const copingMat = new THREE.MeshStandardMaterial({ color: '#CFC8BC', roughness: 0.7 });
      // Teak sundeck
      addBox(8.6, 0.14, 4.4, 2.2, 0.28, 6.2, deckMat);
      // Pool basin frame
      addBox(7.2, 0.22, 3.4, 2.4, 0.22, 6.2, copingMat);
      // Shimmering water plane
      const waterMat = new THREE.MeshPhysicalMaterial({
        color: '#2E98A8',
        roughness: 0.08,
        metalness: 0.15,
        transparent: true,
        opacity: 0.86,
      });
      const water = new THREE.Mesh(new THREE.BoxGeometry(6.7, 0.06, 2.95), waterMat);
      water.position.set(2.4, 0.25, 6.2);
      houseGroup.add(water);
      waterMeshRef.current = water;

      // Two minimalist loungers
      const loungerMat = new THREE.MeshStandardMaterial({ color: '#F3EFE8', roughness: 0.75 });
      addBox(0.75, 0.22, 1.85, -0.4, 0.45, 7.6, loungerMat);
      addBox(0.75, 0.22, 1.85, 0.7, 0.45, 7.6, loungerMat);
    }

    // --- 3. ADD-ON: CANTILEVERED PERGOLA & LOUNGE ---
    if (config.addons.pergola) {
      const px = config.model === 'courtyard' ? 2.5 : -4.2;
      const pz = config.model === 'courtyard' ? 2.2 : 5.4;
      // Support posts
      addBox(0.16, 2.9, 0.16, px - 2.1, 1.65, pz - 1.5, trimMat);
      addBox(0.16, 2.9, 0.16, px + 2.1, 1.65, pz - 1.5, trimMat);
      addBox(0.16, 2.9, 0.16, px - 2.1, 1.65, pz + 1.5, trimMat);
      addBox(0.16, 2.9, 0.16, px + 2.1, 1.65, pz + 1.5, trimMat);
      // Perimeter frame
      addBox(4.6, 0.16, 0.16, px, 3.1, pz - 1.5, trimMat);
      addBox(4.6, 0.16, 0.16, px, 3.1, pz + 1.5, trimMat);
      addBox(0.16, 0.16, 3.2, px - 2.1, 3.1, pz, trimMat);
      addBox(0.16, 0.16, 3.2, px + 2.1, 3.1, pz, trimMat);
      // Louvers
      for (let i = -3; i <= 3; i++) {
        addBox(0.08, 0.12, 3.0, px + i * 0.55, 3.1, pz, trimMat);
      }
      // Outdoor lounge sofa & firepit
      const sofaMat = new THREE.MeshStandardMaterial({ color: '#EAE4DA', roughness: 0.85 });
      addBox(2.4, 0.48, 0.85, px, 0.48, pz - 0.8, sofaMat);
      const firePit = new THREE.Mesh(
        new THREE.CylinderGeometry(0.45, 0.45, 0.28, 16),
        new THREE.MeshStandardMaterial({ color: '#33312E', roughness: 0.6 })
      );
      firePit.position.set(px, 0.4, pz + 0.4);
      houseGroup.add(firePit);
      const ember = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.28, 0.08, 12),
        new THREE.MeshStandardMaterial({
          color: '#FF7B29',
          emissive: '#FF5A00',
          emissiveIntensity: 1.6,
        })
      );
      ember.position.set(px, 0.55, pz + 0.4);
      houseGroup.add(ember);
    }

    // --- 4. ADD-ON: 2-CAR GLASS PAVILION GARAGE ---
    if (config.addons.garage) {
      const gx = 9.0;
      const gz = -1.6;
      addBox(5.2, 0.2, 5.8, gx, 0.35, gz, interiorFloorMat);
      addBox(0.3, 2.9, 5.8, gx + 2.45, 1.85, gz, facadeMat);
      addBox(5.2, 2.9, 0.3, gx, 1.85, gz - 2.75, facadeMat);
      // Glass front & side
      addBox(4.8, 2.8, 0.08, gx, 1.85, gz + 2.8, glassMat, false);
      addBox(0.08, 2.8, 5.4, gx - 2.45, 1.85, gz, glassMat, false);
      addBox(5.8, 0.28, 6.4, gx, 3.45, gz, trimMat);

      // Minimalist car silhouettes inside
      const carMat = new THREE.MeshStandardMaterial({
        color: '#2B2C2E',
        roughness: 0.25,
        metalness: 0.8,
      });
      [-1.1, 1.1].forEach((offset) => {
        addBox(1.55, 0.55, 3.6, gx + offset, 0.72, gz, carMat);
        addBox(1.25, 0.42, 1.8, gx + offset, 1.15, gz - 0.1, carMat);
      });
      addInteriorLight(gx, 2.7, gz);
    }

    // --- 5. ADD-ON: INTEGRATED SOLAR ROOF ARRAY ---
    if (config.addons.solar) {
      const solarMat = new THREE.MeshStandardMaterial({
        color: '#181E29',
        roughness: 0.2,
        metalness: 0.75,
      });
      const roofY = config.model === 'cantilever' ? 7.08 : 4.02;
      const baseX = config.model === 'cantilever' ? 1.4 : 0;
      const baseZ = config.model === 'courtyard' ? -3.0 : -0.6;

      for (let row = 0; row < 2; row++) {
        for (let col = -2; col <= 2; col++) {
          const panel = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.06, 2.1), solarMat);
          panel.position.set(baseX + col * 1.65, roofY + 0.08, baseZ + (row - 0.5) * 2.35);
          panel.rotation.x = 0.14;
          panel.castShadow = true;
          houseGroup.add(panel);
        }
      }
    }
  }, [config.model, config.facade, config.trim, config.glazing, config.addons, config.lighting]);

  if (webglError) {
    return (
      <div className="flex h-full min-h-[380px] flex-col items-center justify-center rounded-2xl bg-[#1F1D1B] p-8 text-center text-[#FAF8F5]">
        <p className="font-serif text-2xl">3D Viewport Unavailable</p>
        <p className="mt-2 max-w-md text-sm text-[#C7C0B4]">
          WebGL could not be initialized in this browser environment. Material selections and live
          pricing remain fully interactive on the right panel.
        </p>
      </div>
    );
  }

  return <div ref={mountRef} className="h-full w-full cursor-grab active:cursor-grabbing" />;
}
