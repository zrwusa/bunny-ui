import { componentClasses } from '@bunny-ui/design-tokens';
import type { ReactNode } from 'react';
import type { TextProps, ViewProps } from 'react-native';
import { cn } from '../internal/cn';
import { Text, View } from '../primitives';

const c = componentClasses.field;
type FieldViewProps = Omit<ViewProps, 'style'>;
type FieldTextProps = Omit<TextProps, 'style'>;

/**
 * Field — native governed form composition around a control.
 *
 * Mirrors the web Field conceptually while rendering through RN primitives.
 */
export interface FieldRootProps extends FieldViewProps {
  invalid?: boolean;
  children?: ReactNode;
}

function FieldRoot({ className, invalid, ...props }: FieldRootProps) {
  return (
    <View
      data-slot="field"
      data-invalid={invalid ? '' : undefined}
      className={cn('flex-col', c.gap, className)}
      {...props}
    />
  );
}

export interface FieldLabelProps extends FieldTextProps {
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
      data-slot="field-label"
      className={cn('font-body font-medium text-foreground', c.labelText, className)}
      {...props}
    >
      {children}
      {required ? <Text className="text-destructive"> {requiredIndicator}</Text> : null}
    </Text>
  );
}

export interface FieldDescriptionProps extends FieldTextProps {}
export interface FieldHelperProps extends FieldTextProps {}
export interface FieldErrorProps extends FieldTextProps {}
export interface FieldControlProps extends FieldViewProps {}
export interface FieldContentProps extends FieldViewProps {}

function FieldDescription({ className, ...props }: FieldDescriptionProps) {
  return (
    <Text
      data-slot="field-description"
      className={cn('font-body text-muted-foreground', c.helperText, className)}
      {...props}
    />
  );
}

function FieldHelper({ className, ...props }: FieldHelperProps) {
  return (
    <Text
      data-slot="field-helper"
      className={cn('font-body text-muted-foreground', c.helperText, className)}
      {...props}
    />
  );
}

function FieldError({ className, ...props }: FieldErrorProps) {
  return (
    <Text
      data-slot="field-error"
      className={cn('font-body text-destructive', c.helperText, className)}
      {...props}
    />
  );
}

function FieldControl({ className, ...props }: FieldControlProps) {
  return <View data-slot="field-control" className={cn('flex-col', c.gap, className)} {...props} />;
}

function FieldContent({ className, ...props }: FieldContentProps) {
  return <View data-slot="field-content" className={cn('flex-col', c.gap, className)} {...props} />;
}

export interface FieldSetProps extends FieldViewProps {}
export interface FieldLegendProps extends FieldTextProps {}

function FieldSet({ className, ...props }: FieldSetProps) {
  return <View data-slot="field-set" className={cn('flex-col', c.gap, className)} {...props} />;
}

function FieldLegend({ className, ...props }: FieldLegendProps) {
  return (
    <Text
      data-slot="field-legend"
      className={cn('font-body font-medium text-foreground', c.labelText, className)}
      {...props}
    />
  );
}

export const Field = Object.assign(FieldRoot, {
  Label: FieldLabel,
  Control: FieldControl,
  Description: FieldDescription,
  Helper: FieldHelper,
  Error: FieldError,
  Content: FieldContent,
  Set: FieldSet,
  Legend: FieldLegend,
});

export {
  FieldContent,
  FieldControl,
  FieldLabel,
  FieldDescription,
  FieldHelper,
  FieldError,
  FieldSet,
  FieldLegend,
};
