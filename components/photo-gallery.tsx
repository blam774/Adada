'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight, Play, Image as ImageIcon, Loader2 } from 'lucide-react';
import useSWR from 'swr';

type GalleryItem = {
  src: string;
  alt: string;
  type: 'photo' | 'video';
};

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export function PhotoGallery({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { data: galleryItems = [], isLoading } = useSWR<GalleryItem[]>(
    open ? '/api/gallery' : null,
    fetcher,
  );

  const [current, setCurrent] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const total = galleryItems.length;

  const goNext = useCallback(() => {
    setCurrent((prev) => (total > 0 ? (prev + 1) % total : 0));
  }, [total]);

  const goPrev = useCallback(() => {
    setCurrent((prev) => (total > 0 ? (prev - 1 + total) % total : 0));
  }, [total]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose, goNext, goPrev]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  // Pause video when navigating away
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
  }, [current]);

  // Reset to 0 if current goes out of bounds
  useEffect(() => {
    if (current >= total && total > 0) {
      setCurrent(0);
    }
  }, [current, total]);

  if (!open) return null;

  if (isLoading || total === 0) {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center"
        role="dialog"
        aria-modal="true"
      >
        <div
          className="absolute inset-0 bg-background/95 backdrop-blur-md"
          onClick={onClose}
        />
        <div className="relative z-10 flex flex-col items-center gap-4">
          {isLoading ? (
            <Loader2 className="w-8 h-8 text-muted-foreground animate-spin" />
          ) : (
            <p className="text-sm text-muted-foreground">Nenhuma foto ou video na galeria.</p>
          )}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-card/60 border border-border/30 text-muted-foreground hover:text-foreground hover:bg-card transition-colors"
            aria-label="Fechar galeria"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  const safeIndex = current < total ? current : 0;
  const currentItem = galleryItems[safeIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-label="Galeria de fotos e videos"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-background/95 backdrop-blur-md"
        onClick={onClose}
      />

      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 p-2 rounded-full bg-card/60 border border-border/30 text-muted-foreground hover:text-foreground hover:bg-card transition-colors"
        aria-label="Fechar galeria"
      >
        <X className="w-5 h-5" />
      </button>

      {/* Navigation - Previous */}
      <button
        onClick={goPrev}
        className="absolute left-4 z-10 p-2 rounded-full bg-card/60 border border-border/30 text-muted-foreground hover:text-foreground hover:bg-card transition-colors"
        aria-label="Item anterior"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Content */}
      <div className="relative z-10 w-full max-w-3xl mx-4 flex flex-col items-center gap-6">
        <div className="w-full max-h-[80vh] rounded-lg overflow-hidden border border-border/30 bg-card/40 flex items-center justify-center">
          {currentItem.type === 'video' ? (
            <video
              ref={videoRef}
              key={currentItem.src}
              src={currentItem.src}
              controls
              playsInline
              className="max-w-full max-h-[80vh] object-contain"
              aria-label={currentItem.alt}
            />
          ) : (
            <img
              src={currentItem.src}
              alt={currentItem.alt}
              className="max-w-full max-h-[80vh] object-contain"
            />
          )}
        </div>

        {/* Thumbnails / dots indicator */}
        <div className="flex items-center gap-2 flex-wrap justify-center max-w-full px-4">
          {galleryItems.map((item, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`relative w-3 h-3 rounded-full transition-all flex items-center justify-center ${
                idx === current
                  ? 'bg-primary w-7'
                  : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
              }`}
              aria-label={`Ir para ${item.type === 'video' ? 'video' : 'foto'} ${idx + 1}`}
            >
              {item.type === 'video' && idx !== current && (
                <Play className="w-2 h-2 text-muted-foreground fill-current" />
              )}
            </button>
          ))}
        </div>

        {/* Counter + type badge */}
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground/60 font-mono px-2 py-0.5 rounded-full border border-border/20 bg-card/30">
            {currentItem.type === 'video' ? (
              <Play className="w-3 h-3" />
            ) : (
              <ImageIcon className="w-3 h-3" />
            )}
            {currentItem.type === 'video' ? 'Video' : 'Foto'}
          </span>
          <p className="text-xs text-muted-foreground font-mono">
            {current + 1} / {galleryItems.length}
          </p>
        </div>
      </div>

      {/* Navigation - Next */}
      <button
        onClick={goNext}
        className="absolute right-4 z-10 p-2 rounded-full bg-card/60 border border-border/30 text-muted-foreground hover:text-foreground hover:bg-card transition-colors"
        aria-label="Proximo item"
      >
        <ChevronRight className="w-6 h-6" />
      </button>
    </div>
  );
}
