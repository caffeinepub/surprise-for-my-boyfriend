import { useState, useEffect } from 'react';
import { useGetAllReasons, useAddReason, useUpdateReason, useDeleteReason } from '../../hooks/useQueries';
import type { Reason } from '../../hooks/useQueries';
import { Save, Trash2, Plus, Loader2 } from 'lucide-react';

const DEFAULT_REASONS: Reason[] = [
  { text: 'Your smile lights up every room you walk into ✨', imageUrl: '' },
  { text: 'The way you laugh makes everything better 😄', imageUrl: '' },
  { text: 'Your kindness and compassion for others 💝', imageUrl: '' },
  { text: 'How you make me feel safe and loved every day 🏡', imageUrl: '' },
  { text: 'Your incredible strength and resilience 💪', imageUrl: '' },
  { text: 'The way you love with your whole heart 💖', imageUrl: '' },
];

interface LocalReason {
  id: number;
  text: string;
  isNew: boolean;
}

export default function ReasonsEditor() {
  const { data: backendReasons, isLoading } = useGetAllReasons();
  const addReason = useAddReason();
  const updateReason = useUpdateReason();
  const deleteReason = useDeleteReason();
  const [reasons, setReasons] = useState<LocalReason[]>([]);
  const [initialized, setInitialized] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!initialized) {
      if (backendReasons && backendReasons.length > 0) {
        setReasons(backendReasons.map((r, i) => ({ id: i, text: r.text, isNew: false })));
        setInitialized(true);
      } else if (backendReasons !== undefined) {
        setReasons(DEFAULT_REASONS.map((r, i) => ({ id: i, text: r.text, isNew: false })));
        setInitialized(true);
      }
    }
  }, [backendReasons, initialized]);

  const handleAdd = () => {
    setReasons((prev) => [...prev, { id: Date.now(), text: '', isNew: true }]);
  };

  const handleDelete = async (index: number) => {
    const reason = reasons[index];
    if (!reason.isNew && backendReasons && index < backendReasons.length) {
      await deleteReason.mutateAsync(BigInt(index));
    }
    setReasons((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      for (let i = 0; i < reasons.length; i++) {
        const r = reasons[i];
        const reasonData: Reason = { text: r.text, imageUrl: '' };
        if (r.isNew || !backendReasons || i >= backendReasons.length) {
          await addReason.mutateAsync(reasonData);
        } else {
          await updateReason.mutateAsync({ id: BigInt(i), reason: reasonData });
        }
      }
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    setSaving(true);
    try {
      if (backendReasons) {
        for (let i = backendReasons.length - 1; i >= 0; i--) {
          await deleteReason.mutateAsync(BigInt(i));
        }
      }
      for (const r of DEFAULT_REASONS) {
        await addReason.mutateAsync(r);
      }
      setReasons(DEFAULT_REASONS.map((r, i) => ({ id: i, text: r.text, isNew: false })));
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } finally {
      setSaving(false);
    }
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
        💕 Reasons I Love You
      </h3>
      <p className="text-sm mb-6" style={{ color: 'oklch(0.55 0.06 340)', fontFamily: "'Nunito', sans-serif" }}>
        Add, edit, or remove reasons. Each reason appears on a flip card.
      </p>

      <div className="space-y-3 mb-4">
        {reasons.map((reason, index) => (
          <div key={reason.id} className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
              style={{
                background: 'oklch(0.88 0.09 10)',
                color: 'oklch(0.45 0.12 10)',
                fontFamily: "'Nunito', sans-serif",
              }}
            >
              {index + 1}
            </div>
            <input
              type="text"
              value={reason.text}
              onChange={(e) => {
                const next = [...reasons];
                next[index] = { ...next[index], text: e.target.value };
                setReasons(next);
              }}
              placeholder="Enter a reason you love them..."
              className="flex-1 px-3 py-2 rounded-xl outline-none transition-all"
              style={{
                border: '2px solid oklch(0.88 0.09 10)',
                background: 'oklch(0.98 0.008 15)',
                fontFamily: "'Nunito', sans-serif",
                color: 'oklch(0.25 0.04 340)',
                fontSize: '0.9rem',
              }}
            />
            <button
              onClick={() => handleDelete(index)}
              className="w-8 h-8 rounded-xl flex items-center justify-center cursor-pointer transition-all hover:scale-110"
              style={{ background: 'oklch(0.95 0.04 25)', color: 'oklch(0.55 0.2 25)' }}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      <button
        onClick={handleAdd}
        className="flex items-center gap-2 px-4 py-2 rounded-2xl font-bold text-sm mb-6 transition-all hover:scale-105 cursor-pointer"
        style={{
          background: 'oklch(0.92 0.04 290)',
          color: 'oklch(0.35 0.06 290)',
          fontFamily: "'Nunito', sans-serif",
          border: '2px dashed oklch(0.78 0.08 290)',
        }}
      >
        <Plus className="w-4 h-4" />
        Add Another Reason
      </button>

      <div className="flex gap-3">
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 px-5 py-2.5 rounded-2xl text-white font-bold transition-all hover:scale-105 active:scale-95 cursor-pointer disabled:opacity-60"
          style={{
            background: saved
              ? 'linear-gradient(135deg, oklch(0.6 0.15 145), oklch(0.55 0.18 145))'
              : 'linear-gradient(135deg, oklch(0.72 0.12 10), oklch(0.68 0.16 340))',
            fontFamily: "'Nunito', sans-serif",
          }}
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          {saved ? 'Saved! 💕' : 'Save All'}
        </button>
        <button
          onClick={handleReset}
          disabled={saving}
          className="flex items-center gap-2 px-5 py-2.5 rounded-2xl font-bold transition-all hover:scale-105 active:scale-95 cursor-pointer disabled:opacity-60"
          style={{
            background: 'oklch(0.92 0.04 290)',
            color: 'oklch(0.35 0.06 290)',
            fontFamily: "'Nunito', sans-serif",
          }}
        >
          Reset to Defaults
        </button>
      </div>
    </div>
  );
}
