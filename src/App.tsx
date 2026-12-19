import { useState } from 'react';
import { ContactFooter } from './components/ContactFooter';
import { CoverageSection } from './components/CoverageSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { QuoteDispatchSection } from './components/QuoteDispatchSection';
import { ServicesSection } from './components/ServicesSection';
import { VehicleSelectorSection } from './components/VehicleSelectorSection';
import { COVERAGE_ZONES, type VehicleCategory } from './data/towData';

export default function App() {
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleCategory>('turismo');
  const [selectedZoneId, setSelectedZoneId] = useState<string>(COVERAGE_ZONES[0].id);

  function scrollToQuoteSection() {
    const target = document.getElementById('presupuesto');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function handleSelectVehicleForQuote(vehicle: VehicleCategory) {
    setSelectedVehicle(vehicle);
    scrollToQuoteSection();
  }

  function handleSelectZoneForQuote(zoneId: string) {
    setSelectedZoneId(zoneId);
    scrollToQuoteSection();
  }

  return (
    <div className="min-h-screen bg-[#0B0C10] text-slate-100">
      <Navbar />
      <main>
        <HeroSection onJumpToQuote={scrollToQuoteSection} />
        <ServicesSection />
        <VehicleSelectorSection onSelectVehicleForQuote={handleSelectVehicleForQuote} />
        <CoverageSection onSelectZoneForQuote={handleSelectZoneForQuote} />
        <QuoteDispatchSection
          selectedVehicle={selectedVehicle}
          onChangeVehicle={setSelectedVehicle}
          selectedZoneId={selectedZoneId}
          onChangeZoneId={setSelectedZoneId}
        />
        <ContactFooter />
      </main>
    </div>
  );
}
