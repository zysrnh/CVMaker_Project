import { PointerEvent, useEffect, useRef, useState } from 'react';
import { Check, X, ZoomIn, ZoomOut } from 'lucide-react';

interface PhotoCropModalProps {
  imageSrc: string;
  onCancel: () => void;
  onConfirm: (croppedDataUrl: string) => void;
}

const VIEW_SIZE = 280;
const OUTPUT_SIZE = 600;

export function PhotoCropModal({
  imageSrc,
  onCancel,
  onConfirm,
}: PhotoCropModalProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const dragStartRef = useRef<{
    pointerX: number;
    pointerY: number;
    offsetX: number;
    offsetY: number;
  } | null>(null);

  const [naturalSize, setNaturalSize] = useState({ width: 0, height: 0 });
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const baseScale =
    naturalSize.width > 0 && naturalSize.height > 0
      ? Math.max(VIEW_SIZE / naturalSize.width, VIEW_SIZE / naturalSize.height)
      : 1;

  const scale = baseScale * zoom;
  const dispW = naturalSize.width * scale;
  const dispH = naturalSize.height * scale;

  const clampOffset = (x: number, y: number, w: number, h: number) => {
    const maxX = Math.max(0, (w - VIEW_SIZE) / 2);
    const maxY = Math.max(0, (h - VIEW_SIZE) / 2);
    return {
      x: Math.min(maxX, Math.max(-maxX, x)),
      y: Math.min(maxY, Math.max(-maxY, y)),
    };
  };

  useEffect(() => {
    setOffset((prev) => clampOffset(prev.x, prev.y, dispW, dispH));
  }, [dispW, dispH]);

  const handleImageLoad = () => {
    const img = imgRef.current;
    if (!img) return;
    setNaturalSize({ width: img.naturalWidth, height: img.naturalHeight });
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartRef.current = {
      pointerX: e.clientX,
      pointerY: e.clientY,
      offsetX: offset.x,
      offsetY: offset.y,
    };
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const start = dragStartRef.current;
    if (!start) return;
    const nextX = start.offsetX + (e.clientX - start.pointerX);
    const nextY = start.offsetY + (e.clientY - start.pointerY);
    setOffset(clampOffset(nextX, nextY, dispW, dispH));
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (dragStartRef.current) {
      e.currentTarget.releasePointerCapture(e.pointerId);
      dragStartRef.current = null;
    }
  };

  const handleConfirm = () => {
    const img = imgRef.current;
    if (!img || naturalSize.width === 0) return;

    const canvas = document.createElement('canvas');
    canvas.width = OUTPUT_SIZE;
    canvas.height = OUTPUT_SIZE;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const ratio = OUTPUT_SIZE / VIEW_SIZE;
    const drawX = (VIEW_SIZE / 2 - dispW / 2 + offset.x) * ratio;
    const drawY = (VIEW_SIZE / 2 - dispH / 2 + offset.y) * ratio;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, OUTPUT_SIZE, OUTPUT_SIZE);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, drawX, drawY, dispW * ratio, dispH * ratio);

    onConfirm(canvas.toDataURL('image/jpeg', 0.92));
  };

  const imgLeft = VIEW_SIZE / 2 - dispW / 2 + offset.x;
  const imgTop = VIEW_SIZE / 2 - dispH / 2 + offset.y;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Crop Foto Profil"
    >
      <div className="w-full max-w-[360px] rounded border border-slate-200 bg-white p-4 shadow-lg">
        <div className="mb-3 flex items-center justify-between border-b border-slate-200 pb-2">
          <h3 className="text-sm font-bold text-[#27395B]">
            Atur &amp; Crop Foto Profil
          </h3>
          <button
            type="button"
            onClick={onCancel}
            className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            aria-label="Tutup"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mb-3 text-xs text-slate-500">
          Geser foto dan atur zoom agar pas di dalam lingkaran.
        </p>

        {/* Crop Viewport */}
        <div
          className="relative mx-auto cursor-grab touch-none overflow-hidden rounded border border-slate-300 bg-slate-900 select-none active:cursor-grabbing"
          style={{ width: VIEW_SIZE, height: VIEW_SIZE }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          <img
            ref={imgRef}
            src={imageSrc}
            alt="Preview Crop"
            onLoad={handleImageLoad}
            draggable={false}
            className="pointer-events-none absolute max-w-none select-none"
            style={{
              width: dispW || 'auto',
              height: dispH || 'auto',
              left: imgLeft,
              top: imgTop,
            }}
          />
          {/* Circular mask guide */}
          <div
            className="pointer-events-none absolute inset-0 rounded-full border-2 border-white/90"
            style={{ boxShadow: '0 0 0 9999px rgba(15, 23, 42, 0.55)' }}
          />
        </div>

        {/* Zoom Control */}
        <div className="mt-4 flex items-center gap-2.5">
          <ZoomOut className="h-4 w-4 shrink-0 text-slate-500" />
          <input
            type="range"
            min={1}
            max={3}
            step={0.05}
            value={zoom}
            onChange={(e) => setZoom(parseFloat(e.target.value))}
            className="h-1.5 w-full cursor-pointer accent-[#27395B]"
            aria-label="Zoom foto"
          />
          <ZoomIn className="h-4 w-4 shrink-0 text-slate-500" />
        </div>

        {/* Actions */}
        <div className="mt-4 flex items-center justify-end gap-2 border-t border-slate-200 pt-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className="inline-flex items-center gap-1.5 rounded bg-[#27395B] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1e2d48]"
          >
            <Check className="h-3.5 w-3.5" />
            Terapkan Foto
          </button>
        </div>
      </div>
    </div>
  );
}
