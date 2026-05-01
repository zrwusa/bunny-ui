import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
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
  Div,
  Field,
  Header,
  Heading,
  Input,
  ListItem,
  type ModeName,
  P,
  Page,
  Progress,
  RadioGroup,
  Section,
  Separator,
  Sheet,
  Skeleton,
  Span,
  Switch,
  Tabs,
  Textarea,
  ThemeProvider,
  ThemeScope,
  Toast,
  Toggle,
  brandNames,
  densityValues,
  useTheme,
} from '@bunny-ui/web';
import {
  ActionBar,
  MetricCard,
  PillAction,
  SelectableCard,
  SummaryCard,
} from '@bunny-ui/web-patterns';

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

export function App() {
  return (
    <ThemeProvider>
      <DemoShell />
    </ThemeProvider>
  );
}

/**
 * Dogfood note: structural HTML in this demo flows through bunny-ui-web
 * primitives (`<Page>`, `<Div>`, `<Heading>`, `<P>`, `<Header>`, `<Section>`,
 * etc.) so the dev-mode governance scanner runs against every class string
 * we author. If a developer pastes in `text-red-500` or `bg-[#abc]`, the
 * console warns at the offending site — the demo is the canary.
 */
function DemoShell() {
  const { brand, mode, density, setBrand, setMode, setDensity } = useTheme();

  return (
    <Page>
      <Div className="mx-auto flex max-w-3xl flex-col gap-10 px-6 py-12 font-body">
        <Header className="flex flex-col gap-4">
          <Div>
            <Heading level={1} className="font-heading">
              Bunny UI — Web
            </Heading>
            <P className="text-sm text-muted-foreground">
              Governed cross-platform UI · {brandNames.length} brands × {modeNames.length} modes ·{' '}
              <Span className="text-foreground">{brand}</Span> /{' '}
              <Span className="text-foreground">{mode}</Span> /{' '}
              <Span className="text-foreground">{density}</Span>
            </P>
          </Div>
          <Div className="flex flex-wrap items-center gap-4" data-testid="theme-toolbar">
            <Toolbar label="Brand" options={brandNames} value={brand} onChange={setBrand} />
            <Toolbar label="Mode" options={modeNames} value={mode} onChange={setMode} />
            <Toolbar label="Density" options={densityNames} value={density} onChange={setDensity} />
          </Div>
        </Header>

        <DemoSection title="Governance matrix" testId="section-governance-matrix">
          <P className="text-sm text-muted-foreground">
            Full brand × mode × density smoke test. Every cell uses the same governed components and
            classes; only theme dimensions change the token values underneath.
          </P>
          <Div className="grid gap-4">
            {brandNames.map((brandName) => (
              <Div key={brandName} className="flex flex-col gap-3">
                <Span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {brandName}
                </Span>
                <Div className="grid gap-3 sm:grid-cols-2">
                  {modeNames.map((modeName) => (
                    <Div key={`${brandName}-${modeName}`} className="grid gap-3">
                      {densityNames.map((densityName) => (
                        <ThemeScope
                          key={`${brandName}-${modeName}-${densityName}`}
                          brand={brandName}
                          mode={modeName}
                          density={densityName}
                          className="rounded-lg"
                        >
                          <Div className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4 shadow-1">
                            <Div className="flex items-center justify-between gap-3">
                              <Span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                {modeName} · {densityName}
                              </Span>
                              <Badge variant="secondary">AA</Badge>
                            </Div>
                            <Div className="flex items-center justify-between gap-3 rounded-md bg-primary p-3 text-primary-foreground">
                              <Span className="text-sm font-semibold">Primary surface</Span>
                              <Badge variant="outline">Role</Badge>
                            </Div>
                            <Div className="flex flex-wrap items-center gap-2">
                              <Button size="sm">Action</Button>
                              <Input size="sm" placeholder="Density" className="max-w-32" />
                            </Div>
                          </Div>
                        </ThemeScope>
                      ))}
                    </Div>
                  ))}
                </Div>
              </Div>
            ))}
          </Div>
        </DemoSection>

        <DemoSection title="Style governance" testId="section-style-governance">
          <P className="text-sm text-muted-foreground">
            Same governed classes under three brand scopes. Radius, spacing, control height, text
            scale, border, and elevation should shift — not only color.
          </P>
          <Div className="grid gap-3 sm:grid-cols-3">
            {brandNames.map((brandName) => (
              <ThemeScope
                key={brandName}
                brand={brandName}
                mode={mode}
                density={density}
                className="rounded-lg"
              >
                <Div className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4">
                  <Div className="flex items-center justify-between gap-3">
                    <Span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {brandName}
                    </Span>
                    <Div className="h-10 w-16 rounded-lg bg-primary" />
                  </Div>
                  <Div className="flex flex-wrap items-center gap-2">
                    <Button size="sm">Action</Button>
                    <Badge variant="secondary">Status</Badge>
                    <Separator orientation="vertical" className="h-8" />
                    <Input size="sm" placeholder="Token size" className="max-w-32" />
                  </Div>
                </Div>
              </ThemeScope>
            ))}
          </Div>
        </DemoSection>

        <DemoSection title="Semantic color pairs" testId="section-semantic-color-pairs">
          <P className="text-sm text-muted-foreground">
            Foreground colors are paired with their intended backgrounds by theme semantics, not
            runtime auto-inversion.
          </P>
          <Div className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4">
            <Span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Raw brand swatch vs semantic primary
            </Span>
            <Div className="h-10 rounded-lg bg-primary-disabled" />
            <Div className="h-10 rounded-lg bg-primary" />
            <P className="text-xs text-muted-foreground">
              The first swatch is expressive brand material; the second is the governed action
              surface selected by role strategy.
            </P>
          </Div>
          <Div className="grid gap-3 sm:grid-cols-2">
            {semanticPairSamples.map((sample) => (
              <Div
                key={sample.name}
                className={`flex flex-col gap-1 rounded-lg border border-border p-4 ${sample.className}`}
              >
                <Span className={`text-sm font-semibold ${sample.textClassName}`}>
                  {sample.name}
                </Span>
                <Span className={`text-xs ${sample.textClassName}`}>{sample.description}</Span>
              </Div>
            ))}
          </Div>
          <Div className="flex flex-col gap-2 rounded-lg border border-border bg-card p-4">
            <Span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Health-domain chart roles
            </Span>
            <Div className="grid grid-cols-4 overflow-hidden rounded-full border border-border">
              <Div className="h-4 bg-chart-good" />
              <Div className="h-4 bg-chart-caution" />
              <Div className="h-4 bg-chart-risk" />
              <Div className="h-4 bg-chart-neutral" />
            </Div>
            <P className="text-xs text-muted-foreground">
              Chart good/caution/risk/neutral are domain metric colors, separate from UI action
              intents.
            </P>
          </Div>
        </DemoSection>

        <DemoSection title="Button" testId="section-button">
          <Div className="flex flex-wrap gap-3">
            <Button>Default</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="link">Link</Button>
          </Div>
          <Div className="flex flex-wrap items-center gap-3">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </Div>
          <Div className="flex flex-wrap items-center gap-3">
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
          </Div>
          <Div className="flex flex-wrap items-center gap-3">
            <Button icon="+">Icon prop</Button>
            <Button icon="→" iconPlacement="end" variant="outline">
              End icon
            </Button>
            <Button loading loadingLabel="Saving" variant="secondary">
              Save changes
            </Button>
            <Button variant="ghost">
              <Button.Icon>★</Button.Icon>
              <Button.Label>Composed</Button.Label>
              <Button.Badge>Beta</Button.Badge>
            </Button>
          </Div>
          <Div className="flex flex-wrap items-center gap-3">
            <Button icon={<Span>＋</Span>}>Icon start</Button>
            <Button icon={<Span>→</Span>} iconPlacement="end" variant="secondary">
              Icon end
            </Button>
            <Button loading loadingLabel="Saving" variant="outline">
              Saving
            </Button>
            <Button variant="ghost">
              <Button.Icon>
                <Span>★</Span>
              </Button.Icon>
              <Button.Label>Composed</Button.Label>
              <Button.Badge>
                <Badge variant="secondary">New</Badge>
              </Button.Badge>
            </Button>
          </Div>
        </DemoSection>

        <DemoSection title="Badge" testId="section-badge">
          <Div className="flex flex-wrap items-center gap-3">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge variant="success">Analyzed</Badge>
            <Badge variant="warning">Pending</Badge>
            <Badge variant="concern">Concern</Badge>
            <Badge variant="info">Info</Badge>
          </Div>
          <Div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <Span>Status</Span>
            <Separator orientation="vertical" className="h-5" />
            <Badge variant="secondary">Synced</Badge>
            <Badge variant="outline">Draft</Badge>
          </Div>
        </DemoSection>

        <DemoSection title="Selection controls" testId="section-selection-controls">
          <Div className="flex flex-col gap-4">
            <Div className="flex items-center gap-3">
              <Checkbox defaultChecked aria-label="Include analyzed reports" />
              <Span className="text-sm text-foreground">Include analyzed reports</Span>
            </Div>
            <RadioGroup defaultValue="comfortable" aria-label="Density preference">
              <Div className="flex items-center gap-3">
                <RadioGroup.Item value="compact" />
                <Span className="text-sm text-foreground">Compact</Span>
              </Div>
              <Div className="flex items-center gap-3">
                <RadioGroup.Item value="comfortable" />
                <Span className="text-sm text-foreground">Comfortable</Span>
              </Div>
            </RadioGroup>
          </Div>
        </DemoSection>

        <DemoSection title="Product patterns" testId="section-product-patterns">
          <Div className="flex flex-col gap-4">
            <ActionBar>
              <PillAction>View reports</PillAction>
              <PillAction variant="secondary">Download</PillAction>
              <PillAction variant="outline">Upload</PillAction>
            </ActionBar>
            <Div className="grid gap-4 sm:grid-cols-2">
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
            </Div>
          </Div>
        </DemoSection>

        <DemoSection title="Sheet and Toast" testId="section-feedback-surfaces">
          <Div className="flex flex-col gap-3">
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
              <Toast.Title>Report uploaded</Toast.Title>
              <Toast.Description>Analysis will begin shortly.</Toast.Description>
            </Toast>
          </Div>
        </DemoSection>

        <DemoSection title="Switch" testId="section-switch">
          <Div className="flex flex-col gap-3">
            <ListItem>
              <ListItem.Content>
                <ListItem.Title>Metric notifications</ListItem.Title>
                <ListItem.Description>Governed binary settings row.</ListItem.Description>
              </ListItem.Content>
              <ListItem.Trailing>
                <Switch defaultChecked aria-label="Metric notifications" />
              </ListItem.Trailing>
            </ListItem>
            <Div className="flex items-center gap-3">
              <Switch aria-label="Off switch" />
              <Switch defaultChecked aria-label="On switch" />
              <Switch disabled aria-label="Disabled switch" />
            </Div>
          </Div>
        </DemoSection>

        <DemoSection title="Tabs" testId="section-tabs">
          <Tabs defaultValue="overview">
            <Tabs.List>
              <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
              <Tabs.Trigger value="activity">Activity</Tabs.Trigger>
              <Tabs.Trigger value="settings">Settings</Tabs.Trigger>
            </Tabs.List>
            <Tabs.Content value="overview">
              <P className="text-sm text-muted-foreground">
                Governed trigger geometry, active state, and panel rhythm from token recipes.
              </P>
            </Tabs.Content>
            <Tabs.Content value="activity">
              <P className="text-sm text-muted-foreground">
                Status metadata can compose inside panels without raw palette classes.
              </P>
              <Div className="flex flex-wrap gap-2">
                <Badge>Live</Badge>
                <Badge variant="outline">Queued</Badge>
              </Div>
            </Tabs.Content>
            <Tabs.Content value="settings">
              <P className="text-sm text-muted-foreground">
                Tabs validate stateful composition without adding a platform dependency.
              </P>
            </Tabs.Content>
          </Tabs>
        </DemoSection>

        <DemoSection title="ListItem" testId="section-list-item">
          <Div className="flex flex-col gap-3">
            <ListItem>
              <ListItem.Content>
                <ListItem.Title>Report ready</ListItem.Title>
                <ListItem.Description>InBody analysis has been generated.</ListItem.Description>
              </ListItem.Content>
              <ListItem.Trailing>
                <Badge variant="success">Analyzed</Badge>
              </ListItem.Trailing>
            </ListItem>
            <ListItem interactive>
              <ListItem.Content>
                <ListItem.Title>Pending upload</ListItem.Title>
                <ListItem.Description>
                  Use rows for reports, settings, and profile actions.
                </ListItem.Description>
              </ListItem.Content>
              <ListItem.Trailing>
                <Badge variant="warning">Pending</Badge>
              </ListItem.Trailing>
            </ListItem>
          </Div>
        </DemoSection>

        <DemoSection title="Separator" testId="section-separator">
          <Div className="flex flex-col gap-3">
            <P className="text-sm text-muted-foreground">
              Horizontal divider between content groups.
            </P>
            <Separator />
            <Div className="flex h-8 items-center gap-3 text-sm text-muted-foreground">
              <Span>Profile</Span>
              <Separator orientation="vertical" />
              <Span>Billing</Span>
              <Separator orientation="vertical" />
              <Span>Team</Span>
            </Div>
          </Div>
        </DemoSection>

        <DemoSection title="Input" testId="section-input">
          <Div className="grid gap-4 sm:grid-cols-2">
            <Field>
              <Field.Label htmlFor="email-default" required>
                Default
              </Field.Label>
              <Field.Control>
                <Input id="email-default" placeholder="you@example.com" />
              </Field.Control>
              <Field.Helper>Use your work email address.</Field.Helper>
            </Field>
            <Field>
              <Field.Label htmlFor="email-focus">Focused target</Field.Label>
              <Field.Control>
                <Input id="email-focus" placeholder="Focus me" />
              </Field.Control>
            </Field>
            <Field invalid>
              <Field.Label htmlFor="email-invalid">Invalid</Field.Label>
              <Field.Control>
                <Input
                  id="email-invalid"
                  invalid
                  placeholder="missing@example.com"
                  defaultValue=""
                />
              </Field.Control>
              <Field.Error>Email is required.</Field.Error>
            </Field>
            <Field>
              <Field.Label htmlFor="email-disabled">Disabled</Field.Label>
              <Field.Control>
                <Input
                  id="email-disabled"
                  disabled
                  placeholder="Locked value"
                  defaultValue="Read only"
                />
              </Field.Control>
            </Field>
          </Div>
          <Div className="flex flex-wrap items-center gap-3">
            <Input size="sm" placeholder="Small" className="max-w-xs" />
            <Input size="md" placeholder="Medium" className="max-w-xs" />
            <Input size="lg" placeholder="Large" className="max-w-xs" />
          </Div>
        </DemoSection>

        <DemoSection title="Textarea" testId="section-textarea">
          <Div className="grid gap-4 sm:grid-cols-2">
            <Field>
              <Field.Label htmlFor="bio-default">Default</Field.Label>
              <Field.Control>
                <Textarea id="bio-default" placeholder="Tell us about your project" />
              </Field.Control>
              <Field.Helper>Short project context for the team.</Field.Helper>
            </Field>
            <Field invalid>
              <Field.Label htmlFor="bio-invalid">Invalid</Field.Label>
              <Textarea id="bio-invalid" invalid placeholder="Missing context" />
              <Field.Error>Project context is required.</Field.Error>
            </Field>
            <Field>
              <Field.Label htmlFor="bio-disabled">Disabled</Field.Label>
              <Textarea id="bio-disabled" disabled defaultValue="Read only notes" />
            </Field>
            <Field>
              <Field.Label htmlFor="bio-large">Large</Field.Label>
              <Textarea id="bio-large" size="lg" placeholder="Larger writing surface" />
            </Field>
          </Div>
        </DemoSection>

        <DemoSection title="Avatar" testId="section-avatar">
          <Div className="flex items-center gap-4">
            <Avatar size="sm">
              <Avatar.Fallback>SM</Avatar.Fallback>
            </Avatar>
            <Avatar size="md">
              <Avatar.Image
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120"
                alt="User"
              />
              <Avatar.Fallback>MD</Avatar.Fallback>
            </Avatar>
            <Avatar size="lg">
              <Avatar.Image src="/nonexistent.png" alt="Missing" />
              <Avatar.Fallback>LG</Avatar.Fallback>
            </Avatar>
            <Avatar size="xl">
              <Avatar.Fallback>XL</Avatar.Fallback>
            </Avatar>
          </Div>
        </DemoSection>

        <DemoSection title="Dialog" testId="section-dialog">
          <Dialog>
            <Dialog.Trigger asChild>
              <Button>Open dialog</Button>
            </Dialog.Trigger>
            <Dialog.Content>
              <Dialog.Header>
                <Dialog.Title>Delete this item?</Dialog.Title>
                <Dialog.Description>
                  This action cannot be undone. The item will be permanently removed from your
                  library.
                </Dialog.Description>
              </Dialog.Header>
              <Dialog.Footer>
                <Dialog.Close asChild>
                  <Button variant="outline">Cancel</Button>
                </Dialog.Close>
                <Dialog.Close asChild>
                  <Button variant="destructive">Delete</Button>
                </Dialog.Close>
              </Dialog.Footer>
            </Dialog.Content>
          </Dialog>
        </DemoSection>

        <DemoSection
          title="Disclosure and feedback primitives"
          testId="section-disclosure-feedback"
        >
          <Div className="grid gap-4 sm:grid-cols-2">
            <Alert>
              <AlertTitle>Governed alert</AlertTitle>
              <AlertDescription>
                Alert surfaces use semantic background, border, and text roles.
              </AlertDescription>
            </Alert>
            <Alert variant="destructive">
              <AlertTitle>Destructive alert</AlertTitle>
              <AlertDescription>No raw palette classes required.</AlertDescription>
            </Alert>
          </Div>
          <Accordion type="single" collapsible defaultValue="tokens">
            <AccordionItem value="tokens">
              <AccordionTrigger>Token-governed accordion</AccordionTrigger>
              <AccordionContent>
                <P className="text-sm text-muted-foreground">
                  Accordion is now available from bunny-ui-web and keeps classes semantic.
                </P>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </DemoSection>

        <DemoSection
          title="Progress, skeleton, and toggle"
          testId="section-progress-skeleton-toggle"
        >
          <Div className="flex flex-col gap-4">
            <Progress value={66} />
            <Div className="flex flex-col gap-2 rounded-lg border border-border bg-card p-4">
              <Skeleton className="h-4 w-40" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
            </Div>
            <Div className="flex flex-wrap gap-2">
              <Toggle>Toggle</Toggle>
              <Toggle pressed>Pressed</Toggle>
            </Div>
          </Div>
        </DemoSection>

        <DemoSection title="ThemeScope override" testId="section-scope">
          <P className="text-sm text-muted-foreground">
            Below: a scoped subtree forced to <code>vibrant / dark</code>, sitting next to another
            forced to <code>calm / light</code>. The outer page stays on{' '}
            <code>
              {brand} / {mode}
            </code>
            .
          </P>
          <Div className="grid gap-4 sm:grid-cols-2">
            <ThemeScope brand="vibrant" mode="dark" className="rounded-lg p-4 bg-background">
              <ScopedDemo label="vibrant / dark" />
            </ThemeScope>
            <ThemeScope brand="calm" mode="light" className="rounded-lg p-4 bg-background">
              <ScopedDemo label="calm / light" />
            </ThemeScope>
          </Div>
        </DemoSection>
      </Div>
    </Page>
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
    <Div className="flex items-center gap-2" data-testid={`toolbar-${label.toLowerCase()}`}>
      <Span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </Span>
      <Div className="flex gap-1 rounded-md border border-border bg-card p-1">
        {options.map((opt) => (
          <Button
            key={opt}
            size="sm"
            variant={value === opt ? 'default' : 'ghost'}
            onClick={() => onChange(opt)}
            data-testid={`toolbar-${label.toLowerCase()}-${opt}`}
          >
            {opt}
          </Button>
        ))}
      </Div>
    </Div>
  );
}

