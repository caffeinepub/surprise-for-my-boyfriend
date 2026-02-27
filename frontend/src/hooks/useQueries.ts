import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Photo } from '../backend';

// ===== LOCAL TYPES (no longer in backend) =====
export interface Reason {
  text: string;
  imageUrl: string;
}

export interface TimelineEvent {
  date: string;
  description: string;
  photo?: string;
}

// ===== localStorage helpers =====
function lsGet<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function lsSet<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

// ===== HERO MESSAGE =====
const DEFAULT_HERO = 'You Are My Everything 💕';

export function useGetHeroMessage() {
  return useQuery<string>({
    queryKey: ['heroMessage'],
    queryFn: () => lsGet('heroMessage', DEFAULT_HERO),
  });
}

export function useSetHeroMessage() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (message: string) => {
      lsSet('heroMessage', message);
      return message;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['heroMessage'] }),
  });
}

// ===== LOVE LETTER =====
const DEFAULT_LOVE_LETTER =
  "My Dearest Love,\n\nEvery single day I wake up grateful that you're in my life. You make the ordinary feel extraordinary, and the world is so much brighter with you in it.\n\nYou are my best friend, my greatest adventure, and my favorite person. I love you more than words could ever express.\n\nForever yours 💕";

export function useGetLoveLetter() {
  return useQuery<string>({
    queryKey: ['loveLetter'],
    queryFn: () => lsGet('loveLetter', DEFAULT_LOVE_LETTER),
  });
}

export function useSetLoveLetter() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (letter: string) => {
      lsSet('loveLetter', letter);
      return letter;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['loveLetter'] }),
  });
}

// ===== POPUP MESSAGE =====
const DEFAULT_POPUP =
  "Hey there, beautiful! 💕\n\nI made this little corner of the internet just for you, because you deserve to know how incredibly special you are to me.\n\nEvery single day with you is a gift. I hope this surprise makes you smile as big as you make me smile every day.\n\nI love you to the moon and back 🌙✨";

export function useGetPopupMessage() {
  return useQuery<string>({
    queryKey: ['popupMessage'],
    queryFn: () => lsGet('popupMessage', DEFAULT_POPUP),
  });
}

export function useSetPopupMessage() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (message: string) => {
      lsSet('popupMessage', message);
      return message;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['popupMessage'] }),
  });
}

// ===== SONG DEDICATION =====
const DEFAULT_SONG =
  "Every love song reminds me of you 🎵\n\nWhenever I hear music, I think of all the moments we've shared together. You are my favorite song on repeat. 💕";

export function useGetSongDedication() {
  return useQuery<string>({
    queryKey: ['songDedication'],
    queryFn: () => lsGet('songDedication', DEFAULT_SONG),
  });
}

export function useSetSongDedication() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (song: string) => {
      lsSet('songDedication', song);
      return song;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['songDedication'] }),
  });
}

// ===== PHOTOS =====
// localPhotos in localStorage takes priority over backend defaults.
// This ensures user-uploaded photos (including base64) are always shown.

const DEFAULT_PHOTOS: Photo[] = [
  { url: '/assets/generated/image-1.png', caption: 'Together Forever 💕' },
  { url: '/assets/generated/image-2.png', caption: 'Sweet Moments 🌟' },
  { url: '/assets/generated/image-3.png', caption: 'My Favorite Person 😊' },
  { url: '/assets/generated/image-4.png', caption: 'Always By My Side 🌙' },
  { url: '/assets/generated/image-5.png', caption: 'You & Me 💖' },
  { url: '/assets/generated/image-6.png', caption: 'Every Moment With You ✨' },
];

export function useGetAllPhotos() {
  const { actor, isFetching } = useActor();
  return useQuery<Photo[]>({
    queryKey: ['photos'],
    queryFn: async () => {
      // If user has saved photos locally, always prefer those
      const localPhotos = lsGet<Photo[] | null>('localPhotos', null);
      if (localPhotos && localPhotos.length > 0) {
        return localPhotos;
      }
      // Otherwise fall back to backend data or built-in defaults
      if (!actor) return DEFAULT_PHOTOS;
      try {
        const backendPhotos = await actor.getPhotos();
        if (backendPhotos && backendPhotos.length > 0) {
          return backendPhotos;
        }
      } catch {
        // ignore backend errors, use defaults
      }
      return DEFAULT_PHOTOS;
    },
    enabled: !isFetching,
  });
}

export function useAddPhoto() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (photo: Photo) => {
      const existing = lsGet<Photo[]>('localPhotos', []);
      lsSet('localPhotos', [...existing, photo]);
      return photo;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['photos'] }),
  });
}

export function useUpdatePhoto() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, photo }: { id: bigint; photo: Photo }) => {
      // Start from current local photos or defaults so we always have 6 slots
      const existing = lsGet<Photo[]>('localPhotos', [...DEFAULT_PHOTOS]);
      const idx = Number(id);
      // Pad array if needed
      while (existing.length <= idx) {
        existing.push(DEFAULT_PHOTOS[existing.length] ?? { url: '', caption: '' });
      }
      existing[idx] = photo;
      lsSet('localPhotos', existing);
      return photo;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['photos'] }),
  });
}

