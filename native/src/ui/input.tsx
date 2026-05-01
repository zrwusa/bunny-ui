import { componentClasses } from '@bunny-ui/design-tokens';
import { type VariantProps, cva } from 'class-variance-authority';
import type { TextInputProps, ViewProps } from 'react-native';
import { cn } from '../internal/cn';
import { TextInput, View } from '../primitives';
import { useTheme } from '../theme';

const c = componentClasses.input;

/**
 * Native Input — counterpart to `@bunny-ui/web`'s Input.
 *
 * TextInput needs a resolved placeholder colour prop, so that single value is
 * read from the active native theme. Everything else stays class-driven and
 * therefore follows the same token / recipe governance path as web.
 */
const inputVariants = cva(
  [
    'w-full border border-input bg-background font-body text-foreground',
    c.radius,
    'web:transition-colors web:duration-fast',
    'web:focus-visible:outline-none web:focus-visible:ring-2 web:focus-visible:ring-ring web:focus-visible:ring-offset-2 web:focus-visible:ring-offset-background',
  ].join(' '),
  {
    variants: {
      size: {
        sm: [c.height.sm, c.paddingX.sm, c.text.sm].join(' '),
        md: [c.height.md, c.paddingX.md, c.text.md].join(' '),
        lg: [c.height.lg, c.paddingX.lg, c.text.lg].join(' '),
      },
      invalid: {
        true: 'border-destructive web:focus-visible:ring-destructive',
        false: '',
      },
      disabled: {
        true: 'bg-muted text-muted-foreground',
        false: '',
      },
    },
    defaultVariants: { size: 'md', invalid: false, disabled: false },
  }
);

export interface InputProps
  extends Omit<TextInputProps, 'editable'>,
    VariantProps<typeof inputVariants> {
  className?: string;
  /** Convenience alias for invalid/error state styling. */
  invalid?: boolean;
  /** Native TextInput uses `editable={false}` for disabled controls. */
  disabled?: boolean;
  editable?: boolean;
}

export function Input({
  className,
  size,
  invalid = false,
  disabled = false,
  editable,
  placeholderTextColor,
  ...props
}: InputProps) {
  const { theme } = useTheme();
  const resolvedDisabled = disabled || editable === false;
  return (
    <TextInput
      editable={!resolvedDisabled}
      placeholderTextColor={placeholderTextColor ?? theme.colors['muted-foreground']}
      className={cn(inputVariants({ size, invalid, disabled: resolvedDisabled }), className)}
      {...props}
    />
  );
}

export interface InputGroupProps extends Omit<ViewProps, 'style'> {}

export function InputGroup({ className, ...props }: InputGroupProps) {
  return <View data-slot="input-group" className={cn('flex-col gap-2', className)} {...props} />;
}

export { inputVariants };
