import { useState } from 'react';
import LoadingScreen from './components/layout/LoadingScreen';
import ScrollProgress from './components/layout/ScrollProgress';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import FloatingWhatsApp from './components/layout/FloatingWhatsApp';
import BackToTop from './components/layout/BackToTop';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Services from './components/sections/Services';
import Academy from './components/sections/Academy';
import Courses from './components/sections/Courses';
import WhyChooseUs from './components/sections/WhyChooseUs';
import InstagramGallery from './components/sections/InstagramGallery';
import VideoGallery from './components/sections/VideoGallery';
import Testimonials from './components/sections/Testimonials';
import Contact from './components/sections/Contact';

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Academy />
        <Courses />
        <WhyChooseUs />
        <InstagramGallery />
        <VideoGallery />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <BackToTop />
    </>
  );
}
