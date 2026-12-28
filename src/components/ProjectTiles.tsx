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
        {/* Crisp single-line header & metric badge */}
        <div className="flex items-center justify-between gap-2">
          <h2 className="truncate font-display text-[17px] font-bold leading-snug tracking-tight text-obsidian">
            {projectYanxu.title}
          </h2>
          <span className="shrink-0 whitespace-nowrap rounded-full bg-cobalt/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-cobalt">
            {projectYanxu.badge}
          </span>
        </div>

        {/* Crisp Positioning / Pain / Value summary */}
        <dl className="mt-2.5 space-y-1 text-xs leading-relaxed">
          <div>
            <dt className="inline font-bold text-obsidian">产品定位：</dt>
            <dd className="inline text-obsidian/75">{projectYanxu.positioning}</dd>
          </div>
          <div>
            <dt className="inline font-bold text-[#B45309]">解决痛点：</dt>
            <dd className="inline text-obsidian/75">{projectYanxu.pain}</dd>
          </div>
          <div>
            <dt className="inline font-bold text-[#047857]">核心业务价值：</dt>
            <dd className="inline font-medium text-obsidian">{projectYanxu.value}</dd>
          </div>
        </dl>

        {/* Full uncropped architecture diagram preview (clickable lightbox) */}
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
          className="group mt-3.5 block w-full overflow-hidden rounded-inner border border-stoneBorder bg-canvas text-left transition-colors hover:border-cobalt/50"
          title="点击放大查看研序 Pi Agent 架构图"
        >
          <div className="flex aspect-[16/10] w-full items-center justify-center bg-[#F7F5F0] p-1.5">
            <img
              src={projectYanxu.diagramSrc}
              alt={projectYanxu.diagramCaption}
              className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </div>
          <div className="flex items-center justify-between gap-2 border-t border-stoneBorder/80 bg-porcelain px-2.5 py-1.5 text-[11px]">
            <span className="truncate font-medium text-obsidian/75">研序 · Agent Harness 运行架构</span>
            <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-cobalt">
              <ZoomIn className="h-3 w-3" />
              放大查看
            </span>
          </div>
        </button>

        {/* Embedded playable interactive UI preview */}
        <div
          className="mt-3 rounded-inner border border-stoneBorder p-3 transition-colors duration-200"
          style={{ backgroundColor: activeStage.softBg }}
        >
          <div className="grid grid-cols-3 gap-1.5">
            {projectYanxu.stages.map((stage, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => handleSelectStage(idx)}
                  aria-pressed={isSelected}
                  className={`inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-full px-2 py-1.5 text-[11px] font-semibold transition-all active:scale-95 ${
                    isSelected
                      ? 'bg-porcelain text-obsidian shadow-sm ring-1 ring-obsidian/10'
                      : 'text-obsidian/70 hover:bg-porcelain/70 hover:text-obsidian'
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
              <span className="font-mono text-[11px] font-semibold text-obsidian/70">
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
              <span className="text-obsidian/65">{activeStage.metricLabel}</span>
              <span className="font-mono font-semibold text-obsidian">
                {activeStage.metricValue}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Preserved live demo link */}
      <div className="mt-4 flex items-center justify-between border-t border-stoneBorder/75 pt-3">
        <span className="font-mono text-[11px] font-medium text-obsidian/65">
          <a className="text-cobalt underline" href="https://llh888666.github.io/product-lab/yanxu/harness/">查看执行轨迹 ↗</a>
        </span>
        <a
          href={projectYanxu.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => sound.play('click')}
          className="tactile-btn bg-obsidian px-3 py-2 text-xs text-white hover:bg-cobalt"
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
  const brief = [
  [
    "为业务团队提供统一入口，调用自有服务器和外部大模型。",
    "敏感数据不能随意外发，重复问题消耗算力，各部门用量难核算。",
    "敏感请求留在本地，常见问答可复用结果，部门能查清每次调用的成本。"
  ],
  [
    "让华为和中兴两套视频库互为备份，统一决定从哪里取片。",
    "两套系统分别存片占用空间，一侧故障时需要人工切换。",
    "按每部片副本从 7 份减至 4 份测算，同等空间理论上可多存 75% 的片源。"
  ],
  [
    "利用空闲机顶盒为附近用户分发视频，分担中心节点的流量。",
    "晚高峰视频流量集中，部分家庭设备的空闲上传带宽却没有利用。",
    "286 台试点终端累计分发 14.82 TB，峰值带宽达到 327 Mbps。"
  ],
  [
    "在借用家庭设备带宽时，优先保障用户正常看电视。",
    "机顶盒性能有差异，设备忙碌或断开时继续分发会影响观看。",
    "发现超载就减少分发或退出调度，保留常规节点接替服务。"
  ]
][modeIndex];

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
        <div className="flex items-center justify-between gap-2">
          <h2 className="truncate font-display text-[17px] font-bold leading-snug tracking-tight text-obsidian">
            {projectInfra.title}
          </h2>
          <span className="shrink-0 whitespace-nowrap rounded-full bg-tangerine/12 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#C2410C]">
            {projectInfra.badge}
          </span>
        </div>

        {/* Crisp Positioning / Pain / Value summary */}
        <dl className="mt-2.5 space-y-1 text-xs leading-relaxed">
          <div>
            <dt className="inline font-bold text-obsidian">产品定位：</dt>
            <dd className="inline text-obsidian/75">{brief[0]}</dd>
          </div>
          <div>
            <dt className="inline font-bold text-[#B45309]">解决痛点：</dt>
            <dd className="inline text-obsidian/75">{brief[1]}</dd>
          </div>
          <div>
            <dt className="inline font-bold text-[#047857]">核心业务价值：</dt>
            <dd className="inline font-medium text-obsidian">{brief[2]}</dd>
          </div>
        </dl>

        {/* Full uncropped architecture diagram preview (updates live with selected mode) */}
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
          className="group mt-3.5 block w-full overflow-hidden rounded-inner border border-stoneBorder bg-canvas text-left transition-colors hover:border-tangerine/60"
          title="点击放大查看架构图"
        >
          <div className="flex aspect-[16/10] w-full items-center justify-center bg-[#F7F5F0] p-1.5">
            <img
              src={activeMode.image}
              alt={activeMode.imageCaption}
              className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </div>
          <div className="flex items-center justify-between gap-2 border-t border-stoneBorder/80 bg-porcelain px-2.5 py-1.5 text-[11px]">
            <span className="truncate font-medium text-obsidian/75">{activeMode.imageCaption}</span>
            <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#C2410C]">
              <ZoomIn className="h-3 w-3" />
              放大查看
            </span>
          </div>
        </button><div className="mt-2 text-xs leading-relaxed text-obsidian/75"><strong className="text-cobalt">{designNotes[activeMode.image]?.[0]}</strong><br />{designNotes[activeMode.image]?.[1]}</div>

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
              <div className="mt-1 flex items-center gap-1.5 font-mono text-[11px] text-obsidian/70">
                <ShieldCheck className="h-3.5 w-3.5 text-emeraldLive" />
                <span>
                  {running ? `边缘生效倒计时 ${secondsLeft}s` : `示例指标 ${activeMode.latency}`}
                </span>
              </div>
            </div>
          </div>

          <p className="mt-2 text-xs leading-relaxed text-obsidian/80">
            {activeMode.note}
          </p>

          {/* Symmetrical 2x2 mode grid (eliminates 3+1 orphan wrap) */}
          <div className="mt-2.5 grid grid-cols-2 gap-1.5">
            {projectInfra.modes.map((m, idx) => {
              const active = idx === modeIndex;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => handleSelectMode(idx)}
                  aria-pressed={active}
                  className={`rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition-all active:scale-95 ${
                    active
                      ? 'bg-obsidian text-white shadow-sm'
                      : 'border border-stoneBorder bg-porcelain text-obsidian/75 hover:border-obsidian/40 hover:text-obsidian'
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
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-stoneBorder/75 pt-3">
        <a
          href={projectInfra.secondaryDemoUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => sound.play('click')}
          className="tactile-btn border border-stoneBorder bg-canvas px-3 py-2 text-xs text-obsidian hover:border-tangerine hover:text-[#C2410C]"
        >
          {projectInfra.secondaryDemoLabel}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
        <a
          href={projectInfra.primaryDemoUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => sound.play('click')}
          className="tactile-btn bg-obsidian px-3 py-2 text-xs text-white hover:bg-cobalt"
        >
          {projectInfra.primaryDemoLabel}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </article>
  );
};

const designNotes: Record<string, string[]> = {
  "./atlas/business-1.png": [
    "意图识别 · Skill 编排 · 人工接管",
    "客户说页面还是旧的，先区分缓存刷新和源站排障。地址不全先补充，执行后按任务编号回查。"
  ],
  "./atlas/business-2.png": [
    "RAG · 混合检索 · 引用溯源",
    "实时数字查询报表接口，排障经验检索授权手册。将统计时段、文档版本和来源随结果返回。"
  ],
  "./atlas/business-3.png": [
    "离线评测 · 轨迹归因 · 版本回归",
    "固定样本和工具环境，逐步比较工具选择、参数、引用和最终结果，定位首次偏差。"
  ],
  "./atlas/business-4.png": [
    "最小权限 · 敏感数据分级 · 审计",
    "把身份、资源范围和读写权限落实到每次工具调用。审计保留策略版本和脱敏证据。"
  ],
  "./atlas/yanxu-harness.png": [
    "Pi Agent · Agent Loop · Harness",
    "用任务范围限定证据，用程序约束工具执行。缺件和冲突转人工，复核后只保存待审草稿。"
  ],
  "./atlas/business-6.png": [
    "模型路由 · 限流降级 · 服务准入",
    "先按数据边界筛选可用模型，再比较成本和时延。外部服务故障也不能改变原有授权范围。"
  ],
  "./atlas/business-7.png": [
    "确定性路由 · 容灾切换 · 收益测算",
    "同厂商优先，跨厂商互备。播放链路按规则选路，异常日志可供离线分析。"
  ],
  "./atlas/business-8.png": [
    "策略分流 · 对照实验 · 体验保护",
    "先筛选空闲终端，再匹配附近片段。用常规节点作对照，同时看带宽分担和播放质量。"
  ],
  "./atlas/business-9.png": [
    "状态管理 · 过载保护 · 自动恢复",
    "终端繁忙时停止分配新任务，常规节点接手。恢复前观察一段稳定期，降低频繁切换。"
  ]
};
