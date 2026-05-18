import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, PageShell } from "@/components/page-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { currentRates, rateHistory } from "@/lib/mock-data";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { History } from "lucide-react";

export const Route = createFileRoute("/settings/country-rates")({
  head: () => ({ meta: [{ title: "Country Rates · PurchaseDesk" }] }),
  component: () => <RatesPage title="Country Rates" description="Currency conversion rates per country. Every change is recorded." />,
});

export function RatesPage({ title, description }: { title: string; description: string }) {
  return (
    <PageShell>
      <PageHeader title={title} description={description} />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1.2fr]">
        <Card className="shadow-soft">
          <CardHeader><CardTitle className="text-base">Current rates</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {Object.entries(currentRates).map(([k, v]) => (
              <div key={k} className="grid grid-cols-2 items-center gap-3">
                <Label className="text-sm">{k.replace("_", "/")}</Label>
                <Input defaultValue={v as number} type="number" step="0.01" />
              </div>
            ))}
            <div>
              <Label className="text-sm">Effective from</Label>
              <Input type="date" defaultValue="2026-01-15" className="mt-1.5" />
            </div>
            <div>
              <Label className="text-sm">Update reason</Label>
              <Input placeholder="Quarterly central bank revision" className="mt-1.5" />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline">Cancel</Button>
              <Button>Save with history</Button>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base"><History className="h-4 w-4" /> Change history</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-muted/40">
                <TableRow>
                  <TableHead>Field</TableHead>
                  <TableHead>Old</TableHead>
                  <TableHead>New</TableHead>
                  <TableHead>Updated by</TableHead>
                  <TableHead>Effective</TableHead>
                  <TableHead>Reason</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rateHistory.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell className="font-medium">{r.field}</TableCell>
                    <TableCell className="tabular-nums">{r.oldValue}</TableCell>
                    <TableCell className="tabular-nums">{r.newValue}</TableCell>
                    <TableCell className="text-muted-foreground">{r.updatedBy}</TableCell>
                    <TableCell>{r.effectiveFrom}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{r.reason}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </PageShell>
  );
}
