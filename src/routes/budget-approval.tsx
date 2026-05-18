import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader, PageShell } from "@/components/page-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { trips, currency } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { StatusBadge } from "@/components/status-badge";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { CheckCircle2, ExternalLink, AlertCircle } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/budget-approval")({
  head: () => ({ meta: [{ title: "Budget & Approval · PurchaseDesk" }] }),
  component: BudgetApproval,
});

const queue = trips.filter((t) => ["Pending Review", "Under Review", "Revision Requested", "Draft"].includes(t.status));

function BudgetApproval() {
  const [selectedId, setSelectedId] = useState(queue[0]?.id ?? "");
  const selected = trips.find((t) => t.id === selectedId);

  return (
    <PageShell>
      <PageHeader title="Budget & Approval" description="Office review queue. Adjust suggested budgets and guide managers toward alignment." />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[360px_1fr]">
        <Card className="shadow-soft">
          <CardHeader className="pb-3"><CardTitle className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Approval queue</CardTitle></CardHeader>
          <CardContent className="space-y-2 p-3">
            {queue.map((t) => (
              <button
                key={t.id}
                onClick={() => setSelectedId(t.id)}
                className={cn(
                  "w-full rounded-lg border p-3 text-left transition",
                  selectedId === t.id ? "border-primary bg-accent shadow-soft" : "border-border bg-card hover:bg-muted/40",
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="text-sm font-medium text-foreground">{t.name}</div>
                  <StatusBadge status={t.status} />
                </div>
                <div className="mt-1 text-xs text-muted-foreground">{t.country} · {t.manager}</div>
                <div className="mt-2 flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Requested</span>
                  <span className="font-medium tabular-nums">{currency(t.budget)}</span>
                </div>
                <div className="mt-0.5 text-[11px] text-muted-foreground">Submitted {t.updatedAt}</div>
              </button>
            ))}
          </CardContent>
        </Card>

        {selected && <RequestSummary key={selected.id} />}
      </div>
    </PageShell>
  );

  function RequestSummary() {
    const t = selected!;
    const [suggested, setSuggested] = useState(t.officeSuggestedBudget ?? t.budget);
    const [status, setStatus] = useState(t.status);
    const [notes, setNotes] = useState(t.officeNotes ?? "");

    const categoryReview = [
      { category: "Fabrics", requested: 92_000, suggested: 88_000, note: "Allocation guideline" },
      { category: "Wedding Lace", requested: 64_000, suggested: 64_000, note: "Within range" },
      { category: "Perfumes", requested: 48_000, suggested: 42_000, note: "Recommended adjustment" },
      { category: "Cosmetics", requested: 36_000, suggested: 30_000, note: "Category performance review" },
      { category: "Accessories", requested: 40_000, suggested: 40_000, note: "Within range" },
    ];

    return (
      <Card className="shadow-soft">
        <CardHeader className="flex flex-row items-start justify-between gap-2">
          <div>
            <CardTitle className="text-lg">{t.name}</CardTitle>
            <div className="mt-1 text-xs text-muted-foreground">{t.country} · {t.manager} · Submitted {t.updatedAt}</div>
          </div>
          <Button variant="outline" size="sm" className="gap-1.5">
            <ExternalLink className="h-3.5 w-3.5" /> Open purchase lists
          </Button>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-border bg-muted/30 p-4">
              <div className="text-xs uppercase tracking-wide text-muted-foreground">Requested budget</div>
              <div className="mt-1 text-xl font-semibold tabular-nums">{currency(t.budget)}</div>
            </div>
            <div className="rounded-lg border border-primary/30 bg-accent p-4">
              <Label className="text-xs uppercase tracking-wide text-accent-foreground">Office suggested budget</Label>
              <Input
                type="number"
                value={suggested}
                onChange={(e) => setSuggested(Number(e.target.value))}
                className="mt-1.5 border-primary/30 bg-card text-lg font-semibold tabular-nums"
              />
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <Label className="text-xs uppercase tracking-wide text-muted-foreground">Status</Label>
              <Select value={status} onValueChange={(v) => setStatus(v as typeof status)}>
                <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {["Draft", "Pending Review", "Under Review", "Revision Requested", "Approved", "Rejected"].map((s) => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <h3 className="text-sm font-semibold">Category budget review</h3>
              <span className="text-xs text-muted-foreground">Neutral guidance — no personal attribution</span>
            </div>
            <div className="overflow-hidden rounded-lg border border-border">
              <Table>
                <TableHeader className="bg-muted/40">
                  <TableRow>
                    <TableHead>Category</TableHead>
                    <TableHead className="text-right">Requested</TableHead>
                    <TableHead className="text-right">Suggested</TableHead>
                    <TableHead>Indicator</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {categoryReview.map((r) => {
                    const adj = r.suggested !== r.requested;
                    return (
                      <TableRow key={r.category}>
                        <TableCell className="font-medium">{r.category}</TableCell>
                        <TableCell className="text-right tabular-nums">{currency(r.requested)}</TableCell>
                        <TableCell className="text-right tabular-nums">{currency(r.suggested)}</TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={cn(
                              "gap-1",
                              adj ? "border-warning/40 bg-warning/10 text-warning-foreground" : "border-success/40 bg-success/10 text-success",
                            )}
                          >
                            {adj ? <AlertCircle className="h-3 w-3" /> : <CheckCircle2 className="h-3 w-3" />}
                            {r.note}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </div>

          <div>
            <Label htmlFor="office-notes" className="text-sm font-semibold">Office notes</Label>
            <Textarea
              id="office-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Use neutral language: recommended adjustment, requires review, allocation guideline."
              className="mt-1.5 min-h-[90px]"
            />
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold">Approval timeline</h3>
            <ol className="space-y-3 border-l border-border pl-4">
              {[
                { d: t.createdAt, ev: "Trip drafted by manager" },
                { d: t.updatedAt, ev: "Submitted for office review" },
                { d: "—", ev: "Office suggested budget recorded" },
                { d: "—", ev: "Awaiting final approval" },
              ].map((s, i) => (
                <li key={i} className="relative pl-3 text-sm">
                  <span className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full bg-primary/70 ring-4 ring-background" />
                  <div className="text-foreground">{s.ev}</div>
                  <div className="text-xs text-muted-foreground">{s.d}</div>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex flex-wrap justify-end gap-2 border-t border-border pt-4">
            <Button variant="outline" onClick={() => toast.message("Revision requested", { description: "Manager will receive guidance." })}>Request revision</Button>
            <Button variant="outline" onClick={() => toast.success("Suggested budget saved")}>Save suggestion</Button>
            <Button onClick={() => toast.success("Trip approved", { description: `${t.name} approved at ${currency(suggested)}` })}>
              Approve
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }
}
