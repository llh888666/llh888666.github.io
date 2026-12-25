import React, { useEffect } from 'react';
import { X, ExternalLink } from 'lucide-react';
import { sound } from '../sound';

export interface LightboxImage {
  src: string;
  alt: string;
  caption: string;
  href?: string;
  hrefLabel?: string;
}

interface ImageLightboxProps {
  image: LightboxImage | null;
  onClose: () => void;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({ image, onClose }) => {
  useEffect(() => {
    if (!image) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/75 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={image.caption}
      onClick={() => {
        sound.play('click');
        onClose();
      }}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-tile border border-stoneBorder bg-porcelain shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-stoneBorder px-5 py-3.5">
          <div className="min-w-0">
            <h3 className="truncate font-display text-sm font-bold text-obsidian sm:text-base">
              {image.caption}
            </h3>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {image.href && (
              <a
                href={image.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.play('click')}
                className="tactile-btn bg-cobalt px-3 py-1.5 text-xs text-white hover:bg-cobalt/90"
              >
                {image.hrefLabel ?? '打开在线演示'}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            <button
              type="button"
              onClick={() => {
                sound.play('click');
                onClose();
              }}
              aria-label="关闭大图预览"
              className="rounded-inner border border-stoneBorder bg-canvas p-1.5 text-obsidian/75 hover:border-obsidian hover:text-obsidian"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center overflow-auto bg-canvas/70 p-3 sm:p-5">
          <img
            src={image.src}
            alt={image.alt}
            className="max-h-[75vh] w-auto rounded-inner border border-stoneBorder bg-porcelain object-contain shadow-sm"
          />
        </div>
      </div>
    </div>
  );
};
