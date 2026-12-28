import React, { useState } from 'react';
import { Expand } from 'lucide-react';
import { SITE_CONTENT } from '../content';
import { sound } from '../sound';
import { LightboxImage } from './ImageLightbox';

interface EditorialPortraitProps {
  onOpenLightbox: (img: LightboxImage) => void;
}

type PortraitMode = 'photo' | 'lifestyle' | 'svg';

export const EditorialPortrait: React.FC<EditorialPortraitProps> = ({ onOpenLightbox }) => {
  const { profile } = SITE_CONTENT;
  const [mode, setMode] = useState<PortraitMode>('photo');

  const handleMode = (next: PortraitMode) => {
    setMode(next);
    sound.play('tick');
  };

  const handleZoom = () => {
    if (mode === 'svg') return;
    sound.play('pop');
    if (mode === 'photo') {
      onOpenLightbox({
        src: profile.photos.portrait,
        alt: `${profile.name}个人照片`,
        caption: `${profile.name} · ${profile.roleTagline}`,
      });
    } else {
      onOpenLightbox({
        src: profile.photos.lifestyle,
        alt: profile.photos.lifestyleCaption,
        caption: profile.photos.lifestyleCaption,
      });
    }
  };

  return (
    <div className="flex shrink-0 flex-col items-center gap-2">
      <div
        className="group relative h-[116px] w-[116px] overflow-hidden rounded-[20px] border border-stoneBorder bg-[#F3EFE6] shadow-inner sm:h-[126px] sm:w-[126px]"
        aria-label="李立宏个人照片与肖像"
      >
        {mode === 'photo' && (
          <button
            type="button"
            onClick={handleZoom}
            className="relative block h-full w-full cursor-zoom-in"
            title="点击查看大图"
          >
            <img
              src={profile.photos.portrait}
              alt={`${profile.name}肖像照片`}
              className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
            />
            <span className="absolute left-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-obsidian/65 text-white opacity-0 transition-opacity group-hover:opacity-100">
              <Expand className="h-3 w-3" />
            </span>
          </button>
        )}

        {mode === 'lifestyle' && (
          <button
            type="button"
            onClick={handleZoom}
            className="relative block h-full w-full cursor-zoom-in"
            title="点击查看阿勒泰大图"
          >
            <img
              src={profile.photos.lifestyle}
              alt={profile.photos.lifestyleCaption}
              className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
            />
            <span className="absolute left-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-obsidian/65 text-white opacity-0 transition-opacity group-hover:opacity-100">
              <Expand className="h-3 w-3" />
            </span>
          </button>
        )}

        {mode === 'svg' && (
          <svg
            viewBox="0 0 160 160"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-full"
            role="img"
            aria-label="李立宏编辑风肖像插画"
          >
            <rect width="160" height="160" fill="#F3EFE6" />
            <circle cx="128" cy="34" r="32" fill="#F97316" fillOpacity="0.16" />
            <circle cx="28" cy="130" r="38" fill="#2563EB" fillOpacity="0.12" />
            <path
              d="M16 26H48M16 34H36"
              stroke="#14161B"
              strokeOpacity="0.14"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="132" cy="126" r="2.2" fill="#14161B" fillOpacity="0.18" />
            <circle cx="142" cy="126" r="2.2" fill="#14161B" fillOpacity="0.18" />
            <circle cx="132" cy="136" r="2.2" fill="#14161B" fillOpacity="0.18" />
            <circle cx="142" cy="136" r="2.2" fill="#2563EB" fillOpacity="0.55" />
            <path d="M24 162C26 130 46 116 80 116C114 116 134 130 136 162H24Z" fill="#1B202B" />
            <path d="M62 118L80 140L98 118C92 116 68 116 62 118Z" fill="#FFFFFF" />
            <path
              d="M58 118L76 144L62 150L48 124L58 118Z"
              fill="#252C3B"
              stroke="#14161B"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M102 118L84 144L98 150L112 124L102 118Z"
              fill="#252C3B"
              stroke="#14161B"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <rect x="102" y="138" width="16" height="5" rx="2.5" fill="#2563EB" />
            <path d="M69 98H91V118C91 124 86 128 80 128C74 128 69 124 69 118V98Z" fill="#F0C7A5" />
            <ellipse cx="48" cy="76" rx="5.5" ry="9" fill="#F0C7A5" stroke="#14161B" strokeWidth="1.6" />
            <ellipse cx="112" cy="76" rx="5.5" ry="9" fill="#F0C7A5" stroke="#14161B" strokeWidth="1.6" />
            <path
              d="M50 64C50 45 63 35 80 35C97 35 110 45 110 64V76C110 95 96 108 80 108C64 108 50 95 50 76V64Z"
              fill="#F7D4B6"
              stroke="#14161B"
              strokeWidth="1.8"
            />
            <path
              d="M47 68C45 47 58 29 81 29C101 29 115 41 113 66C111 56 106 49 98 47C90 52 72 54 61 48C54 51 50 58 47 68Z"
              fill="#1A1D24"
              stroke="#14161B"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path d="M60 65C64 62.8 69 62.8 73 64.5" stroke="#14161B" strokeWidth="2.1" strokeLinecap="round" />
            <path d="M87 64.5C91 62.8 96 62.8 100 65" stroke="#14161B" strokeWidth="2.1" strokeLinecap="round" />
            <circle cx="66" cy="76" r="2.5" fill="#14161B" />
            <circle cx="94" cy="76" r="2.5" fill="#14161B" />
            <path d="M80 78V85.5C80 86.5 81.5 87 82.8 86.5" stroke="#C49370" strokeWidth="1.7" strokeLinecap="round" />
            <path d="M71 93.5C74.8 97.2 85.2 97.2 89 93.5" stroke="#14161B" strokeWidth="2" strokeLinecap="round" />
          </svg>
        )}

        <span
          className="pointer-events-none absolute bottom-2 right-2 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-porcelain shadow-sm"
          title="在线可交流"
        >
          <span className="h-2 w-2 rounded-full bg-emeraldLive" />
        </span>
      </div>

      {/* Compact portrait switcher: Real Photo / Altay Lifestyle / Editorial SVG */}
      <div
        className="inline-flex rounded-full border border-stoneBorder bg-canvas p-0.5 text-[10px]"
        role="group"
        aria-label="切换头像视图"
      >
        {(
          [
            ['photo', '照片'],
            ['lifestyle', '阿勒泰'],
            ['svg', '插画'],
          ] as [PortraitMode, string][]
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => handleMode(key)}
            className={`min-h-[26px] rounded-full px-2.5 py-0.5 font-medium transition-colors ${
              mode === key
                ? 'bg-obsidian text-white'
                : 'text-obsidian/70 hover:text-obsidian'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
};
