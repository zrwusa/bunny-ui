import { componentClasses } from '@bunny-ui/design-tokens';
import { type ReactNode, createContext, useContext, useMemo, useState } from 'react';
import type { PressableProps, TextProps, ViewProps } from 'react-native';
import { cn } from '../internal/cn';
import { Pressable, Text, View } from '../primitives';

const c = componentClasses.tabs;

interface TabsContextValue {
  value: string;
  setValue: (value: string) => void;
}

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabsContext(component: string): TabsContextValue {
  const ctx = useContext(TabsContext);
  if (!ctx) {
    throw new Error(`[bunny-ui] <Tabs.${component}> must be rendered inside <Tabs>.`);
  }
  return ctx;
}

type TabsViewProps = Omit<ViewProps, 'style'>;
type TabsPressableProps = Omit<PressableProps, 'style'>;
type TabsTextProps = Omit<TextProps, 'style'>;

export interface TabsRootProps extends Omit<TabsViewProps, 'defaultValue'> {
  value?: string;
  defaultValue: string;
  onValueChange?: (value: string) => void;
}

function TabsRoot({ value, defaultValue, onValueChange, className, ...props }: TabsRootProps) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const currentValue = value ?? internalValue;
  const ctx = useMemo<TabsContextValue>(
    () => ({
      value: currentValue,
      setValue: (next) => {
        if (value === undefined) setInternalValue(next);
        onValueChange?.(next);
      },
    }),
    [currentValue, onValueChange, value]
  );

  return (
    <TabsContext.Provider value={ctx}>
      <View className={cn('flex-col', c.contentGap, className)} {...props} />
    </TabsContext.Provider>
  );
}

function TabsList({ className, ...props }: TabsViewProps) {
  return (
    <View
      accessibilityRole="tablist"
      className={cn(
        'flex-row self-start items-center bg-muted',
        c.listPadding,
        c.listGap,
        c.triggerRadius,
        className
      )}
      {...props}
    />
  );
}

export interface TabsTriggerProps extends Omit<TabsPressableProps, 'children'> {
  value: string;
  children?: ReactNode;
  textProps?: TabsTextProps;
}

function TabsTrigger({
  value,
  className,
  textProps,
  children,
  onPress,
  ...props
}: TabsTriggerProps) {
  const tabs = useTabsContext('Trigger');
  const active = tabs.value === value;
  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityState={{
        selected: active,
        disabled: props.disabled === true ? true : undefined,
      }}
      className={cn(
        'items-center justify-center',
        active ? ['bg-background', c.triggerShadow] : 'bg-transparent',
        c.triggerHeight,
        c.triggerPaddingX,
        c.triggerRadius,
        className
      )}
      onPress={(event) => {
        onPress?.(event);
        tabs.setValue(value);
      }}
      {...props}
    >
      {typeof children === 'string' ? (
        <Text
          className={cn(
            'font-body font-medium',
            active ? 'text-foreground' : 'text-muted-foreground',
            c.triggerText
          )}
          {...textProps}
        >
          {children}
        </Text>
      ) : (
        children
      )}
    </Pressable>
  );
}

export interface TabsContentProps extends TabsViewProps {
  value: string;
  forceMount?: boolean;
}

function TabsContent({ value, forceMount = false, className, ...props }: TabsContentProps) {
  const tabs = useTabsContext('Content');
  const active = tabs.value === value;
  if (!forceMount && !active) return null;
  return <View className={cn('flex-col', c.contentGap, className)} {...props} />;
}

export const Tabs = Object.assign(TabsRoot, {
  List: TabsList,
  Trigger: TabsTrigger,
  Content: TabsContent,
});
export { TabsList, TabsTrigger, TabsContent };
