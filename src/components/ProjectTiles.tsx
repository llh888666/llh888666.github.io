import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Play, Pause, CheckCircle2, ShieldCheck, ZoomIn } from 'lucide-react';
import { SITE_CONTENT } from '../content';
import { sound } from '../sound';
import { LightboxImage } from './ImageLightbox';

interface ShowcaseTileProps {
  onOpenLightbox: (img: LightboxImage) => void;
}

export const YanxuShowcaseTile: React.FC<ShowcaseTileProps> = ({ onOpenLightbox }) => {
  const { projectYanxu } = SITE_CONTENT;
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStage = projectYanxu.stages[activeIndex];

  const handleSelectStage = (idx: number) => {
    setActiveIndex(idx);
    sound.play('pop');
  };

  return (
    <article className="bento-tile flex h-full flex-col justify-between p-5">
      <div>
        {/* Header & metric badge */}
        <div className="flex items-start justify-between gap-2">
          <h2 className="font-display text-[17px] font-bold leading-snug tracking-tight text-obsidian">
            {projectYanxu.title}
          </h2>
          <span className="shrink-0 rounded-full bg-cobalt/10 px-2.5 py-1 font-mono text-[11px] font-medium text-cobalt">
            {projectYanxu.badge}
          </span>
        </div>

        <p className="mt-2 text-[13px] leading-relaxed text-obsidian/70">
          {projectYanxu.description}
        </p>

        {/* Real project architecture diagram preview (clickable lightbox) */}
        <button
          type="button"
          onClick={() => {
            sound.play('pop');
            onOpenLightbox({
              src: projectYanxu.diagramSrc,
              alt: projectYanxu.diagramCaption,
              caption: projectYanxu.diagramCaption,
              href: projectYanxu.demoUrl,
              hrefLabel: projectYanxu.demoLabel,
            });
          }}
          className="group relative mt-3.5 block w-full overflow-hidden rounded-inner border border-stoneBorder bg-canvas text-left"
          title="点击放大查看研序架构图"
        >
          <img
            src={projectYanxu.diagramSrc}
            alt={projectYanxu.diagramCaption}
            className="h-[132px] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-obsidian/80 px-2.5 py-1 text-[10.5px] font-medium text-white backdrop-blur-sm transition-colors group-hover:bg-cobalt">
            <ZoomIn className="h-3 w-3" />
            放大架构图
          </span>
        </button>

        {/* Embedded playable interactive UI preview */}
        <div
          className="mt-3 rounded-inner border border-stoneBorder p-3 transition-colors duration-200"
          style={{ backgroundColor: activeStage.softBg }}
        >
          <div className="flex items-center gap-1">
            {projectYanxu.stages.map((stage, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => handleSelectStage(idx)}
                  aria-pressed={isSelected}
                  className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-1 text-[11px] font-medium transition-all active:scale-95 ${
                    isSelected
                      ? 'bg-porcelain text-obsidian shadow-sm ring-1 ring-obsidian/10'
                      : 'text-obsidian/65 hover:bg-porcelain/60 hover:text-obsidian'
                  }`}
                >
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: stage.accent }}
                  />
                  {stage.label}
                </button>
              );
            })}
          </div>

          <div className="mt-2.5 rounded-[10px] border border-obsidian/8 bg-porcelain p-2.5 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-medium text-obsidian/60">
                {activeStage.reqId}
              </span>
              <span
                className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold text-white"
                style={{ backgroundColor: activeStage.accent }}
              >
                <CheckCircle2 className="h-3 w-3" />
                {activeStage.statusText}
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-obsidian/80">
              {activeStage.summary}
            </p>
            <div className="mt-2 flex items-center justify-between border-t border-stoneBorder/80 pt-1.5 text-[11px]">
              <span className="text-obsidian/55">{activeStage.metricLabel}</span>
              <span className="font-mono font-semibold text-obsidian">
                {activeStage.metricValue}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Preserved live demo link */}
      <div className="mt-4 flex items-center justify-between border-t border-stoneBorder/70 pt-3">
        <span className="font-mono text-[11px] text-obsidian/50">Vue 3 · FastAPI · MCP</span>
        <a
          href={projectYanxu.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => sound.play('click')}
          className="tactile-btn bg-obsidian px-3 py-1.5 text-xs text-white hover:bg-cobalt"
        >
          {projectYanxu.demoLabel}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </article>
  );
};

export const InfraShowcaseTile: React.FC<ShowcaseTileProps> = ({ onOpenLightbox }) => {
  const { projectInfra } = SITE_CONTENT;
  const [modeIndex, setModeIndex] = useState(0);
  const [running, setRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(16);

  const activeMode = projectInfra.modes[modeIndex];

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          sound.play('success');
          return 16;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  const progress = (16 - secondsLeft) / 16;
  const radius = 19;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);

  const handleToggleRun = () => {
    setRunning((prev) => {
      const next = !prev;
      sound.play(next ? 'pop' : 'click');
      return next;
    });
  };

  const handleSelectMode = (idx: number) => {
    setModeIndex(idx);
    setSecondsLeft(16);
    sound.play('tick');
  };

  return (
    <article className="bento-tile flex h-full flex-col justify-between p-5">
      <div>
        <div className="flex items-start justify-between gap-2">
          <h2 className="font-display text-[17px] font-bold leading-snug tracking-tight text-obsidian">
            {projectInfra.title}
          </h2>
          <span className="shrink-0 rounded-full bg-tangerine/12 px-2.5 py-1 font-mono text-[11px] font-medium text-tangerine">
            {projectInfra.badge}
          </span>
        </div>

        <p className="mt-2 text-[13px] leading-relaxed text-obsidian/70">
          {projectInfra.description}
        </p>

        {/* Matching real architecture diagram preview (updates live with selected mode!) */}
        <button
          type="button"
          onClick={() => {
            sound.play('pop');
            onOpenLightbox({
              src: activeMode.image,
              alt: activeMode.imageCaption,
              caption: activeMode.imageCaption,
              href: activeMode.demoUrl,
              hrefLabel: activeMode.demoLabel,
            });
          }}
          className="group relative mt-3.5 block w-full overflow-hidden rounded-inner border border-stoneBorder bg-canvas text-left"
          title="点击放大查看架构图"
        >
          <img
            src={activeMode.image}
            alt={activeMode.imageCaption}
            className="h-[132px] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-obsidian/80 px-2.5 py-1 text-[10.5px] font-medium text-white backdrop-blur-sm transition-colors group-hover:bg-tangerine">
            <ZoomIn className="h-3 w-3" />
            放大架构图
          </span>
        </button>

        {/* Embedded interactive playable ring & routing simulator */}
        <div className="mt-3 rounded-inner border border-stoneBorder bg-canvas/85 p-3">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleToggleRun}
              aria-label={running ? '暂停边缘同步倒计时' : '启动边缘同步倒计时'}
              className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-porcelain shadow-sm ring-1 ring-stoneBorder transition-transform active:scale-95"
            >
              <svg className="h-11 w-11 -rotate-90" viewBox="0 0 46 46">
                <circle
                  cx="23"
                  cy="23"
                  r={radius}
                  fill="none"
                  stroke="#E6E2D8"
                  strokeWidth="3.2"
                />
                <circle
                  cx="23"
                  cy="23"
                  r={radius}
                  fill="none"
                  stroke={activeMode.accent}
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  className="transition-all duration-300"
                />
              </svg>
              <span className="absolute flex items-center justify-center text-obsidian">
                {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="ml-0.5 h-3.5 w-3.5" />}
              </span>
            </button>

            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-1.5">
                <span className="truncate font-mono text-[11.5px] font-semibold text-obsidian">
                  {activeMode.target}
                </span>
                <span
                  className="shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold text-white"
                  style={{ backgroundColor: activeMode.accent }}
                >
                  {activeMode.statusCode}
                </span>
              </div>
              <div className="mt-1 flex items-center gap-1.5 font-mono text-[11px] text-obsidian/60">
                <ShieldCheck className="h-3.5 w-3.5 text-emeraldLive" />
                <span>
                  {running ? `边缘生效倒计时 ${secondsLeft}s` : `实测指标 ${activeMode.latency}`}
                </span>
              </div>
            </div>
          </div>

          <p className="mt-2 text-xs leading-relaxed text-obsidian/75">
            {activeMode.note}
          </p>

          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {projectInfra.modes.map((m, idx) => {
              const active = idx === modeIndex;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => handleSelectMode(idx)}
                  aria-pressed={active}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-all active:scale-95 ${
                    active
                      ? 'bg-obsidian text-white'
                      : 'border border-stoneBorder bg-porcelain text-obsidian/70 hover:text-obsidian'
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Preserved live demo links for BOTH AIDN and IPTV */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-stoneBorder/70 pt-3">
        <a
          href={projectInfra.secondaryDemoUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => sound.play('click')}
          className="tactile-btn border border-stoneBorder bg-canvas px-2.5 py-1.5 text-xs text-obsidian hover:border-tangerine hover:text-tangerine"
        >
          {projectInfra.secondaryDemoLabel}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
        <a
          href={projectInfra.primaryDemoUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => sound.play('click')}
          className="tactile-btn bg-obsidian px-3 py-1.5 text-xs text-white hover:bg-cobalt"
        >
          {projectInfra.primaryDemoLabel}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </article>
  );
};
