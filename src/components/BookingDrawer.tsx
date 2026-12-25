import React, { useEffect, useState } from 'react';
import { X, Send, Copy, Check, Calendar, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONTENT } from '../content';
import { sound } from '../sound';

interface BookingDrawerProps {
  open: boolean;
  initialTopic: string;
  onClose: () => void;
  onNotify: (msg: string) => void;
}

export const BookingDrawer: React.FC<BookingDrawerProps> = ({
  open,
  initialTopic,
  onClose,
  onNotify,
}) => {
  const { bookingDrawer, connectTile, profile } = SITE_CONTENT;
  const [topic, setTopic] = useState(initialTopic || connectTile.topics[0]);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [slot, setSlot] = useState<string>(bookingDrawer.slots[0]);
  const [note, setNote] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialTopic) {
      setTopic(initialTopic);
    }
  }, [initialTopic]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const buildSummary = () => {
    return [
      `议题：${topic}`,
      `称呼：${name || '未填写'}`,
      `联系方式：${contact || '未填写'}`,
      `偏好时段：${slot}`,
      `补充说明：${note || '期待交流具体业务场景与项目演示。'}`,
    ].join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sound.play('success');
    const subject = encodeURIComponent(`[预约交流] ${topic} — ${name || '访客'}`);
    const body = encodeURIComponent(buildSummary());
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    onNotify('已唤起邮件客户端，也可直接复制预约摘要发微信');
  };

  const handleCopyDirect = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      sound.play('success');
      onNotify(`已复制${label}：${value}`);
    } catch {
      onNotify(`${label}：${value}`);
    }
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildSummary());
      sound.play('success');
      setCopied(true);
      onNotify(bookingDrawer.copiedSummaryToast);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      onNotify(`复制失败，可直接加微信 ${profile.wechat} 或致电 ${profile.phone}`);
    }
  };

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-200 ${
        open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!open}
    >
      <div
        className="absolute inset-0 bg-obsidian/40 backdrop-blur-[2px]"
        onClick={() => {
          sound.play('click');
          onClose();
        }}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label={bookingDrawer.title}
        className={`absolute inset-y-0 right-0 flex w-full max-w-[440px] flex-col border-l border-stoneBorder bg-porcelain shadow-2xl transition-transform duration-300 ease-out ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-start justify-between border-b border-stoneBorder px-6 py-5">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-cobalt/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-cobalt">
              <Calendar className="h-3 w-3" />
              20 MIN · CST
            </div>
            <h2 className="mt-2 font-display text-xl font-bold text-obsidian">
              {bookingDrawer.title}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-obsidian/65">
              {bookingDrawer.subtitle}
            </p>
            {/* Direct WeChat & Phone chips */}
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleCopyDirect('微信号', profile.wechat)}
                className="inline-flex items-center gap-1.5 rounded-full border border-emeraldLive/30 bg-emeraldLive/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[#047857] hover:bg-emeraldLive hover:text-white"
              >
                <MessageCircle className="h-3 w-3" />
                微信 {profile.wechat}
              </button>
              <a
                href={`tel:${profile.phone}`}
                onClick={() => sound.play('click')}
                className="inline-flex items-center gap-1.5 rounded-full border border-stoneBorder bg-canvas px-2.5 py-1 font-mono text-[11px] font-medium text-obsidian hover:border-cobalt hover:text-cobalt"
              >
                <Phone className="h-3 w-3" />
                {profile.phone}
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              sound.play('click');
              onClose();
            }}
            aria-label="关闭抽屉"
            className="rounded-inner border border-stoneBorder bg-canvas p-2 text-obsidian/70 transition-colors hover:border-obsidian hover:text-obsidian"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-1 flex-col justify-between overflow-y-auto px-6 py-5">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-obsidian">
                {bookingDrawer.topicLabel}
              </label>
              <div className="mt-2 flex flex-wrap gap-2">
                {connectTile.topics.map((item) => {
                  const selected = topic === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        setTopic(item);
                        sound.play('tick');
                      }}
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                        selected
                          ? 'border-cobalt bg-cobalt text-white'
                          : 'border-stoneBorder bg-canvas text-obsidian/75 hover:border-obsidian/40'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label htmlFor="booking-name" className="block text-xs font-semibold text-obsidian">
                {bookingDrawer.nameLabel}
              </label>
              <input
                id="booking-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={bookingDrawer.namePlaceholder}
                className="mt-1.5 w-full rounded-inner border border-stoneBorder bg-canvas/60 px-3.5 py-2.5 text-sm text-obsidian outline-none transition-colors focus:border-cobalt focus:bg-porcelain"
              />
            </div>

            <div>
              <label htmlFor="booking-contact" className="block text-xs font-semibold text-obsidian">
                {bookingDrawer.contactLabel}
              </label>
              <input
                id="booking-contact"
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder={bookingDrawer.contactPlaceholder}
                className="mt-1.5 w-full rounded-inner border border-stoneBorder bg-canvas/60 px-3.5 py-2.5 text-sm text-obsidian outline-none transition-colors focus:border-cobalt focus:bg-porcelain"
              />
            </div>

            <div>
              <span className="block text-xs font-semibold text-obsidian">
                {bookingDrawer.slotLabel}
              </span>
              <div className="mt-2 grid grid-cols-1 gap-2">
                {bookingDrawer.slots.map((s) => {
                  const active = slot === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => {
                        setSlot(s);
                        sound.play('tick');
                      }}
                      className={`flex items-center justify-between rounded-inner border px-3.5 py-2 text-left text-xs font-medium transition-all ${
                        active
                          ? 'border-cobalt bg-cobalt/[0.08] text-cobalt'
                          : 'border-stoneBorder bg-canvas/60 text-obsidian/75 hover:border-obsidian/30'
                      }`}
                    >
                      <span>{s}</span>
                      <span
                        className={`h-2.5 w-2.5 rounded-full ${
                          active ? 'bg-cobalt' : 'bg-stoneBorder'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label htmlFor="booking-note" className="block text-xs font-semibold text-obsidian">
                {bookingDrawer.noteLabel}
              </label>
              <textarea
                id="booking-note"
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={bookingDrawer.notePlaceholder}
                className="mt-1.5 w-full resize-none rounded-inner border border-stoneBorder bg-canvas/60 px-3.5 py-2.5 text-sm text-obsidian outline-none transition-colors focus:border-cobalt focus:bg-porcelain"
              />
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2.5 border-t border-stoneBorder pt-4">
            <button
              type="submit"
              className="tactile-btn w-full bg-cobalt py-2.5 text-sm text-white shadow-sm hover:bg-cobalt/90"
            >
              <Send className="h-4 w-4" />
              {bookingDrawer.submitMailLabel}
            </button>
            <button
              type="button"
              onClick={handleCopySummary}
              className="tactile-btn w-full border border-stoneBorder bg-canvas py-2.5 text-sm text-obsidian hover:border-obsidian"
            >
              {copied ? <Check className="h-4 w-4 text-emeraldLive" /> : <Copy className="h-4 w-4" />}
              {bookingDrawer.copySummaryLabel}
            </button>
          </div>
        </form>
      </aside>
    </div>
  );
};
