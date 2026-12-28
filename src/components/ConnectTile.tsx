import React, { useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  Github,
  Layers,
  MessageCircle,
  Phone,
  Copy,
  Check,
} from 'lucide-react';
import { SITE_CONTENT } from '../content';
import { sound } from '../sound';

interface ConnectTileProps {
  onOpenBooking: (presetTopic?: string) => void;
  onNotify: (msg: string) => void;
}

export const ConnectTile: React.FC<ConnectTileProps> = ({ onOpenBooking, onNotify }) => {
  const { connectTile } = SITE_CONTENT;
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const getPortalIcon = (id: string) => {
    if (id === 'wechat') return <MessageCircle className="h-4 w-4" />;
    if (id === 'phone') return <Phone className="h-4 w-4" />;
    if (id === 'github') return <Github className="h-4 w-4" />;
    return <Layers className="h-4 w-4" />;
  };

  const handleCopy = async (id: string, value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      sound.play('success');
      setCopiedId(id);
      onNotify(`已复制${label}：${value}`);
      window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1800);
    } catch {
      onNotify(`${label}：${value}`);
    }
  };

  return (
    <section
      className="bento-tile relative flex h-full flex-col justify-between overflow-hidden p-5 sm:p-6"
      aria-label="联系方式与项目演示直达"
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
            <p className="mt-1 text-xs leading-relaxed text-obsidian/70">
              {connectTile.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              sound.play('pop');
              onOpenBooking();
            }}
            className="tactile-btn min-h-[36px] shrink-0 bg-cobalt px-3.5 py-2 text-xs text-white shadow-sm hover:bg-cobalt/90"
          >
            <Calendar className="h-3.5 w-3.5" />
            预约交流
          </button>
        </div>

        {/* 4 Direct Portals: WeChat, Phone, Product Lab, GitHub */}
        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {connectTile.portals.map((portal) => {
            if (portal.copyValue) {
              const isCopied = copiedId === portal.id;
              return (
                <button
                  key={portal.id}
                  type="button"
                  onClick={() => handleCopy(portal.id, portal.copyValue!, portal.label)}
                  className="group flex items-center justify-between rounded-inner border border-stoneBorder bg-canvas/70 px-3.5 py-2.5 text-left transition-all duration-150 hover:border-emeraldLive/50 hover:bg-porcelain hover:shadow-sm active:scale-[0.98]"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-porcelain text-emeraldLive shadow-sm ring-1 ring-stoneBorder transition-colors group-hover:bg-emeraldLive group-hover:text-white group-hover:ring-emeraldLive">
                      {getPortalIcon(portal.id)}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-[13px] font-semibold text-obsidian">
                        {portal.label}
                      </div>
                      <div className="truncate font-mono text-[11px] text-obsidian/70">
                        {isCopied ? '已复制到剪贴板' : portal.sublabel}
                      </div>
                    </div>
                  </div>
                  {isCopied ? (
                    <Check className="h-4 w-4 shrink-0 text-emeraldLive" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 shrink-0 text-obsidian/40 transition-colors group-hover:text-emeraldLive" />
                  )}
                </button>
              );
            }

            return (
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
                    <div className="truncate font-mono text-[11px] text-obsidian/70">
                      {portal.sublabel}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-obsidian/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cobalt" />
              </a>
            );
          })}
        </div>
      </div>

      {/* Quick topic triggers + preserved secondary links */}
      <div className="relative z-10 mt-4 border-t border-stoneBorder/75 pt-3.5">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-obsidian/75">
            {connectTile.topicsTitle}
          </span>
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <a
              href="https://llh888666.github.io/product-lab/yanxu/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.play('click')}
              className="inline-flex min-h-[38px] items-center gap-1 rounded-xl bg-[#07685F] px-3.5 py-2 text-[13px] font-bold text-white shadow-sm transition-colors hover:bg-[#06534C]"
            >
              进入研序工作台
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://github.com/llh888666/xhs-workbench"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.play('click')}
              className="inline-flex min-h-[34px] items-center gap-0.5 px-2 text-obsidian/75 hover:text-cobalt"
            >
              小红书工作台
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://llh888666.github.io/product-lab/#portfolio"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.play('click')}
              className="inline-flex min-h-[34px] items-center gap-0.5 px-2 font-semibold text-cobalt hover:underline"
            >
              16 张架构图谱
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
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
              className="min-h-[34px] rounded-full border border-tangerine/35 bg-tangerine/[0.08] px-3 py-1.5 text-xs font-semibold text-[#C2410C] transition-all hover:border-tangerine hover:bg-tangerine hover:text-white active:scale-95"
            >
              {topic}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
