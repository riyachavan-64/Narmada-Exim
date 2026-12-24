import { useEffect, useState } from 'react';
import { FlaskConical } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  width?: number;
  height?: number;
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  width,
  height,
  fallbackLabel,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#e6f4f6] to-[#f4fafa] text-[#118a99] p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <FlaskConical className="w-8 h-8 opacity-70" aria-hidden="true" />
        <span className="text-xs font-medium text-[#3d5a60] max-w-[200px] leading-snug">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      width={width}
      height={height}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
