import Image from "next/image";
import Link from "next/link";
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  FileCheck,
  FileSearch,
  FolderKanban,
  GraduationCap,
  Layers,
  LayoutDashboard,
  Search,
  Shield,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Home",
};

const naacCriteria = [
  {
    number: 1,
    title: "Curricular Aspects",
    description: "Curriculum planning, course design, academic flexibility, and stakeholder feedback systems.",
    icon: BookOpen,
    color: "from-blue-500/20 to-blue-600/5 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-900/50",
  },
  {
    number: 2,
    title: "Teaching-Learning & Evaluation",
    description: "Student enrolment, diversity, teaching process, faculty profiles, and learning outcome evaluation.",
    icon: GraduationCap,
    color: "from-indigo-500/20 to-indigo-600/5 text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-900/50",
  },
  {
    number: 3,
    title: "Research, Innovations & Extension",
    description: "Research facilities, grants, publications, innovation ecosystem, and community extension activities.",
    icon: Sparkles,
    color: "from-purple-500/20 to-purple-600/5 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-900/50",
  },
  {
    number: 4,
    title: "Infrastructure & Learning Resources",
    description: "Classrooms, laboratories, library facilities, IT infrastructure, and physical campus maintenance.",
    icon: Layers,
    color: "from-emerald-500/20 to-emerald-600/5 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/50",
  },
  {
    number: 5,
    title: "Student Support & Progression",
    description: "Scholarships, mentoring, career placement, student grievances, and alumni engagement.",
    icon: Users,
    color: "from-amber-500/20 to-amber-600/5 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-900/50",
  },
  {
    number: 6,
    title: "Governance, Leadership & Management",
    description: "Institutional vision, faculty empowerment, financial management, strategies, and IQAC initiatives.",
    icon: FolderKanban,
    color: "from-rose-500/20 to-rose-600/5 text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-900/50",
  },
  {
    number: 7,
    title: "Institutional Values & Best Practices",
    description: "Environmental consciousness, gender equity, green campus initiatives, and institutional distinctiveness.",
    icon: CheckCircle2,
    color: "from-teal-500/20 to-teal-600/5 text-teal-600 dark:text-teal-400 border-teal-200 dark:border-teal-900/50",
  },
];

const iqacHighlights = [
  { title: "AQAR Reports", desc: "Annual Quality Assurance Reports compiled systematically for all academic years." },
  { title: "Meeting Minutes & ATRs", desc: "Official IQAC committee meeting proceedings and Action Taken Reports." },
  { title: "Stakeholder Feedback", desc: "Comprehensive feedback analysis from students, teachers, employers, and alumni." },
  { title: "Academic & Administrative Audits", desc: "Internal AAA audit reports and quality compliance documentation." },
];

const platformFeatures = [
  {
    icon: Zap,
    title: "Real-Time Cloud Synchronization",
    desc: "Live access to the official repository — updates are instantly available without site redeployments.",
  },
  {
    icon: FileSearch,
    title: "Instant Search & Filtering",
    desc: "Quickly locate specific documents, criteria files, and annexures by folder or file name across all sections.",
  },
  {
    icon: FileCheck,
    title: "In-App Document Viewer",
    desc: "Preview PDFs, reports, and evidence files directly in your browser without external software.",
  },
  {
    icon: Shield,
    title: "Peer-Team Ready & Secure",
    desc: "Read-only interface tailored for NAAC peer-team evaluation, institutional audits, and internal reviews.",
  },
];

