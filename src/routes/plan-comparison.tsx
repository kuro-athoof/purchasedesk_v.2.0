import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, PageShell } from "@/components/page-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { countries, currency, topCategories, yearComparison } from "@/lib/mock-data";
import {
  Bar, BarChart, CartesianGrid, Legend, Radar, RadarChart, PolarAngleAxis, PolarGrid,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";

export const Route = createFileRoute("/plan-comparison")({
  head: () => ({ meta: [{ title: "Plan Comparison · PurchaseDesk" }] }),
  component: PlanComparison,
});

function PlanComparison() {
  const ccData = countries.map((c) => ({ country: c.code, budget: c.totalBudget, actual: c.totalActual }));
  const radarData = topCategories.map((c, i) => ({
    category: c.name,
    "Plan A": Math.round(c.value * (0.9 + (i % 3) * 0.05)),
    "Plan B": c.value,
  }));
  return (
    <PageShell>
      <PageHeader title="Plan Comparison" description="Compare countries, trips, years, and category focus." />
      <Tabs defaultValue="country">
        <TabsList>
          <TabsTrigger value="country">Country vs Country</TabsTrigger>
          <TabsTrigger value="year">Year vs Year</TabsTrigger>
          <TabsTrigger value="planned">Planned vs Actual</TabsTrigger>
          <TabsTrigger value="focus">Category Focus</TabsTrigger>
        </TabsList>

        <TabsContent value="country" className="mt-4">
          <Card className="shadow-soft">
            <CardHeader><CardTitle className="text-base">Country comparison · Budget vs Actual</CardTitle></CardHeader>
            <CardContent className="h-[360px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ccData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis dataKey="country" stroke="var(--color-muted-foreground)" fontSize={12} />
                  <YAxis tickFormatter={(v) => `${v / 1000}k`} stroke="var(--color-muted-foreground)" fontSize={12} />
                  <Tooltip formatter={(v: number) => currency(v)} contentStyle={{ borderRadius: 12, border: "1px solid var(--color-border)" }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="budget" fill="var(--color-chart-2)" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="actual" fill="var(--color-chart-1)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="year" className="mt-4">
          <Card className="shadow-soft">
            <CardHeader><CardTitle className="text-base">Year-over-year</CardTitle></CardHeader>
            <CardContent className="h-[360px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={yearComparison}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis dataKey="year" stroke="var(--color-muted-foreground)" fontSize={12} />
                  <YAxis tickFormatter={(v) => `${v / 1000000}M`} stroke="var(--color-muted-foreground)" fontSize={12} />
                  <Tooltip formatter={(v: number) => currency(v)} contentStyle={{ borderRadius: 12, border: "1px solid var(--color-border)" }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="budget" fill="var(--color-chart-2)" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="actual" fill="var(--color-chart-1)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="planned" className="mt-4">
          <Card className="shadow-soft">
            <CardHeader><CardTitle className="text-base">Planned vs Actual by category</CardTitle></CardHeader>
            <CardContent className="h-[360px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topCategories.map((c, i) => ({ name: c.name, planned: Math.round(c.value * (0.9 + (i % 3) * 0.05)), actual: c.value }))}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis dataKey="name" stroke="var(--color-muted-foreground)" fontSize={11} />
                  <YAxis tickFormatter={(v) => `${v / 1000}k`} stroke="var(--color-muted-foreground)" fontSize={12} />
                  <Tooltip formatter={(v: number) => currency(v)} contentStyle={{ borderRadius: 12, border: "1px solid var(--color-border)" }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="planned" fill="var(--color-chart-2)" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="actual" fill="var(--color-chart-1)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="focus" className="mt-4">
          <Card className="shadow-soft">
            <CardHeader><CardTitle className="text-base">Category focus shift</CardTitle></CardHeader>
            <CardContent className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="var(--color-border)" />
                  <PolarAngleAxis dataKey="category" tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }} />
                  <Radar dataKey="Plan A" stroke="var(--color-chart-2)" fill="var(--color-chart-2)" fillOpacity={0.2} />
                  <Radar dataKey="Plan B" stroke="var(--color-chart-1)" fill="var(--color-chart-1)" fillOpacity={0.3} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                </RadarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </PageShell>
  );
}
