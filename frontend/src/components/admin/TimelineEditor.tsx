import { useState, useEffect } from 'react';
import {
  useGetAllTimelineEvents,
  useAddTimelineEvent,
  useUpdateTimelineEvent,
  useDeleteTimelineEvent,
} from '../../hooks/useQueries';
import type { TimelineEvent } from '../../hooks/useQueries';
import { Save, Trash2, Plus, Loader2, RotateCcw } from 'lucide-react';

const DEFAULT_EVENTS: TimelineEvent[] = [
  {
    date: 'The Beginning',
    description:
      'The day our paths crossed and everything changed. I knew from that very first moment that you were someone special.',
  },
  {
    date: 'Our First Date',
    description:
      "Nervous butterflies and the biggest smile I'd ever worn. Every second with you felt like magic.",
  },
  {
    date: 'First "I Love You"',
    description: 'Three little words that changed everything. My heart was so full it could burst.',
  },
  {
    date: 'Adventures Together',
    description:
      'Every trip, every laugh, every shared meal — building a treasure chest of memories with you.',
  },
  {
    date: 'Today & Always',
    description:
      "Here we are, still choosing each other every single day. And I'd choose you a million times over.",
  },
];

interface LocalEvent {
  id: number;
  date: string;
  description: string;
  isNew: boolean;
}

export default function TimelineEditor() {
  const { data: backendEvents, isLoading } = useGetAllTimelineEvents();
  const addEvent = useAddTimelineEvent();
  const updateEvent = useUpdateTimelineEvent();
  const deleteEvent = useDeleteTimelineEvent();

  const [events, setEvents] = useState<LocalEvent[]>([]);
  const [initialized, setInitialized] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!initialized) {
      if (backendEvents && backendEvents.length > 0) {
        setEvents(
          backendEvents.map((e, i) => ({
            id: i,
            date: e.date,
            description: e.description,
            isNew: false,
          }))
        );
        setInitialized(true);
      } else if (backendEvents !== undefined) {
        setEvents(
          DEFAULT_EVENTS.map((e, i) => ({
            id: i,
            date: e.date,
            description: e.description,
            isNew: false,
          }))
        );
        setInitialized(true);
      }
    }
  }, [backendEvents, initialized]);

  const handleAdd = () => {
    setEvents((prev) => [...prev, { id: Date.now(), date: '', description: '', isNew: true }]);
  };

  const handleDelete = async (index: number) => {
    const event = events[index];
    if (!event.isNew && backendEvents && index < backendEvents.length) {
      await deleteEvent.mutateAsync(BigInt(index));
    }
    setEvents((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      for (let i = 0; i < events.length; i++) {
        const e = events[i];
        const eventData: TimelineEvent = { date: e.date, description: e.description };
        if (e.isNew || !backendEvents || i >= backendEvents.length) {
          await addEvent.mutateAsync(eventData);
        } else {
          await updateEvent.mutateAsync({ id: BigInt(i), event: eventData });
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
      if (backendEvents) {
        for (let i = backendEvents.length - 1; i >= 0; i--) {
          await deleteEvent.mutateAsync(BigInt(i));
        }
      }
      for (const e of DEFAULT_EVENTS) {
        await addEvent.mutateAsync(e);
      }
      setEvents(
        DEFAULT_EVENTS.map((e, i) => ({
          id: i,
          date: e.date,
          description: e.description,
          isNew: false,
        }))
      );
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
        📅 Our Story Timeline
      </h3>
      <p className="text-sm mb-6" style={{ color: 'oklch(0.55 0.06 340)', fontFamily: "'Nunito', sans-serif" }}>
        Add, edit, or remove timeline events. Each event appears in the "Our Story" section.
      </p>

      <div className="space-y-4 mb-4">
        {events.map((event, index) => (
          <div
            key={event.id}
            className="rounded-2xl p-4"
            style={{
              background: 'oklch(0.98 0.008 15)',
              border: '2px solid oklch(0.88 0.09 10 / 0.5)',
            }}
          >
            <div className="flex items-center justify-between mb-3">
              <span
                className="text-xs font-bold"
                style={{ color: 'oklch(0.72 0.12 10)', fontFamily: "'Nunito', sans-serif" }}
              >
                Event {index + 1}
              </span>
              <button
                onClick={() => handleDelete(index)}
                className="w-7 h-7 rounded-xl flex items-center justify-center cursor-pointer transition-all hover:scale-110"
                style={{ background: 'oklch(0.95 0.04 25)', color: 'oklch(0.55 0.2 25)' }}
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
            <input
              type="text"
              value={event.date}
              onChange={(e) => {
                const next = [...events];
                next[index] = { ...next[index], date: e.target.value };
                setEvents(next);
              }}
              placeholder="Date or milestone (e.g. 'Our First Date')"
              className="w-full px-3 py-2 rounded-xl outline-none transition-all mb-2"
              style={{
                border: '2px solid oklch(0.88 0.09 10)',
                background: 'white',
                fontFamily: "'Nunito', sans-serif",
                color: 'oklch(0.25 0.04 340)',
                fontSize: '0.9rem',
                fontWeight: 700,
              }}
            />
            <textarea
              value={event.description}
              onChange={(e) => {
                const next = [...events];
                next[index] = { ...next[index], description: e.target.value };
                setEvents(next);
              }}
              placeholder="Describe this special moment..."
              rows={2}
              className="w-full px-3 py-2 rounded-xl outline-none transition-all resize-y"
              style={{
                border: '2px solid oklch(0.88 0.09 10)',
                background: 'white',
                fontFamily: "'Nunito', sans-serif",
                color: 'oklch(0.25 0.04 340)',
                fontSize: '0.85rem',
              }}
            />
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
        Add Timeline Event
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
          <RotateCcw className="w-4 h-4" />
          Reset to Defaults
        </button>
      </div>
    </div>
  );
}
