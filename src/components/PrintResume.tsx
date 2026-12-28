import React from 'react';
import { OPTIMIZED_RESUME } from '../resumeData';

interface PrintResumeProps {
  standalone?: boolean;
}

export const PrintResume: React.FC<PrintResumeProps> = ({ standalone = false }) => {
  const r = OPTIMIZED_RESUME;

  return (
    <article
      className={`${
        standalone ? 'resume-standalone mx-auto my-0 bg-white' : 'print-only'
      } resume-doc text-[#14161B]`}
    >
      {/* ===================== PAGE 1 & 2: CORE RESUME ===================== */}
      <div className="resume-body">
        {/* Top Header with Portrait Photo */}
        <header className="flex items-start justify-between gap-4 border-b-2 border-[#1D4ED8] pb-3">
          <div className="min-w-0 flex-1">
            <h1 className="text-[24px] font-extrabold leading-tight tracking-tight text-[#0F172A]">
              {r.header.name}
            </h1>
            <p className="mt-1 text-[12.5px] font-bold text-[#1D4ED8]">{r.header.headline}</p>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[10.5px] text-[#475569]">
              <span>电话：{r.header.phone}</span>
              <span>|</span>
              <span>微信：{r.header.wechat}</span>
              <span>|</span>
              <span>{r.header.email}</span>
              <span>|</span>
              <span>{r.header.educationShort}</span>
            </div>
          </div>
          <img
            src={r.header.photo}
            alt={r.header.name}
            className="h-[74px] w-[58px] shrink-0 rounded-[4px] border border-[#CBD5E1] object-cover object-top"
          />
        </header>

        {/* Personal Summary */}
        <section className="resume-section mt-3">
          <h2 className="resume-h2">个人总结</h2>
          <ul className="mt-1.5 space-y-1 text-[10.5px] leading-[1.52] text-[#1E293B]">
            {r.summary.map((item) => (
              <li key={item.label} className="resume-li">
                <strong className="text-[#0F172A]">{item.label}：</strong>
                {item.text}
              </li>
            ))}
          </ul>
        </section>

        {/* Portfolio Callout Box */}
        <section className="mt-2.5 rounded-[6px] border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-2 text-[11px] leading-[1.48]">
          <div className="flex flex-wrap items-center justify-between gap-2 font-bold text-[#1E3A8A]">
            <span>{r.portfolioBox.title}</span>
            <span className="font-mono text-[10px] font-semibold">
              {r.portfolioBox.domesticLabel}：{r.portfolioBox.domesticUrl} ｜{' '}
              {r.portfolioBox.overseasLabel}：{r.portfolioBox.overseasUrl}
            </span>
          </div>
          <p className="mt-0.5 text-[#1E293B]">{r.portfolioBox.description}</p>
        </section>

        {/* Work Experience */}
        <section className="resume-section mt-3">
          <h2 className="resume-h2">工作经历</h2>
          <div className="mt-1.5 space-y-2.5">
            {r.workExperience.map((w) => (
              <div key={w.company} className="resume-block">
                <div className="flex items-baseline justify-between gap-2">
                  <div className="text-[12px] font-bold text-[#0F172A]">
                    {w.company}
                    <span className="ml-2 font-semibold text-[#1D4ED8]">{w.role}</span>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] font-semibold text-[#475569]">
                    {w.period}
                  </span>
                </div>
                <ul className="mt-1 space-y-0.5 text-[10.6px] leading-[1.5] text-[#1E293B]">
                  {w.bullets.map((b) => (
                    <li key={b.label} className="resume-li">
                      <strong className="text-[#0F172A]">【{b.label}】</strong>
                      {b.text}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Internships */}
        <section className="resume-section mt-3">
          <h2 className="resume-h2">实习经历</h2>
          <div className="mt-1.5 space-y-2">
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
                <ul className="mt-0.5 space-y-0.5 text-[11px] leading-[1.48] text-[#1E293B]">
                  {w.bullets.map((b) => (
                    <li key={b.label} className="resume-li">
                      <strong className="text-[#0F172A]">【{b.label}】</strong>
                      {b.text}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
        {/* Core Projects */}
        <section className="resume-section mt-3">
          <h2 className="resume-h2">核心项目经历</h2>
          <div className="mt-1.5 space-y-2.5">
            {r.coreProjects.map((p) => (
              <div key={p.index} className={p.index === "02" ? "resume-block resume-page-break" : "resume-block"}>
                <div className="flex items-baseline justify-between gap-2">
                  <div className="text-[12px] font-bold text-[#0F172A]">
                    <span className="mr-1.5 font-mono text-[#1D4ED8]">{p.index}</span>
                    {p.title}
                    <span className="ml-2 font-semibold text-[#334155]">{p.role}</span>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] font-semibold text-[#475569]">
                    {p.period}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] leading-[1.48] text-[#334155]">{p.background}</p>
                <ul className="mt-1 space-y-0.5 text-[10.6px] leading-[1.5] text-[#1E293B]">
                  {p.bullets.map((b) => (
                    <li key={b.label} className="resume-li">
                      <strong className="text-[#0F172A]">【{b.label}】</strong>
                      {b.text}
                    </li>
                  ))}
                </ul>
                <p className="mt-0.5 text-[11px] leading-[1.48] text-[#0F172A]">
                  <strong>{p.result}</strong>
                  {p.demoUrl && (
                    <span className="ml-1.5 font-mono text-[9.8px] font-medium text-[#1D4ED8]">
                      ｜ {p.demoLabel}：{p.demoUrl}
                    </span>
                  )}
                </p>
              </div>
            ))}
          </div>
        </section>

        

        {/* Education */}
        <section className="resume-section mt-3">
          <h2 className="resume-h2">教育经历</h2>
          <div className="mt-1.5 resume-block">
            <div className="flex items-baseline justify-between gap-2">
              <div className="text-[11px] font-bold text-[#0F172A]">
                {r.education.school}
                <span className="ml-1.5 rounded bg-[#DBEAFE] px-1.5 py-0.5 text-[9.5px] font-bold text-[#1D4ED8]">
                  {r.education.tag}
                </span>
                <span className="ml-2 font-semibold text-[#334155]">{r.education.major}</span>
              </div>
              <span className="shrink-0 font-mono text-[10px] font-semibold text-[#475569]">
                {r.education.period}
              </span>
            </div>
            <p className="mt-0.5 text-[11px] leading-[1.48] text-[#1E293B]">
              <strong>GPA：</strong>
              {r.education.gpa} ｜ <strong>荣誉奖项：</strong>
              {r.education.honors} ｜ <strong>核心课程：</strong>
              {r.education.courses}
            </p>
          </div>
        </section>

        {/* Professional Skills & Certifications */}
        <section className="resume-section mt-3">
          <h2 className="resume-h2">专业技能与资质</h2>
          <ul className="mt-1.5 space-y-1 text-[10.6px] leading-[1.5] text-[#1E293B]">
            {r.skills.map((s) => (
              <li key={s.label} className="resume-li">
                <strong className="text-[#0F172A]">{s.label}：</strong>
                {s.text}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* ===================== APPENDIX PAGE 1: FIGURES 1 & 2 ===================== */}
      <section className="resume-page-break pt-1">
        <h2 className="resume-h2 text-[13px]">附：核心项目系统架构图谱（一）</h2>
        <div className="mt-3 space-y-4">
          {r.appendixPage1.map((fig) => (
            <figure
              key={fig.code}
              className="resume-block rounded-[8px] border border-[#CBD5E1] bg-white p-2.5"
            >
              <div className="flex items-baseline justify-between gap-2 pb-1.5">
                <span className="text-[11px] font-bold text-[#1D4ED8]">
                  {fig.code}：{fig.title}
                </span>
                <span className="text-[9.5px] text-[#64748B]">{fig.subtitle}</span>
              </div>
              <div className="flex items-center justify-center rounded-[4px] border border-[#E2E8F0] bg-[#F8FAFC] p-1.5">
                <img
                  src={fig.src}
                  alt={fig.title}
                  className={fig.code === "图 2" ? "max-h-[436px] w-full object-contain" : "max-h-[340px] w-full object-contain"}
                />
              </div>
              <figcaption className="mt-1.5 text-[10px] leading-snug text-[#334155]">
                {fig.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ===================== APPENDIX PAGE 2: FIGURES 3 & 4 ===================== */}
      <section className="resume-page-break pt-1">
        <h2 className="resume-h2 text-[13px]">附：核心项目系统架构图谱（二）</h2>
        <div className="mt-3 space-y-4">
          {r.appendixPage2.map((fig) => (
            <figure
              key={fig.code}
              className="resume-block rounded-[8px] border border-[#CBD5E1] bg-white p-2.5"
            >
              <div className="flex items-baseline justify-between gap-2 pb-1.5">
                <span className="text-[11px] font-bold text-[#1D4ED8]">
                  {fig.code}：{fig.title}
                </span>
                <span className="text-[9.5px] text-[#64748B]">{fig.subtitle}</span>
              </div>
              <div className="flex items-center justify-center rounded-[4px] border border-[#E2E8F0] bg-[#F8FAFC] p-1.5">
                <img
                  src={fig.src}
                  alt={fig.title}
                  className="max-h-[340px] w-full object-contain"
                />
              </div>
              <figcaption className="mt-1.5 text-[10px] leading-snug text-[#334155]">
                {fig.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </article>
  );
};
