import { useGetPopupMessage } from '../hooks/useQueries';
import { X } from 'lucide-react';

const DEFAULT_MESSAGE = "Hey there, beautiful! 💕\n\nI made this little corner of the internet just for you, because you deserve to know how incredibly special you are to me.\n\nEvery single day with you is a gift. I hope this surprise makes you smile as big as you make me smile every day.\n\nI love you to the moon and back 🌙✨";

interface WelcomePopupProps {
  onClose: () => void;
}

export default function WelcomePopup({ onClose }: WelcomePopupProps) {
  const { data: popupMessage } = useGetPopupMessage();
  const message = popupMessage && popupMessage.trim() ? popupMessage : DEFAULT_MESSAGE;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'oklch(0.1 0.02 340 / 0.7)' }}
      onClick={onClose}
    >
      <div
        className="relative max-w-md w-full animate-bounce-in"
        style={{
          background: 'white',
          borderRadius: '2rem',
          padding: '2rem',
          boxShadow: '0 24px 80px oklch(0.72 0.12 10 / 0.4)',
          border: '3px solid oklch(0.88 0.09 10)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition-all hover:scale-110"
          style={{ background: 'oklch(0.92 0.04 290)', color: 'oklch(0.45 0.08 290)' }}
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="text-5xl mb-3 animate-heartbeat">💕</div>
          <h2
            className="text-2xl sm:text-3xl"
            style={{ fontFamily: "'Pacifico', cursive", color: 'oklch(0.55 0.14 10)' }}
          >
            A Little Surprise!
          </h2>
        </div>

        {/* Message */}
        <p
          className="text-base leading-relaxed whitespace-pre-line text-center mb-6"
          style={{ color: 'oklch(0.35 0.06 340)', fontFamily: "'Nunito', sans-serif" }}
        >
          {message}
        </p>

        {/* Decorative hearts */}
        <div className="flex justify-center gap-2 mb-6">
          {['💕', '💗', '💖', '💝', '💓'].map((heart, i) => (
            <span
              key={i}
              className="text-xl animate-heartbeat"
              style={{ animationDelay: `${i * 0.2}s` }}
            >
              {heart}
            </span>
          ))}
        </div>

        {/* CTA button */}
        <button
          onClick={onClose}
          className="w-full py-3 rounded-2xl text-white font-bold text-lg transition-all hover:scale-105 active:scale-95 cursor-pointer"
          style={{
            background: 'linear-gradient(135deg, oklch(0.72 0.12 10), oklch(0.68 0.16 340))',
            fontFamily: "'Nunito', sans-serif",
            boxShadow: '0 4px 20px oklch(0.72 0.12 10 / 0.4)',
          }}
        >
          Aww, thank you! 💕
        </button>
      </div>
    </div>
  );
}
