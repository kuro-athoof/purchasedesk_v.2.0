import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, PageShell } from "@/components/page-shell";
import { Card, CardContent } from "@/components/ui/card";
import { countries, currency, trips } from "@/lib/mock-data";
import { ArrowLeft, Plus, CalendarDays, User, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/status-badge";

export const Route = createFileRoute("/purchase-plans/$country/")({
  head: () => ({ meta: [{ title: "Country trips · PurchaseDesk" }] }),
  component: CountryTrips,
});

function CountryTrips() {
  const { country } = Route.useParams();
  const c = countries.find((x) => x.code === country);
  const list = trips.filter((t) => t.countryCode === country);
  if (!c) {
    return (
      <PageShell>
        <p>Country not found.</p>
      </PageShell>
    );
  }
  return (
    <PageShell>
      <PageHeader
        title={`${c.flag}  ${c.name} · Trips`}
        description={`${list.length} trips for FY 2026`}
        back={
          <Link to="/purchase-plans" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary">
            <ArrowLeft className="h-4 w-4" /> Back to Countries
          </Link>
        }
        actions={<Button size="sm" className="gap-2"><Plus className="h-4 w-4" /> New trip</Button>}
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {list.map((t) => {
          const ratio = t.actual ? Math.round((t.actual / t.budget) * 100) : 0;
          return (
            <Link key={t.id} to="/purchase-plans/$country/$tripId" params={{ country, tripId: t.id }} className="group">
              <Card className="shadow-soft transition hover:-translate-y-0.5 hover:shadow-card">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="font-mono text-[10px]">#{t.tripNumber}</Badge>
                        <StatusBadge status={t.status} />
                      </div>
                      <div className="mt-2 text-base font-semibold text-foreground">{t.name}</div>
                      <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                        <span className="inline-flex items-center gap-1"><CalendarDays className="h-3.5 w-3.5" />{t.startDate} → {t.endDate}</span>
                        <span className="inline-flex items-center gap-1"><User className="h-3.5 w-3.5" />{t.manager}</span>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-primary" />
                  </div>

                  <div className="mt-5 grid grid-cols-3 gap-3 text-sm">
                    <div>
                      <div className="text-xs text-muted-foreground">Budget</div>
                      <div className="font-medium tabular-nums">{currency(t.budget)}</div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">Actual</div>
                      <div className="font-medium tabular-nums">{t.actual ? currency(t.actual) : "—"}</div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">Lists</div>
                      <div className="font-medium tabular-nums">{t.purchaseLists.length}</div>
                    </div>
                  </div>

                  <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                    <div className="h-full bg-primary" style={{ width: `${Math.min(ratio, 100)}%` }} />
                  </div>
                  <div className="mt-1.5 text-right text-[11px] text-muted-foreground">{ratio}% of budget</div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </PageShell>
  );
}
