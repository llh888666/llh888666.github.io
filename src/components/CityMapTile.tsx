import React, { useEffect, useState } from 'react';
import { MapPin, Compass } from 'lucide-react';
import { SITE_CONTENT } from '../content';
import { sound } from '../sound';

interface TimeParts {
  hours: string;
  minutes: string;
  seconds: string;
}

function getChinaTimeParts(): TimeParts {
  const now = new Date();
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: SITE_CONTENT.profile.timeZone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
  const parts = formatter.formatToParts(now);
  const pick = (type: string) => parts.find((p) => p.type === type)?.value ?? '00';
  return {
    hours: pick('hour'),
    minutes: pick('minute'),
    seconds: pick('second'),
  };
}

export const CityMapTile: React.FC = () => {
  const [zoom, setZoom] = useState<'city' | 'district'>('city');
  const [time, setTime] = useState<TimeParts>(() => getChinaTimeParts());

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(getChinaTimeParts());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleZoom = (next: 'city' | 'district') => {
    if (next === zoom) return;
    setZoom(next);
    sound.play('click');
  };

  return (
    <section
      className="bento-tile-dark relative flex h-full min-h-[264px] flex-col justify-between overflow-hidden p-5 sm:p-6"
      aria-label="城市地图与本地实时时钟"
    >
      {/* Stylized architectural vector city map background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-90">
        <svg
          viewBox="0 0 420 280"
          preserveAspectRatio="xMidYMid slice"
          className={`h-full w-full transition-transform duration-500 ease-out ${
            zoom === 'district' ? 'scale-[1.48]' : 'scale-100'
          }`}
          style={{ transformOrigin: '56% 48%' }}
        >
          {/* Architectural city blocks */}
          <g fill="#1F232C" stroke="#2A303C" strokeWidth="0.75">
            <rect x="28" y="24" width="66" height="44" rx="4" />
            <rect x="108" y="22" width="84" height="46" rx="4" />
            <rect x="206" y="24" width="76" height="44" rx="4" />
            <rect x="296" y="22" width="96" height="46" rx="4" />
            <rect x="28" y="82" width="54" height="58" rx="4" />
            <rect x="96" y="84" width="96" height="52" rx="4" />
            <rect x="206" y="82" width="82" height="56" rx="4" />
            <rect x="302" y="84" width="88" height="54" rx="4" />
            <rect x="34" y="156" width="80" height="52" rx="4" />
            <rect x="128" y="154" width="64" height="54" rx="4" />
            <rect x="206" y="154" width="90" height="52" rx="4" />
            <rect x="310" y="154" width="78" height="54" rx="4" />
            <rect x="44" y="220" width="132" height="40" rx="4" />
            <rect x="206" y="220" width="160" height="40" rx="4" />
          </g>

          {/* Stylized water / green belt */}
          <path
            d="M0 198C80 182 145 218 225 196C295 177 350 188 420 172"
            stroke="#2563EB"
            strokeOpacity="0.32"
            strokeWidth="7"
            fill="none"
          />

          {/* Major avenues & Beijing ring-inspired orthogonal geometry */}
          <g stroke="#343B4A" strokeWidth="2.2" fill="none">
            <path d="M0 74H420" />
            <path d="M0 146H420" />
            <path d="M0 214H420" />
            <path d="M90 0V280" />
            <path d="M198 0V280" />
            <path d="M294 0V280" />
          </g>

          {/* Highlighted arterial route */}
          <path
            d="M90 146H294V74H198V146"
            stroke="#F97316"
            strokeOpacity="0.35"
            strokeWidth="2"
            strokeDasharray="4 4"
            fill="none"
          />

          {/* Subtle district coordinates */}
          <text
            x="212"
            y="100"
            fill="#64748B"
            fontSize="8.5"
            fontFamily="Microsoft YaHei, sans-serif"
            opacity="0.7"
          >
            NORTH-RING · CN
          </text>
        </svg>

        {/* Soft edge vignette for high contrast text legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/70 via-obsidian/25 to-obsidian/90" />
      </div>

      {/* Top row: city badge + zoom switcher */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-obsidian/80 px-3 py-1 backdrop-blur-sm">
          <MapPin className="h-3.5 w-3.5 text-tangerine" />
          <span className="font-mono text-xs font-medium tracking-tight text-white">
            {SITE_CONTENT.profile.cityTz}
          </span>
        </div>

        <div
          className="inline-flex rounded-full border border-white/15 bg-obsidian/80 p-0.5 backdrop-blur-sm"
          role="group"
          aria-label="地图缩放层级"
        >
          <button
            type="button"
            onClick={() => handleZoom('city')}
            className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
              zoom === 'city'
                ? 'bg-white text-obsidian'
                : 'text-white/70 hover:text-white'
            }`}
          >
            {SITE_CONTENT.mapTile.zoomCity}
          </button>
          <button
            type="button"
            onClick={() => handleZoom('district')}
            className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
              zoom === 'district'
                ? 'bg-white text-obsidian'
                : 'text-white/70 hover:text-white'
            }`}
          >
            {SITE_CONTENT.mapTile.zoomDistrict}
          </button>
        </div>
      </div>

      {/* Center glowing tangerine beacon */}
      <div className="relative z-10 my-3 flex items-center justify-center">
        <div className="relative flex items-center justify-center">
          <span className="animate-beacon absolute h-9 w-9 rounded-full bg-tangerine/40" />
          <span className="relative flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-tangerine shadow-[0_0_18px_rgba(249,115,22,0.85)]" />
        </div>
        <span className="ml-2.5 rounded-full border border-white/15 bg-obsidian/85 px-2.5 py-0.5 font-mono text-[11px] text-white/80 backdrop-blur-sm">
          {SITE_CONTENT.profile.coordinates}
        </span>
      </div>

      {/* Bottom row: live monospace digital clock & studio vibe pill */}
      <div className="relative z-10 space-y-2.5">
        <div className="flex items-baseline justify-between gap-2">
          <div
            className="font-mono text-[26px] font-medium tracking-tight text-white sm:text-[28px]"
            aria-label="本地实时时间"
          >
            <span>{time.hours}</span>
            <span className="animate-colon mx-0.5 text-tangerine">:</span>
            <span>{time.minutes}</span>
            <span className="animate-colon mx-0.5 text-tangerine">:</span>
            <span className="text-white/85">{time.seconds}</span>
          </div>
          <span className="font-mono text-xs font-medium uppercase tracking-wider text-white/60">
            {SITE_CONTENT.profile.tzLabel} · UTC+8
          </span>
        </div>

        <div className="flex items-center gap-2 rounded-inner border border-white/12 bg-white/[0.07] px-3 py-2 backdrop-blur-sm">
          <Compass className="h-3.5 w-3.5 shrink-0 text-emeraldLive" />
          <span className="truncate text-xs text-white/85">
            {SITE_CONTENT.profile.studioVibe}
          </span>
        </div>
      </div>
    </section>
  );
};
