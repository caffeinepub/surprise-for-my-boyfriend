import { useEffect, useRef } from 'react';
import { X, Music } from 'lucide-react';
import { useGetPhotoSongs } from '../hooks/useQueries';

interface PhotoLightboxProps {
  photo: { url: string; caption: string };
  photoIndex: number;
  onClose: () => void;
}

export default function PhotoLightbox({ photo, photoIndex, onClose }: PhotoLightboxProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { data: photoSongs } = useGetPhotoSongs();

  const songEntry = photoSongs?.[photoIndex] ?? null;

  // Auto-play the photo's song when opened
  useEffect(() => {
    if (!songEntry?.dataUrl) return;

    const audio = new Audio(songEntry.dataUrl);
    audio.loop = true;
    audioRef.current = audio;

    audio.play().catch(() => {
      // Autoplay blocked — silently ignore
    });

    return () => {
      audio.pause();
      audio.src = '';
      audioRef.current = null;
    };
  }, [songEntry?.dataUrl]);

  // Keyboard close
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'oklch(0.1 0.02 340 / 0.85)' }}
      onClick={onClose}
    >
      <div
        className="relative max-w-2xl w-full animate-bounce-in"
        style={{
          background: 'white',
          borderRadius: '2rem',
          overflow: 'hidden',
          boxShadow: '0 24px 80px oklch(0.1 0.02 340 / 0.5)',
          border: '3px solid oklch(0.88 0.09 10)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-all hover:scale-110"
          style={{ background: 'oklch(0.72 0.12 10)', color: 'white' }}
        >
          <X className="w-5 h-5" />
        </button>

        <img
          src={photo.url}
          alt={photo.caption}
          className="w-full object-cover"
          style={{ maxHeight: '60vh' }}
        />

        <div
          className="px-6 py-4 text-center"
          style={{ background: 'linear-gradient(135deg, oklch(0.97 0.015 15), oklch(0.95 0.02 290))' }}
        >
          <p
            className="text-lg font-bold"
            style={{ color: 'oklch(0.45 0.1 340)', fontFamily: "'Nunito', sans-serif" }}
          >
            {photo.caption}
          </p>

          {songEntry && (
            <div className="flex items-center justify-center gap-2 mt-2">
              <Music className="w-4 h-4" style={{ color: 'oklch(0.65 0.14 10)' }} />
              <span
                className="text-xs font-semibold"
                style={{ color: 'oklch(0.55 0.1 340)', fontFamily: "'Nunito', sans-serif" }}
              >
                {songEntry.filename}
              </span>
              <div className="flex items-end gap-0.5 h-3">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="w-1 rounded-full"
                    style={{
                      background: 'oklch(0.65 0.14 10)',
                      animation: 'music-bar 0.8s ease-in-out infinite alternate',
                      animationDelay: `${i * 0.15}s`,
                      height: `${[60, 100, 70][i]}%`,
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-center gap-2 mt-2">
            {['💕', '💗', '💖'].map((e, i) => (
              <span key={i} className="text-xl animate-heartbeat" style={{ animationDelay: `${i * 0.2}s` }}>{e}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
