import * as DialogPrimitive from '@radix-ui/react-dialog';
import { XIcon } from 'lucide-react';
import * as React from 'react';

import { cn } from '@/lib/tailwind/utils';

const ResponsiveDrawer = DialogPrimitive.Root;
const ResponsiveDrawerTrigger = DialogPrimitive.Trigger;
const ResponsiveDrawerPortal = DialogPrimitive.Portal;
const ResponsiveDrawerClose = DialogPrimitive.Close;

const ResponsiveDrawerOverlay = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    data-slot="responsive-drawer-overlay"
    className={cn(
      'fixed inset-0 z-50 bg-black/50 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
      className
    )}
    {...props}
  />
));
ResponsiveDrawerOverlay.displayName = 'ResponsiveDrawerOverlay';

type ResponsiveDrawerContentProps = React.ComponentPropsWithoutRef<
  typeof DialogPrimitive.Content
> & {
  hideCloseButton?: boolean;
  forceRenderOverlay?: boolean;
};

const ResponsiveDrawerContent = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Content>,
  ResponsiveDrawerContentProps
>(({ className, children, hideCloseButton, forceRenderOverlay, ...props }, ref) => (
  <ResponsiveDrawerPortal>
    <ResponsiveDrawerOverlay
      {...(forceRenderOverlay ? { forceMount: true } : {})}
    />
    <DialogPrimitive.Content
      ref={ref}
      data-slot="responsive-drawer-content"
      className={cn(
        'fixed top-[50%] left-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%]',
        className
      )}
      {...props}
    >
      {children}
      {!hideCloseButton && (
        <DialogPrimitive.Close
          className="absolute top-4 right-4 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
          aria-label="Close"
        >
          <XIcon className="size-4" />
        </DialogPrimitive.Close>
      )}
    </DialogPrimitive.Content>
  </ResponsiveDrawerPortal>
));
ResponsiveDrawerContent.displayName = 'ResponsiveDrawerContent';

const ResponsiveDrawerHeader = ({
  className,
  ...props
}: React.ComponentProps<'div'>) => (
  <div
    data-slot="responsive-drawer-header"
    className={cn('flex flex-col space-y-1.5 text-center sm:text-left', className)}
    {...props}
  />
);

const ResponsiveDrawerBody = ({
  className,
  ...props
}: React.ComponentProps<'div'>) => (
  <div
    data-slot="responsive-drawer-body"
    className={cn('flex flex-col gap-4', className)}
    {...props}
  />
);

const ResponsiveDrawerFooter = ({
  className,
  ...props
}: React.ComponentProps<'div'>) => (
  <div
    data-slot="responsive-drawer-footer"
    className={cn(
      'flex flex-col-reverse gap-2 sm:flex-row sm:justify-end',
      className
    )}
    {...props}
  />
);

const ResponsiveDrawerTitle = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    data-slot="responsive-drawer-title"
    className={cn('text-lg leading-none font-semibold', className)}
    {...props}
  />
));
ResponsiveDrawerTitle.displayName = 'ResponsiveDrawerTitle';

const ResponsiveDrawerDescription = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    data-slot="responsive-drawer-description"
    className={cn('text-sm text-muted-foreground', className)}
    {...props}
  />
));
ResponsiveDrawerDescription.displayName = 'ResponsiveDrawerDescription';

export {
  ResponsiveDrawer,
  ResponsiveDrawerBody,
  ResponsiveDrawerClose,
  ResponsiveDrawerContent,
  ResponsiveDrawerDescription,
  ResponsiveDrawerFooter,
  ResponsiveDrawerHeader,
  ResponsiveDrawerOverlay,
  ResponsiveDrawerPortal,
  ResponsiveDrawerTitle,
  ResponsiveDrawerTrigger,
};
