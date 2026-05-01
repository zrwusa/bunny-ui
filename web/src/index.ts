export { cn } from './internal/cn';
export {
  ThemeProvider,
  ThemeScope,
  useTheme,
  useThemeReady,
  useBrand,
  getResolvedColors,
  brandNames,
  densityValues,
  type ThemeProviderProps,
  type ThemeScopeProps,
  type ThemeContextValue,
  type BrandName,
  type Density,
  type ModeName,
} from './theme';
export { GlobalErrorBoundary } from './utilities';
export {
  Button,
  buttonVariants,
  type ButtonBadgeProps,
  type ButtonIconPlacement,
  type ButtonIconProps,
  type ButtonLabelProps,
  type ButtonProps,
  type ButtonSpinnerProps,
} from './ui/button';
export { Badge, badgeVariants, type BadgeProps } from './ui/badge';
export {
  Avatar,
  AvatarImage,
  AvatarFallback,
  avatarVariants,
  avatarFallbackTextVariants,
  type AvatarRootProps,
} from './ui/avatar';
export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
  cardVariants,
  type CardContentProps,
  type CardDescriptionProps,
  type CardFooterProps,
  type CardHeaderProps,
  type CardRootProps,
  type CardTitleProps,
} from './ui/card';
export { Checkbox, type CheckboxProps } from './ui/checkbox';
export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
export {
  Field,
  FieldContent,
  FieldControl,
  FieldLabel,
  FieldDescription,
  FieldHelper,
  FieldError,
  FieldSet,
  FieldLegend,
  type FieldContentProps,
  type FieldControlProps,
  type FieldDescriptionProps,
  type FieldErrorProps,
  type FieldHelperProps,
  type FieldLabelProps,
  type FieldLegendProps,
  type FieldRootProps,
  type FieldSetProps,
} from './ui/field';
export { Input, inputVariants, type InputProps } from './ui/input';
export {
  ListItem,
  type ListItemDescriptionProps,
  type ListItemProps,
  type ListItemSlotComponentProps,
  type ListItemTitleProps,
} from './ui/list-item';
export { RadioGroup, RadioGroupItem, type RadioGroupProps } from './ui/radio-group';
export { Separator, type SeparatorProps } from './ui/separator';
export {
  Sheet,
  SheetPortal,
  SheetOverlay,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
  type SheetContainerProps,
  type SheetContentProps,
  type SheetDescriptionProps,
  type SheetFooterProps,
  type SheetHeaderProps,
  type SheetProps,
  type SheetTitleProps,
  type SheetTriggerProps,
} from './ui/sheet';
export { Switch, type SwitchProps } from './ui/switch';
export {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  type TabsRootProps,
  type TabsTriggerProps,
  type TabsContentProps,
} from './ui/tabs';
export { Heading, type HeadingLevel, type HeadingProps } from './ui/heading';
export { Page, type PageProps } from './ui/page';
export { Textarea, textareaVariants, type TextareaProps } from './ui/textarea';
export {
  Toast,
  ToastProvider,
  ToastViewport,
  ToastTitle,
  ToastDescription,
  ToastClose,
  ToastAction,
  type ToastActionElement,
  type ToastActionProps,
  type ToastCloseProps,
  type ToastProps,
  type ToastProviderProps,
  type ToastTextProps,
  type ToastVariant,
  type ToastViewportProps,
} from './ui/toast';
export {
  Div,
  Span,
  P,
  Header,
  Footer,
  Main,
  Section,
  Article,
  Nav,
  Aside,
} from './primitives';

// Legacy parity exports governed by bunny-ui wrappers.
export { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from './ui/accordion';
export {
  Alert,
  AlertTitle,
  AlertDescription,
  type AlertDescriptionProps,
  type AlertProps,
  type AlertTitleProps,
} from './ui/alert';
export {
  AlertDialog,
  AlertDialogPortal,
  AlertDialogOverlay,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
} from './ui/alert-dialog';
export { AspectRatio } from './ui/aspect-ratio';
export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
} from './ui/breadcrumb';
export { ButtonGroup, buttonGroupVariants } from './ui/button-group';
export type { ButtonGroupProps } from './ui/button-group';
export { Calendar } from './ui/calendar';
export type { CalendarProps } from './ui/calendar';
export { Collapsible, CollapsibleTrigger, CollapsibleContent } from './ui/collapsible';
export { Combobox } from './ui/combobox';
export type { ComboboxOption, ComboboxProps } from './ui/combobox';
export {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
} from './ui/command';
export {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuGroup,
  ContextMenuPortal,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuRadioGroup,
} from './ui/context-menu';
export { DatePicker } from './ui/date-picker';
export type { DatePickerProps } from './ui/date-picker';
export {
  Drawer,
  DrawerPortal,
  DrawerOverlay,
  DrawerTrigger,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
} from './ui/drawer';
export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuGroup,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuRadioGroup,
} from './ui/dropdown-menu';
export {
  Empty,
  EmptyHeader,
  EmptyIcon,
  EmptyTitle,
  EmptyDescription,
  EmptyFooter,
} from './ui/empty';
export { HoverCard, HoverCardTrigger, HoverCardContent } from './ui/hover-card';
export {
  InputGroup,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
  type InputGroupInputProps,
  type InputGroupProps,
  type InputGroupTextProps,
  type InputGroupTextareaProps,
} from './ui/input-group';
export { InputOTP } from './ui/input-otp';
export {
  Item,
  ItemMedia,
  ItemContent,
  ItemHeader,
  ItemTitle,
  ItemDescription,
  ItemActions,
} from './ui/item';
export { Kbd } from './ui/kbd';
export { Label } from './ui/label';
export {
  Menubar,
  MenubarMenu,
  MenubarGroup,
  MenubarPortal,
  MenubarRadioGroup,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
  MenubarSeparator,
  MenubarLabel,
  MenubarCheckboxItem,
  MenubarRadioItem,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
} from './ui/menubar';
export {
  navigationMenuTriggerStyle,
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuContent,
  NavigationMenuTrigger,
  NavigationMenuLink,
  NavigationMenuIndicator,
  NavigationMenuViewport,
} from './ui/navigation-menu';
export { NativeSelect } from './ui/native-select';
export {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from './ui/pagination';
export { Popover, PopoverTrigger, PopoverContent, PopoverAnchor } from './ui/popover';
export {
  Progress,
  ProgressIndicator,
  type ProgressIndicatorProps,
  type ProgressProps,
} from './ui/progress';
export { ResizablePanelGroup, ResizablePanel, ResizableHandle } from './ui/resizable';
export { ScrollArea, ScrollBar } from './ui/scroll-area';
export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from './ui/select';
export {
  SidebarProvider,
  Sidebar,
  SidebarTrigger,
  SidebarRail,
  SidebarInset,
  SidebarInput,
  SidebarHeader,
  SidebarFooter,
  SidebarSeparator,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  useSidebar,
} from './ui/sidebar';
export { Skeleton } from './ui/skeleton';
export { Slider } from './ui/slider';
export { Spinner } from './ui/spinner';
export type { SpinnerProps } from './ui/spinner';
export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
} from './ui/table';
export { Toaster, toast } from './ui/sonner';
export type { ToasterProps } from './ui/sonner';
export { Toggle, toggleVariants } from './ui/toggle';
export { ToggleGroup, ToggleGroupItem } from './ui/toggle-group';
export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from './ui/tooltip';
