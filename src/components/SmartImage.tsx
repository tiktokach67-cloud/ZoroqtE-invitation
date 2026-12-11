import React, { useState } from 'react';
import { Gift, Heart, Home, PartyPopper, Sparkles, Store } from 'lucide-react';

export const SmartImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
}> = ({ src, alt, className = 'h-full w-full object-cover', aspectClassName = '' }) => {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#f3ece2] ${aspectClassName}`}>
      {!loaded && !errored && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#f4ede2] via-[#ebe1d3] to-[#f4ede2]" />
      )}
      {!errored ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          className={`transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'} ${className}`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-b from-[#f5eee4] to-[#ebe0d1] p-4 text-center text-[#9b7763]">
          <Sparkles className="size-7 opacity-60" />
          <span className="line-clamp-2 text-xs font-semibold tracking-wide opacity-80">{alt}</span>
        </div>
      )}
    </div>
  );
};

export const CategoryIcon: React.FC<{
  iconUrl: string;
  slug: string;
  alt: string;
  className?: string;
}> = ({ iconUrl, slug, alt, className = 'size-12 object-contain' }) => {
  const [errored, setErrored] = useState(false);

  if (!errored && iconUrl) {
    return (
      <img
        src={iconUrl}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setErrored(true)}
        className={className}
      />
    );
  }

  const iconProps = { className: 'size-8 text-[#9b7763]', strokeWidth: 1.5 };
  switch (slug) {
    case 'zoroqt-gift-store':
      return <Store {...iconProps} />;
    case 'the-wedding-day':
    case 'anniversay':
      return <Heart {...iconProps} />;
    case 'engagement':
      return <Gift {...iconProps} />;
    case 'house-warming-party':
      return <Home {...iconProps} />;
    case 'grand-opening':
    case 'happy-birthday':
      return <PartyPopper {...iconProps} />;
    default:
      return <Sparkles {...iconProps} />;
  }
};
