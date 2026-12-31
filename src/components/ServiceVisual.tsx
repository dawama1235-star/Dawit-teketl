import { useState } from 'react';
import { Code2, Cpu, Palette, Smartphone, TrendingUp } from 'lucide-react';
import { MEDIA_ASSETS } from '../config/company';
import type { ServiceType } from '../types';

export function ServiceIcon({ type, className = 'h-5 w-5' }: { type: ServiceType; className?: string }) {
  switch (type) {
    case 'website':
      return <Code2 className={className} />;
    case 'mobile':
      return <Smartphone className={className} />;
    case 'design':
      return <Palette className={className} />;
    case 'ai':
      return <Cpu className={className} />;
    case 'marketing':
      return <TrendingUp className={className} />;
  }
}

export function ServiceVisual({
  type,
  title,
  aspectClass = 'aspect-[4/3]',
}: {
  type: ServiceType;
  title: string;
  aspectClass?: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  const imgSrc =
    type === 'website'
      ? MEDIA_ASSETS.website
      : type === 'mobile'
        ? MEDIA_ASSETS.mobile
        : type === 'design'
          ? MEDIA_ASSETS.design
          : type === 'ai'
            ? MEDIA_ASSETS.ai
            : null;

  if (type === 'marketing' || !imgSrc || imgFailed) {
    return (
      <div
        className={`relative ${aspectClass} w-full overflow-hidden bg-[#111111] flex items-center justify-center`}
      >
        <svg
          viewBox="0 0 400 300"
          className="h-full w-full"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid slice"
        >
          <rect width="400" height="300" fill="#101010" />
          <g stroke="#222222" strokeWidth="1">
            <line x1="0" y1="75" x2="400" y2="75" />
            <line x1="0" y1="150" x2="400" y2="150" />
            <line x1="0" y1="225" x2="400" y2="225" />
            <line x1="100" y1="0" x2="100" y2="300" />
            <line x1="200" y1="0" x2="200" y2="300" />
            <line x1="300" y1="0" x2="300" y2="300" />
          </g>
          {/* Minimal architectural growth bars */}
          <rect x="76" y="185" width="32" height="65" rx="2" fill="#262626" />
          <rect x="132" y="150" width="32" height="100" rx="2" fill="#2E2E2E" />
          <rect x="188" y="120" width="32" height="130" rx="2" fill="#3A3A3A" />
          <rect x="244" y="88" width="32" height="162" rx="2" fill="#FF5A00" fillOpacity="0.45" />
          <rect x="300" y="54" width="32" height="196" rx="2" fill="#FF5A00" />
          {/* Precision trend line */}
          <path
            d="M92 172 L148 136 L204 106 L260 74 L316 40"
            fill="none"
            stroke="#FAFAFA"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="316" cy="40" r="5" fill="#FF5A00" stroke="#FAFAFA" strokeWidth="2" />
        </svg>
        {imgFailed && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#141414]/90 text-[#A3A3A3]">
            <ServiceIcon type={type} className="h-8 w-8 text-[#FF5A00]" />
            <span className="text-xs font-medium text-[#FAFAFA]">{title}</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`relative ${aspectClass} w-full overflow-hidden bg-[#141414]`}>
      <img
        src={imgSrc}
        alt={title}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgFailed(true)}
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/50 via-transparent to-transparent" />
    </div>
  );
}
