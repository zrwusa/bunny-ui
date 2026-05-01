import { Button, type ButtonProps, Div } from '@bunny-ui/web';
import { cn } from '@bunny-ui/web';
import type { PatternElementAllowedProps } from '../internal/props';

export interface ActionBarProps extends PatternElementAllowedProps {}
export interface PillActionProps extends Omit<ButtonProps, 'style'> {}

export function ActionBar({ className, ...props }: ActionBarProps) {
  return (
    <Div
      className={cn(
        'flex flex-wrap items-center gap-2 rounded-lg border border-border bg-card p-2',
        className
      )}
      {...props}
    />
  );
}

export function PillAction({ className, size = 'sm', ...props }: PillActionProps) {
  return <Button size={size} className={cn('rounded-full', className)} {...props} />;
}
