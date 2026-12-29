import { useCallback, useState } from 'react';
import {
  Volume2,
  VolumeX,
  Printer,
  Download,
  Calendar,
  Copy,
  Check,
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { SITE_CONTENT } from './content';
import { sound } from './sound';
import { downloadVCard } from './vcard';
import { EditorialPortrait } from './components/EditorialPortrait';
import { CityMapTile } from './components/CityMapTile';
import { YanxuShowcaseTile, InfraShowcaseTile } from './components/ProjectTiles';
import { LiveWorkbenchHub } from './components/LiveWorkbenchHub';
import { PlatformAtlasTile } from './components/PlatformAtlasTile';
import { CareerTile } from './components/CareerTile';
import { SkillsPlaygroundTile } from './components/SkillsPlaygroundTile';
import { ConnectTile } from './components/ConnectTile';
import { BookingDrawer } from './components/BookingDrawer';
import { PrintResume } from './components/PrintResume';
import { ImageLightbox, LightboxImage } from './components/ImageLightbox';

export default function App() {
  const { profile, topBar, connectTile, credit } = SITE_CONTENT;
  const isResumePrintView =
    typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('resume') === '1';

  const [soundEnabled, setSoundEnabled] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTopic, setDrawerTopic] = useState<string>(connectTile.topics[0]);
  const [toast, setToast] = useState<string | null>(null);
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((curr) => (curr === message ? null : curr));
    }, 2800);
  }, []);

  const handleToggleSound = () => {
    const next = !soundEnabled;
    sound.setEnabled(next);
    setSoundEnabled(next);
  };

  const handlePrint = () => {
    sound.play('click');
    const previousTitle = document.title;
    document.title = '李立宏-AI产品经理';
    window.addEventListener('afterprint', () => { document.title = previousTitle; }, { once: true });
    window.print();
  };

  const handleDownloadVCard = () => {
    downloadVCard();
    sound.play('success');
    showToast(topBar.vcardToast);
  };

  const handleCopyField = async (key: string, label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      sound.play('success');
      setCopiedKey(key);
      showToast(`已复制${label}：${value}`);
      window.setTimeout(() => setCopiedKey((curr) => (curr === key ? null : curr)), 1800);
    } catch {
      showToast(`请手动复制${label}：${value}`);
    }
  };

  const handleOpenBooking = (presetTopic?: string) => {
    if (presetTopic) {
      setDrawerTopic(presetTopic);
    }
    setDrawerOpen(true);
  };

  if (isResumePrintView) {
    return (
      <div className="min-h-screen bg-white p-0">
        <PrintResume standalone />
      </div>
    );
  }

  return (
    <>
      <div className="screen-only min-h-screen bg-canvas text-obsidian">
        {/* Strictly aligned 56px top utility bar */}
        <header className="sticky top-0 z-30 border-b border-stoneBorder/85 bg-canvas/90 backdrop-blur-md">
          <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between gap-2 px-4 sm:px-6">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="font-mono text-sm font-medium tracking-tight text-obsidian">
                {profile.handle}
              </span>
              <span className="hidden items-center gap-1.5 rounded-full border border-emeraldLive/30 bg-emeraldLive/10 px-2.5 py-1 text-[11px] font-medium text-[#047857] sm:inline-flex">
                <span className="relative flex h-2 w-2">
                  <span className="animate-beacon absolute inline-flex h-full w-full rounded-full bg-emeraldLive/70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emeraldLive" />
                </span>
                {profile.statusPill}
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <a
                href="https://llh888666.github.io/product-lab/#portfolio"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.play('click')}
                className="tactile-btn min-h-[36px] border border-cobalt/30 bg-cobalt/[0.08] px-2.5 py-1.5 text-xs text-cobalt hover:border-cobalt hover:bg-cobalt hover:text-white sm:px-3"
              >
                <span className="sm:hidden">作品集</span>
                <span className="hidden sm:inline">作品集与架构图谱</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={handleToggleSound}
                aria-pressed={soundEnabled}
                aria-label={soundEnabled ? '关闭交互音效' : '开启交互音效'}
                className={`tactile-btn min-h-[36px] min-w-[36px] border px-2.5 py-1.5 text-xs ${
                  soundEnabled
                    ? 'border-obsidian bg-obsidian text-white'
                    : 'border-stoneBorder bg-porcelain text-obsidian/80 hover:border-obsidian/40 hover:text-obsidian'
                }`}
              >
                {soundEnabled ? (
                  <Volume2 className="h-3.5 w-3.5 text-emeraldLive" />
                ) : (
                  <VolumeX className="h-3.5 w-3.5" />
                )}
                <span className="hidden md:inline">
                  {soundEnabled ? topBar.soundReady : topBar.soundMuted}
                </span>
              </button>

              <button
                type="button"
                onClick={handlePrint}
                aria-label="打印优化后的完整简历"
                className="tactile-btn min-h-[36px] border border-obsidian/25 bg-porcelain px-2.5 py-1.5 text-xs font-semibold text-obsidian hover:border-cobalt hover:text-cobalt sm:px-3"
              >
                <Printer className="h-3.5 w-3.5 text-cobalt" />
                <span>{topBar.printLabel}</span>
              </button>

              <a
                href="./李立宏-AI产品经理.pdf"
                download="李立宏-AI产品经理.pdf"
                rel="noopener noreferrer"
                onClick={() => sound.play('click')}
                className="tactile-btn inline-flex min-h-[36px] border border-stoneBorder bg-porcelain px-2.5 py-1.5 text-xs text-obsidian hover:border-cobalt hover:text-cobalt"
                title="下载李立宏的 AI 产品经理简历"
              >
                <Download className="h-3.5 w-3.5" />
                <span>简历 PDF</span>
              </a>

              <button
                type="button"
                onClick={handleDownloadVCard}
                className="tactile-btn min-h-[36px] bg-cobalt px-3 py-1.5 text-xs text-white shadow-sm hover:bg-cobalt/90 sm:px-3.5"
              >
                <Download className="h-3.5 w-3.5" />
                <span className="sm:hidden">名片</span>
                <span className="hidden sm:inline">{topBar.vcardLabel}</span>
              </button>
            </div>
          </div>
        </header>

        {/* Main 12-column symmetrical Tactile Bento Grid */}
        <main className="mx-auto max-w-[1120px] px-4 py-6 sm:px-6 sm:py-8">
          <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
            {/* Row 1 Left (7 cols): Portrait & Hero Bio Tile */}
            <section
              className="bento-tile flex flex-col justify-between p-5 sm:p-6 lg:col-span-7"
              aria-label="个人肖像与简介"
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                <EditorialPortrait onOpenLightbox={setLightboxImage} />

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="font-display text-3xl font-extrabold tracking-tight text-obsidian sm:text-[34px]">
                      {profile.name}
                    </h1>
                    <span className="rounded-full border border-stoneBorder bg-canvas px-2.5 py-0.5 font-mono text-[11px] font-medium text-obsidian/65">
                      {profile.englishName}
                    </span>
                  </div>

                  <p className="mt-1 font-display text-[15px] font-bold text-cobalt sm:text-base">
                    {profile.roleTagline}
                  </p>

                  <div className="mt-2.5 space-y-1.5 text-[13.5px] leading-relaxed text-obsidian/75">
                    {profile.bioLines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>
              </div>

              {/* Primary Actions (Row 1) + Direct Contact Strip (Row 2) */}
              <div className="mt-5 flex flex-col gap-3 border-t border-stoneBorder/75 pt-4">
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href="https://llh888666.github.io/product-lab/yanxu/"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sound.play('pop')}
                    className="tactile-btn min-h-[42px] bg-[#07685F] px-5 py-2.5 text-[14.5px] font-bold text-white shadow-md hover:bg-[#06534C]"
                  >
                    进入研序工作台
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      sound.play('pop');
                      handleOpenBooking();
                    }}
                    className="tactile-btn min-h-[42px] bg-cobalt px-4 py-2.5 text-[13.5px] text-white shadow-sm hover:bg-cobalt/90"
                  >
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {profile.primaryCta}
                  </button>

                  <a
                    href="./李立宏-AI产品经理.pdf"
                    download="李立宏-AI产品经理.pdf"
                    onClick={() => sound.play('click')}
                    className="tactile-btn min-h-[42px] border border-obsidian/20 bg-porcelain px-3.5 py-2.5 text-[13px] font-semibold text-obsidian hover:border-cobalt hover:text-cobalt"
                  >
                    <Download className="h-3.5 w-3.5 text-cobalt" aria-hidden="true" />
                    下载简历 PDF
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopyField('wechat', '微信号', profile.wechat)}
                    className="tactile-btn min-h-[36px] border border-emeraldLive/35 bg-emeraldLive/[0.08] px-3 py-1.5 text-xs text-[#047857] hover:bg-emeraldLive hover:text-white"
                  >
                    {copiedKey === 'wechat' ? (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span className="font-mono">微信 {profile.wechat}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopyField('phone', '电话', profile.phone)}
                    className="tactile-btn min-h-[36px] border border-stoneBorder bg-canvas px-3 py-1.5 text-xs text-obsidian hover:border-obsidian/40"
                  >
                    {copiedKey === 'phone' ? (
                      <Check className="h-3.5 w-3.5 text-emeraldLive" aria-hidden="true" />
                    ) : (
                      <Phone className="h-3.5 w-3.5 text-obsidian/70" aria-hidden="true" />
                    )}
                    <span className="font-mono">{profile.phone}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopyField('email', '邮箱', profile.email)}
                    className="tactile-btn min-h-[36px] border border-stoneBorder bg-canvas px-3 py-1.5 text-xs text-obsidian/80 hover:border-obsidian/40 hover:text-obsidian"
                    title={profile.email}
                  >
                    {copiedKey === 'email' ? (
                      <Check className="h-3.5 w-3.5 text-emeraldLive" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 text-obsidian/60" aria-hidden="true" />
                    )}
                    <span>{copiedKey === 'email' ? profile.copiedEmailCta : profile.copyEmailCta}</span>
                  </button>
                </div>

                {/* FDE Three-Quadrant Capability Strip: Presales · Full-Stack Dev · Agent Eval */}
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {profile.heroMetrics.map((m) => (
                    <div
                      key={m.tag}
                      className="relative overflow-hidden rounded-inner border border-stoneBorder/90 bg-canvas/80 px-3 py-2.5"
                    >
                      <span
                        className="absolute inset-x-0 top-0 h-[2.5px]"
                        style={{ backgroundColor: m.accent }}
                      />
                      <div
                        className="font-mono text-[10.5px] font-bold tracking-tight"
                        style={{ color: m.accent }}
                      >
                        {m.tag}
                      </div>
                      <div className="mt-0.5 text-[12.5px] font-bold text-obsidian">
                        {m.title}
                      </div>
                      <p className="mt-1 text-[11px] leading-[1.45] text-obsidian/75">
                        {m.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Row 1 Right (5 cols): Dark Stylized City Map & Live Clock Tile */}
            <div className="lg:col-span-5">
              <CityMapTile />
            </div>

            {/* Row 2 (12 cols): Crisp Porcelain Live Interactive Workbenches Showcase */}
            <div className="lg:col-span-12">
              <LiveWorkbenchHub />
            </div>

            {/* Row 3 (12 cols): China Mobile CDN "One Platform, Three Middle-Platforms" Atlas */}
            <div className="lg:col-span-12">
              <PlatformAtlasTile onOpenLightbox={setLightboxImage} />
            </div>

            {/* Row 4 (4 + 4 + 4 cols): Two Playable Project Tiles + Career Timeline */}
            <div className="lg:col-span-4">
              <YanxuShowcaseTile onOpenLightbox={setLightboxImage} />
            </div>
            <div className="lg:col-span-4">
              <InfraShowcaseTile onOpenLightbox={setLightboxImage} />
            </div>
            <div className="lg:col-span-4">
              <CareerTile />
            </div>

            {/* Row 3 (6 + 6 cols): Draggable Skills Playground + Connect & Demo Hub */}
            <div className="lg:col-span-6">
              <SkillsPlaygroundTile />
            </div>
            <div className="lg:col-span-6">
              <ConnectTile onOpenBooking={handleOpenBooking} onNotify={showToast} />
            </div>
          </div>
        </main>

        {/* Clean footer outside all Bento tiles */}
        <footer className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-2 px-4 pb-8 pt-2 text-xs text-obsidian/50 sm:px-6">
          <span className="font-mono">
            © 2026 {profile.name} · {profile.handle} · 微信 {profile.wechat}
          </span>
          {credit.enabled && (
            <a
              href={credit.href}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-obsidian"
            >
              {credit.label}
            </a>
          )}
        </footer>

        {/* Live Emerald Toast */}
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-5 left-1/2 z-50 -translate-x-1/2 transition-all duration-200 ${
            toast ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
          }`}
        >
          {toast && (
            <div className="inline-flex items-center gap-2 rounded-full border border-emeraldLive/30 bg-obsidian px-4 py-2 text-xs font-medium text-white shadow-lg">
              <CheckCircle2 className="h-4 w-4 text-emeraldLive" />
              <span>{toast}</span>
            </div>
          )}
        </div>

        {/* Slide-over Booking Drawer */}
        <BookingDrawer
          open={drawerOpen}
          initialTopic={drawerTopic}
          onClose={() => setDrawerOpen(false)}
          onNotify={showToast}
        />

        {/* Full-screen Diagram & Photo Lightbox */}
        <ImageLightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />
      </div>

      {/* Black & white A4 printable mini resume */}
      <PrintResume />
    </>
  );
}
