import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, PageShell } from "@/components/page-shell";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { invoices, currency } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Plus, Paperclip } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/invoices")({
  head: () => ({ meta: [{ title: "Invoices · PurchaseDesk" }] }),
  component: Invoices,
});

function Invoices() {
  return (
    <PageShell>
      <PageHeader
        title="Invoices"
        description="Invoice entries linked to trips and suppliers with landed cost calculation."
        actions={<Button size="sm" className="gap-2"><Plus className="h-4 w-4" /> New invoice</Button>}
      />
      <Card className="shadow-soft">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/40">
              <TableRow>
                <TableHead>Invoice #</TableHead>
                <TableHead>Country</TableHead>
                <TableHead>Trip</TableHead>
                <TableHead>Supplier</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Currency</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead className="text-right">Rate</TableHead>
                <TableHead className="text-right">COF</TableHead>
                <TableHead className="text-right">Landed cost</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((i) => (
                <TableRow key={i.id}>
                  <TableCell className="font-mono text-xs">{i.number}</TableCell>
                  <TableCell>{i.country}</TableCell>
                  <TableCell>{i.trip}</TableCell>
                  <TableCell>{i.supplier}</TableCell>
                  <TableCell><Badge variant="outline">{i.category}</Badge></TableCell>
                  <TableCell>{i.currency}</TableCell>
                  <TableCell className="text-right tabular-nums">{i.total.toLocaleString()}</TableCell>
                  <TableCell className="text-right tabular-nums">{i.rate}</TableCell>
                  <TableCell className="text-right tabular-nums">{i.cofPct}%</TableCell>
                  <TableCell className="text-right font-semibold tabular-nums">{currency(i.landedCost)}</TableCell>
                  <TableCell><Button size="icon" variant="ghost" className="h-7 w-7"><Paperclip className="h-3.5 w-3.5" /></Button></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </PageShell>
  );
}
