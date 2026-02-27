import { useGetAllTimelineEvents } from '../hooks/useQueries';

const DEFAULT_EVENTS = [
  {
    date: 'The Beginning',
    description: 'The day our paths crossed and everything changed. I knew from that very first moment that you were someone special.',
    photo: undefined,
    icon: '⭐',
  },
  {
    date: 'Our First Date',
    description: "Nervous butterflies and the biggest smile I'd ever worn. Every second with you felt like magic.",
    photo: undefined,
    icon: '🌸',
  },
  {
    date: 'First "I Love You"',
    description: 'Three little words that changed everything. My heart was so full it could burst.',
    photo: undefined,
    icon: '💕',
  },
  {
    date: 'Adventures Together',
    description: 'Every trip, every laugh, every shared meal — building a treasure chest of memories with you.',
    photo: undefined,
    icon: '🌟',
  },
  {
    date: 'Today & Always',
    description: "Here we are, still choosing each other every single day. And I'd choose you a million times over.",
    photo: undefined,
    icon: '💖',
  },
];

const ICONS = ['💕', '⭐', '🌸', '💖', '🌟', '✨', '🎉', '🦋'];

export default function TimelineSection() {
  const { data: backendEvents } = useGetAllTimelineEvents();

  const events =
    backendEvents && backendEvents.length > 0
      ? backendEvents.map((e, i) => ({
          date: e.date,
          description: e.description,
          photo: e.photo,
          icon: ICONS[i % ICONS.length],
        }))
      : DEFAULT_EVENTS;

  return (
    <section
      className="relative py-20 px-4"
      style={{
        background: 'linear-gradient(180deg, oklch(0.95 0.03 290) 0%, oklch(0.97 0.015 15) 100%)',
      }}
    >
      <div className="max-w-3xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2
            className="text-4xl sm:text-5xl mb-4"
            style={{ fontFamily: "'Pacifico', cursive", color: 'oklch(0.55 0.14 10)' }}
          >
            Our Story 💫
          </h2>
          <p style={{ color: 'oklch(0.55 0.06 340)', fontFamily: "'Nunito', sans-serif" }}>
            Every chapter of us 📖
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="timeline-line" />

          <div className="space-y-12">
            {events.map((event, index) => {
              const isLeft = index % 2 === 0;
              return (
                <div
                  key={index}
                  className="relative flex items-center"
                  style={{
                    animation: `${isLeft ? 'slide-in-left' : 'slide-in-right'} 0.7s ease-out forwards`,
                    animationDelay: `${index * 0.15}s`,
                    opacity: 0,
                  }}
                >
                  {/* ===== DESKTOP LAYOUT ===== */}
                  {/* Left card (even indices) */}
                  <div
                    className={`w-5/12 pr-8 hidden md:block ${isLeft ? '' : 'invisible'}`}
                  >
                    {isLeft && (
                      <div
                        className="rounded-2xl p-5"
                        style={{
                          background: 'white',
                          border: '2px solid oklch(0.88 0.09 10 / 0.4)',
                          boxShadow: '0 4px 20px oklch(0.72 0.12 10 / 0.1)',
                        }}
                      >
                        <div
                          className="text-sm font-bold mb-1"
                          style={{ color: 'oklch(0.72 0.12 10)', fontFamily: "'Nunito', sans-serif" }}
                        >
                          {event.date}
                        </div>
                        <p
                          className="text-sm leading-relaxed"
                          style={{ color: 'oklch(0.45 0.06 340)', fontFamily: "'Nunito', sans-serif" }}
                        >
                          {event.description}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Center icon — desktop only */}
                  <div
                    className="absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full hidden md:flex items-center justify-center text-xl z-10 animate-pulse-glow shrink-0"
                    style={{
                      background: 'linear-gradient(135deg, oklch(0.88 0.09 10), oklch(0.82 0.12 75))',
                      border: '3px solid white',
                      boxShadow: '0 4px 16px oklch(0.72 0.12 10 / 0.3)',
                    }}
                  >
                    {event.icon}
                  </div>

                  {/* Right card (odd indices) */}
                  <div
                    className={`w-5/12 pl-8 ml-auto hidden md:block ${!isLeft ? '' : 'invisible'}`}
                  >
                    {!isLeft && (
                      <div
                        className="rounded-2xl p-5"
                        style={{
                          background: 'white',
                          border: '2px solid oklch(0.88 0.09 10 / 0.4)',
                          boxShadow: '0 4px 20px oklch(0.72 0.12 10 / 0.1)',
                        }}
                      >
                        <div
                          className="text-sm font-bold mb-1"
                          style={{ color: 'oklch(0.72 0.12 10)', fontFamily: "'Nunito', sans-serif" }}
                        >
                          {event.date}
                        </div>
                        <p
                          className="text-sm leading-relaxed"
                          style={{ color: 'oklch(0.45 0.06 340)', fontFamily: "'Nunito', sans-serif" }}
                        >
                          {event.description}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* ===== MOBILE LAYOUT ===== */}
                  <div className="flex items-start gap-4 md:hidden w-full pl-14">
                    <div
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center text-lg z-10 shrink-0"
                      style={{
                        background: 'linear-gradient(135deg, oklch(0.88 0.09 10), oklch(0.82 0.12 75))',
                        border: '2px solid white',
                        boxShadow: '0 2px 8px oklch(0.72 0.12 10 / 0.3)',
                      }}
                    >
                      {event.icon}
                    </div>
                    <div
                      className="flex-1 rounded-2xl p-4"
                      style={{
                        background: 'white',
                        border: '2px solid oklch(0.88 0.09 10 / 0.4)',
                        boxShadow: '0 4px 16px oklch(0.72 0.12 10 / 0.1)',
                      }}
                    >
                      <div
                        className="text-sm font-bold mb-1"
                        style={{ color: 'oklch(0.72 0.12 10)', fontFamily: "'Nunito', sans-serif" }}
                      >
                        {event.date}
                      </div>
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: 'oklch(0.45 0.06 340)', fontFamily: "'Nunito', sans-serif" }}
                      >
                        {event.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
