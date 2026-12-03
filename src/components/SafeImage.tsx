import { useState } from 'react';
import { Wrench } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({ src, alt, className = '', fallbackTitle }: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#16191E] via-[#121418] to-[#0B0C0E] p-6 text-center text-[#9AA2AE] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Wrench className="h-7 w-7 text-[#E85D04]" aria-hidden="true" />
        <span className="text-sm font-medium text-[#D5DAE2]">
          {fallbackTitle ?? alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
