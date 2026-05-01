import { componentClasses } from '@bunny-ui/design-tokens';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import type { ComponentProps } from 'react';
import { cn } from '../internal/cn';

const c = componentClasses.dialog;

/**
 * Dialog — modal floating surface.
 *
 * Geometry (max-width, padding, gaps, close-button + icon size, radius)
 * comes from `componentClasses.dialog`. The class file is verified against
 * px values in `componentContracts.dialog`, so editing dialog geometry
 * always lands in the contract first.
 *
 * Surfaces are token-bound:
 *   overlay  → `bg-foreground/50` (semi-transparent body-text color, neutral
 *              across brand×mode without needing a dedicated overlay token)
 *   content  → `bg-popover` + `text-popover-foreground` (the role for floating
 *              surfaces — distinct from `card` which is for inline panels)
 *   close    → `text-muted-foreground` (low-emphasis chrome)
 */
const DialogRoot = DialogPrimitive.Root;
const DialogTrigger = DialogPrimitive.Trigger;
const DialogPortal = DialogPrimitive.Portal;
const DialogClose = DialogPrimitive.Close;

function DialogOverlay({
  className,
  ref,
  ...props
}: ComponentProps<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      ref={ref}
      data-slot="dialog-overlay"
      className={cn(
        'fixed inset-0 z-overlay bg-foreground/50 backdrop-blur-sm',
        c.motionDuration,
        c.motionEasing,
        'data-[state=open]:animate-in data-[state=open]:fade-in-0',
        'data-[state=closed]:animate-out data-[state=closed]:fade-out-0',
        className
      )}
      {...props}
    />
  );
}

/**
 * Governed close icon. Inline SVG so the lib carries no icon dep; size + color
 * are both token-bound.
 */
function DialogCloseIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={c.closeIconSize}
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

interface DialogContentProps extends Omit<ComponentProps<typeof DialogPrimitive.Content>, 'style'> {
  /** Show the top-right close button. Defaults to true. */
  showClose?: boolean;
}

function DialogContent({
  className,
  children,
  showClose = true,
  ref,
  ...props
}: DialogContentProps) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Content
        ref={ref}
        data-slot="dialog-content"
        className={cn(
          'fixed left-1/2 top-1/2 z-modal -translate-x-1/2 -translate-y-1/2',
          'grid w-full',
          c.contentMaxWidth,
          c.contentGap,
          c.contentPadding,
          c.radius,
          'border-border bg-popover text-popover-foreground',
          c.border,
          c.shadow,
          c.motionDuration,
          c.motionEasing,
          'data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95',
          'data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95',
          className
        )}
        {...props}
      >
        {children}
        {showClose ? (
          <DialogPrimitive.Close
            className={cn(
              'absolute right-4 top-4 rounded-sm transition-colors duration-fast',
              'text-muted-foreground hover:text-popover-foreground',
              'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-popover',
              'disabled:pointer-events-none disabled:text-muted-foreground'
            )}
            aria-label="Close dialog"
          >
            <DialogCloseIcon />
          </DialogPrimitive.Close>
        ) : null}
      </DialogPrimitive.Content>
    </DialogPortal>
  );
}

type DialogDivProps = Omit<ComponentProps<'div'>, 'style'>;

function DialogHeader({ className, ...props }: DialogDivProps) {
  return (
    <div
      data-slot="dialog-header"
      className={cn('flex flex-col text-left', c.headerGap, className)}
      {...props}
    />
  );
}

function DialogFooter({ className, ...props }: DialogDivProps) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn('flex flex-col-reverse sm:flex-row sm:justify-end', c.footerGap, className)}
      {...props}
    />
  );
}

function DialogTitle({ className, ref, ...props }: ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      ref={ref}
      data-slot="dialog-title"
      className={cn(
        'font-heading text-lg font-semibold leading-none tracking-tight text-popover-foreground',
        className
      )}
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
      data-slot="dialog-description"
      className={cn('text-sm text-muted-foreground', className)}
      {...props}
    />
  );
}

/**
 * Dot-notation compound:
 *   <Dialog>
 *     <Dialog.Trigger asChild><Button>Open</Button></Dialog.Trigger>
 *     <Dialog.Content>
 *       <Dialog.Header>
 *         <Dialog.Title>Title</Dialog.Title>
 *         <Dialog.Description>…</Dialog.Description>
 *       </Dialog.Header>
 *       <Dialog.Footer>…</Dialog.Footer>
 *     </Dialog.Content>
 *   </Dialog>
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
});

export {
  DialogRoot,
  DialogTrigger,
  DialogPortal,
  DialogClose,
  DialogOverlay,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
};
