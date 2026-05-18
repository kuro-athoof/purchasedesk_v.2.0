import { createFileRoute } from "@tanstack/react-router";
import {
  Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import { ArrowDownRight, ArrowUpRight, ShieldCheck, Target, Wallet, Activity } from "lucide-react";
import { PageHeader, PageShell } from "@/components/page-shell";
import { StatCard } from "@/components/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  budgetVsActual, currency, dashboardKPIs, disciplineRanking,
  ratioByCountry, topCategories, yearComparison,
} from "@/lib/mock-data";
import { Progress } from "@/components/ui/progress";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard · PurchaseDesk" },
      { name: "description", content: "Yearly procurement overview: budget, actuals, variance, and discipline." },
    ],
  }),
  component: Dashboard,
});

const PIE_COLORS = ["var(--color-chart-1)", "var(--color-chart-2)", "var(--color-chart-3)", "var(--color-chart-4)", "var(--color-chart-5)"];

function Dashboard() {
  const k = dashboardKPIs;
  return (
    <PageShell>
      <PageHeader
        title="Procurement overview"
        description="Fiscal year 2026 · across all countries"
      />

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        <StatCard label="Final Budget" value={currency(k.finalBudget)} hint="vs FY25 +7.1%" icon={<Wallet className="h-4 w-4" />} />
        <StatCard label="Actual Purchase" value={currency(k.actualPurchase)} hint="YTD" icon={<Activity className="h-4 w-4" />} />
        <StatCard
          label="Variance"
          value={currency(k.variance)}
          trend={k.variance < 0 ? "up" : "down"}
          delta={k.variance < 0 ? "Under budget" : "Over budget"}
          icon={k.variance < 0 ? <ArrowDownRight className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
        />
        <StatCard label="Budget Ratio" value={`${k.budgetRatio}%`} hint="Actual ÷ Budget" trend="neutral" icon={<Target className="h-4 w-4" />} />
        <StatCard label="Discipline Score" value={`${k.disciplineScore}/100`} delta="Strong" trend="up" icon={<ShieldCheck className="h-4 w-4" />} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="shadow-soft lg:col-span-2">
          <CardHeader><CardTitle className="text-base">Budget vs Actual by Country</CardTitle></CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={budgetVsActual} barGap={6}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="country" tickLine={false} axisLine={false} stroke="var(--color-muted-foreground)" fontSize={12} />
                <YAxis tickLine={false} axisLine={false} stroke="var(--color-muted-foreground)" fontSize={12} tickFormatter={(v) => `${v / 1000}k`} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--color-border)", fontSize: 12 }} formatter={(v: number) => currency(v)} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="budget" fill="var(--color-chart-2)" radius={[6, 6, 0, 0]} />
                <Bar dataKey="actual" fill="var(--color-chart-1)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-soft">
          <CardHeader><CardTitle className="text-base">Budget Ratio by Country</CardTitle></CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={ratioByCountry} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={3}>
                  {ratioByCountry.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--color-border)", fontSize: 12 }} formatter={(v: number) => `${v}%`} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="shadow-soft">
          <CardHeader><CardTitle className="text-base">Top Spending Categories</CardTitle></CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topCategories} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid horizontal={false} stroke="var(--color-border)" />
                <XAxis type="number" tickFormatter={(v) => `${v / 1000}k`} stroke="var(--color-muted-foreground)" fontSize={11} />
                <YAxis type="category" dataKey="name" stroke="var(--color-muted-foreground)" fontSize={12} width={100} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--color-border)", fontSize: 12 }} formatter={(v: number) => currency(v)} />
                <Bar dataKey="value" fill="var(--color-chart-1)" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-soft">
          <CardHeader><CardTitle className="text-base">Year Comparison</CardTitle></CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={yearComparison}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="year" stroke="var(--color-muted-foreground)" fontSize={12} />
                <YAxis tickFormatter={(v) => `${v / 1000000}M`} stroke="var(--color-muted-foreground)" fontSize={12} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--color-border)", fontSize: 12 }} formatter={(v: number) => currency(v)} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Line type="monotone" dataKey="budget" stroke="var(--color-chart-2)" strokeWidth={2} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="actual" stroke="var(--color-chart-1)" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-soft">
          <CardHeader><CardTitle className="text-base">Purchase Discipline Ranking</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {disciplineRanking.map((d) => (
              <div key={d.manager}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="font-medium text-foreground">{d.manager}</span>
                  <span className="tabular-nums text-muted-foreground">{d.score}/100</span>
                </div>
                <Progress value={d.score} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6 shadow-soft">
        <CardHeader><CardTitle className="text-base">Planned vs Actual — Category Focus</CardTitle></CardHeader>
        <CardContent className="h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={topCategories.map((c, i) => ({
              name: c.name, planned: Math.round(c.value * (0.9 + (i % 3) * 0.05)), actual: c.value,
            }))} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="name" stroke="var(--color-muted-foreground)" fontSize={12} />
              <YAxis tickFormatter={(v) => `${v / 1000}k`} stroke="var(--color-muted-foreground)" fontSize={12} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--color-border)", fontSize: 12 }} formatter={(v: number) => currency(v)} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="planned" fill="var(--color-chart-2)" radius={[6, 6, 0, 0]} />
              <Bar dataKey="actual" fill="var(--color-chart-1)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </PageShell>
  );
}
