import type { ComponentProps } from 'react';

import { cn } from '@/lib/tailwind/utils';

type LogoSize = 'sm' | 'md' | 'lg' | 'xl';

const SIZE_CLASS: Record<LogoSize, string> = {
  sm: 'w-20',
  md: 'w-24',
  lg: 'w-32',
  xl: 'w-40',
};

type LogoProps = Omit<ComponentProps<'img'>, 'src' | 'alt'> & {
  size?: LogoSize;
};

export const Logo = ({ size = 'md', className, ...props }: LogoProps) => (
  <img
    src="/ttu-wordmark-stack.png"
    alt="Texas Tech University logo"
    className={cn(SIZE_CLASS[size], className)}
    loading="eager"
    decoding="async"
    {...props}
  />
);
