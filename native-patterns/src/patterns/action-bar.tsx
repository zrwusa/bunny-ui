import { Button, type ButtonProps, View } from '@bunny-ui/native';
import { cn } from '@bunny-ui/native';
import type { PatternViewAllowedProps } from '../internal/props';

export interface ActionBarProps extends PatternViewAllowedProps {}
export interface PillActionProps extends Omit<ButtonProps, 'style'> {}

export function ActionBar({ className, ...props }: ActionBarProps) {
  return (
    <View
      className={cn(
        'flex-row flex-wrap items-center gap-2 rounded-lg border border-border bg-card p-2',
        className
      )}
      {...props}
    />
  );
}

export function PillAction({ className, size = 'sm', ...props }: PillActionProps) {
  return <Button size={size} className={cn('rounded-full', className)} {...props} />;
}
