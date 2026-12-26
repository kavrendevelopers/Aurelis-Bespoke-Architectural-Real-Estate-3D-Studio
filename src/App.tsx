import { useState } from 'react';
import { PROPERTIES, type Property } from './data/properties';
import { type ConfiguratorState, DEFAULT_CONFIG } from './types/configurator';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PropertyListings } from './components/PropertyListings';
import { ConfiguratorSection } from './components/ConfiguratorSection';
import { AdvisoryAndFooter } from './components/AdvisoryAndFooter';
import { PropertyModal } from './components/PropertyModal';
import { AIChatbot } from './components/AIChatbot';

export function App() {
  const [savedIds, setSavedIds] = useState<string[]>(['solis-ridge']);
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [config, setConfig] = useState<ConfiguratorState>(DEFAULT_CONFIG);

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const handleCustomizeIn3D = (property: Property) => {
    setConfig((prev) => ({
      ...prev,
      ...property.presetConfig,
      addons: {
        ...prev.addons,
        ...(property.presetConfig.addons || {}),
      },
    }));
    const el = document.getElementById('configurator');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenInquiry = () => {
    setSelectedProperty(PROPERTIES[0]);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#171614]">
      <Navbar
        savedCount={savedIds.length}
        showSavedOnly={showSavedOnly}
        onToggleSavedOnly={() => setShowSavedOnly((prev) => !prev)}
        onOpenInquiry={handleOpenInquiry}
      />

      <main>
        <Hero />

        <PropertyListings
          savedIds={savedIds}
          showSavedOnly={showSavedOnly}
          onToggleSave={handleToggleSave}
          onResetSavedFilter={() => setShowSavedOnly(false)}
          onSelectProperty={setSelectedProperty}
          onCustomizeIn3D={handleCustomizeIn3D}
        />

        <ConfiguratorSection
          config={config}
          onChange={setConfig}
          onReset={() => setConfig(DEFAULT_CONFIG)}
        />

        <AdvisoryAndFooter onOpenInquiry={handleOpenInquiry} />
      </main>

      <PropertyModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
        onCustomizeIn3D={handleCustomizeIn3D}
      />

      <AIChatbot
        config={config}
        onUpdateConfig={setConfig}
        onSelectProperty={setSelectedProperty}
      />
    </div>
  );
}

export default App;
