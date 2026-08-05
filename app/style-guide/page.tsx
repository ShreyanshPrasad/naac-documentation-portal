import { ChevronDown, Home, LogOut, Settings, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { H1, H2, H3, H4, InlineCode, Lead, Muted, P, Small } from "@/components/ui/typography";
import { FolderCard } from "@/components/cards/folder-card";
import { FileCardDemo } from "@/components/cards/file-card-demo";
import { ItemGrid } from "@/components/cards/item-grid";

export const metadata = { title: "Style Guide" };

const sampleFolders = [
  { id: "f1", name: "IQAC Reports", itemCount: 12, modifiedTime: "2026-06-01" },
  { id: "f2", name: "Criterion 1", itemCount: 8, modifiedTime: "2026-05-20" },
  { id: "f3", name: "Criterion 2", itemCount: 21, modifiedTime: "2026-05-28" },
  { id: "f4", name: "Student Feedback", itemCount: 5, modifiedTime: "2026-04-14" },
  { id: "f5", name: "Faculty Data", itemCount: 34, modifiedTime: "2026-06-03" },
];

const sampleFiles = [
  { id: "d1", name: "SSR_2025.pdf", mimeType: "application/pdf", size: 4_500_000, modifiedTime: "2026-06-01" },
  { id: "d2", name: "Attendance.xlsx", mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", size: 210_000, modifiedTime: "2026-05-11" },
  { id: "d3", name: "Campus_Photo.jpg", mimeType: "image/jpeg", size: 1_800_000, modifiedTime: "2026-03-02" },
  { id: "d4", name: "AQAR_Draft.docx", mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", size: 95_000, modifiedTime: "2026-06-05" },
  { id: "d5", name: "Notice.txt", mimeType: "text/plain", size: 2_000, modifiedTime: "2026-01-20" },
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4 border-b border-border pb-10">
      <H2>{title}</H2>
      {children}
    </section>
  );
}

function Swatch({ name, className }: { name: string; className: string }) {
  return (
    <div className="space-y-1.5">
      <div className={`h-14 rounded-md border border-border ${className}`} />
      <Small className="text-muted-foreground">{name}</Small>
    </div>
  );
}

export default function StyleGuidePage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 p-6 sm:p-8">
      <div className="space-y-2">
        <H1>Design System</H1>
        <Lead>
          Every token and primitive the NAAC Documentation Portal is built
          from. Nothing on this page reads live data — it exists to keep
          the visual language consistent as new modules are added.
        </Lead>
      </div>

      <Section title="Typography">
        <div className="space-y-2">
          <H1>Heading 1 — Page titles</H1>
          <H2>Heading 2 — Section titles</H2>
          <H3>Heading 3 — Card / subsection titles</H3>
          <H4>Heading 4 — Minor headings</H4>
          <Lead>Lead — used for intro copy under a page title.</Lead>
          <P>
            Body paragraph — used for standard copy. Wraps at a comfortable
            measure and uses relaxed line height for readability.
          </P>
          <Muted>Muted — secondary/meta text, e.g. helper copy.</Muted>
          <Small>Small — captions, timestamps, item counts.</Small>
          <P>
            File names and paths render as <InlineCode>SSR_2025.pdf</InlineCode>.
          </P>
        </div>
      </Section>

      <Section title="Color Palette">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 md:grid-cols-6">
          <Swatch name="primary" className="bg-primary" />
          <Swatch name="secondary" className="bg-secondary" />
          <Swatch name="muted" className="bg-muted" />
          <Swatch name="accent" className="bg-accent" />
          <Swatch name="destructive" className="bg-destructive" />
          <Swatch name="success" className="bg-success" />
          <Swatch name="warning" className="bg-warning" />
          <Swatch name="info" className="bg-info" />
          <Swatch name="card" className="bg-card" />
          <Swatch name="border" className="bg-border" />
          <Swatch name="explorer-hover" className="bg-explorer-hover" />
          <Swatch name="explorer-selected" className="bg-explorer-selected" />
        </div>
        <Muted>
          Every color is a CSS variable (see app/globals.css) so light/dark
          mode is a variable swap, never a class-name rewrite. Toggle theme
          with the button in the navbar to see this page adapt.
        </Muted>
      </Section>

      <Section title="Spacing">
        <div className="space-y-2">
          {[1, 2, 3, 4, 6, 8, 12].map((n) => (
            <div key={n} className="flex items-center gap-3">
              <Small className="w-10 text-muted-foreground">{`p-${n}`}</Small>
              <div className={`h-4 bg-primary/60`} style={{ width: `${n * 4}px` }} />
            </div>
          ))}
        </div>
        <Muted>
          Spacing follows Tailwind&apos;s default 4px grid throughout —
          gap-2/gap-4 for tight groups (icon + label), gap-6/gap-8 for
          section separation, p-4 for compact cards and p-6 for dialogs
          and larger cards.
        </Muted>
      </Section>

      <Section title="Buttons">
        <div className="flex flex-wrap items-center gap-3">
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Link</Button>
          <Button loading>Loading</Button>
          <Button size="icon" aria-label="Settings">
            <Settings />
          </Button>
        </div>
      </Section>

      <Section title="Badges">
        <div className="flex flex-wrap gap-2">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="destructive">Destructive</Badge>
          <Badge variant="success">Verified</Badge>
          <Badge variant="warning">Pending</Badge>
          <Badge variant="info">New</Badge>
        </div>
      </Section>

      <Section title="Inputs">
        <div className="grid max-w-md gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="sg-name">Name</Label>
            <Input id="sg-name" placeholder="e.g. Rakshit" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="sg-notes">Notes</Label>
            <Textarea id="sg-notes" placeholder="Optional description…" />
          </div>
        </div>
      </Section>

      <Section title="Dropdown Menu">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              Account <ChevronDown className="size-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User /> Profile
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings /> Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <LogOut /> Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </Section>

      <Section title="Dialog">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Open dialog</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Confirm action</DialogTitle>
              <DialogDescription>
                This is a centered modal — distinct from the slide-in Sheet
                used for the mobile sidebar drawer.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline">Cancel</Button>
              <Button>Confirm</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </Section>

      <Section title="Breadcrumb">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/" className="flex items-center gap-1">
                <Home className="size-3.5" /> Home
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Criterion 1</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>IQAC Reports</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <Muted>
          Drives the folder-path UI once Module 3 wires this up to live
          Drive folder hierarchy.
        </Muted>
      </Section>

      <Section title="Folder Cards">
        <ItemGrid>
          {sampleFolders.map((folder) => (
            <FolderCard key={folder.id} data={folder} />
          ))}
        </ItemGrid>
      </Section>

      <Section title="File Cards">
        <FileCardDemo files={sampleFiles} />
      </Section>

      <section className="space-y-4 pb-4">
        <H2>Cards (base primitive)</H2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Card title</CardTitle>
              <CardDescription>A short supporting description.</CardDescription>
            </CardHeader>
            <CardContent>
              <P>
                FolderCard and FileCard are both built on this same base —
                changing border, radius, or shadow here updates every card
                in the app.
              </P>
            </CardContent>
            <CardFooter>
              <Button size="sm" variant="outline">
                Action
              </Button>
            </CardFooter>
          </Card>
        </div>
      </section>
    </div>
  );
}
