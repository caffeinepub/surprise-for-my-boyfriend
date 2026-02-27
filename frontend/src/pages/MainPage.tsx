import { useEffect, useState } from 'react';
import BackgroundDecorations from '../components/BackgroundDecorations';
import HeroSection from '../components/HeroSection';
import PhotoGallery from '../components/PhotoGallery';
import LoveLetter from '../components/LoveLetter';
import ReasonsSection from '../components/ReasonsSection';
import TimelineSection from '../components/TimelineSection';
import MusicButton from '../components/MusicButton';
import Footer from '../components/Footer';
import WelcomePopup from '../components/WelcomePopup';

export default function MainPage() {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowPopup(true), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden" style={{ fontFamily: "'Nunito', sans-serif" }}>
      <BackgroundDecorations />

      {showPopup && <WelcomePopup onClose={() => setShowPopup(false)} />}

      <main>
        <HeroSection />
        <PhotoGallery />
        <LoveLetter />
        <ReasonsSection />
        <TimelineSection />
      </main>

      <Footer />
      <MusicButton />
    </div>
  );
}
