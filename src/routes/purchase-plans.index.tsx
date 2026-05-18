import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, PageShell } from "@/components/page-shell";
import { Card, CardContent } from "@/components/ui/card";
import { countries, currency, trips } from "@/lib/mock-data";
import { ArrowRight, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/purchase-plans/")({
  head: () => ({ meta: [{ title: "Purchase Plans · PurchaseDesk" }] }),
  component: CountriesView,
});

function CountriesView() {
  return (
    <PageShell>
      <PageHeader
        title="Purchase Plans"
        description="Countries → Trips → Trip detail. Each country contains its own trips."
        actions={
          <Button size="sm" className="gap-2"><Plus className="h-4 w-4" /> New country</Button>
        }
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {countries.map((c) => {
          const ratio = Math.round((c.totalActual / c.totalBudget) * 100);
          const tripsHere = trips.filter((t) => t.countryCode === c.code).length;
          return (
            <Link
              key={c.code}
              to="/purchase-plans/$country"
              params={{ country: c.code }}
              className="group"
            >
              <Card className="shadow-soft transition hover:-translate-y-0.5 hover:shadow-card">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted text-2xl">{c.flag}</div>
                      <div>
                        <div className="text-base font-semibold text-foreground">{c.name}</div>
                        <div className="text-xs text-muted-foreground">{c.code} · {tripsHere} trips</div>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-primary" />
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <div className="text-xs text-muted-foreground">Budget</div>
                      <div className="font-medium tabular-nums">{currency(c.totalBudget)}</div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">Actual</div>
                      <div className="font-medium tabular-nums">{currency(c.totalActual)}</div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <Badge variant="secondary" className="bg-accent text-accent-foreground">{ratio}% budget ratio</Badge>
                    <span className="text-xs text-muted-foreground">FY 2026</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </PageShell>
  );
}
