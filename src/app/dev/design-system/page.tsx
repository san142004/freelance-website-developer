import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Separator } from "@/components/ui/Separator";
import { Skeleton } from "@/components/ui/Skeleton";
import { Textarea } from "@/components/ui/Textarea";

export default function DesignSystemPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  const palette = [
    ["Royal Black", "#080808", "var(--color-background)"],
    ["Charcoal Black", "#191919", "var(--color-background-secondary)"],
    ["Champagne Gold", "#C9A96E", "var(--color-accent)"],
    ["Light Gold", "#E8D5AE", "var(--color-accent-light)"],
    ["Ivory White", "#F5F1E8", "var(--color-text-primary)"],
    ["Muted Silver", "#A3A3A3", "var(--color-text-secondary)"],
    ["Dark Gold", "#806638", "var(--color-accent-dark)"],
  ];

  return (
    <main id="main-content">
      <Section>
        <Container>
          <SectionHeading
            eyebrow="Development preview"
            title={
              <>
                Royal <span className="text-accent">Design System</span>
              </>
            }
            level={1}
            description="Foundation tokens and reusable components for the Royal Portfolio."
          />
        </Container>
      </Section>

      <Section compact surface="secondary">
        <Container>
          <h2 className="h2">Color palette</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {palette.map(([name, hex, token]) => (
              <Card key={name}>
                <div
                  className="h-20 rounded-sm border border-border-subtle"
                  style={{ background: token }}
                />
                <CardHeader>
                  <p className="mt-4 text-sm font-semibold">{name}</p>
                  <p className="text-caption text-secondary">{hex}</p>
                </CardHeader>
              </Card>
            ))}
          </div>
          <h3 className="h3 mt-10">Metallic gold gradient</h3>
          <div
            className="mt-4 h-12 rounded-sm"
            style={{ background: "var(--metallic-gold)" }}
          />
        </Container>
      </Section>

      <Section>
        <Container>
          <h2 className="h2">Typography</h2>
          <div className="mt-8 grid gap-8">
            <p className="display-heading">Display Heading</p>
            <h1 className="h1">Heading 1</h1>
            <h2 className="h2">Heading 2</h2>
            <h3 className="h3">Heading 3</h3>
            <h4 className="h4">Heading 4</h4>
            <p className="text-body-large">Body large</p>
            <p className="text-body">Body default</p>
            <p className="text-body-small">Body small</p>
            <p className="text-caption">Caption</p>
            <p className="eyebrow">Eyebrow label</p>
          </div>
        </Container>
      </Section>

      <Section compact surface="secondary">
        <Container>
          <h2 className="h2">Spacing and containers</h2>
          <div className="mt-8 flex flex-wrap items-end gap-4">
            {[4, 8, 12, 16, 24, 32, 48, 64, 80, 96, 128, 160].map((space) => (
              <div key={space} className="text-center">
                <div
                  className="bg-accent"
                  style={{ width: space, height: space }}
                />
                <p className="mt-2 text-caption text-secondary">{space}px</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <h2 className="h2">Buttons</h2>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button variant="primary" leadingIcon={<Check size={16} />}>
              Primary
            </Button>
            <Button variant="secondary" trailingIcon={<ArrowRight size={16} />}>
              Secondary
            </Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="text">Text link</Button>
            <Button size="small">Small</Button>
            <Button size="large">Large</Button>
            <Button loading>Loading</Button>
            <Button disabled>Disabled</Button>
          </div>
        </Container>
      </Section>

      <Section compact surface="secondary">
        <Container>
          <h2 className="h2">Cards and badges</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {(["default", "outline", "minimal", "interactive"] as const).map(
              (variant) => (
                <Card key={variant} variant={variant}>
                  <CardHeader>
                    <p className="eyebrow">{variant}</p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-body text-secondary">
                      Card content preview.
                    </p>
                  </CardContent>
                  <CardFooter>
                    <Badge variant="gold">Badge</Badge>
                  </CardFooter>
                </Card>
              ),
            )}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Badge>Default</Badge>
            <Badge variant="gold">Gold</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="error">Error</Badge>
          </div>
        </Container>
      </Section>

      <Section>
        <Container size="narrow">
          <h2 className="h2">Form primitives</h2>
          <div className="mt-8 grid gap-6">
            <Input label="Project name" placeholder="Project name" />
            <Input
              label="Required email"
              required
              type="email"
              helpText="We will use this only to respond."
            />
            <Input
              label="Invalid email"
              defaultValue="not-an-email"
              error="Enter a valid email address."
            />
            <Textarea
              label="Project description"
              placeholder="Describe the project."
            />
            <Textarea
              label="Description with error"
              error="Project description is required."
            />
            <Select label="Project type" defaultValue="website">
              <option value="website">Business website</option>
              <option value="application">Custom application</option>
            </Select>
          </div>
        </Container>
      </Section>

      <Section compact surface="secondary">
        <Container>
          <h2 className="h2">Separators and skeletons</h2>
          <Separator className="mt-8" />
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <Skeleton className="h-24" />
            <Skeleton className="h-24" />
            <Skeleton className="h-24" />
          </div>
          <Button className="mt-8">Focus indicator preview</Button>
        </Container>
      </Section>
    </main>
  );
}
