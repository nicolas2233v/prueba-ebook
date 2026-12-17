import { useState } from 'react';
import { EDITORIAL_MEDIA, type EditorialMediaKey } from '../../assets/media';

interface EditorialImageProps {
  mediaKey: EditorialMediaKey;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  aspectClassName?: string;
  objectPosition?: string;
}

export function EditorialImage({
  mediaKey,
  className = '',
  imgClassName = '',
  priority = false,
  aspectClassName,
  objectPosition = 'object-center',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);
  const asset = EDITORIAL_MEDIA[mediaKey];

  return (
    <div
      className={`relative overflow-hidden bg-[#D8D1C4]/55 ${aspectClassName ?? ''} ${className}`}
    >
      {!hasError ? (
        <img
          src={asset.src}
          alt={asset.alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          onError={() => setHasError(true)}
          className={`block h-full w-full object-cover ${objectPosition} ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={asset.alt}
          className="flex h-full w-full flex-col justify-between bg-[#E7E2D6] p-6 text-[#20352B]"
        >
          <span className="text-xs font-medium tracking-tight text-[#5A5D55]">
            barista. · Fotografía editorial
          </span>
          <p className="max-w-xs text-sm leading-relaxed text-[#20352B]/80">{asset.alt}</p>
        </div>
      )}
    </div>
  );
}
