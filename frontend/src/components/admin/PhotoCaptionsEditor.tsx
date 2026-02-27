import { useState, useEffect, useRef } from 'react';
import { useGetAllPhotos, useUpdatePhoto } from '../../hooks/useQueries';
import { Save, Loader2, Upload, ImageIcon } from 'lucide-react';

const SLOT_COUNT = 6;

const DEFAULT_CAPTIONS = [
  'Together Forever 💕',
  'Sweet Moments 🌟',
  'My Favorite Person 😊',
  'Always By My Side 🌙',
  'You & Me 💖',
  'Every Moment With You ✨',
];

const DEFAULT_URLS = [
  '/assets/generated/image-1.png',
  '/assets/generated/image-2.png',
  '/assets/generated/image-3.png',
  '/assets/generated/image-4.png',
  '/assets/generated/image-5.png',
  '/assets/generated/image-6.png',
];

function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function PhotoCaptionsEditor() {
  const { data: backendPhotos, isLoading } = useGetAllPhotos();
  const updatePhoto = useUpdatePhoto();

  const [captions, setCaptions] = useState<string[]>(DEFAULT_CAPTIONS);
  const [urls, setUrls] = useState<string[]>(DEFAULT_URLS);
  const [saved, setSaved] = useState(false);
  const [initialized, setInitialized] = useState(false);

  // One ref per slot for the hidden file inputs
  const fileInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (backendPhotos && !initialized) {
      setInitialized(true);
      if (backendPhotos.length > 0) {
        const newCaptions = Array.from({ length: SLOT_COUNT }, (_, i) =>
          backendPhotos[i]?.caption || DEFAULT_CAPTIONS[i]
        );
        const newUrls = Array.from({ length: SLOT_COUNT }, (_, i) =>
          backendPhotos[i]?.url || DEFAULT_URLS[i]
        );
        setCaptions(newCaptions);
        setUrls(newUrls);
      }
    }
  }, [backendPhotos, initialized]);

  const handleFileChange = async (index: number, file: File | null) => {
    if (!file) return;
    try {
      const base64 = await readFileAsBase64(file);
      setUrls((prev) => {
        const next = [...prev];
        next[index] = base64;
        return next;
      });
    } catch {
      // ignore read errors
    }
  };

  const handleSave = async () => {
    for (let i = 0; i < SLOT_COUNT; i++) {
      await updatePhoto.mutateAsync({
        id: BigInt(i),
        photo: {
          url: urls[i] || DEFAULT_URLS[i],
          caption: captions[i] || DEFAULT_CAPTIONS[i],
        },
      });
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const isPending = updatePhoto.isPending;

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
        className="text-xl mb-2"
        style={{ fontFamily: "'Pacifico', cursive", color: 'oklch(0.55 0.14 10)' }}
      >
        📸 Photo Gallery
      </h3>
      <p className="text-sm mb-6" style={{ color: 'oklch(0.55 0.06 340)', fontFamily: "'Nunito', sans-serif" }}>
        Upload photos and edit captions for each gallery slot.
      </p>

      <div className="space-y-5">
        {Array.from({ length: SLOT_COUNT }, (_, index) => (
          <div
            key={index}
            className="flex items-start gap-4 p-3 rounded-2xl"
            style={{ background: 'oklch(0.98 0.008 15)', border: '2px solid oklch(0.92 0.06 10)' }}
          >
            {/* Thumbnail + upload button */}
            <div className="shrink-0 flex flex-col items-center gap-2">
              <div
                className="w-20 h-16 rounded-xl overflow-hidden flex items-center justify-center"
                style={{ border: '2px solid oklch(0.88 0.09 10)', background: 'oklch(0.94 0.03 10)' }}
              >
                {urls[index] ? (
                  <img
                    src={urls[index]}
                    alt={`Photo ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <ImageIcon className="w-6 h-6" style={{ color: 'oklch(0.72 0.08 10)' }} />
                )}
              </div>

              {/* Hidden file input */}
              <input
                ref={(el) => { fileInputRefs.current[index] = el; }}
                type="file"
                accept="image/jpeg,image/png,image/gif,image/webp"
                className="hidden"
                onChange={(e) => handleFileChange(index, e.target.files?.[0] ?? null)}
              />

              <button
                type="button"
                onClick={() => fileInputRefs.current[index]?.click()}
                className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-bold transition-all hover:scale-105 active:scale-95 cursor-pointer"
                style={{
                  background: 'linear-gradient(135deg, oklch(0.72 0.12 10), oklch(0.68 0.16 340))',
                  color: 'white',
                  fontFamily: "'Nunito', sans-serif",
                }}
              >
                <Upload className="w-3 h-3" />
                Upload
              </button>
            </div>

            {/* Caption input */}
            <div className="flex-1">
              <label
                className="block text-xs font-bold mb-1"
                style={{ color: 'oklch(0.55 0.06 340)', fontFamily: "'Nunito', sans-serif" }}
              >
                Photo {index + 1} Caption
              </label>
              <input
                type="text"
                value={captions[index] || ''}
                onChange={(e) => {
                  const next = [...captions];
                  next[index] = e.target.value;
                  setCaptions(next);
                }}
                placeholder={DEFAULT_CAPTIONS[index]}
                className="w-full px-3 py-2 rounded-xl outline-none transition-all"
                style={{
                  border: '2px solid oklch(0.88 0.09 10)',
                  background: 'white',
                  fontFamily: "'Nunito', sans-serif",
                  color: 'oklch(0.25 0.04 340)',
                  fontSize: '0.9rem',
                }}
              />
              {urls[index]?.startsWith('data:') && (
                <p
                  className="text-xs mt-1"
                  style={{ color: 'oklch(0.55 0.14 145)', fontFamily: "'Nunito', sans-serif" }}
                >
                  ✓ Custom photo selected
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <button
          onClick={handleSave}
          disabled={isPending}
          className="flex items-center gap-2 px-5 py-2.5 rounded-2xl text-white font-bold transition-all hover:scale-105 active:scale-95 cursor-pointer disabled:opacity-60"
          style={{
            background: saved
              ? 'linear-gradient(135deg, oklch(0.6 0.15 145), oklch(0.55 0.18 145))'
              : 'linear-gradient(135deg, oklch(0.72 0.12 10), oklch(0.68 0.16 340))',
            fontFamily: "'Nunito', sans-serif",
          }}
        >
          {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          {saved ? 'Saved! 💕' : 'Save All Photos'}
        </button>
      </div>
    </div>
  );
}
