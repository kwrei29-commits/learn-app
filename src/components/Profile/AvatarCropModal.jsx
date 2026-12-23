import { useRef, useState } from 'react';
import { Button } from '../UI/Button';

const VIEW = 260;
const OUTPUT = 512;

// Crop kotak (persegi) sebelum avatar diunggah: pengguna bisa menggeser dan
// memperbesar gambar, lalu hasilnya digambar ke canvas 512×512.
export const AvatarCropModal = ({ src, onCancel, onApply }) => {
  const imgRef = useRef(null);
  const dragRef = useRef(null);
  const [natural, setNatural] = useState({ w: 1, h: 1 });
  const [loaded, setLoaded] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [applying, setApplying] = useState(false);

  const baseScale = loaded ? Math.max(VIEW / natural.w, VIEW / natural.h) : 1;
  const scale = baseScale * zoom;

  const clampOffset = (next, nextZoom = zoom) => {
    const s = baseScale * nextZoom;
    const maxX = Math.max(0, (natural.w * s - VIEW) / 2);
    const maxY = Math.max(0, (natural.h * s - VIEW) / 2);
    return {
      x: Math.min(maxX, Math.max(-maxX, next.x)),
      y: Math.min(maxY, Math.max(-maxY, next.y)),
    };
  };

  const position = {
    left: (VIEW - natural.w * scale) / 2 + offset.x,
    top: (VIEW - natural.h * scale) / 2 + offset.y,
  };

  const handlePointerDown = (event) => {
    if (!loaded) return;
    dragRef.current = { startX: event.clientX, startY: event.clientY, origin: offset };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const handlePointerMove = (event) => {
    if (!dragRef.current) return;
    const dx = event.clientX - dragRef.current.startX;
    const dy = event.clientY - dragRef.current.startY;
    setOffset(clampOffset({ x: dragRef.current.origin.x + dx, y: dragRef.current.origin.y + dy }));
  };

  const handlePointerUp = () => { dragRef.current = null; };

  const handleApply = () => {
    const img = imgRef.current;
    if (!img || !loaded || applying) return;
    const sx = -position.left / scale;
    const sy = -position.top / scale;
    const size = VIEW / scale;

    const canvas = document.createElement('canvas');
    canvas.width = OUTPUT;
    canvas.height = OUTPUT;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, sx, sy, size, size, 0, 0, OUTPUT, OUTPUT);

    setApplying(true);
    canvas.toBlob((blob) => {
      if (!blob) { setApplying(false); return; }
      const file = new File([blob], 'avatar.webp', { type: 'image/webp' });
      onApply(file, canvas.toDataURL('image/webp', 0.9));
    }, 'image/webp', 0.9);
  };

  return (
    <div className="avatar-crop-overlay" role="dialog" aria-modal="true" aria-label="Atur foto profil">
      <div className="avatar-crop-modal">
        <h3>Atur Foto Profil</h3>
        <p className="avatar-crop-hint">Geser dan perbesar gambar agar wajah pas di tengah lingkaran.</p>

        <div
          className="avatar-crop-viewport"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          <img
            ref={imgRef}
            src={src}
            alt=""
            draggable={false}
            onLoad={(event) => {
              setNatural({ w: event.currentTarget.naturalWidth, h: event.currentTarget.naturalHeight });
              setLoaded(true);
            }}
            style={{
              position: 'absolute',
              left: position.left,
              top: position.top,
              width: natural.w * scale,
              height: natural.h * scale,
            }}
          />
          <div className="avatar-crop-mask" aria-hidden="true" />
        </div>

        <label className="avatar-crop-zoom">
          <span>Zoom</span>
          <input
            type="range"
            min="1"
            max="3"
            step="0.01"
            value={zoom}
            onChange={(event) => {
              const next = Number(event.target.value);
              setZoom(next);
              setOffset((current) => clampOffset(current, next));
            }}
          />
        </label>

        <div className="avatar-crop-actions">
          <Button variant="secondary" onClick={onCancel} disabled={applying}>Batal</Button>
          <Button variant="primary" onClick={handleApply} loading={applying} disabled={!loaded}>
            Gunakan Foto
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AvatarCropModal;
