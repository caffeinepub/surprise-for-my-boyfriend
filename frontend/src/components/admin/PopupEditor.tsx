import { useState } from 'react';
import { useGetPopupMessage, useSetPopupMessage } from '../../hooks/useQueries';
import { Save, RotateCcw, Loader2 } from 'lucide-react';

const DEFAULT_POPUP =
  "Hey there, beautiful! 💕\n\nI made this little corner of the internet just for you, because you deserve to know how incredibly special you are to me.\n\nEvery single day with you is a gift. I hope this surprise makes you smile as big as you make me smile every day.\n\nI love you to the moon and back 🌙✨";

export default function PopupEditor() {
  const { data: currentMessage, isLoading } = useGetPopupMessage();
  const setPopupMessage = useSetPopupMessage();
  const [value, setValue] = useState('');
  const [saved, setSaved] = useState(false);

  const displayValue = value !== '' ? value : (currentMessage ?? '');

  const handleSave = async () => {
    await setPopupMessage.mutateAsync(displayValue);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = async () => {
    setValue(DEFAULT_POPUP);
    await setPopupMessage.mutateAsync(DEFAULT_POPUP);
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
        🎉 Welcome Popup Message
      </h3>
      <p
        className="text-sm mb-4"
        style={{ color: 'oklch(0.55 0.06 340)', fontFamily: "'Nunito', sans-serif" }}
      >
        This message appears in a popup when the page first loads. Make it extra special! 💕
      </p>

      {/* Preview */}
      <div
        className="rounded-2xl p-4 mb-4"
        style={{
          background: 'linear-gradient(135deg, oklch(0.97 0.015 15), oklch(0.95 0.02 290))',
          border: '2px solid oklch(0.88 0.09 10 / 0.5)',
        }}
      >
        <p
          className="text-xs font-bold mb-2"
          style={{ color: 'oklch(0.72 0.12 10)', fontFamily: "'Nunito', sans-serif" }}
        >
          Preview:
        </p>
        <p
          className="text-sm leading-relaxed whitespace-pre-line"
          style={{ color: 'oklch(0.45 0.06 340)', fontFamily: "'Nunito', sans-serif" }}
        >
          {displayValue || DEFAULT_POPUP}
        </p>
      </div>

      <textarea
        value={displayValue}
        onChange={(e) => setValue(e.target.value)}
        placeholder={DEFAULT_POPUP}
        rows={8}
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
          disabled={setPopupMessage.isPending}
          className="flex items-center gap-2 px-5 py-2.5 rounded-2xl text-white font-bold transition-all hover:scale-105 active:scale-95 cursor-pointer disabled:opacity-60"
          style={{
            background: saved
              ? 'linear-gradient(135deg, oklch(0.6 0.15 145), oklch(0.55 0.18 145))'
              : 'linear-gradient(135deg, oklch(0.72 0.12 10), oklch(0.68 0.16 340))',
            fontFamily: "'Nunito', sans-serif",
          }}
        >
          {setPopupMessage.isPending ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Save className="w-4 h-4" />
          )}
          {saved ? 'Saved! 💕' : 'Save Message'}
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
