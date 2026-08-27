import type { ReactNode } from "react";

import { Checkbox, Input, Radio, Select, Textarea } from "@/components/forms/controls";
import { Field, FieldDescription, FieldLabel, RequiredMark } from "@/components/forms/field";
import { MotionItem, Reveal, StaggerGroup } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { revealVariants } from "@/design-system/motion";

export const metadata = {
  title: "Atlas Design System | Utopia Customs",
  description: "Internal visual reference for the Utopia Customs Atlas Design System.",
  robots: { index: false, follow: false },
};

const ArrowIcon = () => (
  <svg aria-hidden="true" className="size-4" viewBox="0 0 20 20" fill="none">
    <path
      d="M4 10h12m-5-5 5 5-5 5"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.75"
    />
  </svg>
);

export default function DesignSystemPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-inverse text-inverse-foreground">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24">
          <p className="type-caption mb-5 text-primary">Utopia Customs · Luxury edition</p>
          <h1 className="type-display-large max-w-5xl">Atlas Design System</h1>
          <p className="type-body-large mt-6 max-w-2xl text-inverse-foreground/70">
            An editorial system built from obsidian, ivory, champagne and disciplined restraint.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-7xl space-y-24 px-6 py-20 md:px-10 md:py-28">
        <ShowcaseSection
          eyebrow="01 · Colour"
          title="Semantic colour roles"
          description="Components consume intent—not pigment names—so the palette can evolve without rewriting interfaces."
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <ColorToken name="Background" className="bg-background text-foreground" />
            <ColorToken name="Surface" className="bg-surface text-foreground" />
            <ColorToken name="Surface subtle" className="bg-surface-subtle text-foreground" />
            <ColorToken name="Foreground" className="bg-foreground text-background" />
            <ColorToken name="Primary" className="bg-primary text-primary-foreground" />
            <ColorToken name="Secondary" className="bg-secondary text-secondary-foreground" />
            <ColorToken name="Accent" className="bg-accent text-accent-foreground" />
            <ColorToken name="Muted" className="bg-muted text-muted-foreground" />
            <ColorToken name="Success" className="bg-success text-success-foreground" />
            <ColorToken name="Warning" className="bg-warning text-warning-foreground" />
            <ColorToken name="Danger" className="bg-danger text-danger-foreground" />
            <ColorToken name="Inverse" className="bg-inverse text-inverse-foreground" />
          </div>
        </ShowcaseSection>

        <ShowcaseSection
          eyebrow="02 · Typography"
          title="A clear editorial hierarchy"
          description="Cormorant Garamond creates editorial distinction; Manrope keeps long-form and interface copy precise and legible."
        >
          <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-low">
            <TypeRow label="Display XL" className="type-display-xl" text="Build better brands." />
            <TypeRow
              label="Display Large"
              className="type-display-large"
              text="Made to be remembered."
            />
            <TypeRow label="H1" className="type-h1" text="A dependable creative partner." />
            <TypeRow label="H2" className="type-h2" text="One brand. One standard." />
            <TypeRow label="H3" className="type-h3" text="Professional at every touchpoint." />
            <TypeRow label="H4" className="type-h4" text="Purposeful, not decorative." />
            <TypeRow
              label="Body Large"
              className="type-body-large"
              text="Clear communication turns a complex production process into a confident business decision."
            />
            <TypeRow
              label="Body"
              className="type-body"
              text="Every element exists to educate, build trust, generate leads or remove objections."
            />
            <TypeRow
              label="Small"
              className="type-small"
              text="Supporting information stays readable without competing for attention."
            />
            <TypeRow label="Caption" className="type-caption" text="Brand foundation" />
            <TypeRow label="Button" className="type-button" text="Request a quote" />
          </div>
        </ShowcaseSection>

        <ShowcaseSection
          eyebrow="03 · Spacing"
          title="A disciplined 4px rhythm"
          description="The approved scale supports dense controls and generous agency layouts without arbitrary spacing."
        >
          <div className="grid gap-4 rounded-xl border border-border bg-surface p-6 shadow-low md:grid-cols-2">
            {[1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24].map((token) => (
              <div key={token} className="grid grid-cols-[3rem_1fr_4rem] items-center gap-4">
                <span className="type-caption text-muted">{token}</span>
                <span className="h-3 rounded-pill bg-primary" style={{ width: `${token * 4}px` }} />
                <span className="type-small text-right text-muted">{token * 4}px</span>
              </div>
            ))}
          </div>
        </ShowcaseSection>

        <ShowcaseSection
          eyebrow="04 · Shape & elevation"
          title="Architectural restraint"
          description="Hairline borders, minimal radii and rare elevation create hierarchy without decorative card styling."
        >
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            <ShapeSample label="Small" className="rounded-sm shadow-low" />
            <ShapeSample label="Medium" className="rounded-md shadow-low" />
            <ShapeSample label="Large" className="rounded-lg shadow-medium" />
            <ShapeSample label="Extra large" className="rounded-xl shadow-high" />
            <ShapeSample label="Pill" className="rounded-pill shadow-low" />
          </div>
        </ShowcaseSection>

        <ShowcaseSection
          eyebrow="05 · Buttons"
          title="One clear action hierarchy"
          description="Primary actions lead. Supporting variants remain useful without competing for attention."
        >
          <div className="space-y-8 rounded-xl border border-border bg-surface p-6 shadow-low md:p-8">
            <div className="flex flex-wrap items-center gap-4">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="text">Text action</Button>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Button size="sm">Small</Button>
              <Button size="md" icon={<ArrowIcon />} iconPosition="end">
                Medium with icon
              </Button>
              <Button size="lg">Large</Button>
              <Button loading>Sending</Button>
              <Button disabled>Disabled</Button>
            </div>
          </div>
        </ShowcaseSection>

        <ShowcaseSection
          eyebrow="06 · Cards"
          title="Utility surfaces, used selectively"
          description="Card variants remain available for functional interfaces; editorial marketing pages prefer open composition and rules."
        >
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <DemoCard variant="standard" title="Standard" />
            <DemoCard variant="interactive" title="Interactive" />
            <DemoCard variant="dark" title="Dark" />
            <DemoCard variant="feature" title="Feature" />
            <DemoCard variant="service" title="Service" />
            <DemoCard variant="portfolio" title="Portfolio" />
          </div>
        </ShowcaseSection>

        <ShowcaseSection
          eyebrow="07 · Forms"
          title="Clear, calm input states"
          description="Labels remain visible, guidance is associated, and validation uses language as well as colour."
        >
          <form className="grid gap-6 rounded-xl border border-border bg-surface p-6 shadow-medium md:grid-cols-2 md:p-8">
            <Field>
              <FieldLabel htmlFor="demo-name">
                Business name <RequiredMark />
              </FieldLabel>
              <Input id="demo-name" placeholder="Your business name" required />
              <FieldDescription>Use the name customers recognise.</FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="demo-service">Service</FieldLabel>
              <Select id="demo-service" defaultValue="">
                <option value="" disabled>
                  Select a service
                </option>
                <option>Brand identity</option>
                <option>Custom apparel</option>
                <option>Print production</option>
              </Select>
            </Field>
            <Field>
              <FieldLabel htmlFor="demo-email">Email — error</FieldLabel>
              <Input
                id="demo-email"
                type="email"
                defaultValue="invalid"
                aria-invalid="true"
                aria-describedby="demo-email-error"
              />
              <FieldDescription id="demo-email-error" tone="danger">
                Enter a valid business email.
              </FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="demo-success">Reference — success</FieldLabel>
              <Input
                id="demo-success"
                defaultValue="UC-2026"
                data-state="success"
                aria-describedby="demo-success-message"
              />
              <FieldDescription id="demo-success-message" tone="success">
                Reference confirmed.
              </FieldDescription>
            </Field>
            <Field className="md:col-span-2">
              <FieldLabel htmlFor="demo-message">Project details</FieldLabel>
              <Textarea
                id="demo-message"
                placeholder="Tell us what you need and when you need it."
              />
            </Field>
            <Field className="md:col-span-2">
              <span className="type-small font-semibold">Preferences</span>
              <label className="type-small flex items-center gap-3">
                <Checkbox defaultChecked /> Email project updates
              </label>
              <label className="type-small flex items-center gap-3">
                <Checkbox disabled /> Disabled option
              </label>
              <div className="mt-2 flex flex-wrap gap-6">
                <label className="type-small flex items-center gap-3">
                  <Radio name="contact" defaultChecked /> Email
                </label>
                <label className="type-small flex items-center gap-3">
                  <Radio name="contact" /> Phone
                </label>
              </div>
            </Field>
          </form>
        </ShowcaseSection>

        <ShowcaseSection
          eyebrow="08 · Motion"
          title="Quiet confidence in motion"
          description="Opacity and short-distance transforms guide attention while reduced-motion users receive an immediate static experience."
        >
          <Reveal className="rounded-xl bg-inverse p-8 text-inverse-foreground shadow-high md:p-12">
            <p className="type-caption text-accent">Reveal preset</p>
            <h3 className="type-h3 mt-4 max-w-xl">
              Elegant movement should communicate quality, never demand attention.
            </h3>
          </Reveal>
          <StaggerGroup className="mt-6 grid gap-4 sm:grid-cols-3">
            {["Quick", "Standard", "Deliberate"].map((item) => (
              <MotionItem
                key={item}
                variants={revealVariants}
                className="rounded-lg border border-border bg-surface p-6 shadow-low"
              >
                <p className="type-caption text-primary">{item}</p>
                <p className="type-small mt-2 text-muted">Shared premium easing</p>
              </MotionItem>
            ))}
          </StaggerGroup>
        </ShowcaseSection>
      </div>
    </main>
  );
}

