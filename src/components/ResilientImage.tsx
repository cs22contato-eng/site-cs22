import { ImgHTMLAttributes, useState } from 'react';
import { Layers } from 'lucide-react';

interface ResilientImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'eager',
  decoding = 'async',
  ...rest
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackLabel || 'Visual CS22'}
        className={`flex h-full w-full flex-col items-center justify-center gap-2.5 bg-gradient-to-br from-[#FFFFFF] via-[#F5F6F7] to-[#E6E9ED] p-6 text-center text-[#292B2D] ${className}`}
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#3978B9]/40 bg-white text-[#3978B9] shadow-sm">
          <Layers className="h-5 w-5" aria-hidden="true" />
        </div>
        <span className="max-w-xs text-xs font-semibold tracking-wide text-[#4B5259]">
          {fallbackLabel || alt || 'CS22 — Tecnologia que impulsiona negócios'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      {...rest}
    />
  );
}
