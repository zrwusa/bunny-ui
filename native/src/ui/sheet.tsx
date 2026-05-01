import { componentClasses } from '@bunny-ui/design-tokens';
import { type ReactNode, createContext, useContext, useState } from 'react';
import { Modal, type TextProps, type ViewProps } from 'react-native';
import { cn } from '../internal/cn';
import { Text, View } from '../primitives';
import { Button, type ButtonProps } from './button';

const c = componentClasses.sheet;

interface SheetContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
}
const SheetContext = createContext<SheetContextValue | null>(null);
function useSheet() {
  const ctx = useContext(SheetContext);
  if (!ctx) throw new Error('Sheet components must be used inside <Sheet>');
  return ctx;
}

export interface SheetProps {
  children?: ReactNode;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}
type SheetViewProps = Omit<ViewProps, 'style'>;
type SheetTextProps = Omit<TextProps, 'style'>;

export interface SheetContentProps extends SheetViewProps {
  children?: ReactNode;
}
export interface SheetTriggerProps extends ButtonProps {}
export interface SheetHeaderProps extends SheetViewProps {}
export interface SheetFooterProps extends SheetViewProps {}
export interface SheetTitleProps extends SheetTextProps {}
export interface SheetDescriptionProps extends SheetTextProps {}

function SheetRoot({ children, defaultOpen = false, open, onOpenChange }: SheetProps) {
  const [internal, setInternal] = useState(defaultOpen);
  const current = open ?? internal;
  const setOpen = (next: boolean) => {
    if (open === undefined) setInternal(next);
    onOpenChange?.(next);
  };
  return (
    <SheetContext.Provider value={{ open: current, setOpen }}>{children}</SheetContext.Provider>
  );
}
function SheetTrigger(props: SheetTriggerProps) {
  const { setOpen } = useSheet();
  return (
    <Button
      {...props}
      onPress={(event) => {
        props.onPress?.(event);
        setOpen(true);
      }}
    />
  );
}
function SheetContent({ className, children, ...props }: SheetContentProps) {
  const { open, setOpen } = useSheet();
  return (
    <Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)}>
      <View
        data-slot="sheet-overlay"
        className={cn('flex-1 justify-end bg-foreground/50', c.overlayPadding)}
      >
        <View
          data-slot="sheet-content"
          className={cn(
            'border bg-background',
            c.contentPadding,
            c.contentGap,
            c.radius,
            c.border,
            c.shadow,
            className
          )}
          {...props}
        >
          {children}
        </View>
      </View>
    </Modal>
  );
}
function SheetHeader({ className, ...props }: SheetHeaderProps) {
  return <View data-slot="sheet-header" className={cn(c.headerGap, className)} {...props} />;
}
function SheetTitle({ className, ...props }: SheetTitleProps) {
  return (
    <Text
      data-slot="sheet-title"
      className={cn('font-heading text-lg font-semibold text-foreground', className)}
      {...props}
    />
  );
}
function SheetDescription({ className, ...props }: SheetDescriptionProps) {
  return (
    <Text
      data-slot="sheet-description"
      className={cn('font-body text-sm text-muted-foreground', className)}
      {...props}
    />
  );
}
function SheetFooter({ className, ...props }: SheetFooterProps) {
  return <View data-slot="sheet-footer" className={cn(c.footerGap, className)} {...props} />;
}

export const Sheet = Object.assign(SheetRoot, {
  Trigger: SheetTrigger,
  Content: SheetContent,
  Header: SheetHeader,
  Title: SheetTitle,
  Description: SheetDescription,
  Footer: SheetFooter,
});

export { SheetTrigger, SheetContent, SheetHeader, SheetFooter, SheetTitle, SheetDescription };