function ShowcaseSection({
  children,
  description,
  eyebrow,
  title,
}: {
  children: ReactNode;
  description: string;
  eyebrow: string;
  title: string;
}) {
  return (
    <section>
      <div className="mb-10 max-w-3xl">
        <p className="type-caption mb-4 text-primary">{eyebrow}</p>
        <h2 className="type-h2">{title}</h2>
        <p className="type-body-large mt-5 text-muted">{description}</p>
      </div>
      {children}
    </section>
  );
}

function ColorToken({ className, name }: { className: string; name: string }) {
  return (
    <div
      className={`flex min-h-32 items-end rounded-lg border border-border p-5 shadow-low ${className}`}
    >
      <span className="type-caption">{name}</span>
    </div>
  );
}

function TypeRow({ className, label, text }: { className: string; label: string; text: string }) {
  return (
    <div className="grid gap-4 border-b border-border p-6 last:border-b-0 lg:grid-cols-[9rem_1fr] lg:items-baseline">
      <span className="type-caption text-muted">{label}</span>
      <p className={className}>{text}</p>
    </div>
  );
}

function ShapeSample({ className, label }: { className: string; label: string }) {
  return (
    <div className={`flex min-h-32 items-end border border-border bg-surface p-5 ${className}`}>
      <span className="type-caption">{label}</span>
    </div>
  );
}

function DemoCard({
  title,
  variant,
}: {
  title: "Standard" | "Interactive" | "Dark" | "Feature" | "Service" | "Portfolio";
  variant: "standard" | "interactive" | "dark" | "feature" | "service" | "portfolio";
}) {
  return (
    <Card variant={variant} className="min-h-64">
      <CardHeader>
        <p className="type-caption opacity-70">Card variant</p>
        <h3 className="type-h4">{title}</h3>
      </CardHeader>
      <CardContent>
        <p className="type-body opacity-75">
          A reusable surface for purposeful content, trust signals and clear next steps.
        </p>
      </CardContent>
      <CardFooter>
        <Button
          variant={variant === "dark" || variant === "portfolio" ? "secondary" : "text"}
          size="sm"
          icon={<ArrowIcon />}
          iconPosition="end"
        >
          Learn more
        </Button>
      </CardFooter>
    </Card>
  );
}
