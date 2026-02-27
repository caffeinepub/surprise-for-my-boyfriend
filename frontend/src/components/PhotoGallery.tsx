import { useState } from 'react';
import { useGetAllPhotos } from '../hooks/useQueries';
import PhotoLightbox from './PhotoLightbox';

const DEFAULT_PHOTOS = [
  { url: '/assets/generated/image-1.png', caption: 'Together Forever 💕' },
  { url: '/assets/generated/image-2.png', caption: 'Sweet Moments 🌟' },
  { url: '/assets/generated/image-3.png', caption: 'My Favorite Person 😊' },
  { url: '/assets/generated/image-4.png', caption: 'Always By My Side 🌙' },
  { url: '/assets/generated/image-5.png', caption: 'You & Me 💖' },
  { url: '/assets/generated/image-6.png', caption: 'Every Moment With You ✨' },
];

interface PhotoItem {
  url: string;
  caption: string;
}

interface SelectedPhoto {
  photo: PhotoItem;
  index: number;
}

export default function PhotoGallery() {
  const [selected, setSelected] = useState<SelectedPhoto | null>(null);
  const { data: backendPhotos } = useGetAllPhotos();

  const photos: PhotoItem[] =
    backendPhotos && backendPhotos.length > 0
      ? backendPhotos.map((p, i) => ({
          url: p.url || DEFAULT_PHOTOS[i % DEFAULT_PHOTOS.length].url,
          caption: p.caption || DEFAULT_PHOTOS[i % DEFAULT_PHOTOS.length].caption,
        }))
      : DEFAULT_PHOTOS;

  return (
    <section
      className="relative py-20 px-4"
      style={{
        background: 'linear-gradient(180deg, oklch(0.96 0.02 290) 0%, oklch(0.97 0.015 15) 100%)',
      }}
    >
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2
            className="text-4xl sm:text-5xl mb-4"
            style={{ fontFamily: "'Pacifico', cursive", color: 'oklch(0.55 0.14 10)' }}
          >
            Our Memories 📸
          </h2>
          <p style={{ color: 'oklch(0.55 0.06 340)', fontFamily: "'Nunito', sans-serif" }}>
            Every picture tells our story 💕
          </p>
          <div className="flex justify-center mt-3 gap-2">
            {['💕', '✨', '💕'].map((e, i) => (
              <span key={i} className="text-xl animate-heartbeat" style={{ animationDelay: `${i * 0.3}s` }}>{e}</span>
            ))}
          </div>
        </div>

        {/* Photo grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((photo, index) => (
            <div
              key={index}
              className="photo-card group relative cursor-pointer rounded-2xl overflow-hidden"
              style={{
                boxShadow: '0 8px 24px oklch(0.72 0.12 10 / 0.15)',
                border: '3px solid oklch(0.88 0.09 10 / 0.5)',
                animation: 'fade-in-up 0.6s ease-out forwards',
                animationDelay: `${index * 0.1}s`,
                opacity: 0,
              }}
              onClick={() => setSelected({ photo, index })}
            >
              <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
                <img
                  src={photo.url}
                  alt={photo.caption}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Heart overlay */}
                <div
                  className="photo-overlay absolute inset-0 flex items-center justify-center"
                  style={{ background: 'oklch(0.72 0.12 10 / 0.5)' }}
                >
                  <span className="text-5xl animate-heartbeat">💕</span>
                </div>
              </div>
              {/* Caption */}
              <div
                className="px-4 py-3"
                style={{ background: 'white' }}
              >
                <p
                  className="text-sm font-semibold text-center"
                  style={{ color: 'oklch(0.45 0.08 340)', fontFamily: "'Nunito', sans-serif" }}
                >
                  {photo.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selected && (
        <PhotoLightbox
          photo={selected.photo}
          photoIndex={selected.index}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  );
}
