import { useGetLoveLetter } from '../hooks/useQueries';

const DEFAULT_LETTER = `My Dearest Love,

Every morning I wake up grateful that you exist in this world — and even more grateful that you chose to be in mine. You have this incredible way of making ordinary moments feel extraordinary.

I love the way your eyes light up when you talk about the things you're passionate about. I love how you laugh — it's the most beautiful sound I've ever heard. I love your kindness, your strength, and the way you make everyone around you feel seen and valued.

With you, I've discovered what it truly means to feel at home. Not a place, but a feeling — warm, safe, and full of joy. You are my home.

I could write a thousand letters and still not capture how deeply I feel for you. But I hope this little surprise shows you just a glimpse of how much you mean to me.

You are my sunshine on cloudy days, my calm in every storm, and my greatest adventure.

I love you more than all the stars in the sky 🌟

Forever and always yours,
With all my heart 💕`;

export default function LoveLetter() {
  const { data: letterContent } = useGetLoveLetter();
  const letter = letterContent && letterContent.trim() ? letterContent : DEFAULT_LETTER;

  return (
    <section
      className="relative py-20 px-4"
      style={{
        background: 'linear-gradient(180deg, oklch(0.97 0.015 15) 0%, oklch(0.96 0.025 60) 100%)',
      }}
    >
      <div className="max-w-2xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-10">
          <h2
            className="text-4xl sm:text-5xl mb-4"
            style={{ fontFamily: "'Pacifico', cursive", color: 'oklch(0.55 0.14 10)' }}
          >
            A Letter For You 💌
          </h2>
          <p style={{ color: 'oklch(0.55 0.06 340)', fontFamily: "'Nunito', sans-serif" }}>
            Written from the heart, just for you ✨
          </p>
        </div>

        {/* Letter paper */}
        <div
          className="relative parchment rounded-3xl p-8 sm:p-12"
          style={{ maxHeight: '70vh', overflowY: 'auto' }}
        >
          {/* Decorative corner roses */}
          <div className="absolute top-4 left-4 text-2xl opacity-40 animate-sway">🌸</div>
          <div className="absolute top-4 right-4 text-2xl opacity-40 animate-sway" style={{ animationDelay: '0.5s' }}>🌸</div>
          <div className="absolute bottom-4 left-4 text-2xl opacity-40 animate-sway" style={{ animationDelay: '1s' }}>🌸</div>
          <div className="absolute bottom-4 right-4 text-2xl opacity-40 animate-sway" style={{ animationDelay: '1.5s' }}>🌸</div>

          {/* Letter content */}
          <div
            className="relative z-10"
            style={{ fontFamily: "'Nunito', sans-serif" }}
          >
            <p
              className="text-base sm:text-lg leading-8 whitespace-pre-line"
              style={{ color: 'oklch(0.35 0.06 60)' }}
            >
              {letter}
            </p>
          </div>
        </div>

        {/* Wax seal */}
        <div className="flex justify-center mt-6">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center text-2xl animate-pulse-glow cursor-default select-none"
            style={{
              background: 'linear-gradient(135deg, oklch(0.55 0.2 25), oklch(0.45 0.22 20))',
              boxShadow: '0 4px 16px oklch(0.55 0.2 25 / 0.5)',
            }}
          >
            💕
          </div>
        </div>
      </div>
    </section>
  );
}
