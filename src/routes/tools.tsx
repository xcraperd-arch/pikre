import { createFileRoute } from "@tanstack/react-router";
import { fallback, zodValidator } from "@tanstack/zod-adapter";
import { CalendarDays, Check, ChevronRight, Copy, Search, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/PageShell";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { EVERYDAY_CATEGORIES, EVERYDAY_TOOLS, runEverydayTool } from "@/lib/everyday-tools";

const toolsSearchSchema = z.object({
  q: fallback(z.string(), "").default(""),
  category: fallback(z.string(), "Dates & time").default("Dates & time"),
});

export const Route = createFileRoute("/tools")({
  validateSearch: zodValidator(toolsSearchSchema),
  component: ToolsPage,
  head: () => ({
    meta: [
      { title: "Simple everyday tools · PIKR AI" },
      { name: "description", content: "Try 50 simple, free helpers for dates, messages, planning, shopping, and digital life. They run right in your browser." },
      { property: "og:title", content: "Simple everyday tools · PIKR AI" },
      { property: "og:description", content: "50 useful everyday helpers, with quick date and time tools." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

const descriptions: Record<string, string> = {
  "days-between": "Dates: YYYY-MM-DD, YYYY-MM-DD",
  "add-days": "Date, number of days",
  "subtract-days": "Date, number of days",
  workdays: "Start date, end date (YYYY-MM-DD)",
  duration: "Start time, end time (24-hour clock)",
  "out-of-office": "First away day, return day (YYYY-MM-DD)",
  tip: "Bill, tip percent, number of people",
  "split-bill": "Total, number of people",
  discount: "Original price, percent off",
  "add-tax": "Price, tax percent",
  "unit-price": "Price 1, quantity 1, price 2, quantity 2",
  "savings-goal": "Goal amount, already saved, number of months",
  "price-drop": "Earlier price, current price",
  "time-zone": "Local date/time, source zone, destination zone",
  "calendar-invite": "Event name, date and time",
};

function ToolsPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [copied, setCopied] = useState(false);

  const query = search.q;
  const activeCategory = EVERYDAY_CATEGORIES.includes(search.category as (typeof EVERYDAY_CATEGORIES)[number])
    ? search.category
    : "Dates & time";
  const visibleTools = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    return EVERYDAY_TOOLS.filter((tool) => {
      const inCategory = activeCategory === "All tools" || tool.category === activeCategory;
      const matchesSearch = !normalized || `${tool.title} ${tool.description} ${tool.category}`.toLocaleLowerCase().includes(normalized);
      return inCategory && matchesSearch;
    });
  }, [activeCategory, query]);

  const changeSearch = (next: { q?: string; category?: string }) => {
    void navigate({ search: { q: next.q ?? query, category: next.category ?? activeCategory } });
  };

  const chooseTool = (toolId: string) => {
    const tool = EVERYDAY_TOOLS.find((item) => item.id === toolId);
    if (!tool) return;
    setSelectedId(tool.id);
    setInput(tool.example);
    setCopied(false);
    try { setResult(runEverydayTool(tool.id, tool.example)); }
    catch (error) { setResult(error instanceof Error ? error.message : "Please check the example and try again."); }
  };

  const runSelected = () => {
    if (!selectedId) return;
    try { setResult(runEverydayTool(selectedId, input)); }
    catch (error) { setResult(error instanceof Error ? error.message : "Please check what you entered and try again."); }
    setCopied(false);
  };

  const copyResult = async () => {
    if (!result || typeof navigator === "undefined" || !navigator.clipboard) return;
    await navigator.clipboard.writeText(result);
    setCopied(true);
  };

  const selectedTool = EVERYDAY_TOOLS.find((tool) => tool.id === selectedId);

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 w-full max-w-7xl items-center gap-2 px-5 sm:px-6">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-sm font-bold text-primary-foreground">P</div>
          <span className="text-sm font-semibold tracking-tight">PIKR</span>
          <ChevronRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
          <span className="text-sm text-muted-foreground">Everyday tools</span>
        </div>
      </header>
      <main className="mx-auto w-full max-w-7xl px-5 py-9 sm:px-6 sm:py-12">
        <div className="mx-auto max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-3 py-1.5 text-xs font-medium text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            Free, simple, and right in your browser
          </div>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">Little helpers for everyday life.</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
            Pick a tool, change the example if you like, and get an answer. No account needed. Your entries stay on this page.
          </p>

          <div className="relative mt-7 max-w-2xl">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input
              aria-label="Search everyday tools"
              placeholder="What would you like help with? Try “birthday” or “split a bill”"
              className="h-12 pl-10"
              value={query}
              onChange={(event) => changeSearch({ q: event.target.value })}
            />
          </div>

          <div className="mt-5 flex gap-2 overflow-x-auto pb-2" aria-label="Tool categories">
            {EVERYDAY_CATEGORIES.map((category) => (
              <Button
                key={category}
                type="button"
                size="sm"
                variant={activeCategory === category ? "default" : "outline"}
                className="shrink-0 rounded-full px-4"
                onClick={() => changeSearch({ category })}
              >
                {category === "Dates & time" && <CalendarDays className="h-4 w-4" aria-hidden="true" />}
                {category}
              </Button>
            ))}
          </div>

          {selectedTool && (
            <Card className="mt-6 border-primary/30 bg-primary/[0.025]" aria-live="polite">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-primary">Ready to use</p>
                  <h2 className="mt-1 text-xl font-semibold">{selectedTool.title}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{selectedTool.description}</p>
                </div>
                <Button variant="ghost" size="sm" onClick={() => { setSelectedId(null); setResult(""); }}>
                  Close
                </Button>
              </div>
              <label htmlFor="everyday-tool-input" className="mt-5 block text-sm font-medium">Your details</label>
              <p className="mt-1 text-xs text-muted-foreground">Example: {descriptions[selectedTool.id] ?? selectedTool.example}</p>
              <Textarea
                id="everyday-tool-input"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                rows={selectedTool.category === "Writing & messages" ? 3 : 2}
                className="mt-2 bg-background"
              />
              <div className="mt-3 flex flex-wrap gap-2">
                <Button type="button" onClick={runSelected}>Get my answer</Button>
                <Button type="button" variant="outline" onClick={() => { setInput(selectedTool.example); setCopied(false); try { setResult(runEverydayTool(selectedTool.id, selectedTool.example)); } catch (error) { setResult(error instanceof Error ? error.message : "Please try again."); } }}>
                  Use example
                </Button>
              </div>
              {result && (
                <div className="mt-4 rounded-lg border border-border bg-background p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-medium">Your result</p>
                    <Button type="button" size="sm" variant="outline" onClick={() => void copyResult()}>
                      {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                      {copied ? "Copied" : "Copy"}
                    </Button>
                  </div>
                  <pre className="mt-3 whitespace-pre-wrap break-words font-sans text-sm leading-6">{result}</pre>
                </div>
              )}
            </Card>
          )}

          <div className="mt-8 flex items-end justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold">{query ? "Matching tools" : activeCategory}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{visibleTools.length} quick helpers · tap one to try it</p>
            </div>
            {query && <Button variant="ghost" size="sm" onClick={() => changeSearch({ q: "" })}>Clear search</Button>}
          </div>

          {visibleTools.length > 0 ? (
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {visibleTools.map((tool) => (
                <Card key={tool.id} className="flex min-h-36 flex-col justify-between p-4 transition-colors hover:border-primary/40">
                  <div>
                    <p className="font-medium">{tool.title}</p>
                    <p className="mt-1.5 text-sm leading-5 text-muted-foreground">{tool.description}</p>
                  </div>
                  <Button type="button" variant="ghost" size="sm" className="mt-3 w-fit px-2" onClick={() => chooseTool(tool.id)}>
                    Try an example <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="mt-4 p-8 text-center">
              <p className="font-medium">No tools found</p>
              <p className="mt-1 text-sm text-muted-foreground">Try a shorter search, like “date”, “message”, or “price”.</p>
            </Card>
          )}

          <p className="mt-8 text-xs leading-5 text-muted-foreground">
            Money estimates use USD and do not include local fees unless entered. Date and time results use your device settings where noted. Generated writing is a starting point—please review it before sending.
          </p>
        </div>
      </main>
    </div>
  );
}