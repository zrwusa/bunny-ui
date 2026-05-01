import { componentClasses } from '@bunny-ui/design-tokens';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '../internal/cn';

const c = componentClasses.field;
type FieldDivProps = Omit<ComponentProps<'div'>, 'style'>;
type FieldLabelElementProps = Omit<ComponentProps<'label'>, 'style'>;
type FieldParagraphProps = Omit<ComponentProps<'p'>, 'style'>;
type FieldSetElementProps = Omit<ComponentProps<'fieldset'>, 'style'>;
type FieldLegendElementProps = Omit<ComponentProps<'legend'>, 'style'>;

/**
 * Field — governed form composition around a control.
 *
 * This component owns the spacing and text treatment for labels, descriptions,
 * required markers, and error copy. Controls such as Input remain separate;
 * Field provides the repeatable authoring shape apps need around them.
 */
export interface FieldRootProps extends FieldDivProps {
  invalid?: boolean;
}

function FieldRoot({ className, invalid, ref, ...props }: FieldRootProps) {
  return (
    <div
      ref={ref}
      data-slot="field"
      data-invalid={invalid ? '' : undefined}
      className={cn('flex flex-col', c.gap, className)}
      {...props}
    />
  );
}

export interface FieldLabelProps extends FieldLabelElementProps {
  required?: boolean;
  requiredIndicator?: ReactNode;
}

function FieldLabel({
  className,
  required,
  requiredIndicator = '*',
  children,
  ref,
  ...props
}: FieldLabelProps) {
  return (
    <label
      ref={ref}
      data-slot="field-label"
      className={cn(
        'flex items-center font-medium text-foreground',
        c.labelGap,
        c.labelText,
        className
      )}
      {...props}
    >
      <span>{children}</span>
      {required ? (
        <span aria-hidden="true" className="text-destructive">
          {requiredIndicator}
        </span>
      ) : null}
    </label>
  );
}

function FieldDescription({ className, ref, ...props }: FieldParagraphProps) {
  return (
    <p
      ref={ref}
      data-slot="field-description"
      className={cn('text-muted-foreground', c.helperText, className)}
      {...props}
    />
  );
}

function FieldError({ className, ref, ...props }: FieldParagraphProps) {
  return (
    <p
      ref={ref}
      data-slot="field-error"
      className={cn('text-destructive', c.helperText, className)}
      {...props}
    />
  );
}

function FieldContent({ className, ref, ...props }: FieldDivProps) {
  return (
    <div
      ref={ref}
      data-slot="field-content"
      className={cn('flex flex-col', c.gap, className)}
      {...props}
    />
  );
}

function FieldSet({ className, ref, ...props }: FieldSetElementProps) {
  return (
    <fieldset
      ref={ref}
      data-slot="field-set"
      className={cn('flex flex-col', c.gap, className)}
      {...props}
    />
  );
}

function FieldLegend({ className, ref, ...props }: FieldLegendElementProps) {
  return (
    <legend
      ref={ref}
      data-slot="field-legend"
      className={cn('font-medium text-foreground', c.labelText, className)}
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
