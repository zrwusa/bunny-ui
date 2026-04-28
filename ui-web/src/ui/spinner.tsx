import { LoaderCircle } from 'lucide-react';
import * as React from 'react';

import { cn } from '../internal/cn';

export interface SpinnerProps extends React.ComponentPropsWithoutRef<'svg'> {
  icon?: React.ComponentType<React.ComponentPropsWithoutRef<'svg'>>;
}

const Spinner = React.forwardRef<SVGSVGElement, SpinnerProps>(
  ({ className, icon: Icon = LoaderCircle, ...props }, ref) => (
    <Icon ref={ref} className={cn('h-4 w-4 animate-spin', className)} {...props} />
  )
);
Spinner.displayName = 'Spinner';

export { Spinner };
