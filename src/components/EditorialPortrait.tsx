import React from 'react';

export const EditorialPortrait: React.FC = () => {
  return (
    <div
      className="relative h-[112px] w-[112px] shrink-0 overflow-hidden rounded-[20px] border border-stoneBorder bg-[#F3EFE6] shadow-inner sm:h-[124px] sm:w-[124px]"
      aria-label="李立宏定制编辑风肖像插画"
    >
      <svg
        viewBox="0 0 160 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        role="img"
        aria-label="李立宏肖像插画"
      >
        {/* Warm editorial backdrop & geometric studio light */}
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

        {/* Subtle drafting grid ticks */}
        <circle cx="132" cy="126" r="2.2" fill="#14161B" fillOpacity="0.18" />
        <circle cx="142" cy="126" r="2.2" fill="#14161B" fillOpacity="0.18" />
        <circle cx="132" cy="136" r="2.2" fill="#14161B" fillOpacity="0.18" />
        <circle cx="142" cy="136" r="2.2" fill="#2563EB" fillOpacity="0.55" />

        {/* Shoulders & tailored dark overshirt */}
        <path
          d="M24 162C26 130 46 116 80 116C114 116 134 130 136 162H24Z"
          fill="#1B202B"
        />
        {/* Inner crisp collar tee */}
        <path d="M62 118L80 140L98 118C92 116 68 116 62 118Z" fill="#FFFFFF" />
        {/* Overshirt lapels */}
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
        {/* Cobalt pocket accent badge */}
        <rect x="102" y="138" width="16" height="5" rx="2.5" fill="#2563EB" />

        {/* Neck */}
        <path
          d="M69 98H91V118C91 124 86 128 80 128C74 128 69 124 69 118V98Z"
          fill="#F0C7A5"
        />
        <path d="M69 103C74 108 86 108 91 103V110C85 113 75 113 69 110V103Z" fill="#DFB08C" />

        {/* Ears */}
        <ellipse cx="48" cy="76" rx="5.5" ry="9" fill="#F0C7A5" stroke="#14161B" strokeWidth="1.6" />
        <ellipse cx="112" cy="76" rx="5.5" ry="9" fill="#F0C7A5" stroke="#14161B" strokeWidth="1.6" />

        {/* Face silhouette */}
        <path
          d="M50 64C50 45 63 35 80 35C97 35 110 45 110 64V76C110 95 96 108 80 108C64 108 50 95 50 76V64Z"
          fill="#F7D4B6"
          stroke="#14161B"
          strokeWidth="1.8"
        />

        {/* Subtle warm cheek blush */}
        <ellipse cx="62" cy="84" rx="6" ry="3.2" fill="#F97316" fillOpacity="0.16" />
        <ellipse cx="98" cy="84" rx="6" ry="3.2" fill="#F97316" fillOpacity="0.16" />

        {/* Clean editorial hair */}
        <path
          d="M47 68C45 47 58 29 81 29C101 29 115 41 113 66C111 56 106 49 98 47C90 52 72 54 61 48C54 51 50 58 47 68Z"
          fill="#1A1D24"
          stroke="#14161B"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M66 36C75 33 88 33 96 38"
          stroke="#3A4152"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Eyebrows */}
        <path d="M60 65C64 62.8 69 62.8 73 64.5" stroke="#14161B" strokeWidth="2.1" strokeLinecap="round" />
        <path d="M87 64.5C91 62.8 96 62.8 100 65" stroke="#14161B" strokeWidth="2.1" strokeLinecap="round" />

        {/* Thin editorial glasses */}
        <rect
          x="56"
          y="69"
          width="20"
          height="14"
          rx="5"
          fill="#FFFFFF"
          fillOpacity="0.35"
          stroke="#14161B"
          strokeWidth="1.8"
        />
        <rect
          x="84"
          y="69"
          width="20"
          height="14"
          rx="5"
          fill="#FFFFFF"
          fillOpacity="0.35"
          stroke="#14161B"
          strokeWidth="1.8"
        />
        <path d="M76 75.5H84" stroke="#14161B" strokeWidth="1.8" />
        <path d="M51 74L56 75" stroke="#14161B" strokeWidth="1.6" />
        <path d="M104 75L109 74" stroke="#14161B" strokeWidth="1.6" />

        {/* Eyes */}
        <circle cx="66" cy="76" r="2.4" fill="#14161B" />
        <circle cx="94" cy="76" r="2.4" fill="#14161B" />
        <circle cx="67" cy="75" r="0.8" fill="#FFFFFF" />
        <circle cx="95" cy="75" r="0.8" fill="#FFFFFF" />

        {/* Nose & calm confident smile */}
        <path d="M80 78V85.5C80 86.5 81.5 87 82.8 86.5" stroke="#C49370" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M71 93.5C74.8 97.2 85.2 97.2 89 93.5" stroke="#14161B" strokeWidth="2" strokeLinecap="round" />
      </svg>

      {/* Small emerald live availability corner dot */}
      <span
        className="absolute bottom-2 right-2 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-porcelain shadow-sm"
        title="在线可交流"
      >
        <span className="h-2 w-2 rounded-full bg-emeraldLive" />
      </span>
    </div>
  );
};
