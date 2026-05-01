import { type VariantProps, cva } from 'class-variance-authority';
import type * as React from 'react';
import { cn } from '../internal/cn';

const buttonGroupVariants = cva('inline-flex items-stretch', {
  variants: {
    orientation: {
      horizontal: 'flex-row',
      vertical: 'flex-col',
    },
    attached: {
      true: '[&>*]:rounded-none [&>*:first-child]:rounded-l-md [&>*:last-child]:rounded-r-md [&>*:not(:first-child)]:border-l-0',
      false: 'gap-2',
    },
  },
  compoundVariants: [
    {
      orientation: 'vertical',
      attached: true,
      className:
        '[&>*:first-child]:rounded-b-none [&>*:first-child]:rounded-t-md [&>*:last-child]:rounded-b-md [&>*:last-child]:rounded-t-none [&>*:not(:first-child)]:border-l [&>*:not(:first-child)]:border-t-0',
    },
  ],
  defaultVariants: {
    orientation: 'horizontal',
    attached: false,
  },
});

export interface ButtonGroupProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof buttonGroupVariants> {}

function ButtonGroup({ className, orientation, attached, ...props }: ButtonGroupProps) {
  return (
    <div className={cn(buttonGroupVariants({ orientation, attached }), className)} {...props} />
  );
}

export { ButtonGroup, buttonGroupVariants };
