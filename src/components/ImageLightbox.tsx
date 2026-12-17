import { useEffect } from 'react';

interface LightboxImage {
  src: string;
  alt: string;
  rotate?: number;
}

interface ImageLightboxProps {
  image: LightboxImage | null;
  onClose: () => void;
}

export function ImageLightbox({ image, onClose }: ImageLightboxProps) {
  useEffect(() => {
    if (!image) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [image, onClose]);

  if (!image) return null;

  const isSideways = image.rotate ? Math.abs(image.rotate % 180) === 90 : false;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={image.alt}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6 backdrop-blur-[2px]"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close enlarged image"
        className="absolute right-4 top-4 z-10 flex size-11 cursor-pointer items-center justify-center border-0 bg-transparent font-['Doto:SemiBold'] text-[36px] leading-none text-white transition-opacity hover:opacity-70"
        style={{ fontVariationSettings: '"ROND" 0' }}
      >
        ×
      </button>

      <img
        src={image.src}
        alt={image.alt}
        onClick={(e) => e.stopPropagation()}
        style={image.rotate ? { transform: `rotate(${image.rotate}deg)` } : undefined}
        className={`object-contain shadow-2xl ${
          isSideways ? 'max-h-[92vw] max-w-[90dvh]' : 'max-h-[90dvh] max-w-[92vw]'
        }`}
      />
    </div>
  );
}
