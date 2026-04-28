import * as React from 'react';
import { Animated, Dimensions, Modal, Pressable, View, type ViewProps } from 'react-native';
import { cn } from '../internal/cn';
import { useTheme } from '../theme';
import { Text, type TextProps } from './text';

const SCREEN_HEIGHT = Dimensions.get('window').height;
const ANIMATION_DURATION = 250;
const MAX_HEIGHT_RATIO = 0.8;

export interface BottomSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}

export interface BottomSheetComponent extends React.FC<BottomSheetProps> {
  Content: typeof BottomSheetContent;
  Handle: typeof BottomSheetHandle;
  Header: typeof BottomSheetHeader;
  Footer: typeof BottomSheetFooter;
  Title: typeof BottomSheetTitle;
  Description: typeof BottomSheetDescription;
}

function BottomSheet({ open, onOpenChange, children }: BottomSheetProps) {
  const {
    theme: { colors },
  } = useTheme();
  const slideAnim = React.useRef(new Animated.Value(SCREEN_HEIGHT)).current;
  const backdropAnim = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: open ? 0 : SCREEN_HEIGHT,
        duration: ANIMATION_DURATION,
        useNativeDriver: true,
      }),
      Animated.timing(backdropAnim, {
        toValue: open ? 1 : 0,
        duration: ANIMATION_DURATION,
        useNativeDriver: true,
      }),
    ]).start();
  }, [backdropAnim, open, slideAnim]);

  return (
    <Modal
      visible={open}
      transparent
      animationType="none"
      onRequestClose={() => onOpenChange(false)}
    >
      <Pressable className="flex-1" onPress={() => onOpenChange(false)}>
        <Animated.View
          className="absolute inset-0"
          style={{ backgroundColor: colors.foreground, opacity: backdropAnim }}
        />
      </Pressable>
      <Animated.View
        className="absolute bottom-0 left-0 right-0"
        style={{
          maxHeight: SCREEN_HEIGHT * MAX_HEIGHT_RATIO,
          transform: [{ translateY: slideAnim }],
        }}
      >
        {children}
      </Animated.View>
    </Modal>
  );
}

export interface BottomSheetContentProps extends ViewProps {}
export const BottomSheetContent = React.forwardRef<
  React.ElementRef<typeof View>,
  BottomSheetContentProps
>(({ className, ...props }, ref) => (
  <View ref={ref} className={cn('rounded-t-[28px] bg-card pb-8', className)} {...props} />
));
BottomSheetContent.displayName = 'BottomSheetContent';

export interface BottomSheetHandleProps extends ViewProps {}
export const BottomSheetHandle = React.forwardRef<
  React.ElementRef<typeof View>,
  BottomSheetHandleProps
>(({ className, ...props }, ref) => (
  <View ref={ref} className="items-center pt-4 pb-2" {...props}>
    <View className={cn('h-1.5 w-10 rounded-full bg-border', className)} />
  </View>
));
BottomSheetHandle.displayName = 'BottomSheetHandle';

export interface BottomSheetHeaderProps extends ViewProps {}
export const BottomSheetHeader = React.forwardRef<
  React.ElementRef<typeof View>,
  BottomSheetHeaderProps
>(({ className, ...props }, ref) => (
  <View ref={ref} className={cn('gap-1 px-4 pb-4', className)} {...props} />
));
BottomSheetHeader.displayName = 'BottomSheetHeader';

export interface BottomSheetFooterProps extends ViewProps {}
export const BottomSheetFooter = React.forwardRef<
  React.ElementRef<typeof View>,
  BottomSheetFooterProps
>(({ className, ...props }, ref) => (
  <View ref={ref} className={cn('px-4 pb-4 pt-2', className)} {...props} />
));
BottomSheetFooter.displayName = 'BottomSheetFooter';

export interface BottomSheetTitleProps extends TextProps {}
export const BottomSheetTitle = React.forwardRef<
  React.ElementRef<typeof Text>,
  BottomSheetTitleProps
>(({ className, align = 'center', size = 'lg', weight = 'semibold', ...props }, ref) => (
  <Text
    ref={ref}
    className={cn('px-4', className)}
    align={align}
    size={size}
    weight={weight}
    {...props}
  />
));
BottomSheetTitle.displayName = 'BottomSheetTitle';

export interface BottomSheetDescriptionProps extends TextProps {}
export const BottomSheetDescription = React.forwardRef<
  React.ElementRef<typeof Text>,
  BottomSheetDescriptionProps
>(({ className, align = 'center', tone = 'secondary', ...props }, ref) => (
  <Text ref={ref} className={cn('px-4', className)} align={align} tone={tone} {...props} />
));
BottomSheetDescription.displayName = 'BottomSheetDescription';

Object.assign(BottomSheet, {
  Content: BottomSheetContent,
  Handle: BottomSheetHandle,
  Header: BottomSheetHeader,
  Footer: BottomSheetFooter,
  Title: BottomSheetTitle,
  Description: BottomSheetDescription,
});

const BottomSheetWithParts = BottomSheet as BottomSheetComponent;

export { BottomSheetWithParts as BottomSheet };
