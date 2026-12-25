import React from 'react';
import { SITE_CONTENT } from '../content';

export const PrintResume: React.FC = () => {
  const { profile, career, skillsTile, printResume } = SITE_CONTENT;

  return (
    <article className="print-only mx-auto max-w-[780px] text-obsidian">
      {/* Header */}
      <header className="border-b-2 border-obsidian pb-4">
        <div className="flex items-baseline justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-extrabold tracking-tight">{profile.name}</h1>
            <p className="mt-1 text-sm font-semibold">{profile.roleTagline}</p>
          </div>
          <div className="text-right font-mono text-[11px] leading-relaxed">
            <div>电话：{profile.phone} · 微信：{profile.wechat}</div>
            <div>邮箱：{profile.email}</div>
            <div>{profile.githubUrl}</div>
            <div>{profile.portfolioUrl}</div>
          </div>
        </div>
        <p className="mt-3 text-xs leading-relaxed">
          {profile.bioLines.join(' ')}
        </p>
      </header>

      {/* Experience */}
      <section className="mt-5">
        <h2 className="border-b border-obsidian/30 pb-1 font-display text-sm font-bold uppercase tracking-wider">
          工作与实习履历
        </h2>
        <div className="mt-3 space-y-3">
          {career.entries.map((entry) => (
            <div key={entry.company}>
              <div className="flex items-baseline justify-between gap-2">
                <div className="text-xs font-bold">
                  {entry.company} · {entry.role}
                </div>
                <div className="font-mono text-[11px]">{entry.period}</div>
              </div>
              <p className="mt-0.5 text-xs leading-relaxed">{entry.summary}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Selected Projects */}
      <section className="mt-5">
        <h2 className="border-b border-obsidian/30 pb-1 font-display text-sm font-bold uppercase tracking-wider">
          代表项目与演示地址
        </h2>
        <div className="mt-3 space-y-3">
          {printResume.selectedProjects.map((proj) => (
            <div key={proj.name}>
              <div className="text-xs font-bold">{proj.name}</div>
              <p className="mt-0.5 text-xs leading-relaxed">{proj.summary}</p>
              <div className="mt-0.5 font-mono text-[10.5px]">在线演示：{proj.link}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="mt-5">
        <h2 className="border-b border-obsidian/30 pb-1 font-display text-sm font-bold uppercase tracking-wider">
          核心专长与技术栈
        </h2>
        <p className="mt-2 text-xs leading-relaxed">
          {skillsTile.items.map((item) => item.label).join(' · ')}
        </p>
      </section>

      {/* Education & Certifications */}
      <section className="mt-5">
        <h2 className="border-b border-obsidian/30 pb-1 font-display text-sm font-bold uppercase tracking-wider">
          教育背景与专业认证
        </h2>
        <div className="mt-2.5 flex items-baseline justify-between gap-2">
          <div className="text-xs font-bold">
            {printResume.education.school} · {printResume.education.major}
          </div>
          <div className="font-mono text-[11px]">{printResume.education.period}</div>
        </div>
        <p className="mt-0.5 text-xs leading-relaxed">{printResume.education.detail}</p>
        <p className="mt-1.5 text-xs leading-relaxed">专业认证：{printResume.certifications}</p>
      </section>
    </article>
  );
};
