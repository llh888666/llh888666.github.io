import React from 'react';
import { Briefcase, GraduationCap } from 'lucide-react';
import { SITE_CONTENT } from '../content';

export const CareerTile: React.FC = () => {
  const { career } = SITE_CONTENT;

  return (
    <section className="bento-tile flex h-full flex-col justify-between p-5" aria-label="职业履历精选">
      <div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-canvas text-obsidian">
              <Briefcase className="h-3.5 w-3.5" />
            </span>
            <h2 className="font-display text-[17px] font-bold tracking-tight text-obsidian">
              {career.title}
            </h2>
          </div>
          <span className="font-mono text-[11px] font-semibold text-obsidian/65">
            {career.subtitle}
          </span>
        </div>

        <ol className="relative mt-4 space-y-3.5 before:absolute before:bottom-2 before:left-[5px] before:top-2 before:w-px before:bg-stoneBorder">
          {career.entries.map((item, idx) => (
            <li key={item.company} className="relative pl-5">
              <span
                className={`absolute left-0 top-1.5 h-[11px] w-[11px] rounded-full border-2 border-porcelain ${
                  idx === 0 ? 'bg-emeraldLive ring-2 ring-emeraldLive/25' : 'bg-obsidian/40'
                }`}
              />
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="min-w-0 truncate font-display text-[13px] font-bold text-obsidian">
                  {item.company}
                </h3>
                <span className="shrink-0 whitespace-nowrap font-mono text-[10.5px] font-medium text-obsidian/65">
                  {item.period}
                </span>
              </div>
              <p className="mt-0.5 text-xs font-semibold text-cobalt">{item.role}</p>
              <p className="mt-0.5 text-[12px] leading-relaxed text-obsidian/75">{item.summary}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* Education & Certifications Footer (balances 3-col height cleanly) */}
      <div className="mt-4 rounded-inner border border-stoneBorder/90 bg-canvas/80 p-3">
        <div className="flex items-center gap-1.5 text-xs font-bold text-obsidian">
          <GraduationCap className="h-3.5 w-3.5 shrink-0 text-cobalt" />
          <span className="truncate">{career.eduFooter.school}</span>
        </div>
        <p className="mt-1 text-[11.5px] leading-relaxed text-obsidian/75">
          {career.eduFooter.highlights}
        </p>
      </div>
    </section>
  );
};
