import './global.css';
import {
  Accordion,
  Alert,
  AlertDescription,
  AlertTitle,
  Avatar,
  Badge,
  type BrandName,
  Button,
  Card,
  Checkbox,
  type Density,
  Dialog,
  Field,
  Heading,
  Input,
  ListItem,
  type ModeName,
  Progress,
  RadioGroup,
  ScrollView,
  Separator,
  Sheet,
  Skeleton,
  Switch,
  Tabs,
  Text,
  Textarea,
  ThemeProvider,
  ThemeScope,
  Toast,
  Toggle,
  View,
  brandNames,
  densityValues,
  useTheme,
} from '@bunny-ui/native';
import {
  ActionBar,
  MetricCard,
  PillAction,
  SelectableCard,
  SummaryCard,
} from '@bunny-ui/native-patterns';
import { useState } from 'react';

/**
 * Dogfood note: `View`, `Text`, and `ScrollView` come from
 * `@bunny-ui/native` rather than `'react-native'`. Each one is the same
 * RN component underneath — the bunny-ui wrapper only adds dev-mode
 * governance scanning + `cn()` className merging. Switching the import
 * source is the entire on-ramp.
 */

const modeNames = ['light', 'dark'] as const satisfies readonly ModeName[];
const densityNames = densityValues satisfies readonly Density[];

const semanticPairSamples = [
  {
    name: 'Page',
    className: 'bg-background',
    textClassName: 'text-foreground',
    description: 'background / foreground',
  },
  {
    name: 'Card',
    className: 'bg-card',
    textClassName: 'text-card-foreground',
    description: 'card / card-foreground',
  },
  {
    name: 'Primary',
    className: 'bg-primary',
    textClassName: 'text-primary-foreground',
    description: 'primary / primary-foreground',
  },
  {
    name: 'Secondary',
    className: 'bg-secondary',
    textClassName: 'text-secondary-foreground',
    description: 'secondary / secondary-foreground',
  },
  {
    name: 'Muted',
    className: 'bg-muted',
    textClassName: 'text-muted-foreground',
    description: 'muted / muted-foreground',
  },
  {
    name: 'Destructive',
    className: 'bg-destructive',
    textClassName: 'text-destructive-foreground',
    description: 'destructive / destructive-foreground',
  },
  {
    name: 'Success subtle',
    className: 'bg-success-subtle',
    textClassName: 'text-success-subtle-foreground',
    description: 'success-subtle / success-subtle-foreground',
  },
  {
    name: 'Warning subtle',
    className: 'bg-warning-subtle',
    textClassName: 'text-warning-subtle-foreground',
    description: 'warning-subtle / warning-subtle-foreground',
  },
  {
    name: 'Concern subtle',
    className: 'bg-concern-subtle',
    textClassName: 'text-concern-subtle-foreground',
    description: 'concern-subtle / concern-subtle-foreground',
  },
  {
    name: 'Info subtle',
    className: 'bg-info-subtle',
    textClassName: 'text-info-subtle-foreground',
    description: 'info-subtle / info-subtle-foreground',
  },
] as const;

