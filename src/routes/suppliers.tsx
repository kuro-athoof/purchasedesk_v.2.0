import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, PageShell } from "@/components/page-shell";
import { Card, CardContent } from "@/components/ui/card";
import { suppliers, currency } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/suppliers")({
  head: () => ({ meta: [{ title: "Suppliers · PurchaseDesk" }] }),
  component: Suppliers,
});

function Suppliers() {
  return (
    <PageShell>
      <PageHeader
        title="Suppliers"
        description="Directory of suppliers with categories and spend history."
        actions={<Button size="sm" className="gap-2"><Plus className="h-4 w-4" /> Add supplier</Button>}
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {suppliers.map((s) => (
          <Card key={s.id} className="shadow-soft">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-base font-semibold text-foreground">{s.name}</div>
                  <div className="mt-0.5 text-xs text-muted-foreground">{s.country} · {s.contact}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-muted-foreground">Total spend</div>
                  <div className="font-semibold tabular-nums">{currency(s.totalSpend)}</div>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {s.categories.map((c) => <Badge key={c} variant="secondary">{c}</Badge>)}
              </div>
              <p className="mt-3 text-xs text-muted-foreground">{s.notes}</p>
              <div className="mt-3 text-[11px] text-muted-foreground">Last purchase · {s.lastPurchase}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}
