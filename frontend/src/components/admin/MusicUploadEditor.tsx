import { useRef, useState } from 'react';
import { Music, Upload, X, CheckCircle, Loader2 } from 'lucide-react';
import {
  useGetMainSong,
  useSetMainSong,
  useGetPhotoSongs,
  useSetPhotoSong,
  useGetAllPhotos,
  type SongEntry,
} from '../../hooks/useQueries';

const DEFAULT_PHOTO_URLS = [
  '/assets/generated/image-1.png',
  '/assets/generated/image-2.png',
  '/assets/generated/image-3.png',
  '/assets/generated/image-4.png',
  '/assets/generated/image-5.png',
  '/assets/generated/image-6.png',
];

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function MusicUploadEditor() {
  const mainSongInputRef = useRef<HTMLInputElement>(null);
  const photoSongInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const [mainSongSaved, setMainSongSaved] = useState(false);
  const [photoSongSaved, setPhotoSongSaved] = useState<boolean[]>([false, false, false, false, false, false]);

  const { data: mainSong } = useGetMainSong();
  const { data: photoSongs } = useGetPhotoSongs();
  const { data: photos } = useGetAllPhotos();

  const setMainSong = useSetMainSong();
  const setPhotoSong = useSetPhotoSong();

  const handleMainSongUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await readFileAsDataUrl(file);
    await setMainSong.mutateAsync({ dataUrl, filename: file.name });
    setMainSongSaved(true);
    setTimeout(() => setMainSongSaved(false), 2000);
    // Reset input
    if (mainSongInputRef.current) mainSongInputRef.current.value = '';
  };

  const handleClearMainSong = async () => {
    await setMainSong.mutateAsync(null);
  };

  const handlePhotoSongUpload = async (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await readFileAsDataUrl(file);
    await setPhotoSong.mutateAsync({ index, entry: { dataUrl, filename: file.name } });
    const updated = [...photoSongSaved];
    updated[index] = true;
    setPhotoSongSaved(updated);
    setTimeout(() => {
      setPhotoSongSaved((prev) => {
        const next = [...prev];
        next[index] = false;
        return next;
      });
    }, 2000);
    // Reset input
    const ref = photoSongInputRefs.current[index];
    if (ref) ref.value = '';
  };

  const handleClearPhotoSong = async (index: number) => {
    await setPhotoSong.mutateAsync({ index, entry: null });
  };

  const cardStyle = {
    background: 'white',
    borderRadius: '1.25rem',
    border: '2px solid oklch(0.9 0.03 15)',
    boxShadow: '0 4px 16px oklch(0.72 0.12 10 / 0.08)',
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2
          className="text-2xl font-bold mb-1"
          style={{ fontFamily: "'Pacifico', cursive", color: 'oklch(0.55 0.14 10)' }}
        >
          Music 🎵
        </h2>
        <p className="text-sm" style={{ color: 'oklch(0.55 0.06 340)', fontFamily: "'Nunito', sans-serif" }}>
          Upload MP3 files for the background music and individual photos.
        </p>
      </div>

      {/* Main Background Song */}
      <div className="p-6 space-y-4" style={cardStyle}>
        <div className="flex items-center gap-3 mb-2">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
            style={{ background: 'linear-gradient(135deg, oklch(0.88 0.09 10), oklch(0.78 0.14 10))' }}
          >
            <Music className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3
              className="text-lg font-bold"
              style={{ color: 'oklch(0.35 0.08 340)', fontFamily: "'Nunito', sans-serif" }}
            >
              Main Background Song
            </h3>
            <p className="text-xs" style={{ color: 'oklch(0.6 0.04 340)' }}>
              Plays when the visitor clicks the floating music button
            </p>
          </div>
        </div>

        {mainSong ? (
          <div
            className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl"
            style={{ background: 'oklch(0.96 0.02 145)', border: '1.5px solid oklch(0.85 0.08 145)' }}
          >
            <div className="flex items-center gap-2 min-w-0">
              <Music className="w-4 h-4 shrink-0" style={{ color: 'oklch(0.5 0.14 145)' }} />
              <span
                className="text-sm font-semibold truncate"
                style={{ color: 'oklch(0.35 0.1 145)', fontFamily: "'Nunito', sans-serif" }}
              >
                {mainSong.filename}
              </span>
            </div>
            <button
              onClick={handleClearMainSong}
              disabled={setMainSong.isPending}
              className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform"
              style={{ background: 'oklch(0.88 0.08 10)', color: 'oklch(0.45 0.12 10)' }}
              title="Remove song"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <p className="text-sm italic" style={{ color: 'oklch(0.65 0.04 340)' }}>
            No background song uploaded yet.
          </p>
        )}

        <div className="flex items-center gap-3">
          <input
            ref={mainSongInputRef}
            type="file"
            accept="audio/mpeg,audio/mp3,.mp3"
            className="hidden"
            onChange={handleMainSongUpload}
          />
          <button
            onClick={() => mainSongInputRef.current?.click()}
            disabled={setMainSong.isPending}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer transition-all hover:scale-105 active:scale-95"
            style={{
              background: 'linear-gradient(135deg, oklch(0.72 0.12 10), oklch(0.68 0.16 340))',
              color: 'white',
              boxShadow: '0 3px 10px oklch(0.72 0.12 10 / 0.3)',
            }}
          >
            {setMainSong.isPending ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Upload className="w-4 h-4" />
            )}
            {mainSong ? 'Replace Song' : 'Upload MP3'}
          </button>

          {mainSongSaved && (
            <div className="flex items-center gap-1.5" style={{ color: 'oklch(0.5 0.14 145)' }}>
              <CheckCircle className="w-4 h-4" />
              <span className="text-sm font-semibold" style={{ fontFamily: "'Nunito', sans-serif" }}>Saved!</span>
            </div>
          )}
        </div>
      </div>

      {/* Per-Photo Songs */}
      <div className="p-6 space-y-5" style={cardStyle}>
        <div className="flex items-center gap-3 mb-2">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
            style={{ background: 'linear-gradient(135deg, oklch(0.82 0.1 290), oklch(0.72 0.14 290))' }}
          >
            <Music className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3
              className="text-lg font-bold"
              style={{ color: 'oklch(0.35 0.08 340)', fontFamily: "'Nunito', sans-serif" }}
            >
              Per-Photo Songs
            </h3>
            <p className="text-xs" style={{ color: 'oklch(0.6 0.04 340)' }}>
              Each song auto-plays when the visitor opens that photo
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {Array.from({ length: 6 }).map((_, index) => {
            const photo = photos?.[index];
            const photoUrl = photo?.url || DEFAULT_PHOTO_URLS[index];
            const photoCaption = photo?.caption || `Photo ${index + 1}`;
            const songEntry: SongEntry | null = photoSongs?.[index] ?? null;

            return (
              <div
                key={index}
                className="p-4 rounded-xl space-y-3"
                style={{
                  background: 'oklch(0.98 0.01 15)',
                  border: '1.5px solid oklch(0.92 0.03 15)',
                }}
              >
                {/* Photo thumbnail + caption */}
                <div className="flex items-center gap-3">
                  <div
                    className="w-14 h-14 rounded-xl overflow-hidden shrink-0"
                    style={{ border: '2px solid oklch(0.88 0.09 10 / 0.5)' }}
                  >
                    <img
                      src={photoUrl}
                      alt={photoCaption}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p
                      className="text-sm font-bold truncate"
                      style={{ color: 'oklch(0.35 0.08 340)', fontFamily: "'Nunito', sans-serif" }}
                    >
                      Photo {index + 1}
                    </p>
                    <p
                      className="text-xs truncate"
                      style={{ color: 'oklch(0.6 0.04 340)' }}
                    >
                      {photoCaption}
                    </p>
                  </div>
                </div>

                {/* Current song */}
                {songEntry ? (
                  <div
                    className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg"
                    style={{ background: 'oklch(0.96 0.02 145)', border: '1.5px solid oklch(0.85 0.08 145)' }}
                  >
                    <div className="flex items-center gap-1.5 min-w-0">
                      <Music className="w-3.5 h-3.5 shrink-0" style={{ color: 'oklch(0.5 0.14 145)' }} />
                      <span
                        className="text-xs font-semibold truncate"
                        style={{ color: 'oklch(0.35 0.1 145)', fontFamily: "'Nunito', sans-serif" }}
                      >
                        {songEntry.filename}
                      </span>
                    </div>
                    <button
                      onClick={() => handleClearPhotoSong(index)}
                      disabled={setPhotoSong.isPending}
                      className="shrink-0 w-6 h-6 rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform"
                      style={{ background: 'oklch(0.88 0.08 10)', color: 'oklch(0.45 0.12 10)' }}
                      title="Remove song"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ) : (
                  <p className="text-xs italic" style={{ color: 'oklch(0.7 0.03 340)' }}>
                    No song assigned
                  </p>
                )}

                {/* Upload button */}
                <div className="flex items-center gap-2">
                  <input
                    ref={(el) => { photoSongInputRefs.current[index] = el; }}
                    type="file"
                    accept="audio/mpeg,audio/mp3,.mp3"
                    className="hidden"
                    onChange={(e) => handlePhotoSongUpload(index, e)}
                  />
                  <button
                    onClick={() => photoSongInputRefs.current[index]?.click()}
                    disabled={setPhotoSong.isPending}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all hover:scale-105 active:scale-95"
                    style={{
                      background: 'linear-gradient(135deg, oklch(0.82 0.1 290), oklch(0.72 0.14 290))',
                      color: 'white',
                      boxShadow: '0 2px 8px oklch(0.72 0.14 290 / 0.3)',
                    }}
                  >
                    {setPhotoSong.isPending ? (
                      <Loader2 className="w-3 h-3 animate-spin" />
                    ) : (
                      <Upload className="w-3 h-3" />
                    )}
                    {songEntry ? 'Replace' : 'Upload MP3'}
                  </button>

                  {photoSongSaved[index] && (
                    <div className="flex items-center gap-1" style={{ color: 'oklch(0.5 0.14 145)' }}>
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span className="text-xs font-semibold" style={{ fontFamily: "'Nunito', sans-serif" }}>Saved!</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
