import { Input } from '@bunny-ui/ui-native';
import type { InputProps } from '@bunny-ui/ui-native';

export interface FormFieldProps extends InputProps {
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
