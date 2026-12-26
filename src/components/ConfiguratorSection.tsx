import { type FormEvent, useState } from 'react';
import {
  Sun,
  Sunset,
  Moon,
  RotateCw,
  Camera,
  Check,
  Layers,
  CheckCircle2,
  X,
} from 'lucide-react';
import {
  ADDON_OPTIONS,
  type AddonOption,
  type CameraPreset,
  type ConfiguratorState,
  FACADE_OPTIONS,
  GLAZING_OPTIONS,
  type LightingMode,
  MODEL_OPTIONS,
  TRIM_OPTIONS,
  calculateConfiguredPrice,
} from '../types/configurator';
import { Configurator3DCanvas } from './Configurator3DCanvas';

interface ConfiguratorSectionProps {
  config: ConfiguratorState;
  onChange: (next: ConfiguratorState) => void;
  onReset: () => void;
}

const CAMERA_LABELS: { id: CameraPreset; label: string }[] = [
  { id: 'exterior', label: 'Exterior' },
  { id: 'aerial', label: 'Aerial' },
  { id: 'poolside', label: 'Poolside' },
  { id: 'courtyard', label: 'Rear' },
];

const LIGHTING_BUTTONS: { id: LightingMode; label: string; Icon: typeof Sun }[] = [
  { id: 'day', label: 'Day', Icon: Sun },
  { id: 'sunset', label: 'Sunset', Icon: Sunset },
  { id: 'night', label: 'Night', Icon: Moon },
];

