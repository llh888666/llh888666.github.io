import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Layers, ShieldAlert, Database, Activity, ZoomIn } from 'lucide-react';
import { SITE_CONTENT } from '../content';
import { sound } from '../sound';
import { LightboxImage } from './ImageLightbox';

interface PlatformAtlasTileProps {
  onOpenLightbox: (img: LightboxImage) => void;
}

export const PlatformAtlasTile: React.FC<PlatformAtlasTileProps> = ({ onOpenLightbox }) => {
  const { platformAtlas } = SITE_CONTENT;
  const [activeIdx, setActiveIdx] = useState(0);
  const current = platformAtlas.pillars[activeIdx];

  const getIcon = (id: string) => {
    if (id === 'aiops') return <Layers className="h-3.5 w-3.5" />;
    if (id === 'data') return <Database className="h-3.5 w-3.5" />;
    if (id === 'eval') return <Activity className="h-3.5 w-3.5" />;
    return <ShieldAlert className="h-3.5 w-3.5" />;
  };

  return (
    <section
      className="bento-tile p-5 sm:p-6"
      aria-label="中国移动集团 CDN 一平台三中台架构全景"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-display text-[18px] font-bold tracking-tight text-obsidian">
              {platformAtlas.title}
            </h2>
            <span className="rounded-full border border-cobalt/25 bg-cobalt/[0.08] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-cobalt">
              {platformAtlas.badge}
            </span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-obsidian/70">
            {platformAtlas.subtitle}
          </p>
        </div>

        <a
          href={platformAtlas.detailUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => sound.play('click')}
          className="tactile-btn border border-stoneBorder bg-canvas px-3 py-2 text-xs text-obsidian hover:border-cobalt hover:text-cobalt"
        >
          {platformAtlas.detailLabel}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* 4-pillar interactive segmented switcher */}
      <div
        className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4"
        role="tablist"
        aria-label="切换一平台三中台架构"
      >
        {platformAtlas.pillars.map((p, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setActiveIdx(idx);
                sound.play('pop');
              }}
              className={`flex items-center gap-2 rounded-inner border px-3 py-2.5 text-left transition-all active:scale-[0.98] ${
                active
                  ? 'border-obsidian bg-obsidian text-white shadow-sm'
                  : 'border-stoneBorder bg-canvas/75 text-obsidian/80 hover:border-obsidian/35 hover:bg-porcelain hover:text-obsidian'
              }`}
            >
              <span
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-white"
                style={{ backgroundColor: p.accent }}
              >
                {getIcon(p.id)}
              </span>
              <div className="min-w-0">
                <div className="truncate text-xs font-bold">{p.shortTitle}</div>
                <div
                  className={`truncate text-[10.5px] ${
                    active ? 'text-white/75' : 'text-obsidian/65'
                  }`}
                >
                  {p.roleTag}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Interactive split preview: full uncropped diagram (left) + structured narrative (right) */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left: Full uncropped diagram canvas */}
        <div className="lg:col-span-7">
          <button
            type="button"
            onClick={() => {
              sound.play('pop');
              onOpenLightbox({
                src: current.image,
                alt: current.imageCaption,
                caption: current.imageCaption,
                href: platformAtlas.detailUrl,
                hrefLabel: '查看作品集完整方案',
              });
            }}
            className="group block w-full overflow-hidden rounded-inner border border-stoneBorder bg-canvas text-left transition-colors hover:border-cobalt/50"
            title="点击全屏放大查看架构图"
          >
            <div className="flex aspect-[16/10] w-full items-center justify-center bg-[#F7F5F0] p-2">
              <img
                src={current.image}
                alt={current.imageCaption}
                className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.015]"
              />
            </div>
            <div className="flex items-center justify-between gap-2 border-t border-stoneBorder/80 bg-porcelain px-3 py-2 text-[11.5px]">
              <span className="truncate font-medium text-obsidian/80">{current.imageCaption}</span>
              <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-cobalt">
                <ZoomIn className="h-3.5 w-3.5" />
                全屏查看
              </span>
            </div>
          </button>
        </div>

        {/* Right: Structured architecture takeaway */}
        <div className="flex flex-col justify-between rounded-inner border border-stoneBorder bg-canvas/60 p-4 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white"
                style={{ backgroundColor: current.accent }}
              >
                {current.roleTag}
              </span>
              <span className="font-mono text-[11px] font-medium text-obsidian/65">
                {current.stackBadge}
              </span>
            </div>

            <h3 className="mt-2.5 font-display text-[16px] font-bold tracking-tight text-obsidian">
              {current.title}
            </h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-obsidian/80">
              {current.positioning}
            </p>

            <ul className="mt-3.5 space-y-2">
              {current.highlights.map((pt) => (
                <li key={pt} className="flex items-start gap-2 text-xs leading-relaxed text-obsidian/80">
                  <CheckCircle2
                    className="mt-0.5 h-3.5 w-3.5 shrink-0"
                    style={{ color: current.accent }}
                  />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-4 rounded-lg border border-stoneBorder/90 bg-porcelain px-3 py-2.5 text-xs">
            <span className="font-semibold text-obsidian">协同边界：</span>
            <span className="text-obsidian/75">{current.synergyNote}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
