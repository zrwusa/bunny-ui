import { componentClasses } from '@bunny-ui/design-tokens';
import { type VariantProps, cva } from 'class-variance-authority';
import type { TextInputProps } from 'react-native';
import { cn } from '../internal/cn';
import { TextInput } from '../primitives';
import { useTheme } from '../theme';

const c = componentClasses.textarea;

/**
 * Native Textarea — governed multiline form control.
 *
 * React Native uses TextInput for multiline controls, so this component fixes
 * `multiline` and aligns text to the top while sharing the same semantic
 * colour treatment as Input.
 */
const textareaVariants = cva(
  ['w-full border border-input bg-background font-body text-foreground', c.radius].join(' '),
  {
    variants: {
      size: {
        sm: [c.minHeight.sm, c.paddingX.sm, c.paddingY.sm, c.text.sm].join(' '),
        md: [c.minHeight.md, c.paddingX.md, c.paddingY.md, c.text.md].join(' '),
        lg: [c.minHeight.lg, c.paddingX.lg, c.paddingY.lg, c.text.lg].join(' '),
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

export interface TextareaProps
  extends Omit<TextInputProps, 'editable' | 'multiline'>,
    VariantProps<typeof textareaVariants> {
  className?: string;
  /** Convenience alias for invalid/error state styling. */
  invalid?: boolean;
  /** Native TextInput uses `editable={false}` for disabled controls. */
  disabled?: boolean;
  editable?: boolean;
}

export function Textarea({
  className,
  size,
  invalid = false,
  disabled = false,
  editable,
  placeholderTextColor,
  textAlignVertical = 'top',
  ...props
}: TextareaProps) {
  const { theme } = useTheme();
  const resolvedDisabled = disabled || editable === false;
  return (
    <TextInput
      editable={!resolvedDisabled}
      multiline
      textAlignVertical={textAlignVertical}
      placeholderTextColor={placeholderTextColor ?? theme.colors['muted-foreground']}
      className={cn(textareaVariants({ size, invalid, disabled: resolvedDisabled }), className)}
      {...props}
    />
  );
}

export { textareaVariants };
