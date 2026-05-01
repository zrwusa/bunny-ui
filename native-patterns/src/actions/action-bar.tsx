import { Button, type ButtonProps, Text, View } from '@bunny-ui/native';
import { cn } from '@bunny-ui/native';
import type { PatternTextAllowedProps, PatternViewAllowedProps } from '../internal/props';

export interface ActionBarProps extends PatternViewAllowedProps {}
export interface ActionBarGroupProps extends PatternViewAllowedProps {}
export interface ActionBarSpacerProps extends PatternViewAllowedProps {}
export interface ActionBarMetaProps extends PatternTextAllowedProps {}
export interface ActionBarActionProps extends Omit<ButtonProps, 'style'> {}

function ActionBarRoot({ className, ...props }: ActionBarProps) {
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

function ActionBarGroup({ className, ...props }: ActionBarGroupProps) {
  return <View className={cn('flex-row flex-wrap items-center gap-2', className)} {...props} />;
}

function ActionBarSpacer({ className, ...props }: ActionBarSpacerProps) {
  return <View className={cn('flex-1', className)} {...props} />;
}

function ActionBarMeta({ className, ...props }: ActionBarMetaProps) {
  return <Text className={cn('text-xs text-muted-foreground', className)} {...props} />;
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
