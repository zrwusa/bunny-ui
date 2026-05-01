import { Button, type ButtonProps, Div, Span } from '@bunny-ui/web';
import { cn } from '@bunny-ui/web';
import type { PatternElementAllowedProps } from '../internal/props';

export interface ActionBarProps extends PatternElementAllowedProps {}
export interface ActionBarGroupProps extends PatternElementAllowedProps {}
export interface ActionBarSpacerProps extends PatternElementAllowedProps {}
export interface ActionBarMetaProps extends PatternElementAllowedProps {}
export interface ActionBarActionProps extends Omit<ButtonProps, 'style'> {}

function ActionBarRoot({ className, ...props }: ActionBarProps) {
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

function ActionBarGroup({ className, ...props }: ActionBarGroupProps) {
  return <Div className={cn('flex flex-wrap items-center gap-2', className)} {...props} />;
}

function ActionBarSpacer({ className, ...props }: ActionBarSpacerProps) {
  return <Div className={cn('flex-1', className)} {...props} />;
}

function ActionBarMeta({ className, ...props }: ActionBarMetaProps) {
  return <Span className={cn('text-xs text-muted-foreground', className)} {...props} />;
}

function ActionBarAction({ className, size = 'sm', ...props }: ActionBarActionProps) {
  return <Button size={size} className={cn('rounded-full', className)} {...props} />;
}

export const ActionBar = Object.assign(ActionBarRoot, {
  Group: ActionBarGroup,
  Spacer: ActionBarSpacer,
  Meta: ActionBarMeta,
  Action: ActionBarAction,
});

export const PillAction = ActionBarAction;
export type PillActionProps = ActionBarActionProps;
