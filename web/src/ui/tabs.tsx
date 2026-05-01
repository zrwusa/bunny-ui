'use client';

import { componentClasses } from '@bunny-ui/design-tokens';
import { type ComponentProps, createContext, useContext, useMemo, useState } from 'react';
import { cn } from '../internal/cn';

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

type TabsDivProps = Omit<ComponentProps<'div'>, 'style'>;
type TabsButtonProps = Omit<ComponentProps<'button'>, 'style'>;

export interface TabsRootProps extends Omit<TabsDivProps, 'defaultValue' | 'onChange'> {
  value?: string;
  defaultValue: string;
  onValueChange?: (value: string) => void;
}

function TabsRoot({ value, defaultValue, onValueChange, className, ref, ...props }: TabsRootProps) {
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
      <div
        ref={ref}
        data-slot="tabs"
        className={cn('flex flex-col', c.contentGap, className)}
        {...props}
      />
    </TabsContext.Provider>
  );
}

function TabsList({ className, ref, ...props }: TabsDivProps) {
  return (
    <div
      ref={ref}
      data-slot="tabs-list"
      role="tablist"
      className={cn(
        'inline-flex w-fit items-center bg-muted',
        c.listPadding,
        c.listGap,
        c.triggerRadius,
        className
      )}
      {...props}
    />
  );
}

export interface TabsTriggerProps extends TabsButtonProps {
  value: string;
}

function TabsTrigger({ value, className, ref, ...props }: TabsTriggerProps) {
  const tabs = useTabsContext('Trigger');
  const active = tabs.value === value;
  return (
    <button
      ref={ref}
      type="button"
      role="tab"
      data-slot="tabs-trigger"
      data-state={active ? 'active' : 'inactive'}
      aria-selected={active}
      className={cn(
        'inline-flex items-center justify-center whitespace-nowrap font-medium text-muted-foreground transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:bg-muted disabled:text-muted-foreground data-[state=active]:bg-background data-[state=active]:text-foreground',
        `data-[state=active]:${c.triggerShadow}`,
        c.triggerHeight,
        c.triggerPaddingX,
        c.triggerText,
        c.triggerRadius,
        className
      )}
      onClick={(event) => {
        props.onClick?.(event);
        if (!event.defaultPrevented) tabs.setValue(value);
      }}
      {...props}
    />
  );
}

export interface TabsContentProps extends TabsDivProps {
  value: string;
  forceMount?: boolean;
}

function TabsContent({ value, forceMount = false, className, ref, ...props }: TabsContentProps) {
  const tabs = useTabsContext('Content');
  const active = tabs.value === value;
  if (!forceMount && !active) return null;
  return (
    <div
      ref={ref}
      role="tabpanel"
      data-slot="tabs-content"
      data-state={active ? 'active' : 'inactive'}
      hidden={!active}
      className={cn('flex flex-col outline-none', c.contentGap, className)}
      {...props}
    />
  );
}

export const Tabs = Object.assign(TabsRoot, {
  List: TabsList,
  Trigger: TabsTrigger,
  Content: TabsContent,
});
export { TabsList, TabsTrigger, TabsContent };