export function useDeletePhoto() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      const existing = lsGet<Photo[]>('localPhotos', [...DEFAULT_PHOTOS]);
      lsSet('localPhotos', existing.filter((_, i) => i !== Number(id)));
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['photos'] }),
  });
}

// ===== REASONS (localStorage) =====
const DEFAULT_REASONS: Reason[] = [
  { text: 'Your smile lights up every room you walk into ✨', imageUrl: '' },
  { text: 'The way you laugh makes everything better 😄', imageUrl: '' },
  { text: 'Your kindness and compassion for others 💝', imageUrl: '' },
  { text: 'How you make me feel safe and loved every day 🏡', imageUrl: '' },
  { text: 'Your incredible strength and resilience 💪', imageUrl: '' },
  { text: 'The way you love with your whole heart 💖', imageUrl: '' },
];

export function useGetAllReasons() {
  return useQuery<Reason[]>({
    queryKey: ['reasons'],
    queryFn: () => lsGet<Reason[]>('reasons', DEFAULT_REASONS),
  });
}

export function useAddReason() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (reason: Reason) => {
      const existing = lsGet<Reason[]>('reasons', DEFAULT_REASONS);
      lsSet('reasons', [...existing, reason]);
      return reason;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['reasons'] }),
  });
}

export function useUpdateReason() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, reason }: { id: bigint; reason: Reason }) => {
      const existing = lsGet<Reason[]>('reasons', DEFAULT_REASONS);
      const idx = Number(id);
      if (idx < existing.length) {
        existing[idx] = reason;
        lsSet('reasons', existing);
      }
      return reason;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['reasons'] }),
  });
}

export function useDeleteReason() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      const existing = lsGet<Reason[]>('reasons', DEFAULT_REASONS);
      lsSet('reasons', existing.filter((_, i) => i !== Number(id)));
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['reasons'] }),
  });
}

// ===== TIMELINE EVENTS (localStorage) =====
const DEFAULT_TIMELINE: TimelineEvent[] = [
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

export function useGetAllTimelineEvents() {
  return useQuery<TimelineEvent[]>({
    queryKey: ['timelineEvents'],
    queryFn: () => lsGet<TimelineEvent[]>('timelineEvents', DEFAULT_TIMELINE),
  });
}

export function useAddTimelineEvent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (event: TimelineEvent) => {
      const existing = lsGet<TimelineEvent[]>('timelineEvents', DEFAULT_TIMELINE);
      lsSet('timelineEvents', [...existing, event]);
      return event;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['timelineEvents'] }),
  });
}

export function useUpdateTimelineEvent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, event }: { id: bigint; event: TimelineEvent }) => {
      const existing = lsGet<TimelineEvent[]>('timelineEvents', DEFAULT_TIMELINE);
      const idx = Number(id);
      if (idx < existing.length) {
        existing[idx] = event;
        lsSet('timelineEvents', existing);
      }
      return event;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['timelineEvents'] }),
  });
}

export function useDeleteTimelineEvent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      const existing = lsGet<TimelineEvent[]>('timelineEvents', DEFAULT_TIMELINE);
      lsSet('timelineEvents', existing.filter((_, i) => i !== Number(id)));
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['timelineEvents'] }),
  });
}

// ===== MAIN BACKGROUND SONG (localStorage) =====

export interface SongEntry {
  dataUrl: string;
  filename: string;
}

export function useGetMainSong() {
  return useQuery<SongEntry | null>({
    queryKey: ['mainSong'],
    queryFn: () => lsGet<SongEntry | null>('mainSong', null),
  });
}

export function useSetMainSong() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (entry: SongEntry | null) => {
      if (entry === null) {
        localStorage.removeItem('mainSong');
      } else {
        lsSet('mainSong', entry);
      }
      return entry;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['mainSong'] }),
  });
}

// ===== PER-PHOTO SONGS (localStorage) =====

const EMPTY_PHOTO_SONGS: (SongEntry | null)[] = [null, null, null, null, null, null];

export function useGetPhotoSongs() {
  return useQuery<(SongEntry | null)[]>({
    queryKey: ['photoSongs'],
    queryFn: () => lsGet<(SongEntry | null)[]>('photoSongs', EMPTY_PHOTO_SONGS),
  });
}

export function useSetPhotoSong() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ index, entry }: { index: number; entry: SongEntry | null }) => {
      const existing = lsGet<(SongEntry | null)[]>('photoSongs', [...EMPTY_PHOTO_SONGS]);
      // Ensure array is long enough
      while (existing.length <= index) {
        existing.push(null);
      }
      existing[index] = entry;
      lsSet('photoSongs', existing);
      return { index, entry };
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['photoSongs'] }),
  });
}
