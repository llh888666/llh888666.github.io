import React from 'react';
import { ArrowUpRight, Cpu, Layers, Radio, Sparkles } from 'lucide-react';
import { SITE_CONTENT } from '../content';
import { sound } from '../sound';

const CARD_TINTS: Record<string, { softBg: string; borderHover: string; tagBg: string; tagText: string }> = {
  yanxu: {
    softBg: 'bg-[#F0FAF8]/70',
    borderHover: 'hover:border-[#07685F]/50',
    tagBg: 'bg-[#07685F]/10',
    tagText: 'text-[#07685F]',
  },
  aidn: {
    softBg: 'bg-[#EFF6FF]/75',
    borderHover: 'hover:border-cobalt/50',
    tagBg: 'bg-cobalt/10',
    tagText: 'text-cobalt',
  },
  iptv: {
    softBg: 'bg-[#FFF7ED]/80',
    borderHover: 'hover:border-tangerine/50',
    tagBg: 'bg-tangerine/12',
    tagText: 'text-[#C2410C]',
  },
};

export const LiveWorkbenchHub: React.FC = () => {
  const { liveWorkbenches } = SITE_CONTENT;

  const getIcon = (id: string) => {
    if (id === 'yanxu') return <Layers className="h-4 w-4" />;
    if (id === 'aidn') return <Cpu className="h-4 w-4" />;
    return <Radio className="h-4 w-4" />;
  };

  return (
    <section
      className="bento-tile relative overflow-hidden p-5 sm:p-6"
      aria-label="在线交互工作台免密体验入口"
    >
      <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-cobalt/[0.06] blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 left-12 h-44 w-44 rounded-full bg-emeraldLive/[0.07] blur-3xl" />

      <div className="relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-obsidian text-emeraldLive shadow-sm">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-display text-[18px] font-bold tracking-tight text-obsidian">
                  {liveWorkbenches.title}
                </h2>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emeraldLive/35 bg-emeraldLive/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#047857]">
                  <span className="h-1.5 w-1.5 rounded-full bg-emeraldLive" />
                  {liveWorkbenches.badge}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-obsidian/70">{liveWorkbenches.subtitle}</p>
            </div>
          </div>

          <a
            href={liveWorkbenches.atlasUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => sound.play('click')}
            className="tactile-btn border border-stoneBorder bg-canvas px-3.5 py-2 text-xs text-obsidian hover:border-cobalt hover:bg-cobalt hover:text-white"
          >
            {liveWorkbenches.atlasLabel}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-3">
          {liveWorkbenches.items.map((item) => {
            const tint = CARD_TINTS[item.id] || CARD_TINTS.aidn;
            return (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.play('pop')}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-stoneBorder ${tint.softBg} p-4 transition-all duration-200 hover:-translate-y-0.5 ${tint.borderHover} hover:bg-porcelain hover:shadow-md`}
              >
                <span
                  className="absolute inset-x-0 top-0 h-[3px]"
                  style={{ backgroundColor: item.accent }}
                />

                <div>
                  <div className="flex items-start justify-between gap-2 pt-0.5">
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white shadow-sm"
                      style={{ backgroundColor: item.accent }}
                    >
                      {getIcon(item.id)}
                    </span>
                    <span className="rounded-full border border-stoneBorder bg-porcelain px-2.5 py-0.5 font-mono text-[11px] font-semibold text-obsidian/80">
                      {item.metric}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-[16px] font-bold tracking-tight text-obsidian">
                    {item.title}
                  </h3>

                  {/* Structured Positioning / Pain / Value breakdown */}
                  <dl className="mt-2.5 space-y-1.5 text-xs leading-relaxed">
                    <div className="flex items-start gap-1.5">
                      <dt className="mt-0.5 shrink-0 rounded bg-porcelain px-1.5 py-0.5 text-[10px] font-bold text-obsidian ring-1 ring-stoneBorder">
                        定位
                      </dt>
                      <dd className="text-obsidian/80">{item.positioning}</dd>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <dt className="mt-0.5 shrink-0 rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold text-[#B45309] ring-1 ring-amber-200">
                        痛点
                      </dt>
                      <dd className="text-obsidian/75">{item.pain}</dd>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <dt className="mt-0.5 shrink-0 rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-[#047857] ring-1 ring-emerald-200">
                        价值
                      </dt>
                      <dd className="font-medium text-obsidian">{item.value}</dd>
                    </div>
                  </dl>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${tint.tagBg} ${tint.tagText}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 border-t border-stoneBorder/85 pt-3.5">
                  <span
                    className={`flex w-full items-center justify-center gap-1.5 rounded-xl font-bold text-white shadow-sm transition-all ${
                      item.id === 'yanxu'
                        ? 'min-h-[46px] bg-[#07685F] px-5 py-3 text-[15px] group-hover:bg-[#06534C]'
                        : 'min-h-[42px] bg-obsidian px-4 py-2.5 text-[14px] group-hover:bg-cobalt'
                    }`}
                  >
                    {item.ctaLabel}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
