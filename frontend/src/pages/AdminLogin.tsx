import { useState } from 'react';
import { Heart, Lock } from 'lucide-react';

interface AdminLoginProps {
  onLogin: () => void;
}

export default function AdminLogin({ onLogin }: AdminLoginProps) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [shake, setShake] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'mylove2024') {
      onLogin();
    } else {
      setError('Oops! Wrong password, sweetie 💔');
      setShake(true);
      setTimeout(() => setShake(false), 600);
      setPassword('');
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, oklch(0.95 0.04 10), oklch(0.92 0.04 290), oklch(0.95 0.03 60))',
      }}
    >
      {/* Floating hearts background */}
      {[...Array(12)].map((_, i) => (
        <div
          key={i}
          className="absolute text-2xl pointer-events-none select-none"
          style={{
            left: `${(i * 8.3) % 100}%`,
            top: `${(i * 13.7) % 100}%`,
            animation: `float-heart ${3 + (i % 3)}s ease-in-out infinite`,
            animationDelay: `${i * 0.4}s`,
            opacity: 0.3,
          }}
        >
          💕
        </div>
      ))}

      <div
        className={`relative z-10 w-full max-w-md mx-4 ${shake ? 'animate-bounce' : ''}`}
        style={{
          background: 'white',
          borderRadius: '2rem',
          padding: '2.5rem',
          boxShadow: '0 20px 60px oklch(0.72 0.12 10 / 0.25)',
          border: '2px solid oklch(0.88 0.09 10 / 0.5)',
        }}
      >
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center animate-pulse-glow"
              style={{ background: 'linear-gradient(135deg, oklch(0.88 0.09 10), oklch(0.78 0.14 10))' }}
            >
              <Lock className="w-7 h-7 text-white" />
            </div>
          </div>
          <h1
            className="text-3xl mb-2"
            style={{
              fontFamily: "'Pacifico', cursive",
              color: 'oklch(0.55 0.14 10)',
            }}
          >
            Admin Panel
          </h1>
          <p style={{ color: 'oklch(0.55 0.05 340)', fontFamily: "'Nunito', sans-serif" }}>
            Enter the secret password 🔐
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(''); }}
              placeholder="Password..."
              className="w-full px-4 py-3 rounded-2xl text-center text-lg outline-none transition-all"
              style={{
                border: `2px solid ${error ? 'oklch(0.65 0.2 25)' : 'oklch(0.88 0.09 10)'}`,
                background: 'oklch(0.98 0.008 15)',
                fontFamily: "'Nunito', sans-serif",
                color: 'oklch(0.25 0.04 340)',
              }}
              autoFocus
            />
          </div>

          {error && (
            <p
              className="text-center text-sm animate-fade-in-up"
              style={{ color: 'oklch(0.55 0.2 25)', fontFamily: "'Nunito', sans-serif" }}
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-2xl text-white font-bold text-lg transition-all hover:scale-105 active:scale-95 cursor-pointer"
            style={{
              background: 'linear-gradient(135deg, oklch(0.72 0.12 10), oklch(0.68 0.16 340))',
              fontFamily: "'Nunito', sans-serif",
              boxShadow: '0 4px 20px oklch(0.72 0.12 10 / 0.4)',
            }}
          >
            Enter with Love 💕
          </button>
        </form>

        <div className="flex justify-center mt-6 gap-2">
          {[...Array(5)].map((_, i) => (
            <Heart
              key={i}
              className="w-4 h-4 animate-heartbeat"
              style={{
                color: 'oklch(0.78 0.14 10)',
                animationDelay: `${i * 0.2}s`,
                fill: 'oklch(0.88 0.09 10)',
              }}
            />
          ))}
        </div>

        <p
          className="text-center mt-4 text-sm"
          style={{ color: 'oklch(0.65 0.04 340)', fontFamily: "'Nunito', sans-serif" }}
        >
          <a href="/" style={{ color: 'oklch(0.72 0.12 10)' }}>← Back to the surprise</a>
        </p>
      </div>
    </div>
  );
}
