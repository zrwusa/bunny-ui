'use client';

import { componentClasses } from '@bunny-ui/design-tokens';
import * as AvatarPrimitive from '@radix-ui/react-avatar';
import { type VariantProps, cva } from 'class-variance-authority';
import { type ComponentProps, createContext, useContext } from 'react';
import { cn } from '../internal/cn';

const c = componentClasses.avatar;

/**
 * Avatar — sizes, radius, and fallback text size all sourced from
 * `componentClasses.avatar`. The class file is verified against the px
 * contract in `componentContracts.avatar`, so editing geometry happens in
 * exactly one place (the contract) and the rest of the system follows.
 *
 * Fallback text size is auto-linked to the avatar size via Context — same
 * API as `@bunny-ui/native`'s Avatar.
 */
const avatarVariants = cva(
  ['relative flex shrink-0 overflow-hidden bg-muted', c.radius].join(' '),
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

type AvatarSize = NonNullable<VariantProps<typeof avatarVariants>['size']>;

const AvatarSizeContext = createContext<AvatarSize>('md');

export interface AvatarRootProps
  extends Omit<ComponentProps<typeof AvatarPrimitive.Root>, 'style'>,
    VariantProps<typeof avatarVariants> {}

function AvatarRoot({ className, size = 'md', ref, ...props }: AvatarRootProps) {
  const resolved = size ?? 'md';
  return (
    <AvatarSizeContext.Provider value={resolved}>
      <AvatarPrimitive.Root
        ref={ref}
        data-slot="avatar"
        data-size={resolved}
        className={cn(avatarVariants({ size: resolved }), className)}
        {...props}
      />
    </AvatarSizeContext.Provider>
  );
}

function AvatarImage({
  className,
  ref,
  ...props
}: Omit<ComponentProps<typeof AvatarPrimitive.Image>, 'style'>) {
  return (
    <AvatarPrimitive.Image
      ref={ref}
      data-slot="avatar-image"
      className={cn('aspect-square size-full object-cover', className)}
      {...props}
    />
  );
}

function AvatarFallback({
  className,
  ref,
  ...props
}: Omit<ComponentProps<typeof AvatarPrimitive.Fallback>, 'style'>) {
  const size = useContext(AvatarSizeContext);
  return (
    <AvatarPrimitive.Fallback
      ref={ref}
      data-slot="avatar-fallback"
      className={cn(
        'flex size-full items-center justify-center bg-muted',
        avatarFallbackTextVariants({ size }),
        className
      )}
      {...props}
    />
  );
}

/**
 * Dot-notation compound:
 *   <Avatar size="lg">
 *     <Avatar.Image src="…" alt="…" />
 *     <Avatar.Fallback>RV</Avatar.Fallback>
 *   </Avatar>
 */
export const Avatar = Object.assign(AvatarRoot, {
  Image: AvatarImage,
  Fallback: AvatarFallback,
});

export { avatarVariants, avatarFallbackTextVariants };
export { AvatarImage, AvatarFallback };