function DemoScreen() {
  const [open, setOpen] = useState(false);
  const { brand, mode, density, setBrand, setMode, setDensity } = useTheme();

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 py-14 gap-8">
      <View className="gap-2">
        <Text className="font-body text-xs font-semibold uppercase tracking-wider text-primary">
          Bunny UI
        </Text>
        <Heading level={1} className="font-heading text-foreground">
          Native demo
        </Heading>
        <Text className="font-body text-sm text-muted-foreground">
          {brand} / {mode} / {density} · {brandNames.length} brands × {modeNames.length} modes ×{' '}
          {densityNames.length} densities governed by ThemeProvider.
        </Text>
      </View>

      <DemoCard title="Brand">
        <Toolbar label="Brand" options={brandNames} value={brand} onChange={setBrand} />
      </DemoCard>

      <DemoCard title="Mode">
        <Toolbar label="Mode" options={modeNames} value={mode} onChange={setMode} />
      </DemoCard>

      <DemoCard title="Density">
        <Toolbar label="Density" options={densityNames} value={density} onChange={setDensity} />
      </DemoCard>

      <DemoCard title="Governance matrix">
        <Text className="font-body text-sm text-muted-foreground">
          Full brand × mode × density smoke test. Every cell uses the same governed components and
          classes; only theme dimensions change the token values underneath.
        </Text>
        <View className="gap-4">
          {brandNames.map((brandName) => (
            <View key={brandName} className="gap-3">
              <Text className="font-body text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {brandName}
              </Text>
              {modeNames.map((modeName) => (
                <View key={`${brandName}-${modeName}`} className="gap-3">
                  {densityNames.map((densityName) => (
                    <ThemeScope
                      key={`${brandName}-${modeName}-${densityName}`}
                      brand={brandName}
                      mode={modeName}
                      density={densityName}
                    >
                      <View className="gap-3 rounded-lg border border-border bg-card p-4 shadow-1">
                        <View className="flex-row items-center justify-between gap-3">
                          <Text className="font-body text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                            {modeName} · {densityName}
                          </Text>
                          <Badge variant="secondary">AA</Badge>
                        </View>
                        <View className="flex-row items-center justify-between gap-3 rounded-md bg-primary p-3">
                          <Text className="font-body text-sm font-semibold text-primary-foreground">
                            Primary surface
                          </Text>
                          <Badge variant="outline">Role</Badge>
                        </View>
                        <View className="flex-row flex-wrap items-center gap-2">
                          <Button size="sm">Action</Button>
                          <Input size="sm" placeholder="Density" className="w-32" />
                        </View>
                      </View>
                    </ThemeScope>
                  ))}
                </View>
              ))}
            </View>
          ))}
        </View>
      </DemoCard>

      <DemoCard title="Style governance">
        <Text className="font-body text-sm text-muted-foreground">
          Same governed classes under three brand scopes. Radius, spacing, control height, text
          scale, border, and elevation should shift — not only color.
        </Text>
        <View className="gap-3">
          {brandNames.map((brandName) => (
            <ThemeScope key={brandName} brand={brandName} mode={mode} density={density}>
              <View className="gap-3 rounded-lg border border-border bg-card p-4">
                <View className="flex-row items-center justify-between gap-3">
                  <Text className="font-body text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {brandName}
                  </Text>
                  <View className="h-10 w-16 rounded-lg bg-primary" />
                </View>
                <View className="flex-row flex-wrap items-center gap-2">
                  <Button size="sm">Action</Button>
                  <Badge variant="secondary">Status</Badge>
                  <Separator orientation="vertical" className="h-8" />
                  <Input size="sm" placeholder="Token size" className="w-32" />
                </View>
              </View>
            </ThemeScope>
          ))}
        </View>
      </DemoCard>

      <DemoCard title="Semantic color pairs">
        <Text className="font-body text-sm text-muted-foreground">
          Foreground colors are paired with their intended backgrounds by theme semantics, not
          runtime auto-inversion.
        </Text>
        <View className="gap-3 rounded-lg border border-border bg-card p-4">
          <Text className="font-body text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Raw brand swatch vs semantic primary
          </Text>
          <View className="h-10 rounded-lg bg-primary-disabled" />
          <View className="h-10 rounded-lg bg-primary" />
          <Text className="font-body text-xs text-muted-foreground">
            The first swatch is expressive brand material; the second is the governed action surface
            selected by role strategy.
          </Text>
        </View>
        <View className="gap-3">
          {semanticPairSamples.map((sample) => (
            <View
              key={sample.name}
              className={`gap-1 rounded-lg border border-border p-4 ${sample.className}`}
            >
              <Text className={`font-body text-sm font-semibold ${sample.textClassName}`}>
                {sample.name}
              </Text>
              <Text className={`font-body text-xs ${sample.textClassName}`}>
                {sample.description}
              </Text>
            </View>
          ))}
        </View>
        <View className="gap-2 rounded-lg border border-border bg-card p-4">
          <Text className="font-body text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Health-domain chart roles
          </Text>
          <View className="h-4 flex-row overflow-hidden rounded-full border border-border">
            <View className="flex-1 bg-chart-good" />
            <View className="flex-1 bg-chart-caution" />
            <View className="flex-1 bg-chart-risk" />
            <View className="flex-1 bg-chart-neutral" />
          </View>
          <Text className="font-body text-xs text-muted-foreground">
            Chart good/caution/risk/neutral are domain metric colors, separate from UI action
            intents.
          </Text>
        </View>
      </DemoCard>

      <DemoCard title="Button">
        <View className="gap-2">
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Link</Button>
        </View>
        <View className="flex-row gap-2">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </View>
        <View className="gap-2">
          <Button disabled>Default disabled</Button>
          <Button variant="secondary" disabled>
            Secondary disabled
          </Button>
          <Button variant="outline" disabled>
            Outline disabled
          </Button>
          <Button variant="destructive" disabled>
            Destructive disabled
          </Button>
        </View>
        <View className="gap-2">
          <Button icon={<Text>＋</Text>}>Icon start</Button>
          <Button icon={<Text>→</Text>} iconPlacement="end" variant="secondary">
            Icon end
          </Button>
          <Button loading loadingLabel="Saving" variant="outline">
            Saving
          </Button>
          <Button variant="ghost">
            <Button.Icon>
              <Text>★</Text>
            </Button.Icon>
            <Button.Label className="font-medium font-body text-foreground">Composed</Button.Label>
            <Button.Badge>
              <Badge variant="secondary">New</Badge>
            </Button.Badge>
          </Button>
        </View>
        <View className="gap-2">
          <Button icon={<Text className="text-primary-foreground">+</Text>}>Icon prop</Button>
          <Button
            icon={<Text className="text-foreground">→</Text>}
            iconPlacement="end"
            variant="outline"
          >
            End icon
          </Button>
          <Button loading loadingLabel="Saving" variant="secondary">
            Save changes
          </Button>
          <Button variant="ghost">
            <Button.Icon>
              <Text className="text-foreground">★</Text>
            </Button.Icon>
            <Button.Label className="font-medium font-body text-foreground">Composed</Button.Label>
            <Button.Badge>
              <Badge variant="secondary">Beta</Badge>
            </Button.Badge>
          </Button>
        </View>
      </DemoCard>

      <DemoCard title="Badge">
        <View className="gap-3">
          <View className="flex-row flex-wrap gap-2">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge variant="success">Analyzed</Badge>
            <Badge variant="warning">Pending</Badge>
            <Badge variant="concern">Concern</Badge>
            <Badge variant="info">Info</Badge>
          </View>
          <View className="h-8 flex-row items-center gap-3">
            <Text className="font-body text-sm text-muted-foreground">Status</Text>
            <Separator orientation="vertical" />
            <Badge variant="secondary">Synced</Badge>
            <Badge variant="outline">Draft</Badge>
          </View>
        </View>
      </DemoCard>

      <DemoCard title="Selection controls">
        <View className="gap-4">
          <View className="flex-row items-center gap-3">
            <Checkbox defaultChecked accessibilityLabel="Include analyzed reports" />
            <Text className="font-body text-sm text-foreground">Include analyzed reports</Text>
          </View>
          <RadioGroup defaultValue="comfortable" accessibilityLabel="Density preference">
            <View className="flex-row items-center gap-3">
              <RadioGroup.Item value="compact" />
              <Text className="font-body text-sm text-foreground">Compact</Text>
            </View>
            <View className="flex-row items-center gap-3">
              <RadioGroup.Item value="comfortable" />
              <Text className="font-body text-sm text-foreground">Comfortable</Text>
            </View>
          </RadioGroup>
        </View>
      </DemoCard>

      <DemoCard title="Product patterns">
        <View className="gap-4">
          <ActionBar>
            <PillAction>View reports</PillAction>
            <PillAction variant="secondary">Download</PillAction>
            <PillAction variant="outline">Upload</PillAction>
          </ActionBar>
          <SummaryCard>
            <SummaryCard.Header>
              <SummaryCard.Meta>Sanctuary Testing</SummaryCard.Meta>
              <SummaryCard.Title>Great health summary</SummaryCard.Title>
              <SummaryCard.Description>
                Product pattern for report summary cards, tags, and compact metadata.
              </SummaryCard.Description>
            </SummaryCard.Header>
            <SummaryCard.Section>
              <SummaryCard.Tags>
                <SummaryCard.Tag variant="success">Analyzed</SummaryCard.Tag>
                <SummaryCard.Tag variant="concern">Iron</SummaryCard.Tag>
                <SummaryCard.Tag variant="warning">Pending</SummaryCard.Tag>
              </SummaryCard.Tags>
            </SummaryCard.Section>
          </SummaryCard>
          <MetricCard>
            <MetricCard.Header>
              <MetricCard.Label>Ferritin</MetricCard.Label>
              <MetricCard.Trend variant="warning">Watch</MetricCard.Trend>
            </MetricCard.Header>
            <MetricCard.Value>32 µg/L</MetricCard.Value>
            <MetricCard.Meta>Down 8% from previous report</MetricCard.Meta>
          </MetricCard>
          <SelectableCard selected>
            <SelectableCard.Header>
              <SelectableCard.Title>Blood report</SelectableCard.Title>
              <SelectableCard.Badge variant="success">Selected</SelectableCard.Badge>
            </SelectableCard.Header>
            <SelectableCard.Description>
              Selectable report-family surface for upload and review flows.
            </SelectableCard.Description>
          </SelectableCard>
          <SelectableCard>
            <SelectableCard.Header>
              <SelectableCard.Title>Hormone panel</SelectableCard.Title>
              <SelectableCard.Badge variant="info">Optional</SelectableCard.Badge>
            </SelectableCard.Header>
            <SelectableCard.Description>
              Same pattern, unselected state, governed by shared product-ui.
            </SelectableCard.Description>
          </SelectableCard>
        </View>
      </DemoCard>

      <DemoCard title="Sheet and Toast">
        <View className="gap-3">
          <Sheet>
            <Sheet.Trigger>Open sheet</Sheet.Trigger>
            <Sheet.Content>
              <Sheet.Header>
                <Sheet.Title>Upload reports</Sheet.Title>
                <Sheet.Description>
                  Governed mobile action surface for Health Creator flows.
                </Sheet.Description>
              </Sheet.Header>
              <Sheet.Footer>
                <Button variant="secondary">Cancel</Button>
                <Button>Continue</Button>
              </Sheet.Footer>
            </Sheet.Content>
          </Sheet>
          <Toast variant="success">
            <Toast.Title variant="success">Report uploaded</Toast.Title>
            <Toast.Description variant="success">Analysis will begin shortly.</Toast.Description>
          </Toast>
        </View>
      </DemoCard>

      <DemoCard title="Switch">
        <View className="gap-3">
          <ListItem>
            <ListItem.Content>
              <ListItem.Title>Metric notifications</ListItem.Title>
              <ListItem.Description>Governed binary settings row.</ListItem.Description>
            </ListItem.Content>
            <ListItem.Trailing>
              <Switch defaultChecked accessibilityLabel="Metric notifications" />
            </ListItem.Trailing>
          </ListItem>
          <View className="flex-row items-center gap-3">
            <Switch accessibilityLabel="Off switch" />
            <Switch defaultChecked accessibilityLabel="On switch" />
            <Switch disabled accessibilityLabel="Disabled switch" />
          </View>
        </View>
      </DemoCard>

      <DemoCard title="Tabs">
        <Tabs defaultValue="overview">
          <Tabs.List>
            <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
            <Tabs.Trigger value="activity">Activity</Tabs.Trigger>
            <Tabs.Trigger value="settings">Settings</Tabs.Trigger>
          </Tabs.List>
          <Tabs.Content value="overview">
            <Text className="font-body text-sm text-muted-foreground">
              Governed trigger geometry, active state, and panel rhythm from token recipes.
            </Text>
          </Tabs.Content>
          <Tabs.Content value="activity">
            <Text className="font-body text-sm text-muted-foreground">
              Status metadata composes inside panels without raw palette classes.
            </Text>
            <View className="flex-row flex-wrap gap-2">
              <Badge>Live</Badge>
              <Badge variant="outline">Queued</Badge>
            </View>
          </Tabs.Content>
          <Tabs.Content value="settings">
            <Text className="font-body text-sm text-muted-foreground">
              Tabs validate stateful composition without adding a native dependency.
            </Text>
          </Tabs.Content>
        </Tabs>
      </DemoCard>

      <DemoCard title="ListItem">
        <View className="gap-3">
          <ListItem>
            <ListItem.Content>
              <ListItem.Title>Report ready</ListItem.Title>
              <ListItem.Description>InBody analysis has been generated.</ListItem.Description>
            </ListItem.Content>
            <ListItem.Trailing>
              <Badge variant="success">Analyzed</Badge>
            </ListItem.Trailing>
          </ListItem>
          <ListItem.Button>
            <ListItem.Content>
              <ListItem.Title>Pending upload</ListItem.Title>
              <ListItem.Description>
                Use rows for reports, settings, and profile actions.
              </ListItem.Description>
            </ListItem.Content>
            <ListItem.Trailing>
              <Badge variant="warning">Pending</Badge>
            </ListItem.Trailing>
          </ListItem.Button>
        </View>
      </DemoCard>

      <DemoCard title="Separator">
        <View className="gap-3">
          <Text className="font-body text-sm text-muted-foreground">
            Horizontal divider between content groups.
          </Text>
          <Separator />
          <View className="h-8 flex-row items-center gap-3">
            <Text className="font-body text-sm text-muted-foreground">Profile</Text>
            <Separator orientation="vertical" />
            <Text className="font-body text-sm text-muted-foreground">Billing</Text>
            <Separator orientation="vertical" />
            <Text className="font-body text-sm text-muted-foreground">Team</Text>
          </View>
        </View>
      </DemoCard>

      <DemoCard title="Input">
        <View className="gap-3">
          <Field>
            <Field.Label required>Default</Field.Label>
            <Field.Control>
              <Input placeholder="you@example.com" />
            </Field.Control>
            <Field.Helper>Use your work email address.</Field.Helper>
          </Field>
          <Field>
            <Field.Label>Focused target</Field.Label>
            <Field.Control>
              <Input placeholder="Focus me" />
            </Field.Control>
          </Field>
          <Field invalid>
            <Field.Label>Invalid</Field.Label>
            <Field.Control>
              <Input invalid placeholder="missing@example.com" />
            </Field.Control>
            <Field.Error>Email is required.</Field.Error>
          </Field>
          <Field>
            <Field.Label>Disabled</Field.Label>
            <Field.Control>
              <Input disabled value="Read only" />
            </Field.Control>
          </Field>
          <View className="gap-2">
            <Input size="sm" placeholder="Small" />
            <Input size="md" placeholder="Medium" />
            <Input size="lg" placeholder="Large" />
          </View>
        </View>
      </DemoCard>

      <DemoCard title="Textarea">
        <View className="gap-3">
          <Field>
            <Field.Label>Default</Field.Label>
            <Field.Control>
              <Textarea placeholder="Tell us about your project" />
            </Field.Control>
            <Field.Helper>Short project context for the team.</Field.Helper>
          </Field>
          <Field invalid>
            <Field.Label>Invalid</Field.Label>
            <Textarea invalid placeholder="Missing context" />
            <Field.Error>Project context is required.</Field.Error>
          </Field>
          <Field>
            <Field.Label>Disabled</Field.Label>
            <Textarea disabled value="Read only notes" />
          </Field>
          <Field>
            <Field.Label>Large</Field.Label>
            <Textarea size="lg" placeholder="Larger writing surface" />
          </Field>
        </View>
      </DemoCard>

      <DemoCard title="Avatar">
        <View className="flex-row items-end gap-3">
          <Avatar size="sm">
            <Avatar.Fallback>SM</Avatar.Fallback>
          </Avatar>
          <Avatar size="md">
            <Avatar.Image
              source={{
                uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120',
              }}
            />
            <Avatar.Fallback>MD</Avatar.Fallback>
          </Avatar>
          <Avatar size="lg">
            <Avatar.Fallback>LG</Avatar.Fallback>
          </Avatar>
          <Avatar size="xl">
            <Avatar.Fallback>XL</Avatar.Fallback>
          </Avatar>
        </View>
      </DemoCard>

      <DemoCard title="Dialog">
        <Dialog open={open} onOpenChange={setOpen}>
          <Dialog.Trigger asChild>
            <Button>Open dialog</Button>
          </Dialog.Trigger>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title>Delete this item?</Dialog.Title>
              <Dialog.Description>
                This action cannot be undone. It will be permanently removed.
              </Dialog.Description>
            </Dialog.Header>
            <Dialog.Footer>
              <Dialog.Close asChild>
                <Button variant="outline">Cancel</Button>
              </Dialog.Close>
              <Button variant="destructive" onPress={() => setOpen(false)}>
                Delete
              </Button>
            </Dialog.Footer>
          </Dialog.Content>
        </Dialog>
      </DemoCard>

      <DemoCard title="Disclosure and feedback primitives">
        <View className="gap-4">
          <Alert>
            <AlertTitle>Governed alert</AlertTitle>
            <AlertDescription>Semantic surface, border, and text roles.</AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <AlertTitle variant="destructive">Destructive alert</AlertTitle>
            <AlertDescription variant="destructive">
              No raw palette classes required.
            </AlertDescription>
          </Alert>
          <Accordion defaultOpen>
            <Accordion.Trigger>
              <Text className="font-body text-sm font-semibold text-foreground">
                Token-governed accordion
              </Text>
            </Accordion.Trigger>
            <Accordion.Content>
              <Text className="font-body text-sm text-muted-foreground">
                Accordion is now available from bunny-ui-native and keeps classes semantic.
              </Text>
            </Accordion.Content>
          </Accordion>
        </View>
      </DemoCard>

      <DemoCard title="Progress, skeleton, and toggle">
        <View className="gap-4">
          <Progress value={66} />
          <View className="gap-2 rounded-lg border border-border bg-card p-4">
            <Skeleton className="h-4 w-40" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </View>
          <View className="flex-row flex-wrap gap-2">
            <Toggle pressed={false} onPressedChange={() => {}}>
              Toggle
            </Toggle>
            <Toggle pressed onPressedChange={() => {}}>
              Pressed
            </Toggle>
          </View>
        </View>
      </DemoCard>

      <DemoCard title="ThemeScope override">
        <Text className="font-body text-sm text-muted-foreground">
          Two scoped subtrees: vibrant/dark + calm/light. The page stays on {brand}/{mode}.
        </Text>
        <View className="gap-3">
          <ThemeScope brand="vibrant" mode="dark">
            <ScopedDemo label="vibrant / dark" />
          </ThemeScope>
          <ThemeScope brand="calm" mode="light">
            <ScopedDemo label="calm / light" />
          </ThemeScope>
        </View>
      </DemoCard>

      <Dialog.Host />
    </ScrollView>
  );
}

