import { componentClasses } from '@bunny-ui/design-tokens';
import * as DialogPrimitive from '@rn-primitives/dialog';
import { PortalHost } from '@rn-primitives/portal';
import type { ComponentProps, ReactNode } from 'react';
import type { ViewProps } from 'react-native';
import { cn } from '../internal/cn';
import { Pressable, Text, View } from '../primitives';

const c = componentClasses.dialog;

/**
 * Dialog — native counterpart of `@bunny-ui/web`'s Dialog.
 *
 * Same surface tokens (overlay = `bg-foreground/50`, content = `bg-popover`)
 * and same geometry source (`componentClasses.dialog`). The close affordance
 * uses `text-muted-foreground` with a press-darkening via `active:`.
 */
const DialogRoot = DialogPrimitive.Root;
const DialogTrigger = DialogPrimitive.Trigger;
const DialogClose = DialogPrimitive.Close;
const DialogPortal = DialogPrimitive.Portal;

/** Mount once near the root of the app so Dialog portals have a host. */
function DialogHost() {
  return <PortalHost />;
}

function DialogOverlay({
  className,
  ref,
  ...props
}: ComponentProps<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      ref={ref}
      className={cn(
        'absolute inset-0 z-overlay items-center justify-center bg-foreground/50',
        c.overlayPadding,
        className
      )}
      {...props}
    />
  );
}

interface DialogContentProps extends Omit<ComponentProps<typeof DialogPrimitive.Content>, 'style'> {
  showClose?: boolean;
  portalHost?: string;
}

function DialogContent({
  className,
  children,
  showClose = true,
  portalHost,
  ref,
  ...props
}: DialogContentProps) {
  return (
    <DialogPortal hostName={portalHost}>
      <DialogOverlay>
        <DialogPrimitive.Content
          ref={ref}
          className={cn(
            'z-modal w-full border-border bg-popover',
            c.border,
            c.shadow,
            c.contentMaxWidth,
            c.contentGap,
            c.contentPadding,
            c.radius,
            className
          )}
          {...props}
        >
          {children}
          {showClose ? (
            <DialogPrimitive.Close asChild>
              <Pressable
                accessibilityLabel="Close dialog"
                className={cn(
                  'absolute right-3 top-3 items-center justify-center rounded-sm active:bg-accent-active',
                  c.closeButtonSize
                )}
              >
                <Text className="text-base text-muted-foreground">×</Text>
              </Pressable>
            </DialogPrimitive.Close>
          ) : null}
        </DialogPrimitive.Content>
      </DialogOverlay>
    </DialogPortal>
  );
}

type DialogViewProps = Omit<ViewProps, 'style'>;

function DialogHeader({
  className,
  children,
  ...props
}: DialogViewProps & { children?: ReactNode }) {
  return (
    <View className={cn(c.headerGap, className)} {...props}>
      {children}
    </View>
  );
}

function DialogFooter({
  className,
  children,
  ...props
}: DialogViewProps & { children?: ReactNode }) {
  return (
    <View className={cn('flex-row justify-end', c.footerGap, className)} {...props}>
      {children}
    </View>
  );
}

function DialogTitle({ className, ref, ...props }: ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      ref={ref}
      className={cn('font-heading text-lg font-semibold text-popover-foreground', className)}
      {...props}
    />
  );
}

function DialogDescription({
  className,
  ref,
  ...props
}: ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      ref={ref}
      className={cn('text-sm text-muted-foreground', className)}
      {...props}
    />
  );
}

/**
 * Dot-notation compound mirroring the web Dialog API.
 */
export const Dialog = Object.assign(DialogRoot, {
  Trigger: DialogTrigger,
  Portal: DialogPortal,
  Close: DialogClose,
  Overlay: DialogOverlay,
  Content: DialogContent,
  Header: DialogHeader,
  Footer: DialogFooter,
  Title: DialogTitle,
  Description: DialogDescription,
  Host: DialogHost,
});

export {
  DialogRoot,
  DialogTrigger,
  DialogClose,
  DialogPortal,
  DialogHost,
  DialogOverlay,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
};
