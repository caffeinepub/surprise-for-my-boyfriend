import { useState } from 'react';
import { useGetLoveLetter, useSetLoveLetter } from '../../hooks/useQueries';
import { Save, RotateCcw, Loader2 } from 'lucide-react';

const DEFAULT_LETTER = `My Dearest Love,

Every morning I wake up grateful that you exist in this world — and even more grateful that you chose to be in mine. You have this incredible way of making ordinary moments feel extraordinary.

I love the way your eyes light up when you talk about the things you're passionate about. I love how you laugh — it's the most beautiful sound I've ever heard. I love your kindness, your strength, and the way you make everyone around you feel seen and valued.

With you, I've discovered what it truly means to feel at home. Not a place, but a feeling — warm, safe, and full of joy. You are my home.

I could write a thousand letters and still not capture how deeply I feel for you. But I hope this little surprise shows you just a glimpse of how much you mean to me.

You are my sunshine on cloudy days, my calm in every storm, and my greatest adventure.

I love you more than all the stars in the sky 🌟

Forever and always yours,
With all my heart 💕`;

export default function LetterEditor() {
  const { data: currentLetter, isLoading } = useGetLoveLetter();
  const setLoveLetter = useSetLoveLetter();
  const [value, setValue] = useState('');
  const [saved, setSaved] = useState(false);

  const displayValue = value !== '' ? value : (currentLetter ?? '');

  const handleSave = async () => {
    await setLoveLetter.mutateAsync(displayValue);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = async () => {
    setValue(DEFAULT_LETTER);
    await setLoveLetter.mutateAsync(DEFAULT_LETTER);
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
        📝 Love Letter
      </h3>
      <p className="text-sm mb-4" style={{ color: 'oklch(0.55 0.06 340)', fontFamily: "'Nunito', sans-serif" }}>
        Write your heartfelt letter here. It will appear on the main page styled as stationery.
      </p>
      <textarea
        value={displayValue}
        onChange={(e) => setValue(e.target.value)}
        placeholder={DEFAULT_LETTER}
        rows={12}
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
          disabled={setLoveLetter.isPending}
          className="flex items-center gap-2 px-5 py-2.5 rounded-2xl text-white font-bold transition-all hover:scale-105 active:scale-95 cursor-pointer disabled:opacity-60"
          style={{
            background: saved
              ? 'linear-gradient(135deg, oklch(0.6 0.15 145), oklch(0.55 0.18 145))'
              : 'linear-gradient(135deg, oklch(0.72 0.12 10), oklch(0.68 0.16 340))',
            fontFamily: "'Nunito', sans-serif",
          }}
        >
          {setLoveLetter.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          {saved ? 'Saved! 💕' : 'Save Letter'}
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
