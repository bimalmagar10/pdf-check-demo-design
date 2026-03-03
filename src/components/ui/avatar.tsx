import * as AvatarPrimitive from '@radix-ui/react-avatar';
import BoringAvatarComponent from 'boring-avatars';
import * as React from 'react';

import { cn } from '@/lib/tailwind/utils';

type AvatarSize = 'default' | 'sm' | 'lg';

const Avatar = React.forwardRef<
  React.ComponentRef<typeof AvatarPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Root> & {
    size?: AvatarSize;
  }
>(({ className, size = 'default', ...props }, ref) => (
  <AvatarPrimitive.Root
    ref={ref}
    data-slot="avatar"
    data-size={size}
    className={cn(
      'group/avatar relative flex size-8 shrink-0 rounded-full select-none data-[size=lg]:size-10 data-[size=sm]:size-6',
      className
    )}
    {...props}
  />
));
Avatar.displayName = 'Avatar';

const AvatarImage = React.forwardRef<
  React.ComponentRef<typeof AvatarPrimitive.Image>,
  React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Image>
>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Image
    ref={ref}
    data-slot="avatar-image"
    className={cn(
      'aspect-square size-full rounded-full object-cover',
      className
    )}
    {...props}
  />
));
AvatarImage.displayName = 'AvatarImage';

function AvatarFallback(
  props: Omit<
    React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Fallback>,
    'children'
  > &
    StrictUnion<
      | {
          name: string;
          variant: 'initials';
        }
      | {
          name: string;
          variant: 'boring';
        }
      | {
          variant?: 'default' | undefined;
          children?: React.ReactNode;
        }
    >
) {
  if (props.variant === undefined || props.variant === 'default') {
    const { variant: _, children, className, ...rest } = props;

    return (
      <AvatarPrimitive.Fallback
        data-slot="avatar-fallback"
        className={cn(
          'flex size-full items-center justify-center rounded-full bg-muted text-sm text-muted-foreground group-data-[size=sm]/avatar:text-2xs',
          className
        )}
        {...rest}
      >
        {children}
      </AvatarPrimitive.Fallback>
    );
  }

  if (props.variant === 'initials') {
    const { variant: _, name, className, ...rest } = props;
    return (
      <AvatarPrimitive.Fallback
        data-slot="avatar-fallback"
        className={cn(
          'flex size-full items-center justify-center rounded-full bg-muted text-sm text-muted-foreground uppercase group-data-[size=sm]/avatar:text-2xs',
          className
        )}
        {...rest}
      >
        {name
          ?.split(' ')
          .slice(0, 2)
          .map((s) => s[0])
          .join('')}
      </AvatarPrimitive.Fallback>
    );
  }

  const { variant: _, name, className, ...rest } = props;
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        'flex size-full items-center justify-center rounded-full',
        className
      )}
      {...rest}
    >
      <div className="relative size-full">
        <BoringAvatarComponent
          variant="marble"
          name={name}
          className="size-full"
          colors={[
            '#FCD34D',
            '#F59E0B',
            '#FD6243',
            '#DF74EE',
            '#8364F4',
            '#6AB7E0',
            '#92EFCD',
            '#32CC91',
          ]}
        />
        <span className="absolute inset-0 flex items-center justify-center text-xs font-medium text-black uppercase mix-blend-overlay group-data-[size=sm]/avatar:text-2xs">
          {name
            ?.split(' ')
            .slice(0, 2)
            .map((s) => s[0])
            .join('')}
        </span>
      </div>
    </AvatarPrimitive.Fallback>
  );
}

export { Avatar, AvatarFallback, AvatarImage };
