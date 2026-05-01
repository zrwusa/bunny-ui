import { componentClasses } from '@bunny-ui/design-tokens';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '../internal/cn';

const c = componentClasses.toast;

type ToastVariant = 'default' | 'success' | 'warning' | 'concern' | 'info';

const variantClass: Record<ToastVariant, string> = {
  default: 'bg-card text-card-foreground border-border',
  success: 'bg-success-subtle text-success-subtle-foreground border-success',
  warning: 'bg-warning-subtle text-warning-subtle-foreground border-warning',
  concern: 'bg-concern-subtle text-concern-subtle-foreground border-concern',
  info: 'bg-info-subtle text-info-subtle-foreground border-info',
};

type ToastDivProps = Omit<ComponentProps<'div'>, 'style'>;
type ToastButtonProps = Omit<ComponentProps<'button'>, 'style'>;

export interface ToastProps extends ToastDivProps {
  variant?: ToastVariant;
}
export interface ToastTextProps extends ToastDivProps {}

function ToastRoot({ className, variant = 'default', ...props }: ToastProps) {
  return (
    <div
      className={cn(
        'flex flex-col border',
        variantClass[variant],
        c.width,
        c.maxWidth,
        c.padding,
        c.gap,
        c.radius,
        c.border,
        c.shadow,
        className
      )}
      {...props}
    />
  );
}
function ToastTitle({ className, ...props }: ToastTextProps) {
  return <div className={cn('font-medium', c.titleText, className)} {...props} />;
}
function ToastDescription({ className, ...props }: ToastTextProps) {
  return <div className={cn('opacity-80', c.descriptionText, className)} {...props} />;
}
function ToastViewport({
  className,
  children,
  ...props
}: ToastDivProps & { children?: ReactNode }) {
  return (
    <div className={cn('fixed bottom-4 right-4 z-toast flex flex-col gap-2', className)} {...props}>
      {children}
    </div>
  );
}

function ToastProvider({ children }: { children?: ReactNode }) {
  return <>{children}</>;
}
function ToastClose(props: ToastButtonProps) {
  return <button type="button" {...props} />;
}
function ToastAction(props: ToastButtonProps) {
  return <button type="button" {...props} />;
}
export type ToastActionElement = ReactNode;

export const Toast = Object.assign(ToastRoot, {
  Title: ToastTitle,
  Description: ToastDescription,
  Viewport: ToastViewport,
  Provider: ToastProvider,
  Close: ToastClose,
  Action: ToastAction,
});

export { ToastProvider, ToastViewport, ToastTitle, ToastDescription, ToastClose, ToastAction };