/**
 * Local section helper. Renamed from `Section` to avoid collision with the
 * `<Section>` primitive imported from bunny-ui — the primitive is the
 * landmark element, this is the demo-specific titled card around it.
 *
 * The label is a `<Span>`, not `<H2>`. Semantically these are eyebrow
 * labels, not document headings; using `<H2>` would (a) misrepresent the
 * outline and (b) inherit shadcn's `text-3xl border-b pb-2` default we
 * just ported, which is wrong for a small uppercase label.
 */
function DemoSection({
  title,
  children,
  testId,
}: {
  title: string;
  children: React.ReactNode;
  testId: string;
}) {
  return (
    <Section className="flex flex-col gap-4" data-testid={testId}>
      <Span className="font-heading text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        {title}
      </Span>
      <Card>{children}</Card>
    </Section>
  );
}

function ScopedDemo({ label }: { label: string }) {
  return (
    <Div className="flex flex-col gap-3 text-foreground">
      <P className="text-sm font-semibold">{label}</P>
      <Div className="flex flex-wrap gap-2">
        <Button size="sm">Primary</Button>
        <Button size="sm" variant="outline">
          Outline
        </Button>
        <Avatar size="sm">
          <Avatar.Fallback>S</Avatar.Fallback>
        </Avatar>
        <Input size="sm" placeholder="Scoped input" className="max-w-32" />
      </Div>
    </Div>
  );
}

// Keep these imports referenced — TS would otherwise warn about unused types.
export type { BrandName, ModeName };
