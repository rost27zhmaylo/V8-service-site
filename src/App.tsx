import { useRef, useState } from 'react';
import { BentoShowcaseSection } from './components/BentoShowcaseSection';
import { BookingSection } from './components/BookingSection';
import { DiagnosticsSection } from './components/DiagnosticsSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { ModelsSection } from './components/ModelsSection';
import { Navbar } from './components/Navbar';
import { ServiceCatalogSection } from './components/ServiceCatalogSection';
import { SpecializationModel } from './data/workshopData';

export default function App() {
  const [carModel, setCarModel] = useState('');
  const [serviceRequest, setServiceRequest] = useState('');
  const requestInputRef = useRef<HTMLTextAreaElement | null>(null);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectModel = (model: SpecializationModel) => {
    setCarModel(model.defaultModelHint);
    scrollToSection('booking');
  };

  const handleSelectCatalogService = (serviceTitle: string, categoryLabel: string) => {
    setServiceRequest(`${categoryLabel}: ${serviceTitle}`);
    scrollToSection('booking');
    window.setTimeout(() => {
      requestInputRef.current?.focus({ preventScroll: true });
    }, 450);
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#0B0D0F] text-[#F4F5F7]">
      <Navbar onBookClick={() => scrollToSection('booking')} />

      <main>
        <HeroSection
          onBookClick={() => scrollToSection('booking')}
          onCatalogClick={() => scrollToSection('catalog')}
        />

        <ModelsSection onSelectModel={handleSelectModel} />

        <DiagnosticsSection />

        <BentoShowcaseSection />

        <ServiceCatalogSection onSelectService={handleSelectCatalogService} />

        <BookingSection
          carModel={carModel}
          onCarModelChange={setCarModel}
          serviceRequest={serviceRequest}
          onServiceRequestChange={setServiceRequest}
          requestInputRef={requestInputRef}
        />
      </main>

      <Footer />
    </div>
  );
}
