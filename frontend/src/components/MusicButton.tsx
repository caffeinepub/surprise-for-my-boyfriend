import { useState, useEffect, useRef } from 'react';
import { Music, Pause, Play, X } from 'lucide-react';
import { useGetSongDedication, useGetMainSong } from '../hooks/useQueries';

const DEFAULT_SONG =
  "Every love song reminds me of you 🎵\n\nWhenever I hear music, I think of all the moments we've shared together. You are my favorite song on repeat. 💕";

export default function MusicButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const { data: songDedication } = useGetSongDedication();
  const { data: mainSong } = useGetMainSong();

  const message = songDedication && songDedication.trim() ? songDedication : DEFAULT_SONG;
  const hasMainSong = !!mainSong?.dataUrl;

  // Create/update audio element when mainSong changes
  useEffect(() => {
    if (!mainSong?.dataUrl) {
      // Clean up if song removed
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
        audioRef.current = null;
        setIsPlaying(false);
      }
      return;
    }

    // Create new audio element
    const audio = new Audio(mainSong.dataUrl);
    audio.loop = true;
    audio.onended = () => setIsPlaying(false);
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = '';
    };
  }, [mainSong?.dataUrl]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
      }
    };
  }, []);

  const handleButtonClick = () => {
    if (hasMainSong) {
      // Toggle play/pause
      if (!audioRef.current) return;
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      }
    } else {
      // No main song — show dedication popup
      setIsOpen(!isOpen);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
      {/* Dedication popup (only when no main song) */}
      {isOpen && !hasMainSong && (
        <div
          className="animate-bounce-in max-w-xs w-72"
          style={{
            background: 'white',
            borderRadius: '1.5rem',
            padding: '1.25rem',
            boxShadow: '0 12px 40px oklch(0.72 0.12 10 / 0.25)',
            border: '2px solid oklch(0.88 0.09 10)',
          }}
        >
          <div className="flex items-center justify-between mb-3">
            <h3
              className="font-bold text-base"
              style={{ fontFamily: "'Pacifico', cursive", color: 'oklch(0.55 0.14 10)' }}
            >
              Our Song 🎵
            </h3>
            <button
              onClick={() => setIsOpen(false)}
              className="w-6 h-6 rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform"
              style={{ background: 'oklch(0.92 0.04 290)', color: 'oklch(0.45 0.08 290)' }}
            >
              <X className="w-3 h-3" />
            </button>
          </div>
          <p
            className="text-sm leading-relaxed whitespace-pre-line"
            style={{ color: 'oklch(0.45 0.06 340)', fontFamily: "'Nunito', sans-serif" }}
          >
            {message}
          </p>
          <div className="flex justify-center mt-3 gap-1">
            {['🎵', '💕', '🎶', '💕', '🎵'].map((e, i) => (
              <span
                key={i}
                className="text-sm animate-heartbeat"
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                {e}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Now-playing indicator when song is playing */}
      {isPlaying && (
        <div
          className="animate-bounce-in px-3 py-2 flex items-center gap-2"
          style={{
            background: 'white',
            borderRadius: '1rem',
            boxShadow: '0 4px 16px oklch(0.72 0.12 10 / 0.2)',
            border: '2px solid oklch(0.88 0.09 10)',
          }}
        >
          <div className="flex items-end gap-0.5 h-4">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-1 rounded-full"
                style={{
                  background: 'oklch(0.65 0.14 10)',
                  animation: `music-bar 0.8s ease-in-out infinite alternate`,
                  animationDelay: `${i * 0.15}s`,
                  height: `${[60, 100, 70][i]}%`,
                }}
              />
            ))}
          </div>
          <span
            className="text-xs font-semibold"
            style={{ color: 'oklch(0.45 0.1 340)', fontFamily: "'Nunito', sans-serif" }}
          >
            {mainSong?.filename ?? 'Playing...'}
          </span>
        </div>
      )}

      {/* Music button */}
      <button
        onClick={handleButtonClick}
        className="w-14 h-14 rounded-full flex items-center justify-center cursor-pointer transition-all hover:scale-110 active:scale-95 animate-music-bounce"
        style={{
          background: isPlaying
            ? 'linear-gradient(135deg, oklch(0.55 0.18 145), oklch(0.50 0.20 160))'
            : 'linear-gradient(135deg, oklch(0.72 0.12 10), oklch(0.68 0.16 340))',
          boxShadow: isPlaying
            ? '0 6px 24px oklch(0.55 0.18 145 / 0.4)'
            : '0 6px 24px oklch(0.72 0.12 10 / 0.4)',
          border: '3px solid white',
        }}
        title={hasMainSong ? (isPlaying ? 'Pause music' : 'Play music') : 'Our song'}
      >
        {hasMainSong ? (
          isPlaying ? (
            <Pause className="w-6 h-6 text-white fill-white" />
          ) : (
            <Play className="w-6 h-6 text-white fill-white" />
          )
        ) : (
          <Music className="w-6 h-6 text-white" />
        )}
      </button>
    </div>
  );
}
