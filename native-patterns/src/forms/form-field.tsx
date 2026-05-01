import { Input } from '@bunny-ui/native';
import type { InputProps } from '@bunny-ui/native';

export interface FormFieldProps extends Omit<InputProps, 'style'> {
  error?: string;
}

export function FormField({ error, invalid, ...props }: FormFieldProps) {
  return (
    <Input
      autoCapitalize="none"
      autoCorrect={false}
      invalid={invalid ?? Boolean(error)}
      {...props}
    />
  );
}
