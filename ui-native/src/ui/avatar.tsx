import { componentClasses } from '@bunny-ui/design-tokens';
import { type VariantProps, cva } from 'class-variance-authority';
import { type ReactNode, createContext, useContext, useState } from 'react';
import type { ImageProps, TextProps, ViewProps } from 'react-native';
import { cn } from '../internal/cn';
import { Image, Text, View } from '../primitives';

const c = componentClasses.avatar;

/**
 * Avatar — native counterpart of `@bunny-ui/ui-web`'s Avatar.
 *
 * Sizes, radius, and fallback text sizes come from `componentClasses.avatar`,
 * the same map the web Avatar reads. Editing avatar geometry is a one-line
 * contract change that flows through both platforms.
 */
const avatarVariants = cva(
  ['relative items-center justify-center overflow-hidden bg-muted', c.radius].join(' '),
  {
    variants: {
      size: {
        sm: c.size.sm,
        md: c.size.md,
        lg: c.size.lg,
        xl: c.size.xl,
      },
    },
    defaultVariants: { size: 'md' },
  }
);

const avatarFallbackTextVariants = cva('font-medium text-muted-foreground', {
  variants: {
    size: {
      sm: c.text.sm,
      md: c.text.md,
      lg: c.text.lg,
      xl: c.text.xl,
    },
  },
  defaultVariants: { size: 'md' },
});

type AvatarImageStatus = 'idle' | 'loaded' | 'error';

interface AvatarContextValue {
  status: AvatarImageStatus;
  setStatus: (s: AvatarImageStatus) => void;
  size: NonNullable<VariantProps<typeof avatarVariants>['size']>;
}

const AvatarContext = createContext<AvatarContextValue | null>(null);

function useAvatarContext(component: string): AvatarContextValue {
  const ctx = useContext(AvatarContext);
  if (!ctx) {
    throw new Error(`[bunny-ui] <Avatar.${component}> must be rendered inside <Avatar>.`);
  }
  return ctx;
}

export interface AvatarRootProps extends ViewProps, VariantProps<typeof avatarVariants> {
  children?: ReactNode;
  /** Back-compat convenience source URI. Prefer <Avatar.Image>. */
  source?: string;
  /** Back-compat fallback name. Prefer <Avatar.Fallback>. */
  name?: string;
}
export type AvatarProps = AvatarRootProps;

function AvatarRoot({ className, size = 'md', children, source, name, ...props }: AvatarRootProps) {
  const [status, setStatus] = useState<AvatarImageStatus>('idle');
  return (
    <AvatarContext.Provider value={{ status, setStatus, size: size ?? 'md' }}>
      <View className={cn(avatarVariants({ size }), className)} {...props}>
        {source ? <AvatarImage source={{ uri: source }} /> : null}
        {children ??
          (name ? <AvatarFallback>{name.slice(0, 2).toUpperCase()}</AvatarFallback> : null)}
      </View>
    </AvatarContext.Provider>
  );
}

export interface AvatarImageProps extends Omit<ImageProps, 'source'> {
  source: ImageProps['source'];
  className?: string;
}

function AvatarImage({ className, onLoad, onError, ...props }: AvatarImageProps) {
  const { status, setStatus } = useAvatarContext('Image');
  if (status === 'error') return null;
  return (
    <Image
      className={cn('absolute inset-0 h-full w-full', className)}
      onLoad={(e) => {
        setStatus('loaded');
        onLoad?.(e);
      }}
      onError={(e) => {
        setStatus('error');
        onError?.(e);
      }}
      {...props}
    />
  );
}

export interface AvatarFallbackProps extends ViewProps {
  children?: ReactNode;
  /** Back-compat label alias. */
  label?: string;
  /** Override text style class when children is a string. */
  textClassName?: string;
  textProps?: TextProps;
}

function AvatarFallback({
  className,
  textClassName,
  textProps,
  children,
  label,
  ...props
}: AvatarFallbackProps) {
  const { status, size } = useAvatarContext('Fallback');
  if (status === 'loaded') return null;
  return (
    <View
      className={cn('h-full w-full items-center justify-center bg-muted', className)}
      {...props}
    >
      {typeof (children ?? label) === 'string' ? (
        <Text className={cn(avatarFallbackTextVariants({ size }), textClassName)} {...textProps}>
          {children ?? label}
        </Text>
      ) : (
        children
      )}
    </View>
  );
}

/**
 * Dot-notation compound:
 *   <Avatar size="lg">
 *     <Avatar.Image source={{ uri: '…' }} />
 *     <Avatar.Fallback>RV</Avatar.Fallback>
 *   </Avatar>
 */
export const Avatar = Object.assign(AvatarRoot, {
  Image: AvatarImage,
  Fallback: AvatarFallback,
});

export { avatarVariants, avatarFallbackTextVariants };
export { AvatarImage, AvatarFallback };
