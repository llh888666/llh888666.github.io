import React, { useState } from 'react';
import { GripVertical, Shuffle, RotateCcw } from 'lucide-react';
import { SITE_CONTENT, SkillChip } from '../content';
import { sound } from '../sound';

const CATEGORY_STYLES: Record<SkillChip['category'], string> = {
  ai: 'border-cobalt/25 bg-cobalt/[0.07] text-cobalt hover:bg-cobalt hover:text-white',
  eng: 'border-obsidian/15 bg-obsidian/[0.05] text-obsidian hover:bg-obsidian hover:text-white',
  infra: 'border-tangerine/30 bg-tangerine/[0.09] text-[#C2410C] hover:bg-tangerine hover:text-white',
  product: 'border-emeraldLive/30 bg-emeraldLive/[0.09] text-[#047857] hover:bg-emeraldLive hover:text-white',
};

export const SkillsPlaygroundTile: React.FC = () => {
  const { skillsTile } = SITE_CONTENT;
  const [chips, setChips] = useState<SkillChip[]>([...skillsTile.items]);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);
  const [popId, setPopId] = useState<string | null>(null);

  const triggerPop = (id: string) => {
    setPopId(id);
    window.setTimeout(() => setPopId((curr) => (curr === id ? null : curr)), 220);
  };

  const handleDragStart = (idx: number) => {
    setDragIndex(idx);
    sound.play('tick');
  };

  const handleDragOver = (e: React.DragEvent, idx: number) => {
    e.preventDefault();
    if (overIndex !== idx) setOverIndex(idx);
  };

  const handleDrop = (targetIdx: number) => {
    if (dragIndex === null || dragIndex === targetIdx) {
      setDragIndex(null);
      setOverIndex(null);
      return;
    }
    setChips((prev) => {
      const next = [...prev];
      const [moved] = next.splice(dragIndex, 1);
      next.splice(targetIdx, 0, moved);
      triggerPop(moved.id);
      return next;
    });
    sound.play('pop');
    setDragIndex(null);
    setOverIndex(null);
  };

  const handleClickPromote = (idx: number) => {
    setChips((prev) => {
      const next = [...prev];
      const [picked] = next.splice(idx, 1);
      // Clicking top item cycles it to the end; clicking any other brings it to front
      if (idx === 0) {
        next.push(picked);
      } else {
        next.unshift(picked);
      }
      triggerPop(picked.id);
      return next;
    });
    sound.play('tick');
  };

  const handleShuffle = () => {
    setChips((prev) => {
      const next = [...prev];
      for (let i = next.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [next[i], next[j]] = [next[j], next[i]];
      }
      return next;
    });
    sound.play('pop');
  };

  const handleReset = () => {
    setChips([...skillsTile.items]);
    sound.play('click');
  };

  return (
    <section
      className="bento-tile flex h-full flex-col justify-between p-5 sm:p-6"
      aria-label="可拖拽技能标签游乐场"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-[18px] font-bold tracking-tight text-obsidian">
              {skillsTile.title}
            </h2>
            <p className="mt-0.5 text-xs text-obsidian/70">{skillsTile.hint}</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleShuffle}
              className="tactile-btn min-h-[34px] border border-stoneBorder bg-canvas px-3 py-1.5 text-xs text-obsidian/85 hover:border-cobalt hover:text-cobalt"
            >
              <Shuffle className="h-3.5 w-3.5" />
              {skillsTile.shuffleLabel}
            </button>
            <button
              type="button"
              onClick={handleReset}
              aria-label={skillsTile.resetLabel}
              title={skillsTile.resetLabel}
              className="tactile-btn min-h-[34px] min-w-[34px] border border-stoneBorder bg-canvas p-1.5 text-obsidian/75 hover:border-obsidian hover:text-obsidian"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {chips.map((chip, idx) => {
            const isDragging = dragIndex === idx;
            const isOver = overIndex === idx && dragIndex !== idx;
            const isPopped = popId === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                draggable
                onDragStart={() => handleDragStart(idx)}
                onDragOver={(e) => handleDragOver(e, idx)}
                onDragLeave={() => setOverIndex(null)}
                onDrop={() => handleDrop(idx)}
                onDragEnd={() => {
                  setDragIndex(null);
                  setOverIndex(null);
                }}
                onClick={() => handleClickPromote(idx)}
                className={`group inline-flex min-h-[36px] cursor-grab items-center gap-1 rounded-full border px-2.5 py-1.5 text-xs font-medium transition-all duration-150 active:scale-95 active:cursor-grabbing sm:gap-1.5 sm:px-3.5 sm:py-2 sm:text-[13px] ${
                  CATEGORY_STYLES[chip.category]
                } ${isDragging ? 'opacity-45' : ''} ${
                  isOver ? 'scale-105 ring-2 ring-cobalt/40' : ''
                } ${isPopped ? 'scale-105' : ''}`}
              >
                <GripVertical className="h-3.5 w-3.5 opacity-50 transition-opacity group-hover:opacity-95" />
                <span className="font-mono text-[10px] opacity-65">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{chip.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Legend & priority indicator */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-stoneBorder/75 pt-3.5 text-[11.5px] text-obsidian/70">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-cobalt" /> 智能体与评测
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-tangerine" /> 云网与算力
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emeraldLive" /> 产品与效能
          </span>
        </div>
        <span className="font-mono text-obsidian/70">当前置顶：{chips[0]?.label}</span>
      </div>
    </section>
  );
};
