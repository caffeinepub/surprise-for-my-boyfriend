import { useState } from 'react';
import { useGetAllReasons } from '../hooks/useQueries';

const DEFAULT_REASONS = [
  { front: '01', back: 'Your smile lights up every room you walk into ✨' },
  { front: '02', back: 'The way you laugh makes everything better 😄' },
  { front: '03', back: 'Your kindness and compassion for others 💝' },
  { front: '04', back: 'How you make me feel safe and loved every day 🏡' },
  { front: '05', back: 'Your incredible strength and resilience 💪' },
  { front: '06', back: 'The way you love with your whole heart 💖' },
  { front: '07', back: 'Your silly jokes that always make me smile 😂' },
  { front: '08', back: 'How you make ordinary moments magical ✨' },
];

export default function ReasonsSection() {
  const [flippedCards, setFlippedCards] = useState<Set<number>>(new Set());
  const { data: backendReasons } = useGetAllReasons();

  const reasons =
    backendReasons && backendReasons.length > 0
      ? backendReasons.map((r, i) => ({
          front: String(i + 1).padStart(2, '0'),
          back: r.text,
        }))
      : DEFAULT_REASONS;

  const toggleCard = (index: number) => {
    setFlippedCards((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  return (
    <section
      className="relative py-20 px-4"
      style={{
        background: 'linear-gradient(180deg, oklch(0.96 0.025 60) 0%, oklch(0.95 0.03 290) 100%)',
      }}
    >
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2
            className="text-4xl sm:text-5xl mb-4"
            style={{ fontFamily: "'Pacifico', cursive", color: 'oklch(0.55 0.14 10)' }}
          >
            Why I Love You 💕
          </h2>
          <p style={{ color: 'oklch(0.55 0.06 340)', fontFamily: "'Nunito', sans-serif" }}>
            Hover or tap each card to discover a reason 🌸
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className={`flip-card cursor-pointer${flippedCards.has(index) ? ' flipped' : ''}`}
              style={{ height: '180px' }}
              onClick={() => toggleCard(index)}
            >
              <div className="flip-card-inner">
                {/* Front */}
                <div
                  className="flip-card-front flex flex-col items-center justify-center animate-pulse-glow"
                  style={{
                    background: 'linear-gradient(135deg, oklch(0.88 0.09 10), oklch(0.82 0.12 75))',
                    border: '2px solid oklch(0.78 0.14 10 / 0.3)',
                  }}
                >
                  <div className="text-4xl mb-2 animate-heartbeat">💕</div>
                  <div
                    className="text-3xl font-bold"
                    style={{ fontFamily: "'Pacifico', cursive", color: 'oklch(0.45 0.12 10)' }}
                  >
                    {reason.front}
                  </div>
                  <div
                    className="text-xs mt-1 font-semibold"
                    style={{ color: 'oklch(0.55 0.1 10)', fontFamily: "'Nunito', sans-serif" }}
                  >
                    tap to reveal
                  </div>
                </div>

                {/* Back */}
                <div
                  className="flip-card-back flex items-center justify-center p-4"
                  style={{
                    background: 'linear-gradient(135deg, oklch(0.88 0.06 290), oklch(0.92 0.04 290))',
                    border: '2px solid oklch(0.78 0.08 290 / 0.3)',
                  }}
                >
                  <p
                    className="text-sm text-center font-semibold leading-relaxed"
                    style={{ color: 'oklch(0.35 0.08 290)', fontFamily: "'Nunito', sans-serif" }}
                  >
                    {reason.back}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
