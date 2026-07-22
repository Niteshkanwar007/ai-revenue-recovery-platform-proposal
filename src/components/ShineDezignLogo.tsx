import React from 'react';

interface ShineDezignLogoProps {
  className?: string;
  variant?: 'full' | 'compact' | 'light' | 'dark';
  height?: number;
}

export const ShineDezignLogo: React.FC<ShineDezignLogoProps> = ({
  className = '',
  variant = 'full',
  height = 42,
}) => {
  // Orange accent color from brand logo: #EE5223
  // Dark color from brand logo: #1A1A1A
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width={height * 1.1}
        height={height}
        viewBox="0 0 110 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        {/* Top Left Diamond - Orange */}
        <rect
          x="18"
          y="12"
          width="32"
          height="32"
          rx="4"
          transform="rotate(45 34 28)"
          fill="#EE5223"
        />
        {/* Bottom Left Diamond - Dark Slate */}
        <rect
          x="18"
          y="52"
          width="32"
          height="32"
          rx="4"
          transform="rotate(45 34 68)"
          fill="#1E293B"
        />
        {/* Right Diamond - Orange */}
        <rect
          x="52"
          y="32"
          width="32"
          height="32"
          rx="4"
          transform="rotate(45 68 48)"
          fill="#EE5223"
        />
      </svg>

      {variant !== 'compact' && (
        <div className="flex flex-col justify-center leading-none">
          <div className="flex items-baseline font-sans tracking-tight">
            <span className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">
              shine
            </span>
            <span className="text-2xl font-extrabold text-[#EE5223] ml-1">
              dezign
            </span>
            <span className="text-[9px] font-semibold text-[#EE5223] ml-0.5 transform -translate-y-2">
              infonet (P) Ltd.
            </span>
          </div>
          <span className="text-[9px] font-bold tracking-[0.22em] text-slate-700 dark:text-slate-300 uppercase mt-0.5">
            DEZIGN YOUR DREAMS
          </span>
        </div>
      )}
    </div>
  );
};
