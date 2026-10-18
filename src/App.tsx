import { LanguageProvider } from '@/i18n';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import Hero from '@/sections/Hero';
import About from '@/sections/About';
import Services from '@/sections/Services';
import Menu from '@/sections/Menu';
import WhyUs from '@/sections/WhyUs';
import Gallery from '@/sections/Gallery';
import Testimonials from '@/sections/Testimonials';
import Pricing from '@/sections/Pricing';
import Contact from '@/sections/Contact';

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Services />
          <Menu />
          <WhyUs />
          <Gallery />
          <Testimonials />
          <Pricing />
          <Contact />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </LanguageProvider>
  );
}

export default App;
