import { FolderTree, ShieldCheck, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { H1, Lead, P } from "@/components/ui/typography";

export const metadata = { title: "About" };

const points = [
  {
    icon: FolderTree,
    title: "Cloud Repository is the source of truth",
    body: "Nothing is stored statically on this site. Every folder and file shown here is read live from the institution's shared cloud document store — add, rename, or remove something in the repository and it is reflected here automatically.",
  },
  {
    icon: ShieldCheck,
    title: "Read-only, no login required",
    body: "The underlying document repositories are configured with viewer permissions. This portal only ever reads files; it never writes back, and reviewers or visitors don't need an account.",
  },
  {
    icon: Zap,
    title: "Built for the assessment cycle",
    body: "Organized around NAAC's assessment criteria and IQAC's ongoing quality-assurance documentation, so peer reviewers and staff can find what they need instantly without digging through complex folder structures.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8 p-6 sm:p-8">
      <div className="space-y-2">
        <H1>About this portal</H1>
        <Lead>
          A live, browsable interface over the institution&apos;s NAAC
          documentation.
        </Lead>
      </div>

      <P>
        The NAAC Documentation Portal exists to make the institution&apos;s
        accreditation records easy to browse and share — without ever
        duplicating or storing a copy of them.
      </P>

      <div className="grid gap-4 sm:grid-cols-3">
        {points.map(({ icon: Icon, title, body }) => (
          <Card key={title}>
            <CardHeader>
              <Icon className="mb-2 size-5 text-primary" />
              <CardTitle className="text-base">{title}</CardTitle>
            </CardHeader>
            <CardContent>
              <P className="text-muted-foreground">{body}</P>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
