import { Text, View, cn } from '@bunny-ui/native';
import type React from 'react';
import type { PatternTextAllowedProps, PatternViewAllowedProps } from '../internal/props';

export interface ProfileSectionProps extends PatternViewAllowedProps {
  title?: React.ReactNode;
  rightAction?: React.ReactNode;
}

export interface ProfileSectionHeaderProps extends PatternViewAllowedProps {}
export interface ProfileSectionTitleProps extends PatternTextAllowedProps {}
export interface ProfileSectionContentProps extends PatternViewAllowedProps {}

function ProfileSectionRoot({
  title,
  rightAction,
  children,
  className,
  ...props
}: ProfileSectionProps) {
  const hasComposedHeader = title != null || rightAction != null;

  return (
    <View className={cn('gap-3', className)} {...props}>
      {hasComposedHeader ? (
        <ProfileSectionHeader>
          {title != null ? <ProfileSectionTitle>{title}</ProfileSectionTitle> : <View />}
          {rightAction}
        </ProfileSectionHeader>
      ) : null}
      {hasComposedHeader ? <ProfileSectionContent>{children}</ProfileSectionContent> : children}
    </View>
  );
}

function ProfileSectionHeader({ className, ...props }: ProfileSectionHeaderProps) {
  return (
    <View className={cn('flex-row items-center justify-between gap-3', className)} {...props} />
  );
}

function ProfileSectionTitle({ className, ...props }: ProfileSectionTitleProps) {
  return <Text className={className} size="lg" weight="bold" {...props} />;
}

function ProfileSectionContent({ className, ...props }: ProfileSectionContentProps) {
  return <View className={className} {...props} />;
}

export const ProfileSection = Object.assign(ProfileSectionRoot, {
  Header: ProfileSectionHeader,
  Title: ProfileSectionTitle,
  Content: ProfileSectionContent,
});
