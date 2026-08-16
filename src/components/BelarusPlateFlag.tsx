import React from 'react';

interface BelarusPlateFlagProps {
  plateType?: 'standard' | 'electric' | 'taxi' | 'transit' | 'special';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const BelarusPlateFlag: React.FC<BelarusPlateFlagProps> = ({
  plateType = 'standard',
  size = 'md',
  className = '',
}) => {
  const isElectric = plateType === 'electric';
  const isTaxi = plateType === 'taxi';

  const byColor = isElectric ? 'text-white' : isTaxi ? 'text-black' : 'text-[#006838]';
  const dividerColor = isElectric ? 'border-white/30' : isTaxi ? 'border-black/20' : 'border-gray-300';

  // Dimension scaling
  const flagSizes = {
    sm: { flagW: 18, flagH: 12, byText: 'text-[9px]', pr: 'pr-1.5', mr: 'mr-1.5' },
    md: { flagW: 24, flagH: 15, byText: 'text-[11px]', pr: 'pr-2.5', mr: 'mr-2.5' },
    lg: { flagW: 32, flagH: 20, byText: 'text-[13px]', pr: 'pr-3.5', mr: 'mr-3.5' },
  };

  const { flagW, flagH, byText, pr, mr } = flagSizes[size];

  return (
    <div
      className={`inline-flex flex-col items-center justify-center ${pr} ${mr} border-r ${dividerColor} select-none shrink-0 ${className}`}
    >
      {/* BY Country Code */}
      <span
        className={`font-black tracking-tighter leading-none ${byText} ${byColor}`}
        style={{ fontFamily: "'Unbounded', sans-serif" }}
      >
        BY
      </span>

      {/* Official Republic of Belarus Flag (СТБ 914-99 Standard) */}
      <div
        className="mt-1 rounded-[1.5px] overflow-hidden border border-black/20 shadow-[0_1px_2px_rgba(0,0,0,0.15)] shrink-0"
        style={{ width: `${flagW}px`, height: `${flagH}px` }}
      >
        <svg
          viewBox="0 0 36 24"
          width="100%"
          height="100%"
          className="block"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Top Red Stripe (2/3 height) */}
          <rect x="0" y="0" width="36" height="16" fill="#C8102E" />
          
          {/* Bottom Green Stripe (1/3 height) */}
          <rect x="0" y="16" width="36" height="8" fill="#007A3D" />

          {/* Belarusian National Ornament Hoist Band on Left */}
          <rect x="0" y="0" width="6.5" height="24" fill="#FFFFFF" />
          
          {/* National Geometric Diamond Pattern in Red */}
          <g fill="#C8102E">
            {/* Center Diamonds */}
            <polygon points="3.25,2 5.5,5 3.25,8 1,5" />
            <polygon points="3.25,8 5.5,11 3.25,14 1,11" />
            <polygon points="3.25,14 5.5,17 3.25,20 1,17" />
            <polygon points="3.25,20 5.5,23 3.25,26 1,23" />
            {/* Corner diamond dots */}
            <rect x="2.5" y="0.5" width="1.5" height="1.5" />
            <rect x="2.5" y="6.5" width="1.5" height="1.5" />
            <rect x="2.5" y="12.5" width="1.5" height="1.5" />
            <rect x="2.5" y="18.5" width="1.5" height="1.5" />
          </g>
        </svg>
      </div>
    </div>
  );
};
