import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { TripStatus } from "@/lib/mock-data";

const map: Record<TripStatus, string> = {
  Draft: "bg-muted text-muted-foreground border-border",
  "Pending Review": "bg-warning/15 text-warning-foreground border-warning/30",
  "Under Review": "bg-info/15 text-info border-info/30",
  "Revision Requested": "bg-accent text-accent-foreground border-primary/30",
  Approved: "bg-success/15 text-success border-success/30",
  Rejected: "bg-destructive/15 text-destructive border-destructive/30",
  Completed: "bg-success/15 text-success border-success/30",
};

export function StatusBadge({ status }: { status: TripStatus }) {
  return (
    <Badge variant="outline" className={cn("font-medium", map[status])}>
      {status}
    </Badge>
  );
}
