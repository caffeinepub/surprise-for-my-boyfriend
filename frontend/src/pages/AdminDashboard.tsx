import { useState } from 'react';
import { LogOut, Eye, Heart } from 'lucide-react';
import HeroEditor from '../components/admin/HeroEditor';
import LetterEditor from '../components/admin/LetterEditor';
import PhotoCaptionsEditor from '../components/admin/PhotoCaptionsEditor';
import ReasonsEditor from '../components/admin/ReasonsEditor';
import TimelineEditor from '../components/admin/TimelineEditor';
import PopupEditor from '../components/admin/PopupEditor';
import SongEditor from '../components/admin/SongEditor';
import MusicUploadEditor from '../components/admin/MusicUploadEditor';

interface AdminDashboardProps {
  onLogout: () => void;
}

const tabs = [
  { id: 'hero', label: '💌 Hero' },
  { id: 'letter', label: '📝 Letter' },
  { id: 'photos', label: '📸 Photos' },
  { id: 'reasons', label: '💕 Reasons' },
  { id: 'timeline', label: '⭐ Timeline' },
  { id: 'popup', label: '🎉 Popup' },
  { id: 'song', label: '🎵 Song' },
  { id: 'music', label: '🎶 Music' },
];

export default function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState('hero');

  return (
    <div
      className="min-h-screen"
      style={{
        background: 'linear-gradient(135deg, oklch(0.97 0.015 15), oklch(0.95 0.02 290))',
        fontFamily: "'Nunito', sans-serif",
      }}
    >
      {/* Header */}
      <header
        className="sticky top-0 z-50 px-4 py-3 flex items-center justify-between"
        style={{
          background: 'white',
          borderBottom: '2px solid oklch(0.9 0.03 15)',
          boxShadow: '0 2px 16px oklch(0.72 0.12 10 / 0.1)',
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, oklch(0.88 0.09 10), oklch(0.78 0.14 10))' }}
          >
            <Heart className="w-5 h-5 text-white fill-white" />
          </div>
          <div>
            <h1
              className="text-xl leading-tight"
              style={{ fontFamily: "'Pacifico', cursive", color: 'oklch(0.55 0.14 10)' }}
            >
              Admin Panel
            </h1>
            <p className="text-xs" style={{ color: 'oklch(0.65 0.04 340)' }}>
              Edit your surprise 💕
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="/"
            className="flex items-center gap-1 px-3 py-2 rounded-xl text-sm font-semibold transition-all hover:scale-105"
            style={{
              background: 'oklch(0.92 0.04 290)',
              color: 'oklch(0.35 0.06 290)',
            }}
          >
            <Eye className="w-4 h-4" />
            <span className="hidden sm:inline">Preview</span>
          </a>
          <button
            onClick={onLogout}
            className="flex items-center gap-1 px-3 py-2 rounded-xl text-sm font-semibold transition-all hover:scale-105 cursor-pointer"
            style={{
              background: 'oklch(0.95 0.02 15)',
              color: 'oklch(0.45 0.08 10)',
            }}
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      {/* Tab navigation */}
      <div
        className="sticky top-[65px] z-40 px-4 py-2 overflow-x-auto"
        style={{
          background: 'white',
          borderBottom: '1px solid oklch(0.92 0.02 15)',
        }}
      >
        <div className="flex gap-1 min-w-max">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="px-3 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer whitespace-nowrap"
              style={
                activeTab === tab.id
                  ? {
                      background: 'linear-gradient(135deg, oklch(0.88 0.09 10), oklch(0.78 0.14 10))',
                      color: 'white',
                      boxShadow: '0 2px 8px oklch(0.72 0.12 10 / 0.3)',
                    }
                  : {
                      background: 'transparent',
                      color: 'oklch(0.55 0.06 340)',
                    }
              }
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      <main className="max-w-3xl mx-auto px-4 py-8">
        {activeTab === 'hero' && <HeroEditor />}
        {activeTab === 'letter' && <LetterEditor />}
        {activeTab === 'photos' && <PhotoCaptionsEditor />}
        {activeTab === 'reasons' && <ReasonsEditor />}
        {activeTab === 'timeline' && <TimelineEditor />}
        {activeTab === 'popup' && <PopupEditor />}
        {activeTab === 'song' && <SongEditor />}
        {activeTab === 'music' && <MusicUploadEditor />}
      </main>
    </div>
  );
}
