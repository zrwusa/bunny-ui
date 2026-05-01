import { componentClasses } from '@bunny-ui/design-tokens';
import type { ReactNode } from 'react';
import type { TextProps, ViewProps } from 'react-native';
import { cn } from '../internal/cn';
import { Text, View } from '../primitives';

const c = componentClasses.toast;

export type ToastVariant = 'default' | 'success' | 'warning' | 'concern' | 'info';
const variantClass: Record<ToastVariant, string> = {
  default: 'bg-card border-border',
  success: 'bg-success-subtle border-success',
  warning: 'bg-warning-subtle border-warning',
  concern: 'bg-concern-subtle border-concern',
  info: 'bg-info-subtle border-info',
};
const textClass: Record<ToastVariant, string> = {
  default: 'text-card-foreground',
  success: 'text-success-subtle-foreground',
  warning: 'text-warning-subtle-foreground',
  concern: 'text-concern-subtle-foreground',
  info: 'text-info-subtle-foreground',
};

type ToastViewProps = Omit<ViewProps, 'style'>;
type ToastNativeTextProps = Omit<TextProps, 'style'>;

export interface ToastProps extends ToastViewProps {
  variant?: ToastVariant;
  children?: ReactNode;
}
export interface ToastTextProps extends ToastNativeTextProps {
  variant?: ToastVariant;
  children?: ReactNode;
}
export interface ToastViewportProps extends ToastViewProps {}
export interface ToastProviderProps {
  children?: ReactNode;
}

function ToastRoot({ className, variant = 'default', ...props }: ToastProps) {
  return (
    <View
      data-slot="toast"
      className={cn(
        'border',
        variantClass[variant],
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
function ToastTitle({ className, variant = 'default', ...props }: ToastTextProps) {
  return (
    <Text
      data-slot="toast-title"
      className={cn('font-body font-medium', textClass[variant], c.titleText, className)}
      {...props}
    />
  );
}
function ToastDescription({ className, variant = 'default', ...props }: ToastTextProps) {
  return (
    <Text
      data-slot="toast-description"
      className={cn('font-body opacity-80', textClass[variant], c.descriptionText, className)}
      {...props}
    />
  );
}
function ToastViewport({ className, ...props }: ToastViewportProps) {
  return (
    <View
      data-slot="toast-viewport"
      className={cn('absolute bottom-4 right-4 left-4 z-toast gap-2', className)}
      {...props}
    />
  );
}

function ToastProvider({ children }: ToastProviderProps) {
  return <>{children}</>;
}

function useToast() {
  return {
    toast: () => undefined,
    dismiss: () => undefined,
  };
}

export const Toast = Object.assign(ToastRoot, {
  Title: ToastTitle,
  Description: ToastDescription,
  Viewport: ToastViewport,
  Provider: ToastProvider,
});

export { ToastProvider, ToastViewport, ToastTitle, ToastDescription, useToast };
