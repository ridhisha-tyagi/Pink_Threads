import { useState } from 'react';
import { Flower2 } from 'lucide-react';

export function BotanicalSprig({ className = 'w-6 h-6 text-[#C4364E]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      <path
        d="M32 54C32 39 32 25 32 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M32 38C24 37 18 32 16 25C23 25 29 29 32 38Z"
        stroke="#6D8774"
        strokeWidth="1.3"
        fill="#DCEEE2"
        fillOpacity="0.8"
      />
      <path
        d="M32 30C40 29 46 24 48 17C41 17 35 21 32 30Z"
        stroke="#6D8774"
        strokeWidth="1.3"
        fill="#DCEEE2"
        fillOpacity="0.8"
      />
      <circle cx="32" cy="14" r="3.5" fill="#FAD6DE" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="25.5" cy="17.5" r="3" fill="#FBE9D7" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="38.5" cy="17.5" r="3" fill="#FBE9D7" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="27.5" cy="10" r="2.8" fill="#FAD6DE" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="36.5" cy="10" r="2.8" fill="#FAD6DE" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="32" cy="14" r="1.6" fill="#C4364E" />
    </svg>
  );
}

export function FourPointBloom({ className = 'w-5 h-5 text-[#C4364E]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M16 2C17.4 10.2 21.8 14.6 30 16C21.8 17.4 17.4 21.8 16 30C14.6 21.8 10.2 17.4 2 16C10.2 14.6 14.6 10.2 16 2Z" />
    </svg>
  );
}

export function FloralSectionDivider() {
  return (
    <div className="flex items-center justify-center gap-4 my-2" aria-hidden="true">
      <div className="h-px w-20 bg-[#F0DFE3]" />
      <BotanicalSprig className="w-6 h-6 text-[#C4364E]/80" />
      <div className="h-px w-20 bg-[#F0DFE3]" />
    </div>
  );
}

export function EditorialCrochetIllustration({
  variant,
  title,
  pastelBg = '#FAD6DE',
}: {
  variant: 'scarf' | 'pouch' | 'runner';
  title: string;
  pastelBg?: string;
}) {
  if (variant === 'scarf') {
    return (
      <div
        role="img"
        aria-label={title}
        className="w-full h-full flex items-center justify-center p-5 relative overflow-hidden"
        style={{ backgroundColor: pastelBg }}
      >
        <svg viewBox="0 0 320 240" className="w-full h-full max-w-[250px]" fill="none">
          <rect x="48" y="42" width="224" height="156" rx="20" fill="#FDF8F2" stroke="#F0DFE3" />
          <path
            d="M84 96C116 74 204 74 236 96C252 107 248 134 226 142C186 156 134 156 94 142C72 134 68 107 84 96Z"
            fill="#FAD6DE"
            stroke="#C4364E"
            strokeWidth="1.6"
          />
          <path
            d="M110 138L102 182M126 142L120 186M210 138L218 182M194 142L200 186"
            stroke="#D67C8D"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeDasharray="3 4"
          />
          <path
            d="M100 112C136 96 184 96 220 112M102 124C138 110 182 110 218 124"
            stroke="#FDF8F2"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="160" cy="112" r="9" fill="#FDF8F2" stroke="#C4364E" strokeWidth="1.4" />
          <circle cx="151" cy="116" r="6" fill="#FBE9D7" stroke="#C4364E" strokeWidth="1.2" />
          <circle cx="169" cy="116" r="6" fill="#FBE9D7" stroke="#C4364E" strokeWidth="1.2" />
          <circle cx="160" cy="112" r="2.8" fill="#C4364E" />
        </svg>
      </div>
    );
  }

  if (variant === 'pouch') {
    return (
      <div
        role="img"
        aria-label={title}
        className="w-full h-full flex items-center justify-center p-5 relative overflow-hidden"
        style={{ backgroundColor: pastelBg }}
      >
        <svg viewBox="0 0 320 240" className="w-full h-full max-w-[250px]" fill="none">
          <rect x="48" y="34" width="224" height="172" rx="20" fill="#FDF8F2" stroke="#DCEEE2" />
          <path
            d="M126 78C126 56 194 56 194 78"
            stroke="#7F9885"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M106 82H214L224 156C226 172 212 184 196 184H124C108 184 94 172 96 156L106 82Z"
            fill="#F6EFE7"
            stroke="#8FA995"
            strokeWidth="1.7"
          />
          <path
            d="M114 96L206 146M206 96L114 146M126 84L194 156M194 84L126 156"
            stroke="#C9D8CC"
            strokeWidth="1.3"
          />
          <rect x="104" y="154" width="112" height="22" rx="10" fill="#DCEEE2" />
          <circle cx="196" cy="114" r="10" fill="#FAD6DE" stroke="#C4364E" strokeWidth="1.4" />
          <circle cx="196" cy="114" r="3" fill="#C4364E" />
        </svg>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={title}
      className="w-full h-full flex items-center justify-center p-5 relative overflow-hidden"
      style={{ backgroundColor: pastelBg }}
    >
      <svg viewBox="0 0 320 240" className="w-full h-full max-w-[250px]" fill="none">
        <rect x="42" y="42" width="236" height="156" rx="20" fill="#FDF8F2" stroke="#E5DBF0" />
        <rect x="64" y="88" width="192" height="64" rx="8" fill="#FAD6DE" fillOpacity="0.45" stroke="#C4364E" strokeWidth="1.4" />
        <path
          d="M78 104H242M78 120H242M78 136H242"
          stroke="#DFB8C4"
          strokeWidth="1.3"
          strokeDasharray="6 6"
        />
        <circle cx="112" cy="120" r="10" fill="#FDF8F2" stroke="#C4364E" strokeWidth="1.3" />
        <circle cx="160" cy="120" r="10" fill="#FDF8F2" stroke="#6D8774" strokeWidth="1.3" />
        <circle cx="208" cy="120" r="10" fill="#FDF8F2" stroke="#C4364E" strokeWidth="1.3" />
        <circle cx="112" cy="120" r="3" fill="#C4364E" />
        <circle cx="160" cy="120" r="3" fill="#6D8774" />
        <circle cx="208" cy="120" r="3" fill="#C4364E" />
      </svg>
    </div>
  );
}

export function ProductVisual({
  imageUrl,
  illustrationVariant,
  alt,
  pastelBg = '#FAD6DE',
  className = 'w-full h-full object-cover',
}: {
  imageUrl?: string;
  illustrationVariant?: 'scarf' | 'pouch' | 'runner';
  alt: string;
  pastelBg?: string;
  className?: string;
}) {
  const [hasError, setHasError] = useState(false);

  if (illustrationVariant && !imageUrl) {
    return (
      <EditorialCrochetIllustration
        variant={illustrationVariant}
        title={alt}
        pastelBg={pastelBg}
      />
    );
  }

  if (!imageUrl || hasError) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center p-6 text-center"
        style={{ backgroundColor: pastelBg }}
      >
        <Flower2 className="w-8 h-8 text-[#C4364E] mb-2" strokeWidth={1.5} />
        <span className="font-display text-lg text-[#2E1F24] font-semibold">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={imageUrl}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
