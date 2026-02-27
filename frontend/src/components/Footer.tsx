export default function Footer() {
  const year = new Date().getFullYear();
  const hostname = typeof window !== 'undefined' ? window.location.hostname : 'unknown-app';
  const appId = encodeURIComponent(hostname);

  return (
    <footer
      className="relative py-12 px-4 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, oklch(0.88 0.09 10), oklch(0.82 0.12 75), oklch(0.88 0.06 290))',
      }}
    >
      {/* Floating hearts */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="absolute text-xl"
            style={{
              left: `${i * 10 + 5}%`,
              bottom: '20%',
              animation: `float-heart ${3 + (i % 3)}s ease-in-out infinite`,
              animationDelay: `${i * 0.5}s`,
              opacity: 0.4,
            }}
          >
            💕
          </div>
        ))}
      </div>

      <div className="relative z-10 text-center">
        {/* Main message */}
        <div className="flex items-center justify-center gap-2 mb-4">
          <span
            className="text-2xl sm:text-3xl"
            style={{ fontFamily: "'Pacifico', cursive", color: 'white' }}
          >
            Made with
          </span>
          <span className="text-3xl animate-heartbeat">💕</span>
          <span
            className="text-2xl sm:text-3xl"
            style={{ fontFamily: "'Pacifico', cursive", color: 'white' }}
          >
            just for you
          </span>
        </div>

        {/* Animated hearts row */}
        <div className="flex justify-center gap-3 mb-6">
          {['💕', '💗', '💖', '💝', '💓', '💗', '💕'].map((heart, i) => (
            <span
              key={i}
              className="text-xl animate-heartbeat"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              {heart}
            </span>
          ))}
        </div>

        {/* Attribution */}
        <p
          className="text-sm"
          style={{ color: 'oklch(0.98 0.01 15 / 0.8)', fontFamily: "'Nunito', sans-serif" }}
        >
          © {year} · Built with{' '}
          <span className="animate-heartbeat inline-block">💕</span>{' '}
          using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold underline hover:opacity-80 transition-opacity"
            style={{ color: 'white' }}
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </footer>
  );
}
