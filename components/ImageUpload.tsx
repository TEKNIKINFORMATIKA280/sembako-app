'use client';
import { useRef, useState, DragEvent, ChangeEvent } from 'react';

interface ImageUploadProps {
  currentImage?: string;
  onChange: (file: File | null) => void;
  preview: string | null;
  setPreview: (url: string | null) => void;
}

export default function ImageUpload({ currentImage, onChange, preview, setPreview }: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false);
  const [error, setError] = useState('');

  const validateAndSet = (file: File) => {
    setError('');
    const allowed = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.type)) {
      setError('Hanya JPG, PNG, atau WebP yang diizinkan');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('Ukuran file maksimal 5MB');
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    onChange(file);
  };

  const handleFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) validateAndSet(file);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDrag(false);
    const file = e.dataTransfer.files?.[0];
    if (file) validateAndSet(file);
  };

  const displayImage = preview || (currentImage ? `/uploads/${currentImage}` : null);

  return (
    <div>
      {displayImage ? (
        <div style={{ position: 'relative', marginBottom: '0.75rem' }}>
          <img
            src={displayImage}
            alt="Preview"
            style={{
              width: '100%',
              height: 200,
              objectFit: 'cover',
              borderRadius: 12,
              border: '1.5px solid var(--brown-200)',
            }}
          />
          <button
            type="button"
            onClick={() => { setPreview(null); onChange(null); if (inputRef.current) inputRef.current.value = ''; }}
            style={{
              position: 'absolute', top: 8, right: 8,
              background: 'rgba(0,0,0,0.6)', color: 'white',
              border: 'none', borderRadius: '50%', width: 28, height: 28,
              cursor: 'pointer', fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            ×
          </button>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            style={{
              position: 'absolute', bottom: 8, right: 8,
              background: 'white', color: 'var(--brown-600)',
              border: '1px solid var(--brown-200)', borderRadius: 8,
              padding: '0.3rem 0.7rem', cursor: 'pointer',
              fontSize: '0.8rem', fontWeight: 500,
            }}
          >
            🔄 Ganti
          </button>
        </div>
      ) : (
        <div
          className={`upload-zone${drag ? ' drag-over' : ''}`}
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
          onDragLeave={() => setDrag(false)}
          onDrop={handleDrop}
        >
          <div style={{ fontSize: 36, marginBottom: '0.5rem' }}>🖼️</div>
          <div style={{ fontWeight: 600, color: 'var(--brown-600)', marginBottom: '0.25rem' }}>
            Upload Gambar
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>
            Drag & drop atau klik untuk pilih • JPG, PNG, WebP • Maks 5MB
          </div>
        </div>
      )}
      {error && (
        <div style={{ color: 'var(--red-alert)', fontSize: '0.8rem', marginTop: '0.4rem' }}>
          ⚠️ {error}
        </div>
      )}
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/jpg,image/png,image/webp"
        onChange={handleFile}
        style={{ display: 'none' }}
      />
    </div>
  );
}
