import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, PageShell } from "@/components/page-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { trips, currency } from "@/lib/mock-data";
import { ArrowLeft, Plus, FileText, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/status-badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export const Route = createFileRoute("/purchase-plans/$country/$tripId")({
  head: () => ({ meta: [{ title: "Trip detail · PurchaseDesk" }] }),
  component: TripDetail,
});

function TripDetail() {
  const { country, tripId } = Route.useParams();
  const trip = trips.find((t) => t.id === tripId);
  if (!trip) {
    return <PageShell><p>Trip not found.</p></PageShell>;
  }
  const totalEstimated = trip.purchaseLists.reduce(
    (sum, l) => sum + l.items.reduce((s, i) => s + i.estimatedCost * i.quantity, 0), 0,
  );
  return (
    <PageShell>
      <PageHeader
        title={trip.name}
        description={`${trip.country} · ${trip.startDate} → ${trip.endDate} · Manager ${trip.manager}`}
        back={
          <Link to="/purchase-plans/$country" params={{ country }} className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary">
            <ArrowLeft className="h-4 w-4" /> Back to {trip.country} Trips
          </Link>
        }
        actions={<>
          <StatusBadge status={trip.status} />
          <Button size="sm" variant="outline">Submit for review</Button>
        </>}
      />

      <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        <Card className="shadow-soft"><CardContent className="p-4">
          <div className="text-xs text-muted-foreground">Trip Budget</div>
          <div className="mt-1 text-xl font-semibold tabular-nums">{currency(trip.budget)}</div>
        </CardContent></Card>
        <Card className="shadow-soft"><CardContent className="p-4">
          <div className="text-xs text-muted-foreground">Estimated Total</div>
          <div className="mt-1 text-xl font-semibold tabular-nums">{currency(totalEstimated)}</div>
        </CardContent></Card>
        <Card className="shadow-soft"><CardContent className="p-4">
          <div className="text-xs text-muted-foreground">Office Suggested</div>
          <div className="mt-1 text-xl font-semibold tabular-nums">{trip.officeSuggestedBudget ? currency(trip.officeSuggestedBudget) : "—"}</div>
        </CardContent></Card>
        <Card className="shadow-soft"><CardContent className="p-4">
          <div className="text-xs text-muted-foreground">Purchase Lists</div>
          <div className="mt-1 text-xl font-semibold tabular-nums">{trip.purchaseLists.length}</div>
        </CardContent></Card>
      </div>

      <Tabs defaultValue="lists">
        <TabsList>
          <TabsTrigger value="lists">Purchase Lists</TabsTrigger>
          <TabsTrigger value="notes">Office Notes</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
        </TabsList>

        <TabsContent value="lists" className="mt-4 space-y-4">
          <div className="flex justify-end">
            <Button size="sm" className="gap-2"><Plus className="h-4 w-4" /> New purchase list</Button>
          </div>
          {trip.purchaseLists.map((list) => {
            const listTotal = list.items.reduce((s, i) => s + i.estimatedCost * i.quantity, 0);
            return (
              <Card key={list.id} className="shadow-soft">
                <CardHeader className="flex flex-row items-start justify-between gap-2">
                  <div>
                    <CardTitle className="flex items-center gap-2 text-base">
                      <Package className="h-4 w-4 text-primary" />
                      {list.name}
                    </CardTitle>
                    <div className="mt-1 flex flex-wrap gap-2 text-xs text-muted-foreground">
                      <Badge variant="outline">{list.category}</Badge>
                      <Badge variant="outline">{list.supplier}</Badge>
                      <Badge variant="secondary">{list.status}</Badge>
                    </div>
                  </div>
                  <div className="text-right text-sm">
                    <div className="text-xs text-muted-foreground">Subtotal</div>
                    <div className="font-semibold tabular-nums">{currency(listTotal)}</div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Item</TableHead>
                        <TableHead className="text-right">Qty</TableHead>
                        <TableHead>Unit</TableHead>
                        <TableHead className="text-right">Est. cost</TableHead>
                        <TableHead className="text-right">Line total</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {list.items.map((it) => (
                        <TableRow key={it.id}>
                          <TableCell className="font-medium">{it.name}</TableCell>
                          <TableCell className="text-right tabular-nums">{it.quantity}</TableCell>
                          <TableCell>{it.unit}</TableCell>
                          <TableCell className="text-right tabular-nums">{currency(it.estimatedCost)}</TableCell>
                          <TableCell className="text-right tabular-nums">{currency(it.estimatedCost * it.quantity)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  {list.notes && (
                    <p className="mt-3 text-xs text-muted-foreground"><FileText className="mr-1 inline h-3 w-3" />{list.notes}</p>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </TabsContent>

        <TabsContent value="notes" className="mt-4">
          <Card className="shadow-soft">
            <CardContent className="p-5 text-sm text-muted-foreground">
              {trip.officeNotes || "No office notes yet."}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="timeline" className="mt-4">
          <Card className="shadow-soft">
            <CardContent className="p-5 text-sm">
              <div className="space-y-3">
                <div><span className="text-muted-foreground">Created:</span> {trip.createdAt}</div>
                <div><span className="text-muted-foreground">Last updated:</span> {trip.updatedAt}</div>
                <div><span className="text-muted-foreground">Status:</span> {trip.status}</div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </PageShell>
  );
}
