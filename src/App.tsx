import { useCallback, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseAndProof } from './components/WhyChooseAndProof';
import { ProcessAndPricing } from './components/ProcessAndPricing';
import { FaqAndContact } from './components/FaqAndContact';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>('');

  const handleBookConsultation = useCallback((preselectedService?: string) => {
    if (preselectedService) {
      setSelectedService(preselectedService);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FB] text-[#0F172A]">
      <Navbar onBookConsultation={handleBookConsultation} />

      <main className="flex-1">
        <HeroSection onBookConsultation={handleBookConsultation} />
        <AboutSection />
        <ServicesSection onSelectServiceForConsult={handleBookConsultation} />
        <WhyChooseAndProof onBookConsultation={handleBookConsultation} />
        <ProcessAndPricing onSelectPricingTier={handleBookConsultation} />
        <FaqAndContact
          selectedService={selectedService}
          onClearSelectedService={() => setSelectedService('')}
        />
      </main>

      <Footer onSelectServiceForConsult={handleBookConsultation} />
    </div>
  );
}
