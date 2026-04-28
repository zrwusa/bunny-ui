import { Button, type ButtonProps, Div } from '@bunny-ui/ui-web';
import { cn } from '@bunny-ui/ui-web';
import type { ComponentProps } from 'react';

export interface ActionBarProps extends ComponentProps<typeof Div> {}
export interface PillActionProps extends ButtonProps {}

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
