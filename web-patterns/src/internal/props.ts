import type { AriaRole, CSSProperties, ReactNode } from 'react';

export interface PatternElementAllowedProps {
  children?: ReactNode;
  className?: string;
  id?: string;
  role?: AriaRole;
  style?: CSSProperties;
  title?: string;
  tabIndex?: number;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
  'aria-disabled'?: boolean | 'true' | 'false';
  'aria-pressed'?: boolean | 'true' | 'false' | 'mixed';
  'data-testid'?: string;
}

export interface PatternInteractiveAllowedProps extends PatternElementAllowedProps {
  onClick?: React.MouseEventHandler<HTMLElement>;
  onKeyDown?: React.KeyboardEventHandler<HTMLElement>;
  onMouseEnter?: React.MouseEventHandler<HTMLElement>;
  onMouseLeave?: React.MouseEventHandler<HTMLElement>;
}
