import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, PageShell } from "@/components/page-shell";
import { Card, CardContent } from "@/components/ui/card";
import { calendarEvents } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, Plus, CalendarPlus, CheckCircle2, AlertTriangle, Eye } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/calendar")({
  head: () => ({ meta: [{ title: "Trip Calendar · PurchaseDesk" }] }),
  component: CalendarView,
});

const LANES = ["Academic", "Religious", "Retail", "Trip"] as const;
const LANE_LABEL: Record<(typeof LANES)[number], string> = {
  Academic: "Academic",
  Religious: "Religious / Holiday",
  Retail: "Retail Seasons",
  Trip: "Purchase Trips",
};
const LANE_COLOR: Record<(typeof LANES)[number], string> = {
  Academic: "bg-info/20 border-info/40 text-info",
  Religious: "bg-chart-4/20 border-chart-4/40 text-foreground",
  Retail: "bg-warning/20 border-warning/40 text-warning-foreground",
  Trip: "bg-primary/20 border-primary/50 text-foreground",
};

const YEAR = 2026;
const DAY_WIDTH = 8;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function dayOfYear(dateStr: string) {
  const d = new Date(dateStr);
  const start = new Date(YEAR, 0, 1);
  return Math.floor((d.getTime() - start.getTime()) / 86_400_000);
}
function monthOffset(m: number) {
  return dayOfYear(`${YEAR}-${String(m + 1).padStart(2, "0")}-01`) * DAY_WIDTH;
}

function CalendarView() {
  const totalDays = 365;

  return (
    <PageShell>
      <PageHeader
        title="Purchase Trip Calendar"
        description="Strategic trip timing against academic, religious and retail seasons. Timing-only view."
        actions={
          <>
            <Select defaultValue="2026">
              <SelectTrigger className="w-[110px]"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="2025">2025</SelectItem>
                <SelectItem value="2026">2026</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="all">
              <SelectTrigger className="w-[140px]"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All countries</SelectItem>
                <SelectItem value="Dubai">Dubai</SelectItem>
                <SelectItem value="Thailand">Thailand</SelectItem>
                <SelectItem value="India">India</SelectItem>
                <SelectItem value="China">China</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm" className="gap-1.5"><Upload className="h-4 w-4" /> Academic calendar</Button>
            <Button variant="outline" size="sm" className="gap-1.5"><Plus className="h-4 w-4" /> Add event</Button>
            <Button size="sm" className="gap-1.5"><CalendarPlus className="h-4 w-4" /> Add trip</Button>
          </>
        }
      />

      <Card className="shadow-soft">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <div className="relative" style={{ width: totalDays * DAY_WIDTH + 160 }}>
              {/* Month header */}
              <div className="sticky top-0 z-10 flex border-b border-border bg-card">
                <div className="w-[160px] shrink-0 border-r border-border px-3 py-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Lane
                </div>
                <div className="relative h-10 flex-1">
                  {MONTHS.map((m, i) => (
                    <div
                      key={m}
                      className="absolute top-0 flex h-full items-center border-l border-border px-2 text-xs font-medium text-muted-foreground"
                      style={{ left: monthOffset(i) }}
                    >
                      {m}
                    </div>
                  ))}
                </div>
              </div>

              {/* Day ticks */}
              <div className="flex border-b border-border bg-muted/20">
                <div className="w-[160px] shrink-0 border-r border-border" />
                <div className="relative h-5 flex-1">
                  {Array.from({ length: totalDays }).map((_, i) => (
                    <div
                      key={i}
                      className={cn(
                        "absolute top-0 h-full",
                        i % 7 === 0 ? "border-l border-border" : "border-l border-border/30",
                      )}
                      style={{ left: i * DAY_WIDTH, width: DAY_WIDTH }}
                    />
                  ))}
                </div>
              </div>

              {/* Lanes */}
              {LANES.map((lane) => {
                const items = calendarEvents.filter((e) => e.lane === lane);
                return (
                  <div key={lane} className="flex border-b border-border">
                    <div className="w-[160px] shrink-0 border-r border-border bg-muted/20 px-3 py-4 text-sm font-medium text-foreground">
                      {LANE_LABEL[lane]}
                    </div>
                    <div className="relative h-[72px] flex-1">
                      {items.map((ev) => {
                        const start = dayOfYear(ev.start);
                        const end = dayOfYear(ev.end);
                        const width = Math.max((end - start + 1) * DAY_WIDTH, 60);
                        const left = start * DAY_WIDTH;
                        const status = ev.status;
                        const chip =
                          status === "Aligned" ? { c: "bg-success/15 text-success border-success/40", i: <CheckCircle2 className="h-3 w-3" /> } :
                          status === "Late ETA" ? { c: "bg-destructive/15 text-destructive border-destructive/40", i: <AlertTriangle className="h-3 w-3" /> } :
                          status === "Watch" ? { c: "bg-warning/15 text-warning-foreground border-warning/40", i: <Eye className="h-3 w-3" /> } : null;
                        return (
                          <div
                            key={ev.id}
                            className={cn("absolute top-3 h-12 rounded-md border px-2.5 py-1 text-[11px] font-medium leading-tight shadow-soft", LANE_COLOR[lane])}
                            style={{ left, width }}
                            title={`${ev.title} · ${ev.start} → ${ev.end}`}
                          >
                            <div className="truncate">{ev.title}</div>
                            {chip && (
                              <Badge variant="outline" className={cn("mt-1 h-4 gap-1 px-1 text-[10px]", chip.c)}>
                                {chip.i}{ev.status}
                              </Badge>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      <p className="mt-3 text-xs text-muted-foreground">
        Timing alignment view. Status chips are neutral and intended to make timing risks visible, not to assign blame.
      </p>
    </PageShell>
  );
}
