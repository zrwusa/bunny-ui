import { componentRecipes } from '@bunny-ui/design-tokens';
import { Text, TouchableOpacity, View, cn } from '@bunny-ui/ui-native';
import * as React from 'react';
import type { GestureResponderEvent, TouchableOpacityProps } from 'react-native';
import type { PatternTextAllowedProps, PatternViewAllowedProps } from '../internal/props';

const { navigationHeader } = componentRecipes;

export interface NavigationHeaderProps extends PatternViewAllowedProps {
  insetTop?: number;
}

export interface NavigationHeaderComponent
  extends React.ForwardRefExoticComponent<
    NavigationHeaderProps & React.RefAttributes<React.ElementRef<typeof View>>
  > {
  Leading: typeof NavigationHeaderLeading;
  Content: typeof NavigationHeaderContent;
  Title: typeof NavigationHeaderTitle;
  Subtitle: typeof NavigationHeaderSubtitle;
  Trailing: typeof NavigationHeaderTrailing;
  Action: typeof NavigationHeaderAction;
}

const NavigationHeader = React.forwardRef<React.ElementRef<typeof View>, NavigationHeaderProps>(
  ({ children, className, insetTop, style, ...props }, ref) => (
    <View
      ref={ref}
      className={cn(navigationHeader.root, className)}
      style={[insetTop == null ? undefined : { paddingTop: insetTop }, style]}
      {...props}
    >
      <View className={navigationHeader.bar}>{children}</View>
    </View>
  )
);
NavigationHeader.displayName = 'NavigationHeader';

export interface NavigationHeaderSlotProps extends PatternViewAllowedProps {}

const NavigationHeaderLeading = React.forwardRef<
  React.ElementRef<typeof View>,
  NavigationHeaderSlotProps
>(({ className, ...props }, ref) => (
  <View ref={ref} className={cn(navigationHeader.slot, className)} {...props} />
));
NavigationHeaderLeading.displayName = 'NavigationHeader.Leading';

const NavigationHeaderContent = React.forwardRef<
  React.ElementRef<typeof View>,
  NavigationHeaderSlotProps
>(({ className, ...props }, ref) => (
  <View ref={ref} className={cn(navigationHeader.content, className)} {...props} />
));
NavigationHeaderContent.displayName = 'NavigationHeader.Content';

export interface NavigationHeaderTextProps extends PatternTextAllowedProps {}

const NavigationHeaderTitle = React.forwardRef<
  React.ElementRef<typeof Text>,
  NavigationHeaderTextProps
>(({ className, ...props }, ref) => (
  <Text
    ref={ref}
    className={cn(navigationHeader.title, 'text-center', className)}
    size="lg"
    weight="semibold"
    {...props}
  />
));
NavigationHeaderTitle.displayName = 'NavigationHeader.Title';

const NavigationHeaderSubtitle = React.forwardRef<
  React.ElementRef<typeof Text>,
  NavigationHeaderTextProps
>(({ children, className, ...props }, ref) => {
  if (children == null) {
    return null;
  }

  return (
    <Text
      ref={ref}
      className={cn(navigationHeader.subtitle, 'text-center', className)}
      size="xs"
      {...props}
    >
      {children}
    </Text>
  );
});
NavigationHeaderSubtitle.displayName = 'NavigationHeader.Subtitle';

const NavigationHeaderTrailing = React.forwardRef<
  React.ElementRef<typeof View>,
  NavigationHeaderSlotProps
>(({ className, ...props }, ref) => (
  <View ref={ref} className={cn(navigationHeader.slot, className)} {...props} />
));
NavigationHeaderTrailing.displayName = 'NavigationHeader.Trailing';

export interface NavigationHeaderActionProps
  extends Pick<
    TouchableOpacityProps,
    | 'accessibilityHint'
    | 'accessibilityLabel'
    | 'accessibilityRole'
    | 'activeOpacity'
    | 'disabled'
    | 'testID'
  > {
  children?: React.ReactNode;
  className?: string;
  onPress?: (event: GestureResponderEvent) => void;
}

const NavigationHeaderAction = React.forwardRef<
  React.ElementRef<typeof TouchableOpacity>,
  NavigationHeaderActionProps
>(({ className, accessibilityRole = 'button', ...props }, ref) => (
  <TouchableOpacity
    ref={ref}
    accessibilityRole={accessibilityRole}
    className={cn(navigationHeader.action, className)}
    {...props}
  />
));
NavigationHeaderAction.displayName = 'NavigationHeader.Action';

Object.assign(NavigationHeader, {
  Leading: NavigationHeaderLeading,
  Content: NavigationHeaderContent,
  Title: NavigationHeaderTitle,
  Subtitle: NavigationHeaderSubtitle,
  Trailing: NavigationHeaderTrailing,
  Action: NavigationHeaderAction,
});

const NavigationHeaderWithParts = NavigationHeader as NavigationHeaderComponent;

export { NavigationHeaderWithParts as NavigationHeader };
