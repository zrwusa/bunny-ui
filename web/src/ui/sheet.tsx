'use client';

import { componentClasses } from '@bunny-ui/design-tokens';
import { type ComponentProps, type ReactNode, createContext, useContext, useState } from 'react';
import { cn } from '../internal/cn';
import { Button } from './button';

const c = componentClasses.sheet;

interface SheetContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const SheetContext = createContext<SheetContextValue | null>(null);

function useSheet() {
  const context = useContext(SheetContext);
  if (!context) throw new Error('Sheet components must be used inside <Sheet>');
  return context;
}

export interface SheetProps {
  children?: ReactNode;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}
type SheetButtonProps = Omit<ComponentProps<'button'>, 'style'>;
type SheetDivProps = Omit<ComponentProps<'div'>, 'style'>;
type SheetHeadingProps = Omit<ComponentProps<'h2'>, 'style'>;
type SheetParagraphProps = Omit<ComponentProps<'p'>, 'style'>;

export interface SheetTriggerProps extends SheetButtonProps {}
export interface SheetContentProps extends SheetDivProps {}
export interface SheetContainerProps extends SheetDivProps {}
export interface SheetHeaderProps extends SheetContainerProps {}
export interface SheetFooterProps extends SheetContainerProps {}
export interface SheetTitleProps extends SheetHeadingProps {}
export interface SheetDescriptionProps extends SheetParagraphProps {}

function SheetRoot({ children, defaultOpen = false, open, onOpenChange }: SheetProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const current = open ?? internalOpen;
  const setOpen = (next: boolean) => {
    if (open === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  };
  return (
    <SheetContext.Provider value={{ open: current, setOpen }}>{children}</SheetContext.Provider>
  );
}

function SheetTrigger({ onClick, ...props }: SheetTriggerProps) {
  const { setOpen } = useSheet();
  return (
    <Button
      type="button"
      data-slot="sheet-trigger"
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) setOpen(true);
      }}
      {...props}
    />
  );
}

function SheetContent({ className, children, ...props }: SheetContentProps) {
  const { open, setOpen } = useSheet();
  if (!open) return null;
  return (
    <div
      data-slot="sheet-overlay"
      className={cn('fixed inset-0 z-modal flex items-end bg-foreground/50', c.overlayPadding)}
    >
      <div
        data-slot="sheet-content"
        className={cn(
          'relative ml-auto flex w-full flex-col border bg-background text-foreground',
          c.contentMaxWidth,
          c.contentPadding,
          c.contentGap,
          c.radius,
          c.border,
          c.shadow,
          c.motionDuration,
          c.motionEasing,
          className
        )}
        {...props}
      >
        <button
          type="button"
          data-slot="sheet-close"
          aria-label="Close"
          className={cn(
            'absolute right-4 top-4 inline-flex items-center justify-center text-muted-foreground',
            c.closeButtonSize
          )}
          onClick={() => setOpen(false)}
        >
          ×
        </button>
        {children}
      </div>
    </div>
  );
}

function SheetHeader({ className, ...props }: SheetHeaderProps) {
  return (
    <div
      data-slot="sheet-header"
      className={cn('flex flex-col', c.headerGap, className)}
      {...props}
    />
  );
}
function SheetTitle({ className, ...props }: SheetTitleProps) {
  return (
    <h2
      data-slot="sheet-title"
      className={cn('font-heading text-lg font-semibold text-foreground', className)}
      {...props}
    />
  );
}
function SheetDescription({ className, ...props }: SheetDescriptionProps) {
  return (
    <p
      data-slot="sheet-description"
      className={cn('text-sm text-muted-foreground', className)}
      {...props}
    />
  );
}
function SheetFooter({ className, ...props }: SheetFooterProps) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn('flex flex-col-reverse sm:flex-row sm:justify-end', c.footerGap, className)}
      {...props}
    />
  );
}

const SheetPortal = SheetRoot;
const SheetOverlay = SheetContent;
const SheetClose = Button;

export const Sheet = Object.assign(SheetRoot, {
  Trigger: SheetTrigger,
  Content: SheetContent,
  Header: SheetHeader,
  Title: SheetTitle,
  Description: SheetDescription,
  Footer: SheetFooter,
  Portal: SheetPortal,
  Overlay: SheetOverlay,
  Close: SheetClose,
});

export {
  SheetPortal,
  SheetOverlay,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
};