export default function HomePage() {
  return (
    <div className="space-y-12 pb-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border/60 bg-gradient-to-b from-primary/5 via-background to-background py-12 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col items-center text-center">

            {/* Institution Badge with Logo */}
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-primary/20 bg-background/80 px-4 py-2 shadow-sm backdrop-blur">
              <Image
                src="/rvscet-logo.png"
                alt="RVS College Logo"
                width={36}
                height={36}
                className="size-9 object-contain"
                priority
              />
              <div className="text-left">
                <span className="block text-xs font-semibold uppercase tracking-wider text-primary">
                  {siteConfig.institution}
                </span>
                <span className="block text-[11px] text-muted-foreground font-serif italic">
                  {siteConfig.tagline}
                </span>
              </div>
            </div>

            {/* Main Headline */}
            <h1 className="max-w-4xl text-3xl font-extrabold tracking-tight sm:text-5xl md:text-6xl text-foreground">
              NAAC &amp; IQAC <span className="bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">Documentation Portal</span>
            </h1>

            {/* Subtitle */}
            <p className="mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
              Official institutional repository for NAAC Self-Study Reports (SSR),
              Internal Quality Assurance Cell (IQAC) documentation, criteria metrics, and accreditation evidence.
            </p>

            {/* CTA Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button size="lg" asChild className="gap-2 font-semibold shadow-md">
                <Link href="/naac">
                  Explore NAAC Criteria
                  <ChevronRight className="size-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="gap-2 font-semibold">
                <Link href="/iqac">
                  <FileCheck className="size-4 text-primary" />
                  IQAC Portal
                </Link>
              </Button>
              {/* --Hiding Search and Dashboard buttons--
              <Button size="lg" variant="ghost" asChild className="gap-2">
                <Link href="/search">
                  <Search className="size-4" />
                  Search Files
                </Link>
              </Button>
              <Button size="lg" variant="ghost" asChild className="gap-2">
                <Link href="/dashboard">
                  <LayoutDashboard className="size-4" />
                  Analytics
                </Link>
              </Button>*/}
            </div>

            {/* Quick Metrics Bar */}
            <div className="mt-12 grid w-full max-w-4xl grid-cols-2 gap-4 rounded-xl border border-border bg-card p-4 sm:grid-cols-4 shadow-sm">
              <div className="p-2">
                <p className="text-2xl font-bold text-primary">7 / 7</p>
                <p className="text-xs text-muted-foreground font-medium">NAAC Criteria Covered</p>
              </div>
              <div className="p-2">
                <p className="text-2xl font-bold text-primary">IQAC</p>
                <p className="text-xs text-muted-foreground font-medium">Quality Assurance Cell</p>
              </div>
              <div className="p-2">
                <p className="text-2xl font-bold text-primary">Live</p>
                <p className="text-xs text-muted-foreground font-medium">Cloud Repository Sync</p>
              </div>
              <div className="p-2">
                <p className="text-2xl font-bold text-primary">100%</p>
                <p className="text-xs text-muted-foreground font-medium">Read-Only &amp; Secure</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* NAAC Assessment Criteria Grid */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 rounded-md bg-primary/10 px-3 py-1 text-xs font-medium text-primary mb-2">
            <BookOpen className="size-3.5" />
            Accreditation Framework
          </div>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            NAAC Assessment &amp; Accreditation Criteria
          </h2>
          <p className="text-sm text-muted-foreground">
            Browse SSR documentation organized according to the seven core criteria of NAAC.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {naacCriteria.map((item) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.number}
                className="group relative flex flex-col justify-between overflow-hidden border border-border/80 transition-all hover:border-primary/50 hover:shadow-md"
              >
                <CardHeader className="p-5 pb-3">
                  <div className="flex items-center justify-between">
                    <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 font-bold text-primary">
                      C{item.number}
                    </span>
                    <Icon className="size-5 text-muted-foreground transition-colors group-hover:text-primary" />
                  </div>
                  <CardTitle className="mt-3 text-base font-semibold transition-colors group-hover:text-primary">
                    Criterion {item.number}: {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-5 pt-0">
                  <CardDescription className="text-xs leading-relaxed text-muted-foreground">
                    {item.description}
                  </CardDescription>
                  <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-primary">
                    <Link href="/naac" className="flex items-center gap-1 hover:underline">
                      Explore Documents <ChevronRight className="size-3" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* IQAC & Quality Assurance Section */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-sm">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-5">
              <div className="inline-flex items-center gap-1.5 rounded-md bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-600 dark:text-indigo-400">
                <FileCheck className="size-3.5" />
                Internal Quality Cell
              </div>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Internal Quality Assurance Cell (IQAC)
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Continuous quality enhancement is at the core of RVS College of Engineering &amp; Technology.
                Access meeting minutes, AQAR reports, feedback analyses, and internal academic audits.
              </p>
              <div className="pt-2">
                <Button asChild className="gap-2 font-semibold">
                  <Link href="/iqac">
                    Access IQAC Documentation
                    <ChevronRight className="size-4" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
              {iqacHighlights.map((item) => (
                <div key={item.title} className="rounded-xl border border-border/80 bg-background/60 p-4 transition-colors hover:border-primary/40">
                  <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                    <CheckCircle2 className="size-4 text-primary shrink-0" />
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground leading-normal">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Platform Pillars / Features */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 text-center sm:text-left">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Portal Features &amp; Architecture
          </h2>
          <p className="text-sm text-muted-foreground">
            Designed for institutional transparency, fast retrieval, and effortless accreditation audits.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {platformFeatures.map((feat) => {
            const Icon = feat.icon;
            return (
              <Card key={feat.title} className="border border-border/70 p-5">
                <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-3 text-sm font-semibold">{feat.title}</h3>
                <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{feat.desc}</p>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Institutional Banner */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-6 rounded-2xl bg-gradient-to-r from-primary/15 via-primary/5 to-background border border-primary/20 p-6 sm:p-10 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-4">
            <Image
              src="/rvscet-logo.png"
              alt="RVS College Logo"
              width={56}
              height={56}
              className="size-14 object-contain"
            />
            <div>
              <h3 className="text-lg font-bold text-foreground">
                RVS College of Engineering &amp; Technology
              </h3>
              <p className="text-xs text-muted-foreground">
                Affiliated to JUT Ranchi &amp; Approved by AICTE, New Delhi &middot; NAAC Accredited Institution
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" asChild>
              <Link href="/iqac">Browse IQAC Records</Link>
            </Button>
            <Button asChild>
              <Link href="/naac">Browse NAAC Records</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
