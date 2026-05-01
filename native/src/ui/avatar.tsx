import { componentClasses } from '@bunny-ui/design-tokens';
import { type VariantProps, cva } from 'class-variance-authority';
import { type ReactNode, createContext, useContext, useState } from 'react';
import type { ImageProps, TextProps, ViewProps } from 'react-native';
import { cn } from '../internal/cn';
import { Image, Text, View } from '../primitives';

const c = componentClasses.avatar;

/**
 * Avatar — native counterpart of `@bunny-ui/web`'s Avatar.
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

type AvatarViewProps = Omit<ViewProps, 'style'>;
type AvatarTextProps = Omit<TextProps, 'style'>;

export interface AvatarRootProps extends AvatarViewProps, VariantProps<typeof avatarVariants> {
  children?: ReactNode;
}
export type AvatarProps = AvatarRootProps;

function AvatarRoot({ className, size = 'md', children, ...props }: AvatarRootProps) {
  const [status, setStatus] = useState<AvatarImageStatus>('idle');
  return (
    <AvatarContext.Provider value={{ status, setStatus, size: size ?? 'md' }}>
      <View className={cn(avatarVariants({ size }), className)} {...props}>
        {children}
      </View>
    </AvatarContext.Provider>
  );
}

export interface AvatarImageProps extends Omit<ImageProps, 'source' | 'style'> {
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

export interface AvatarFallbackProps extends AvatarViewProps {
  children?: ReactNode;
  textProps?: AvatarTextProps;
}

function AvatarFallback({ className, textProps, children, ...props }: AvatarFallbackProps) {
  const { status, size } = useAvatarContext('Fallback');
  if (status === 'loaded') return null;
  return (
    <View
      className={cn('h-full w-full items-center justify-center bg-muted', className)}
      {...props}
    >
      {typeof children === 'string' ? (
        <Text className={avatarFallbackTextVariants({ size })} {...textProps}>
          {children}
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
