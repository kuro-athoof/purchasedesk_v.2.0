import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, PageShell } from "@/components/page-shell";
import { Card, CardContent } from "@/components/ui/card";
import { FileBarChart, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/reports")({
  head: () => ({ meta: [{ title: "Reports · PurchaseDesk" }] }),
  component: Reports,
});

const reports = [
  { title: "Yearly Procurement Summary", desc: "Country and category roll-up for the fiscal year." },
  { title: "Discipline Performance Report", desc: "Manager discipline scores and trend." },
  { title: "Supplier Spend Report", desc: "Spend per supplier with category breakdown." },
  { title: "Trip Timing Report", desc: "On-time vs late arrival by trip." },
  { title: "Variance Report", desc: "Planned vs actual variance per country." },
  { title: "Landed Cost Report", desc: "Effective landed cost with COF applied." },
];

function Reports() {
  return (
    <PageShell>
      <PageHeader title="Reports" description="Pre-built procurement reports — export ready." />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {reports.map((r) => (
          <Card key={r.title} className="shadow-soft">
            <CardContent className="p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <FileBarChart className="h-5 w-5" />
              </div>
              <div className="mt-3 text-base font-semibold">{r.title}</div>
              <p className="mt-1 text-xs text-muted-foreground">{r.desc}</p>
              <Button variant="outline" size="sm" className="mt-4 gap-1.5"><Download className="h-3.5 w-3.5" /> Export PDF</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}
