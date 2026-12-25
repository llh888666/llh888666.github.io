import React from 'react';
import { ArrowUpRight, Calendar, Github, Mail, Layers, Sparkles } from 'lucide-react';
import { SITE_CONTENT } from '../content';
import { sound } from '../sound';

interface ConnectTileProps {
  onOpenBooking: (presetTopic?: string) => void;
}

export const ConnectTile: React.FC<ConnectTileProps> = ({ onOpenBooking }) => {
  const { connectTile } = SITE_CONTENT;

  const getPortalIcon = (id: string) => {
    if (id === 'github') return <Github className="h-4 w-4" />;
    if (id === 'email') return <Mail className="h-4 w-4" />;
    if (id === 'portfolio') return <Layers className="h-4 w-4" />;
    return <Sparkles className="h-4 w-4" />;
  };

  return (
    <section
      className="bento-tile relative flex h-full flex-col justify-between overflow-hidden p-5 sm:p-6"
      aria-label="社交链接与预约交流"
    >
      {/* Subtle cobalt & tangerine studio corner accents */}
      <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-cobalt/[0.08] blur-2xl" />
      <div className="pointer-events-none absolute -bottom-10 right-12 h-24 w-24 rounded-full bg-tangerine/[0.10] blur-2xl" />

      <div className="relative z-10">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="font-display text-[18px] font-bold tracking-tight text-obsidian">
              {connectTile.title}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-obsidian/65">
              {connectTile.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              sound.play('pop');
              onOpenBooking();
            }}
            className="tactile-btn shrink-0 bg-cobalt px-3.5 py-2 text-xs text-white shadow-sm hover:bg-cobalt/90"
          >
            <Calendar className="h-3.5 w-3.5" />
            预约交流
          </button>
        </div>

        {/* 4 Direct Portals */}
        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {connectTile.portals.map((portal) => (
            <a
              key={portal.id}
              href={portal.href}
              target={portal.external ? '_blank' : undefined}
              rel={portal.external ? 'noopener noreferrer' : undefined}
              onClick={() => sound.play('click')}
              className="group flex items-center justify-between rounded-inner border border-stoneBorder bg-canvas/70 px-3.5 py-2.5 transition-all duration-150 hover:border-cobalt/40 hover:bg-porcelain hover:shadow-sm active:scale-[0.98]"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-porcelain text-obsidian shadow-sm ring-1 ring-stoneBorder transition-colors group-hover:bg-cobalt group-hover:text-white group-hover:ring-cobalt">
                  {getPortalIcon(portal.id)}
                </span>
                <div className="min-w-0">
                  <div className="truncate text-[13px] font-semibold text-obsidian">
                    {portal.label}
                  </div>
                  <div className="truncate font-mono text-[11px] text-obsidian/55">
                    {portal.sublabel}
                  </div>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-obsidian/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cobalt" />
            </a>
          ))}
        </div>
      </div>

      {/* Quick topic triggers for booking drawer */}
      <div className="relative z-10 mt-4 border-t border-stoneBorder/75 pt-3.5">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[11px] font-medium text-obsidian/60">
            {connectTile.topicsTitle}
          </span>
          <a
            href={SITE_CONTENT.profile.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => sound.play('click')}
            className="inline-flex items-center gap-0.5 font-mono text-[11px] font-medium text-cobalt hover:underline"
          >
            product-lab 原站
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>
        <div className="flex flex-wrap gap-2">
          {connectTile.topics.map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => {
                sound.play('pop');
                onOpenBooking(topic);
              }}
              className="rounded-full border border-tangerine/30 bg-tangerine/[0.08] px-3 py-1 text-xs font-medium text-[#C2410C] transition-all hover:border-tangerine hover:bg-tangerine hover:text-white active:scale-95"
            >
              {topic}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
