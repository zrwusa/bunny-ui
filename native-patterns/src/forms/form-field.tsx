import { Field, Input } from '@bunny-ui/native';
import type { InputProps } from '@bunny-ui/native';
import type React from 'react';
import type { PatternTextAllowedProps, PatternViewAllowedProps } from '../internal/props';

export interface FormFieldProps extends Omit<InputProps, 'style'> {
  label?: React.ReactNode;
  description?: React.ReactNode;
  helper?: React.ReactNode;
  error?: React.ReactNode;
  required?: boolean;
  children?: React.ReactNode;
}
export interface FormFieldLabelProps extends PatternTextAllowedProps {
  required?: boolean;
  requiredIndicator?: React.ReactNode;
}
export interface FormFieldControlProps extends PatternViewAllowedProps {}
export interface FormFieldDescriptionProps extends PatternTextAllowedProps {}
export interface FormFieldHelperProps extends PatternTextAllowedProps {}
export interface FormFieldErrorProps extends PatternTextAllowedProps {}

function FormFieldRoot({
  label,
  description,
  helper,
  error,
  required,
  invalid,
  children,
  ...props
}: FormFieldProps) {
  const resolvedInvalid = invalid ?? Boolean(error);
  const hasComposedShell =
    label != null || description != null || helper != null || error != null || children != null;

  if (!hasComposedShell) {
    return <Input autoCapitalize="none" autoCorrect={false} invalid={resolvedInvalid} {...props} />;
  }

  return (
    <Field invalid={resolvedInvalid}>
      {label != null ? <FormFieldLabel required={required}>{label}</FormFieldLabel> : null}
      {description != null ? <FormFieldDescription>{description}</FormFieldDescription> : null}
      <FormFieldControl>
        {children ?? (
          <Input autoCapitalize="none" autoCorrect={false} invalid={resolvedInvalid} {...props} />
        )}
      </FormFieldControl>
      {error != null ? <FormFieldError>{error}</FormFieldError> : null}
      {error == null && helper != null ? <FormFieldHelper>{helper}</FormFieldHelper> : null}
    </Field>
  );
}
function FormFieldLabel(props: FormFieldLabelProps) {
  return <Field.Label {...props} />;
}
function FormFieldControl(props: FormFieldControlProps) {
  return <Field.Content {...props} />;
}
function FormFieldDescription(props: FormFieldDescriptionProps) {
  return <Field.Description {...props} />;
}
function FormFieldHelper(props: FormFieldHelperProps) {
  return <Field.Description {...props} />;
}
function FormFieldError(props: FormFieldErrorProps) {
  return <Field.Error {...props} />;
}

export const FormField = Object.assign(FormFieldRoot, {
  Label: FormFieldLabel,
  Control: FormFieldControl,
  Description: FormFieldDescription,
  Helper: FormFieldHelper,
  Error: FormFieldError,
});