export function ConfiguratorSection({ config, onChange, onReset }: ConfiguratorSectionProps) {
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('exterior');
  const [presetVersion, setPresetVersion] = useState(0);
  const [reserveOpen, setReserveOpen] = useState(false);
  const [reserveName, setReserveName] = useState('');
  const [reserveEmail, setReserveEmail] = useState('');
  const [reserveSuccess, setReserveSuccess] = useState(false);

  const selectedModel = MODEL_OPTIONS.find((m) => m.id === config.model)!;
  const totalPrice = calculateConfiguredPrice(config);
  const estimatedMonthly = Math.round((totalPrice * 0.8 * 0.0061));

  const toggleAddon = (id: AddonOption['id']) => {
    onChange({
      ...config,
      addons: {
        ...config.addons,
        [id]: !config.addons[id],
      },
    });
  };

  const handlePresetClick = (preset: CameraPreset) => {
    setCameraPreset(preset);
    setPresetVersion((v) => v + 1);
  };

  const handleReserveSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!reserveName.trim() || !reserveEmail.trim()) return;
    setReserveSuccess(true);
  };

  return (
    <section
      id="configurator"
      className="border-y border-[#DFD8CC] bg-[#EFEBE3]/65 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#936F2D]">
              <Layers className="h-3.5 w-3.5" />
              <span>Interactive 3D Residence Studio</span>
            </div>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#171614] sm:text-4xl">
              Configure Your Custom Residence
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#5E5951] sm:text-base">
              Orbit freely around the 3D architectural model. Swap massing plans, stone &amp;
              timber facades, glazing tints, and outdoor pavilions with instant pricing.
            </p>
          </div>

          <button
            type="button"
            onClick={onReset}
            className="self-start rounded-full border border-[#DFD8CC] bg-white px-4 py-2 text-xs font-semibold text-[#171614] transition-colors hover:border-[#171614] md:self-auto"
          >
            Reset Studio Defaults
          </button>
        </div>

        {/* Studio Split Layout */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* 3D Viewport */}
          <div className="relative flex flex-col overflow-hidden rounded-2xl border border-[#DFD8CC] bg-[#171614] shadow-lg lg:col-span-7 xl:col-span-8">
            {/* Top Overlay Controls */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex flex-wrap items-center justify-between gap-2 p-3 sm:p-4">
              {/* Camera Presets */}
              <div className="pointer-events-auto flex flex-wrap items-center gap-1.5 rounded-full bg-[#171614]/75 p-1 backdrop-blur-md">
                <span className="hidden items-center gap-1 pl-2.5 pr-1 text-[11px] font-medium text-[#C7C0B4] sm:inline-flex">
                  <Camera className="h-3 w-3" />
                  View
                </span>
                {CAMERA_LABELS.map((cam) => (
                  <button
                    key={cam.id}
                    type="button"
                    onClick={() => handlePresetClick(cam.id)}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                      cameraPreset === cam.id
                        ? 'bg-[#B68D40] text-[#171614]'
                        : 'text-[#FAF8F5] hover:bg-white/10'
                    }`}
                  >
                    {cam.label}
                  </button>
                ))}
              </div>

              {/* Lighting & Auto-rotate */}
              <div className="pointer-events-auto flex items-center gap-1.5">
                <div className="flex items-center gap-1 rounded-full bg-[#171614]/75 p-1 backdrop-blur-md">
                  {LIGHTING_BUTTONS.map(({ id, label, Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onChange({ ...config, lighting: id })}
                      aria-label={`${label} lighting`}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                        config.lighting === id
                          ? 'bg-[#FAF8F5] text-[#171614]'
                          : 'text-[#FAF8F5] hover:bg-white/10'
                      }`}
                    >
                      <Icon className="h-3 w-3" />
                      <span className="hidden sm:inline">{label}</span>
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onChange({ ...config, autoRotate: !config.autoRotate })}
                  aria-label="Toggle 3D auto-rotation"
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-semibold backdrop-blur-md transition-colors ${
                    config.autoRotate
                      ? 'bg-[#B68D40] text-[#171614]'
                      : 'bg-[#171614]/75 text-[#FAF8F5] hover:bg-[#171614]'
                  }`}
                >
                  <RotateCw className={`h-3 w-3 ${config.autoRotate ? 'animate-spin' : ''}`} />
                  <span className="hidden sm:inline">Orbit</span>
                </button>
              </div>
            </div>

            {/* Canvas Area */}
            <div className="h-[360px] w-full sm:h-[460px] lg:h-[620px]">
              <Configurator3DCanvas
                config={config}
                cameraPreset={cameraPreset}
                presetVersion={presetVersion}
              />
            </div>

            {/* Bottom Info Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#171614] px-4 py-3 text-xs text-[#C7C0B4]">
              <span>
                <strong className="text-[#FAF8F5]">{selectedModel.name}</strong> ·{' '}
                {selectedModel.sqft.toLocaleString()} sq ft · {selectedModel.beds} Bed /{' '}
                {selectedModel.baths} Bath
              </span>
              <span className="text-[11px] text-[#9E978B]">
                Drag to orbit · Scroll to zoom · Right-drag to pan
              </span>
            </div>
          </div>

          {/* Right Configuration Panel */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#DFD8CC] bg-white p-5 shadow-sm lg:col-span-5 xl:col-span-4 lg:max-h-[670px]">
            <div className="custom-scrollbar space-y-6 overflow-y-auto pr-1">
              {/* 1. Architectural Plan */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#936F2D]">
                  1. Architectural Massing
                </h3>
                <div className="mt-2.5 grid grid-cols-1 gap-2">
                  {MODEL_OPTIONS.map((model) => {
                    const active = config.model === model.id;
                    return (
                      <button
                        key={model.id}
                        type="button"
                        onClick={() => onChange({ ...config, model: model.id })}
                        className={`flex items-center justify-between rounded-xl border p-3 text-left transition-all ${
                          active
                            ? 'border-[#171614] bg-[#FAF8F5] ring-1 ring-[#171614]'
                            : 'border-[#DFD8CC] hover:border-[#B68D40]'
                        }`}
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#171614]">{model.name}</p>
                          <p className="text-xs text-[#5E5951]">{model.subtitle}</p>
                        </div>
                        <span className="shrink-0 pl-2 font-serif text-base font-semibold text-[#171614]">
                          ${(model.basePrice / 1000000).toFixed(2)}M
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Facade Material */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#936F2D]">
                  2. Exterior Facade
                </h3>
                <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {FACADE_OPTIONS.map((facade) => {
                    const active = config.facade === facade.id;
                    return (
                      <button
                        key={facade.id}
                        type="button"
                        onClick={() => onChange({ ...config, facade: facade.id })}
                        className={`flex items-center gap-2.5 rounded-xl border p-2.5 text-left transition-all ${
                          active
                            ? 'border-[#171614] bg-[#FAF8F5] ring-1 ring-[#171614]'
                            : 'border-[#DFD8CC] hover:border-[#B68D40]'
                        }`}
                      >
                        <span
                          className="h-6 w-6 shrink-0 rounded-full border border-black/15"
                          style={{ backgroundColor: facade.swatch }}
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold leading-snug text-[#171614]">
                            {facade.name}
                          </p>
                          <p className="text-[11px] text-[#5E5951]">
                            {facade.priceDelta === 0
                              ? 'Included'
                              : `+$${(facade.priceDelta / 1000).toFixed(0)}k`}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Trim & Glazing */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#936F2D]">
                    3. Roof &amp; Mullions
                  </h3>
                  <div className="mt-2 flex flex-col gap-1.5">
                    {TRIM_OPTIONS.map((trim) => {
                      const active = config.trim === trim.id;
                      return (
                        <button
                          key={trim.id}
                          type="button"
                          onClick={() => onChange({ ...config, trim: trim.id })}
                          className={`flex items-center justify-between rounded-lg border px-2.5 py-2 text-xs transition-all ${
                            active
                              ? 'border-[#171614] bg-[#FAF8F5] font-semibold'
                              : 'border-[#DFD8CC] hover:border-[#B68D40]'
                          }`}
                        >
                          <span className="flex items-center gap-2 text-left">
                            <span
                              className="h-3.5 w-3.5 shrink-0 rounded-full border border-black/20"
                              style={{ backgroundColor: trim.swatch }}
                            />
                            <span>{trim.name}</span>
                          </span>
                          <span className="shrink-0 pl-1 text-[11px] text-[#5E5951]">
                            {trim.priceDelta === 0 ? 'Std' : `+$${trim.priceDelta / 1000}k`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#936F2D]">
                    4. Glazing Spec
                  </h3>
                  <div className="mt-2 flex flex-col gap-1.5">
                    {GLAZING_OPTIONS.map((glaze) => {
                      const active = config.glazing === glaze.id;
                      return (
                        <button
                          key={glaze.id}
                          type="button"
                          onClick={() => onChange({ ...config, glazing: glaze.id })}
                          className={`flex items-center justify-between rounded-lg border px-2.5 py-2 text-xs transition-all ${
                            active
                              ? 'border-[#171614] bg-[#FAF8F5] font-semibold'
                              : 'border-[#DFD8CC] hover:border-[#B68D40]'
                          }`}
                        >
                          <span className="flex items-center gap-2 text-left">
                            <span
                              className="h-3.5 w-3.5 shrink-0 rounded-full border border-black/20"
                              style={{ backgroundColor: glaze.swatch }}
                            />
                            <span>{glaze.name}</span>
                          </span>
                          <span className="shrink-0 pl-1 text-[11px] text-[#5E5951]">
                            {glaze.priceDelta === 0 ? 'Std' : `+$${glaze.priceDelta / 1000}k`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* 5. Outdoor Pavilions & Systems */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#936F2D]">
                  5. Architectural Add-Ons
                </h3>
                <div className="mt-2.5 space-y-2">
                  {ADDON_OPTIONS.map((addon) => {
                    const enabled = config.addons[addon.id];
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon.id)}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl border p-3 text-left transition-all ${
                          enabled
                            ? 'border-[#171614] bg-[#FAF8F5]'
                            : 'border-[#DFD8CC] hover:border-[#B68D40]'
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <span
                            className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                              enabled
                                ? 'border-[#171614] bg-[#171614] text-white'
                                : 'border-[#BFB7A8] bg-white'
                            }`}
                          >
                            {enabled && <Check className="h-3 w-3" />}
                          </span>
                          <div>
                            <p className="text-xs font-semibold text-[#171614]">{addon.name}</p>
                            <p className="text-[11px] text-[#5E5951]">{addon.description}</p>
                          </div>
                        </div>
                        <span className="shrink-0 text-xs font-semibold text-[#171614]">
                          +${(addon.price / 1000).toFixed(0)}k
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Sticky Bottom Pricing & CTA */}
            <div className="mt-4 border-t border-[#DFD8CC] pt-4">
              <div className="flex items-baseline justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5E5951]">
                    Configured Estimate
                  </p>
                  <p className="font-serif text-3xl font-semibold text-[#171614]">
                    ${totalPrice.toLocaleString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[11px] text-[#5E5951]">Est. Monthly (20% down)</p>
                  <p className="text-sm font-semibold text-[#936F2D]">
                    ${estimatedMonthly.toLocaleString()}/mo
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setReserveSuccess(false);
                  setReserveOpen(true);
                }}
                className="mt-3.5 w-full rounded-full bg-[#B68D40] px-5 py-3 text-xs font-semibold text-[#171614] shadow-sm transition-colors hover:bg-[#171614] hover:text-[#FAF8F5]"
              >
                Reserve Build Slot &amp; Request CAD Dossier
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Reservation Modal */}
      {reserveOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#171614]/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-md rounded-2xl border border-[#DFD8CC] bg-[#FAF8F5] p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setReserveOpen(false)}
              aria-label="Close reservation dialog"
              className="absolute right-4 top-4 rounded-full p-1.5 text-[#5E5951] hover:bg-[#EFEBE3] hover:text-[#171614]"
            >
              <X className="h-4 w-4" />
            </button>

            {reserveSuccess ? (
              <div className="py-4 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#936F2D]" />
                <h3 className="mt-3 font-serif text-2xl font-medium text-[#171614]">
                  Configuration Saved
                </h3>
                <p className="mt-2 text-sm text-[#5E5951]">
                  Thank you, {reserveName}. Your bespoke{' '}
                  <strong className="text-[#171614]">{selectedModel.name}</strong> specification ($
                  {totalPrice.toLocaleString()}) has been sent to {reserveEmail}.
                </p>
                <button
                  type="button"
                  onClick={() => setReserveOpen(false)}
                  className="mt-6 rounded-full bg-[#171614] px-6 py-2.5 text-xs font-semibold text-[#FAF8F5]"
                >
                  Return to 3D Studio
                </button>
              </div>
            ) : (
              <form onSubmit={handleReserveSubmit} className="space-y-4">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-[#936F2D]">
                    Aurelis Build Dossier
                  </span>
                  <h3 className="mt-1 font-serif text-2xl font-medium text-[#171614]">
                    Lock Your 3D Specification
                  </h3>
                  <p className="mt-1 text-xs text-[#5E5951]">
                    {selectedModel.name} · Configured Total: ${totalPrice.toLocaleString()}
                  </p>
                </div>

                <input
                  type="text"
                  required
                  value={reserveName}
                  onChange={(e) => setReserveName(e.target.value)}
                  placeholder="Full name"
                  className="w-full rounded-lg border border-[#DFD8CC] bg-white px-3.5 py-2.5 text-sm text-[#171614] focus:border-[#B68D40] focus:outline-none"
                />
                <input
                  type="email"
                  required
                  value={reserveEmail}
                  onChange={(e) => setReserveEmail(e.target.value)}
                  placeholder="Email address"
                  className="w-full rounded-lg border border-[#DFD8CC] bg-white px-3.5 py-2.5 text-sm text-[#171614] focus:border-[#B68D40] focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#171614] px-5 py-3 text-xs font-semibold text-[#FAF8F5] transition-colors hover:bg-[#B68D40]"
                >
                  Send Specification &amp; Book Consultation
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
