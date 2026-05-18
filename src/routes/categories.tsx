import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, PageShell } from "@/components/page-shell";
import { Card, CardContent } from "@/components/ui/card";
import { categories } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/categories")({
  head: () => ({ meta: [{ title: "Categories · PurchaseDesk" }] }),
  component: Categories,
});

const RISK: Record<string, string> = {
  Low: "bg-success/15 text-success border-success/30",
  Medium: "bg-warning/15 text-warning-foreground border-warning/30",
  High: "bg-destructive/15 text-destructive border-destructive/30",
};

function Categories() {
  return (
    <PageShell>
      <PageHeader
        title="Categories"
        description="Manage purchase categories with recommended budget ratios."
        actions={<Button size="sm" className="gap-2"><Plus className="h-4 w-4" /> Add category</Button>}
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => (
          <Card key={c.id} className="shadow-soft">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div className="text-base font-semibold text-foreground">{c.name}</div>
                <Badge variant="outline" className={cn(RISK[c.riskLevel])}>{c.riskLevel} risk</Badge>
              </div>
              <div className="mt-4 flex items-end gap-2">
                <div className="text-3xl font-semibold tabular-nums text-primary">{c.recommendedRatio}%</div>
                <div className="pb-1 text-xs text-muted-foreground">recommended ratio</div>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-muted">
                <div className="h-full bg-primary" style={{ width: `${c.recommendedRatio * 2.5}%` }} />
              </div>
              {c.notes && <p className="mt-3 text-xs text-muted-foreground">{c.notes}</p>}
            </CardContent>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}
