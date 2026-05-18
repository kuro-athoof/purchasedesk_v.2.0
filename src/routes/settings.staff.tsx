import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, PageShell } from "@/components/page-shell";
import { Card, CardContent } from "@/components/ui/card";
import { staff } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export const Route = createFileRoute("/settings/staff")({
  head: () => ({ meta: [{ title: "Staff Accounts · PurchaseDesk" }] }),
  component: StaffPage,
});

const ROLE_COLOR: Record<string, string> = {
  Master: "bg-primary/15 text-primary border-primary/30",
  "Shop Manager": "bg-info/15 text-info border-info/30",
  Office: "bg-warning/15 text-warning-foreground border-warning/30",
  "Purchase Manager": "bg-muted text-muted-foreground border-border",
};

function StaffPage() {
  return (
    <PageShell>
      <PageHeader title="Staff Accounts" description="Manage roles and access. Master, Shop Manager, Office, Purchase Manager." actions={<Button size="sm" className="gap-2"><Plus className="h-4 w-4" /> Invite staff</Button>} />
      <Card className="shadow-soft">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/40">
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {staff.map((s) => (
                <TableRow key={s.id}>
                  <TableCell className="font-medium">{s.name}</TableCell>
                  <TableCell className="text-muted-foreground">{s.email}</TableCell>
                  <TableCell><Badge variant="outline" className={ROLE_COLOR[s.role]}>{s.role}</Badge></TableCell>
                  <TableCell><Badge variant="outline" className="bg-success/15 text-success border-success/30">{s.status}</Badge></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </PageShell>
  );
}