interface ToolbarProps<T extends string> {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (next: T) => void;
}

function Toolbar<T extends string>({ label, options, value, onChange }: ToolbarProps<T>) {
  return (
    <View className="flex-row gap-2" testID={`toolbar-${label.toLowerCase()}`}>
      {options.map((opt) => (
        <Button
          key={opt}
          size="sm"
          variant={value === opt ? 'default' : 'outline'}
          accessibilityLabel={`${label}: ${opt}`}
          onPress={() => onChange(opt)}
        >
          {opt}
        </Button>
      ))}
    </View>
  );
}

function ScopedDemo({ label }: { label: string }) {
  return (
    <View className="gap-2 rounded-lg bg-background p-3">
      <Text className="font-body text-sm font-semibold text-foreground">{label}</Text>
      <View className="flex-row gap-2">
        <Button size="sm">Primary</Button>
        <Button size="sm" variant="outline">
          Outline
        </Button>
        <Avatar size="sm">
          <Avatar.Fallback>S</Avatar.Fallback>
        </Avatar>
        <Input size="sm" placeholder="Scoped input" className="w-32" />
      </View>
    </View>
  );
}

function DemoCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card>
      <Text className="font-body text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {title}
      </Text>
      {children}
    </Card>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <DemoScreen />
    </ThemeProvider>
  );
}

export type { BrandName, ModeName };
