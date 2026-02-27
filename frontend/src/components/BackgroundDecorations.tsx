import { useMemo } from 'react';

interface FloatingElement {
  id: number;
  emoji: string;
  left: number;
  top: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

export default function BackgroundDecorations() {
  const elements = useMemo<FloatingElement[]>(() => {
    const emojis = ['💕', '💗', '✨', '⭐', '💫', '🌸', '💖', '🌟', '💝', '✿'];
    return Array.from({ length: 25 }, (_, i) => ({
      id: i,
      emoji: emojis[i % emojis.length],
      left: (i * 4.1 + 2) % 100,
      top: (i * 7.3 + 5) % 100,
      size: 14 + (i % 4) * 6,
      duration: 4 + (i % 5),
      delay: i * 0.3,
      opacity: 0.15 + (i % 4) * 0.05,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {elements.map((el) => (
        <div
          key={el.id}
          className="absolute select-none"
          style={{
            left: `${el.left}%`,
            top: `${el.top}%`,
            fontSize: `${el.size}px`,
            opacity: el.opacity,
            animation: `twinkle ${el.duration}s ease-in-out infinite`,
            animationDelay: `${el.delay}s`,
          }}
        >
          {el.emoji}
        </div>
      ))}
    </div>
  );
}
