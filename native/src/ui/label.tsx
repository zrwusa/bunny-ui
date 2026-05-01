import * as LabelPrimitive from '@rn-primitives/label';
import type { ReactNode } from 'react';
import { cn } from '../internal/cn';

interface LabelProps {
  children: ReactNode;
  className?: string;
  nativeID?: string;
  disabled?: boolean;
}

export function Label({ children, className, nativeID, disabled = false }: LabelProps) {
  return (
    <LabelPrimitive.Root className={cn(disabled && 'opacity-50', className)} disabled={disabled}>
      <LabelPrimitive.Text
        nativeID={nativeID}
        className="text-sm font-medium leading-4 text-foreground"
      >
        {children}
      </LabelPrimitive.Text>
    </LabelPrimitive.Root>
  );
}
