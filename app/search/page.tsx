import { Search as SearchIcon } from "lucide-react";
import { SearchResults } from "@/components/explorer/search-results";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { H1, Lead, Muted } from "@/components/ui/typography";
import { searchDrive } from "@/services/google-drive";

export const metadata = { title: "Search" };

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>;
}

/**
 * A plain GET <form> — no client JS, no TanStack Query — submits to
 * `/search?q=...`. Next.js re-renders this Server Component with the
 * new searchParams, which runs searchDrive() and renders results. The
 * URL itself is the query state, which also makes a search
 * shareable/bookmarkable as a link.
 *
 * See services/google-drive.ts's searchDrive() doc comment: this
 * matches folder/file NAMES, not file contents (Drive's `fullText`
 * search) — a deliberate scope limit given the current Apps Script
 * backend.
 */
export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q = "" } = await searchParams;
  const query = q.trim();
  const results = query ? await searchDrive(query) : null;

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-6 sm:p-8">
      <div className="space-y-2">
        <H1>Search</H1>
        <Lead>Find folders and files across NAAC and IQAC documentation.</Lead>
      </div>

      <form action="/search" method="GET" className="flex gap-2">
        <div className="relative flex-1">
          <SearchIcon
            className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            name="q"
            defaultValue={query}
            aria-label="Search folders and files"
            placeholder="Search by folder or file name…"
            className="pl-9"
          />
        </div>
        <Button type="submit">Search</Button>
      </form>

      {results ? (
        <SearchResults query={query} results={results} />
      ) : (
        <Muted>
          Type a name and press Search — this looks across folder and file
          names under NAAC and IQAC, not file contents.
        </Muted>
      )}
    </div>
  );
}
