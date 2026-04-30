import { componentClasses } from '@bunny-ui/design-tokens';
import type { ReactNode } from 'react';
import type { TextProps, ViewProps } from 'react-native';
import { cn } from '../internal/cn';
import { Text, View } from '../primitives';

const c = componentClasses.field;

/**
 * Field — native governed form composition around a control.
 *
 * Mirrors the web Field conceptually while rendering through RN primitives.
 */
export interface FieldRootProps extends ViewProps {
  invalid?: boolean;
  children?: ReactNode;
}

function FieldRoot({ className, invalid, ...props }: FieldRootProps) {
  return (
    <View
      data-invalid={invalid ? '' : undefined}
      className={cn('flex-col', c.gap, className)}
      {...props}
    />
  );
}

export interface FieldLabelProps extends TextProps {
  required?: boolean;
  requiredIndicator?: ReactNode;
  children?: ReactNode;
}

function FieldLabel({
  className,
  required,
  requiredIndicator = '*',
  children,
  ...props
}: FieldLabelProps) {
  return (
    <Text
      className={cn('font-body font-medium text-foreground', c.labelText, className)}
      {...props}
    >
      {children}
      {required ? <Text className="text-destructive"> {requiredIndicator}</Text> : null}
    </Text>
  );
}

function FieldDescription({ className, ...props }: TextProps) {
  return (
    <Text className={cn('font-body text-muted-foreground', c.helperText, className)} {...props} />
  );
}

function FieldError({ className, ...props }: TextProps) {
  return <Text className={cn('font-body text-destructive', c.helperText, className)} {...props} />;
}

function FieldContent({ className, ...props }: ViewProps) {
  return <View className={cn('flex-col', c.gap, className)} {...props} />;
}

function FieldSet({ className, ...props }: ViewProps) {
  return <View className={cn('flex-col', c.gap, className)} {...props} />;
}

function FieldLegend({ className, ...props }: TextProps) {
  return (
    <Text
      className={cn('font-body font-medium text-foreground', c.labelText, className)}
      {...props}
    />
  );
}

export const Field = Object.assign(FieldRoot, {
  Label: FieldLabel,
  Description: FieldDescription,
  Error: FieldError,
  Content: FieldContent,
  Set: FieldSet,
  Legend: FieldLegend,
});

export { FieldContent, FieldLabel, FieldDescription, FieldError, FieldSet, FieldLegend };
