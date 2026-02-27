import { useState, useEffect, useRef } from 'react';
import { useGetHeroMessage } from '../hooks/useQueries';

const DEFAULT_HERO = "Hey You 💕";
const DEFAULT_SUBTITLE = "I made this just for you, because you mean the world to me 🌍✨";
const DEFAULT_LETTER = "My dearest love,\n\nEvery single day with you feels like a beautiful dream I never want to wake up from. You make my heart sing with joy and fill my world with so much color and warmth.\n\nYou are my sunshine, my best friend, and my greatest adventure. I love you more than words could ever express.\n\nForever yours 💕";

function launchConfetti() {
  const colors = ['#f9a8d4', '#c4b5fd', '#fde68a', '#fbcfe8', '#ddd6fe'];
  const container = document.body;
  for (let i = 0; i < 60; i++) {
    const confetti = document.createElement('div');
    confetti.style.cssText = `
      position: fixed;
      width: ${6 + Math.random() * 8}px;
      height: ${6 + Math.random() * 8}px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
      left: ${Math.random() * 100}vw;
      top: -20px;
      z-index: 9999;
      pointer-events: none;
      animation: confetti-fall ${2 + Math.random() * 3}s ease-in forwards;
      animation-delay: ${Math.random() * 1.5}s;
    `;
    container.appendChild(confetti);
    setTimeout(() => confetti.remove(), 5000);
  }
}

export default function HeroSection() {
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [letterVisible, setLetterVisible] = useState(false);
  const [floatingHearts, setFloatingHearts] = useState<number[]>([]);
  const confettiFired = useRef(false);

  const { data: heroMessage } = useGetHeroMessage();

  const greeting = heroMessage && heroMessage.trim() ? heroMessage : DEFAULT_HERO;

  useEffect(() => {
    if (!confettiFired.current) {
      confettiFired.current = true;
      setTimeout(launchConfetti, 400);
    }
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setFloatingHearts((prev) => [...prev, Date.now()]);
      setTimeout(() => {
        setFloatingHearts((prev) => prev.slice(1));
      }, 4000);
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  const handleEnvelopeClick = () => {
    if (!envelopeOpen) {
      setEnvelopeOpen(true);
      setTimeout(() => setLetterVisible(true), 400);
    } else {
      setLetterVisible(false);
      setTimeout(() => setEnvelopeOpen(false), 300);
    }
  };

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20 overflow-hidden"
      style={{
        background: 'linear-gradient(160deg, oklch(0.97 0.025 10) 0%, oklch(0.95 0.03 290) 50%, oklch(0.96 0.02 60) 100%)',
      }}
    >
      {/* Floating hearts */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {floatingHearts.map((id, i) => (
          <div
            key={id}
            className="absolute text-2xl"
            style={{
              left: `${10 + (i * 17 + id % 80)}%`,
              bottom: '10%',
              animation: 'float-heart 4s ease-out forwards',
              fontSize: `${18 + (i % 3) * 8}px`,
            }}
          >
            {['💕', '💗', '💖', '❤️', '💝'][i % 5]}
          </div>
        ))}
      </div>

      {/* Main greeting */}
      <div className="text-center z-10 mb-12">
        <h1
          className="text-5xl sm:text-7xl md:text-8xl mb-4 animate-fade-in-down shimmer-text"
          style={{ fontFamily: "'Pacifico', cursive", lineHeight: 1.2 }}
        >
          {greeting}
        </h1>
        <p
          className="text-lg sm:text-xl max-w-lg mx-auto animate-fade-in-up"
          style={{
            color: 'oklch(0.45 0.08 340)',
            fontFamily: "'Nunito', sans-serif",
            animationDelay: '0.3s',
            opacity: 0,
            animationFillMode: 'forwards',
          }}
        >
          {DEFAULT_SUBTITLE}
        </p>
      </div>

      {/* Envelope */}
      <div className="z-10 flex flex-col items-center">
        <p
          className="text-sm mb-4 font-semibold"
          style={{ color: 'oklch(0.65 0.08 340)', fontFamily: "'Nunito', sans-serif" }}
        >
          {envelopeOpen ? 'Click to close 💌' : 'Click to open your surprise 💌'}
        </p>

        <div
          className="relative cursor-pointer select-none"
          onClick={handleEnvelopeClick}
          style={{ width: 200, height: 140 }}
        >
          {/* Envelope body */}
          <div
            className="absolute inset-0 rounded-2xl transition-all duration-300 hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, oklch(0.88 0.09 10), oklch(0.82 0.12 75))',
              boxShadow: '0 8px 32px oklch(0.72 0.12 10 / 0.3)',
            }}
          >
            {/* Envelope flap */}
            <div
              className="absolute top-0 left-0 right-0 transition-all duration-500"
              style={{
                height: '50%',
                background: 'linear-gradient(135deg, oklch(0.78 0.14 10), oklch(0.72 0.12 10))',
                borderRadius: '1rem 1rem 0 0',
                transformOrigin: 'top center',
                transform: envelopeOpen ? 'rotateX(-180deg)' : 'rotateX(0deg)',
                transformStyle: 'preserve-3d',
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                zIndex: envelopeOpen ? 0 : 2,
              }}
            />
            {/* Envelope bottom triangle */}
            <div
              className="absolute bottom-0 left-0 right-0"
              style={{
                height: '50%',
                background: 'oklch(0.82 0.1 10)',
                borderRadius: '0 0 1rem 1rem',
                clipPath: 'polygon(0 100%, 100% 100%, 50% 0)',
              }}
            />
            {/* Heart seal */}
            <div
              className="absolute inset-0 flex items-center justify-center text-3xl z-10"
              style={{ marginTop: envelopeOpen ? '10px' : '0' }}
            >
              {envelopeOpen ? '' : '💕'}
            </div>
          </div>
        </div>

        {/* Letter reveal */}
        {letterVisible && (
          <div
            className="mt-6 max-w-sm w-full mx-4 animate-bounce-in"
            style={{
              background: 'oklch(0.97 0.015 60)',
              border: '2px solid oklch(0.85 0.06 60)',
              borderRadius: '1.25rem',
              padding: '1.5rem',
              boxShadow: '0 12px 40px oklch(0.72 0.12 10 / 0.2)',
              fontFamily: "'Nunito', sans-serif",
            }}
          >
            <div className="text-center mb-3 text-2xl">💌</div>
            <p
              className="text-sm leading-relaxed whitespace-pre-line"
              style={{ color: 'oklch(0.35 0.06 340)' }}
            >
              {DEFAULT_LETTER}
            </p>
            <div className="text-center mt-3 text-xl">💕</div>
          </div>
        )}
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce"
        style={{ color: 'oklch(0.72 0.12 10)' }}
      >
        <span className="text-xs font-semibold" style={{ fontFamily: "'Nunito', sans-serif" }}>
          Scroll for more 💕
        </span>
        <div className="w-0.5 h-8 rounded-full" style={{ background: 'oklch(0.78 0.14 10)' }} />
      </div>
    </section>
  );
}
