interface RiverDividerProps {
  fill: string;
  className?: string;
  variant?: 'hero' | 'banner' | 'footer';
}

export function RiverDivider({ fill, className = '', variant = 'hero' }: RiverDividerProps) {
  const isFooter = variant === 'footer';
  const heightClass =
    variant === 'banner' ? 'h-6' : variant === 'footer' ? 'h-8' : 'h-8';
  const path = isFooter
    ? 'M0,18 C360,36 720,0 1080,22 C1260,32 1360,24 1440,12 L1440,36 L0,36 Z'
    : variant === 'banner'
      ? 'M0,18 C360,36 720,0 1080,22 C1260,32 1360,24 1440,12 L1440,36 L0,36 Z'
      : 'M0,24 C320,48 640,0 960,24 C1180,40 1320,34 1440,18 L1440,48 L0,48 Z';
  const viewBox = variant === 'hero' ? '0 0 1440 48' : '0 0 1440 36';

  return (
    <svg
      className={`block w-full ${heightClass} pointer-events-none ${className}`}
      viewBox={viewBox}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path fill={fill} d={path} />
    </svg>
  );
}
