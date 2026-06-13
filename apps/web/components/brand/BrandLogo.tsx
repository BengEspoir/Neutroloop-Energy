import Image from 'next/image';

type BrandLogoProps = {
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  variant?: 'svg' | 'png';
};

const svgLogoPath = '/images/logo/neutroloop-energy-logo.svg';
const pngLogoPath = '/images/logo/neutroloop-energy-logo.png';

export function BrandLogo({
  className = '',
  imageClassName = 'h-10 w-auto',
  priority = false,
  variant = 'svg',
}: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center ${className}`}>
      <Image
        src={variant === 'png' ? pngLogoPath : svgLogoPath}
        alt="NeutroLoop Energy"
        width={variant === 'png' ? 180 : 120}
        height={variant === 'png' ? 144 : 96}
        priority={priority}
        className={`logo-image ${imageClassName}`}
      />
    </span>
  );
}
