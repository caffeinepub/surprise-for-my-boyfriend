import { useState } from 'react';
import { useGetSongDedication, useSetSongDedication } from '../../hooks/useQueries';
import { Save, RotateCcw, Loader2, Music } from 'lucide-react';

const DEFAULT_SONG =
  "Every love song reminds me of you 🎵\n\nWhenever I hear music, I think of all the moments we've shared together. You are my favorite song on repeat. 💕";

export default function SongEditor() {
  const { data: currentSong, isLoading } = useGetSongDedication();
  const setSongDedication = useSetSongDedication();
  const [value, setValue] = useState('');
  const [saved, setSaved] = useState(false);

  const displayValue = value !== '' ? value : (currentSong ?? '');

  const handleSave = async () => {
    await setSongDedication.mutateAsync(displayValue);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = async () => {
    setValue(DEFAULT_SONG);
    await setSongDedication.mutateAsync(DEFAULT_SONG);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  if (isLoading) {
    return (
      <div className="admin-section flex items-center justify-center py-8">
        <Loader2 className="w-6 h-6 animate-spin" style={{ color: 'oklch(0.72 0.12 10)' }} />
      </div>
    );
  }

  return (
    <div className="admin-section">
      <h3
        className="text-xl mb-4"
        style={{ fontFamily: "'Pacifico', cursive", color: 'oklch(0.55 0.14 10)' }}
      >
        🎵 Our Song Dedication
      </h3>
      <p
        className="text-sm mb-4"
        style={{ color: 'oklch(0.55 0.06 340)', fontFamily: "'Nunito', sans-serif" }}
      >
        This message appears when the floating music button is clicked. Write something about your
        special song! 🎶
      </p>

      {/* Preview card */}
      <div
        className="rounded-2xl p-4 mb-4 flex items-start gap-3"
        style={{
          background: 'linear-gradient(135deg, oklch(0.97 0.015 15), oklch(0.95 0.02 290))',
          border: '2px solid oklch(0.88 0.09 10 / 0.5)',
        }}
      >
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
          style={{
            background: 'linear-gradient(135deg, oklch(0.72 0.12 10), oklch(0.68 0.16 340))',
          }}
        >
          <Music className="w-5 h-5 text-white" />
        </div>
        <div>
          <p
            className="text-xs font-bold mb-1"
            style={{ color: 'oklch(0.72 0.12 10)', fontFamily: "'Nunito', sans-serif" }}
          >
            Our Song 🎵 — Preview:
          </p>
          <p
            className="text-sm leading-relaxed whitespace-pre-line"
            style={{ color: 'oklch(0.45 0.06 340)', fontFamily: "'Nunito', sans-serif" }}
          >
            {displayValue || DEFAULT_SONG}
          </p>
        </div>
      </div>

      <textarea
        value={displayValue}
        onChange={(e) => setValue(e.target.value)}
        placeholder={DEFAULT_SONG}
        rows={5}
        className="w-full px-4 py-3 rounded-2xl outline-none transition-all mb-4 resize-y"
        style={{
          border: '2px solid oklch(0.88 0.09 10)',
          background: 'oklch(0.98 0.008 15)',
          fontFamily: "'Nunito', sans-serif",
          color: 'oklch(0.25 0.04 340)',
          lineHeight: '1.7',
        }}
      />

      <div className="flex gap-3">
        <button
          onClick={handleSave}
          disabled={setSongDedication.isPending}
          className="flex items-center gap-2 px-5 py-2.5 rounded-2xl text-white font-bold transition-all hover:scale-105 active:scale-95 cursor-pointer disabled:opacity-60"
          style={{
            background: saved
              ? 'linear-gradient(135deg, oklch(0.6 0.15 145), oklch(0.55 0.18 145))'
              : 'linear-gradient(135deg, oklch(0.72 0.12 10), oklch(0.68 0.16 340))',
            fontFamily: "'Nunito', sans-serif",
          }}
        >
          {setSongDedication.isPending ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Save className="w-4 h-4" />
          )}
          {saved ? 'Saved! 💕' : 'Save Dedication'}
        </button>
        <button
          onClick={handleReset}
          className="flex items-center gap-2 px-5 py-2.5 rounded-2xl font-bold transition-all hover:scale-105 active:scale-95 cursor-pointer"
          style={{
            background: 'oklch(0.92 0.04 290)',
            color: 'oklch(0.35 0.06 290)',
            fontFamily: "'Nunito', sans-serif",
          }}
        >
          <RotateCcw className="w-4 h-4" />
          Reset
        </button>
      </div>
    </div>
  );
}
