import { componentRecipes } from '@bunny-ui/design-tokens';
import { Text, View, cn } from '@bunny-ui/ui-native';
import * as React from 'react';
import type { TextProps, ViewProps } from 'react-native';

const { navigationHeader } = componentRecipes;

export interface NavigationHeaderProps extends ViewProps {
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

export interface NavigationHeaderSlotProps extends ViewProps {}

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

export interface NavigationHeaderTextProps extends TextProps {}

const NavigationHeaderTitle = React.forwardRef<
  React.ElementRef<typeof Text>,
  NavigationHeaderTextProps
>(({ className, ...props }, ref) => (
  <Text
    ref={ref}
    className={cn(navigationHeader.title, className)}
    align="center"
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
      className={cn(navigationHeader.subtitle, className)}
      align="center"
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

Object.assign(NavigationHeader, {
  Leading: NavigationHeaderLeading,
  Content: NavigationHeaderContent,
  Title: NavigationHeaderTitle,
  Subtitle: NavigationHeaderSubtitle,
  Trailing: NavigationHeaderTrailing,
});

const NavigationHeaderWithParts = NavigationHeader as NavigationHeaderComponent;

export { NavigationHeaderWithParts as NavigationHeader };
