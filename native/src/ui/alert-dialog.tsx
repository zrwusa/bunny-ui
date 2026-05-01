import * as DialogPrimitive from '@rn-primitives/dialog';
import type * as React from 'react';
import { cn } from '../internal/cn';
import { Button } from './button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './dialog';
import { Text } from './text';

export interface AlertDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}

export function AlertDialog(props: AlertDialogProps) {
  return <Dialog {...props} />;
}

export const AlertDialogContent = DialogContent;
export const AlertDialogHeader = DialogHeader;
export const AlertDialogFooter = DialogFooter;
export const AlertDialogTitle = DialogTitle;
export const AlertDialogDescription = DialogDescription;

export interface AlertDialogActionProps {
  children: React.ReactNode;
  onPress?: () => void;
  className?: string;
}

export function AlertDialogAction({ children, onPress, className }: AlertDialogActionProps) {
  return (
    <DialogPrimitive.Close asChild onPress={onPress}>
      <Button className={className}>{children}</Button>
    </DialogPrimitive.Close>
  );
}

export interface AlertDialogCancelProps {
  children: React.ReactNode;
  onPress?: () => void;
  className?: string;
}

export function AlertDialogCancel({ children, onPress, className }: AlertDialogCancelProps) {
  return (
    <DialogPrimitive.Close asChild onPress={onPress}>
      <Button variant="outline" className={cn('bg-card', className)}>
        {typeof children === 'string' || typeof children === 'number' ? (
          <Text weight="semibold">{children}</Text>
        ) : (
          children
        )}
      </Button>
    </DialogPrimitive.Close>
  );
}
