import { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string;
  delta?: string;
  trend?: "up" | "down" | "neutral";
  icon?: ReactNode;
  hint?: string;
}

export function StatCard({ label, value, delta, trend = "neutral", icon, hint }: StatCardProps) {
  const trendClass =
    trend === "up" ? "text-success" : trend === "down" ? "text-destructive" : "text-muted-foreground";
  return (
    <Card className="shadow-soft">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</div>
          {icon && (
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-accent text-accent-foreground">
              {icon}
            </div>
          )}
        </div>
        <div className="mt-3 text-2xl font-semibold tracking-tight text-foreground">{value}</div>
        <div className="mt-1 flex items-center gap-2 text-xs">
          {delta && <span className={cn("font-medium", trendClass)}>{delta}</span>}
          {hint && <span className="text-muted-foreground">{hint}</span>}
        </div>
      </CardContent>
    </Card>
  );
}
