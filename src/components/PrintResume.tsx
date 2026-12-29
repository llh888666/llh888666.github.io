import React from 'react';
import { OPTIMIZED_RESUME } from '../resumeData';

interface PrintResumeProps {
  standalone?: boolean;
}

const PageFooter: React.FC<{ page: string }> = ({ page }) => (
  <footer className="mt-auto flex items-center justify-between border-t border-[#E2E8F0] pt-2 text-[9.5px] text-[#64748B]">
    <span>李立宏 / AI 产品经理</span>
    <span className="font-mono font-semibold">{page} / 04</span>
  </footer>
);

export const PrintResume: React.FC<PrintResumeProps> = ({ standalone = false }) => {
  const r = OPTIMIZED_RESUME;
  const page1Projects = r.coreProjects.filter((p) => p.index === '01');
  const page2Projects = r.coreProjects.filter((p) => p.index !== '01');

  return (
    <article
      className={`${
        standalone ? 'resume-standalone mx-auto my-0 bg-white' : 'print-only'
      } resume-doc text-[#14161B]`}
    >
      {/* ===================== PAGE 1 ===================== */}
      <div className="resume-page flex flex-col">
        {/* Top Header with Portrait Photo */}
        <header className="flex items-start justify-between gap-4 pb-2.5">
          <div className="min-w-0 flex-1">
            <h1 className="text-[24px] font-extrabold leading-tight tracking-tight text-[#0F172A]">
              {r.header.name}
            </h1>
            <p className="mt-1 text-[12.5px] font-bold text-[#1D4ED8]">{r.header.headline}</p>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[10.2px] text-[#475569]">
              <span>电话 {r.header.phone}</span>
              <span>|</span>
              <span>微信 {r.header.wechat}</span>
              <span>|</span>
              <span>{r.header.email}</span>
              <span>|</span>
              <span className="font-medium text-[#1E293B]">{r.header.educationShort}</span>
            </div>
          </div>
          <img
            src={r.header.photo}
            alt={r.header.name}
            className="h-[72px] w-[56px] shrink-0 rounded-[4px] border border-[#CBD5E1] object-cover object-top"
          />
        </header>

        {/* Personal Summary */}
        <section className="mt-1.5">
          <h2 className="resume-h2">个人总结</h2>
          <div className="mt-1.5 space-y-1 text-[10.3px] leading-[1.52] text-[#1E293B]">
            {r.summary.map((item) => (
              <p key={item.label}>
                <strong className="mr-1.5 text-[#1D4ED8]">{item.label}</strong>
                {item.text}
              </p>
            ))}
          </div>
        </section>

        {/* Portfolio Callout Box with clickable links */}
        <section className="mt-2.5 rounded-[6px] border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-2 text-[10.2px] leading-[1.48]">
          <div className="flex flex-wrap items-center justify-between gap-2 font-bold text-[#1E3A8A]">
            <span>{r.portfolioBox.title}</span>
            <span className="flex flex-wrap items-center gap-3 font-mono text-[10px] font-semibold">
              <a
                href={r.portfolioBox.domesticUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1D4ED8] hover:underline"
              >
                {r.portfolioBox.domesticLabel} {r.portfolioBox.domesticUrl}
              </a>
              <a
                href={r.portfolioBox.overseasUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1D4ED8] hover:underline"
              >
                {r.portfolioBox.overseasLabel} {r.portfolioBox.overseasUrl}
              </a>
            </span>
          </div>
          <p className="mt-0.5 text-[#1E293B]">{r.portfolioBox.description}</p>
        </section>

        {/* Work Experience */}
        <section className="mt-3">
          <h2 className="resume-h2">工作经历</h2>
          <div className="mt-1.5 space-y-2">
            {r.workExperience.map((w) => (
              <div key={w.company} className="resume-block">
                <div className="flex items-baseline justify-between gap-2">
                  <div className="text-[11.2px] font-bold text-[#0F172A]">
                    {w.company}
                    <span className="ml-2 font-semibold text-[#1D4ED8]">{w.role}</span>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] font-semibold text-[#475569]">
                    {w.period}
                  </span>
                </div>
                <div className="mt-1 space-y-1 text-[10.2px] leading-[1.5] text-[#1E293B]">
                  {w.bullets.map((b) => (
                    <p key={b.label}>
                      <strong className="mr-1.5 text-[#1D4ED8]">{b.label}</strong>
                      {b.text}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Internships */}
        <section className="mt-3">
          <h2 className="resume-h2">实习经历</h2>
          <div className="mt-1.5 space-y-1.5">
            {r.internships.map((w) => (
              <div key={w.company} className="resume-block">
                <div className="flex items-baseline justify-between gap-2">
                  <div className="text-[11px] font-bold text-[#0F172A]">
                    {w.company}
                    <span className="ml-2 font-semibold text-[#1D4ED8]">{w.role}</span>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] font-semibold text-[#475569]">
                    {w.period}
                  </span>
                </div>
                <div className="mt-0.5 space-y-0.5 text-[10.2px] leading-[1.48] text-[#1E293B]">
                  {w.bullets.map((b) => (
                    <p key={b.label}>
                      <strong className="mr-1.5 text-[#1D4ED8]">{b.label}</strong>
                      {b.text}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Core Project 01 */}
        <section className="mt-3">
          <h2 className="resume-h2">核心项目经历</h2>
          <div className="mt-1.5 space-y-2">
            {page1Projects.map((p) => (
              <div key={p.index} className="resume-block">
                <div className="flex items-baseline justify-between gap-2">
                  <div className="text-[11.2px] font-bold text-[#0F172A]">
                    <span className="mr-1.5 font-mono text-[#1D4ED8]">{p.index}</span>
                    {p.title}
                    <span className="ml-2 font-semibold text-[#1D4ED8]">{p.role}</span>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] font-semibold text-[#475569]">
                    {p.period}
                  </span>
                </div>
                <p className="mt-0.5 text-[10.2px] leading-[1.48] text-[#334155]">{p.background}</p>
                <div className="mt-1 space-y-1 text-[10.2px] leading-[1.48] text-[#1E293B]">
                  {p.bullets.map((b) => (
                    <p key={b.label}>
                      <strong className="mr-1.5 text-[#1D4ED8]">{b.label}</strong>
                      {b.text}
                    </p>
                  ))}
                </div>
                <div className="mt-1.5 rounded-r-[4px] border-l-[3px] border-[#059669] bg-[#F0FDF4] px-2.5 py-1 text-[10.2px] leading-[1.46] text-[#0F172A]">
                  <strong className="mr-1.5 text-[#047857]">项目成效</strong>
                  <span className="font-semibold">{p.result}</span>
                </div>
                {p.demoUrl && (
                  <p className="mt-1 font-mono text-[9.8px] text-[#1D4ED8]">
                    {p.demoLabel} /{' '}
                    <a href={p.demoUrl} target="_blank" rel="noopener noreferrer" className="underline">
                      {p.demoUrl}
                    </a>
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        <PageFooter page="01" />
      </div>

      {/* ===================== PAGE 2 ===================== */}
      <div className="resume-page resume-page-break flex flex-col">
        <section>
          <h2 className="resume-h2">核心项目经历 / 续</h2>
          <div className="mt-1.5 space-y-2.5">
            {page2Projects.map((p) => (
              <div key={p.index} className="resume-block">
                <div className="flex items-baseline justify-between gap-2">
                  <div className="text-[11.2px] font-bold text-[#0F172A]">
                    <span className="mr-1.5 font-mono text-[#1D4ED8]">{p.index}</span>
                    {p.title}
                    <span className="ml-2 font-semibold text-[#1D4ED8]">{p.role}</span>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] font-semibold text-[#475569]">
                    {p.period}
                  </span>
                </div>
                <p className="mt-0.5 text-[10.1px] leading-[1.46] text-[#334155]">{p.background}</p>
                <div className="mt-1 space-y-1 text-[10.1px] leading-[1.48] text-[#1E293B]">
                  {p.bullets.map((b) => (
                    <p key={b.label}>
                      <strong className="mr-1.5 text-[#1D4ED8]">{b.label}</strong>
                      {b.text}
                    </p>
                  ))}
                </div>
                <div className="mt-1.5 rounded-r-[4px] border-l-[3px] border-[#059669] bg-[#F0FDF4] px-2.5 py-1 text-[10.1px] leading-[1.46] text-[#0F172A]">
                  <strong className="mr-1.5 text-[#047857]">项目成效</strong>
                  <span className="font-semibold">{p.result}</span>
                </div>
                {(p.demoUrl || p.extraUrl) && (
                  <div className="mt-1 flex flex-wrap items-center justify-between gap-2 font-mono text-[9.8px] text-[#1D4ED8]">
                    {p.demoUrl && (
                      <span>
                        {p.demoLabel} /{' '}
                        <a href={p.demoUrl} target="_blank" rel="noopener noreferrer" className="underline">
                          {p.demoUrl}
                        </a>
                      </span>
                    )}
                    {p.extraUrl && (
                      <a
                        href={p.extraUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-sans font-bold text-[#1D4ED8] underline"
                      >
                        {p.extraLabel} ↗
                      </a>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="mt-2.5">
          <h2 className="resume-h2">教育经历</h2>
          <div className="mt-1.5 resume-block">
            <div className="flex items-baseline justify-between gap-2">
              <div className="text-[11px] font-bold text-[#0F172A]">
                {r.education.school} · {r.education.tag}
                <span className="ml-2 font-semibold text-[#1E293B]">{r.education.major}</span>
                <span className="ml-2 font-mono text-[10.2px] text-[#1D4ED8]">
                  GPA {r.education.gpa}
                </span>
              </div>
              <span className="shrink-0 font-mono text-[10px] font-semibold text-[#475569]">
                {r.education.period}
              </span>
            </div>
            <p className="mt-0.5 text-[10px] leading-[1.46] text-[#1E293B]">
              {r.education.honors}。主修课程：{r.education.courses}。
            </p>
          </div>
        </section>

        {/* Professional Skills & Certifications */}
        <section className="mt-2.5">
          <h2 className="resume-h2">专业技能与资质</h2>
          <div className="mt-1.5 space-y-1 text-[10px] leading-[1.48] text-[#1E293B]">
            {r.skills.map((s) => (
              <p key={s.label}>
                <strong className="mr-1.5 text-[#1D4ED8]">{s.label}</strong>
                {s.text}
              </p>
            ))}
          </div>
        </section>

        <PageFooter page="02" />
      </div>

      {/* ===================== PAGE 3: APPENDIX FIGURES 1 & 2 ===================== */}
      <div className="resume-page resume-page-break flex flex-col">
        <h2 className="resume-h2 text-[13px]">核心项目架构图谱 / 智能运维与研发效能</h2>
        <div className="mt-2.5 space-y-3">
          {r.appendixPage1.map((fig) => (
            <figure key={fig.code} className="resume-block">
              <div className="pb-1">
                <div className="text-[11.2px] font-bold text-[#1D4ED8]">
                  {fig.code}　{fig.title}
                </div>
                <div className="mt-0.5 text-[9.5px] text-[#64748B]">{fig.subtitle}</div>
              </div>
              <div className="flex items-center justify-center rounded-[6px] border border-[#E2E8F0] bg-white p-1.5">
                <img
                  src={fig.src}
                  alt={fig.title}
                  className={
                    fig.code === '图 2'
                      ? 'max-h-[405px] w-full object-contain'
                      : 'max-h-[345px] w-full object-contain'
                  }
                />
              </div>
              <figcaption className="mt-1 text-[9.8px] leading-[1.45] text-[#334155]">
                {fig.caption}
              </figcaption>
            </figure>
          ))}
        </div>
        <PageFooter page="03" />
      </div>

      {/* ===================== PAGE 4: APPENDIX FIGURES 3 & 4 ===================== */}
      <div className="resume-page resume-page-break flex flex-col">
        <h2 className="resume-h2 text-[13px]">核心项目架构图谱 / 模型服务与内容调度</h2>
        <div className="mt-2.5 space-y-3">
          {r.appendixPage2.map((fig) => (
            <figure key={fig.code} className="resume-block">
              <div className="pb-1">
                <div className="text-[11.2px] font-bold text-[#1D4ED8]">
                  {fig.code}　{fig.title}
                </div>
                <div className="mt-0.5 text-[9.5px] text-[#64748B]">{fig.subtitle}</div>
              </div>
              <div className="flex items-center justify-center rounded-[6px] border border-[#E2E8F0] bg-white p-1.5">
                <img
                  src={fig.src}
                  alt={fig.title}
                  className="max-h-[330px] w-full object-contain"
                />
              </div>
              <figcaption className="mt-1 text-[9.8px] leading-[1.45] text-[#334155]">
                {fig.caption}
              </figcaption>
            </figure>
          ))}

          {/* IPTV 3-card quantified storage impact strip */}
          <div className="grid grid-cols-3 gap-3 pt-1">
            {r.iptvMetrics.map((m) => (
              <div
                key={m.label}
                className="rounded-[6px] border border-[#DBEAFE] bg-[#EFF6FF] px-3.5 py-2.5"
              >
                <div className="text-[18px] font-extrabold tracking-tight text-[#1D4ED8]">
                  {m.value}
                </div>
                <div className="mt-0.5 text-[10px] font-medium text-[#334155]">{m.label}</div>
              </div>
            ))}
          </div>
          <p className="text-[9.5px] text-[#64748B]">{r.iptvMetricNote}</p>
        </div>
        <PageFooter page="04" />
      </div>
    </article>
  );
};
