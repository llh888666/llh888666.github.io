import React, { useState } from 'react';
import { ArrowUpRight, Layers, ShieldAlert, Database, Activity, ZoomIn } from 'lucide-react';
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

      {/* Interactive split preview: full uncropped diagram (left) + Positioning/Pain/Value (right) */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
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
<div className="mt-2 text-xs leading-relaxed text-obsidian/75"><strong className="text-cobalt">{designNotes[current.image]?.[0]}</strong><br />{designNotes[current.image]?.[1]}</div>
        </div>

        {/* Right: Structured Positioning / Pain / Business Value */}
        <div className="flex flex-col justify-between rounded-inner border border-stoneBorder bg-canvas/60 p-4 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white"
                style={{ backgroundColor: current.accent }}
              >
                {current.roleTag}
              </span>
              <span className="font-mono text-[11px] font-medium text-obsidian/70">
                {current.stackBadge}
              </span>
            </div>

            <h3 className="mt-2.5 font-display text-[15.5px] font-bold tracking-tight text-obsidian">
              {current.title}
            </h3>

            <dl className="mt-3 space-y-2.5 text-xs leading-relaxed">
              <div className="rounded-lg border border-stoneBorder/80 bg-porcelain p-2.5">
                <dt className="font-bold text-obsidian">产品定位</dt>
                <dd className="mt-0.5 text-obsidian/80">{current.positioning}</dd>
              </div>
              <div className="rounded-lg border border-amber-200/90 bg-amber-50/60 p-2.5">
                <dt className="font-bold text-[#B45309]">解决痛点</dt>
                <dd className="mt-0.5 text-obsidian/80">{current.pain}</dd>
              </div>
              <div className="rounded-lg border border-emerald-200/90 bg-emerald-50/60 p-2.5">
                <dt className="font-bold text-[#047857]">核心业务价值</dt>
                <dd className="mt-0.5 font-medium text-obsidian">{current.value}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-3 rounded-lg border border-stoneBorder/90 bg-porcelain px-3 py-2 text-[11.5px] leading-relaxed">
            <span className="font-bold text-obsidian">协同分工：</span>
            <span className="text-obsidian/75">{current.synergyNote}</span>
          </div>
        </div>
      </div>
    </section>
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
