import React from 'react';
import { ArrowUpRight, Cpu, Layers, Radio, Sparkles } from 'lucide-react';
import { SITE_CONTENT } from '../content';
import { sound } from '../sound';

export const LiveWorkbenchHub: React.FC = () => {
  const { liveWorkbenches } = SITE_CONTENT;

  const getIcon = (id: string) => {
    if (id === 'yanxu') return <Layers className="h-4.5 w-4.5" />;
    if (id === 'aidn') return <Cpu className="h-4.5 w-4.5" />;
    return <Radio className="h-4.5 w-4.5" />;
  };

  return (
    <section
      className="bento-tile relative overflow-hidden bg-obsidian p-5 text-white sm:p-6"
      aria-label="在线交互工作台免密体验入口"
    >
      {/* Subtle architectural glow */}
      <div className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-cobalt/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-10 h-56 w-56 rounded-full bg-emeraldLive/15 blur-3xl" />

      <div className="relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 text-emeraldLive ring-1 ring-white/15">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-display text-[18px] font-bold tracking-tight text-white">
                  {liveWorkbenches.title}
                </h2>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emeraldLive/35 bg-emeraldLive/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#6EE7B7]">
                  <span className="h-1.5 w-1.5 rounded-full bg-emeraldLive" />
                  {liveWorkbenches.badge}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-white/65">{liveWorkbenches.subtitle}</p>
            </div>
          </div>

          <a
            href={liveWorkbenches.atlasUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => sound.play('click')}
            className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white hover:text-obsidian"
          >
            {liveWorkbenches.atlasLabel}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-3">
          {liveWorkbenches.items.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.play('pop')}
              className="group flex flex-col justify-between rounded-2xl border border-white/12 bg-white/[0.06] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.11] hover:shadow-lg"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white shadow-sm"
                    style={{ backgroundColor: item.accent }}
                  >
                    {getIcon(item.id)}
                  </span>
                  <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-white/85">
                    {item.metric}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-[15.5px] font-bold tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-white/70">{item.summary}</p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-white/[0.08] px-2 py-0.5 text-[11px] text-white/75"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                <span className="text-[11.5px] font-medium text-[#6EE7B7]">
                  免密直达 · 浏览器本地运行
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-bold text-obsidian transition-transform group-hover:translate-x-0.5">
                  立即体验
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
