import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, PageShell } from "@/components/page-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/settings/discipline-rules")({
  head: () => ({ meta: [{ title: "Discipline Rules · PurchaseDesk" }] }),
  component: DisciplineRules,
});

const rules = [
  { id: "r1", label: "Variance tolerance", value: "5%", on: true, hint: "Allowed overage before flagging" },
  { id: "r2", label: "Category ratio drift", value: "10%", on: true, hint: "Max deviation from recommended ratio" },
  { id: "r3", label: "Late ETA threshold", value: "3 days", on: true, hint: "Days late before marking 'Late ETA'" },
  { id: "r4", label: "Mandatory office review above", value: "$200,000", on: true, hint: "Trip budgets above this need review" },
  { id: "r5", label: "Auto-flag duplicate suppliers", value: "—", on: false, hint: "Warn when supplier used twice in one trip" },
];

function DisciplineRules() {
  return (
    <PageShell>
      <PageHeader title="Discipline Rules" description="Governance rules used to compute discipline scores and surface neutral flags." />
      <div className="grid grid-cols-1 gap-4">
        {rules.map((r) => (
          <Card key={r.id} className="shadow-soft">
            <CardHeader className="flex flex-row items-start justify-between gap-3 pb-3">
              <div>
                <CardTitle className="text-base">{r.label}</CardTitle>
                <p className="mt-0.5 text-xs text-muted-foreground">{r.hint}</p>
              </div>
              <Switch defaultChecked={r.on} />
            </CardHeader>
            <CardContent className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <Label className="text-xs">Threshold</Label>
                <Input defaultValue={r.value} className="mt-1.5" />
              </div>
              <div>
                <Label className="text-xs">Severity</Label>
                <Input defaultValue="Watch" className="mt-1.5" />
              </div>
            </CardContent>
          </Card>
        ))}
        <div className="flex justify-end"><Button>Save rules</Button></div>
      </div>
    </PageShell>
  );
}
