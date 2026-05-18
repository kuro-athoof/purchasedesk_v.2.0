import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard, ClipboardList, ShieldCheck, CalendarRange, Receipt,
  Building2, Tags, GitCompareArrows, FileBarChart, LineChart,
  Users, Globe2, Settings2, Scale, Sparkles,
} from "lucide-react";
import {
  Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarGroup,
  SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuButton,
  SidebarMenuItem, useSidebar,
} from "@/components/ui/sidebar";

const workspace = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/purchase-plans", label: "Purchase Plans", icon: ClipboardList },
  { to: "/budget-approval", label: "Budget & Approval", icon: ShieldCheck },
  { to: "/calendar", label: "Purchase Trip Calendar", icon: CalendarRange },
  { to: "/invoices", label: "Invoices", icon: Receipt },
  { to: "/suppliers", label: "Suppliers", icon: Building2 },
  { to: "/categories", label: "Categories", icon: Tags },
  { to: "/plan-comparison", label: "Plan Comparison", icon: GitCompareArrows },
  { to: "/reports", label: "Reports", icon: FileBarChart },
  { to: "/analytics", label: "Analytics", icon: LineChart },
] as const;

const settings = [
  { to: "/settings/staff", label: "Staff Accounts", icon: Users },
  { to: "/settings/country-rates", label: "Country Rates", icon: Globe2 },
  { to: "/settings/cost-rules", label: "Cost Rules", icon: Settings2 },
  { to: "/settings/discipline-rules", label: "Discipline Rules", icon: Scale },
] as const;

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const path = useRouterState({ select: (r) => r.location.pathname });
  const isActive = (to: string) => (to === "/" ? path === "/" : path.startsWith(to));

  return (
    <Sidebar collapsible="icon" className="border-r-0">
      <SidebarHeader className="px-4 py-5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
            <Sparkles className="h-4 w-4" />
          </div>
          {!collapsed && (
            <div className="leading-tight">
              <div className="text-sm font-semibold text-sidebar-foreground">PurchaseDesk</div>
              <div className="text-[11px] text-sidebar-foreground/60">Procurement governance</div>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2">
        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/50 text-[10px] uppercase tracking-wider">
            Workspace
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {workspace.map((item) => (
                <SidebarMenuItem key={item.to}>
                  <SidebarMenuButton asChild isActive={isActive(item.to)} tooltip={item.label}>
                    <Link to={item.to} className="gap-2.5">
                      <item.icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/50 text-[10px] uppercase tracking-wider">
            Settings
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {settings.map((item) => (
                <SidebarMenuItem key={item.to}>
                  <SidebarMenuButton asChild isActive={isActive(item.to)} tooltip={item.label}>
                    <Link to={item.to} className="gap-2.5">
                      <item.icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-3">
        <div className="flex items-center gap-3 rounded-lg bg-sidebar-accent/60 px-3 py-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-info text-sm font-semibold text-primary-foreground">
            IW
          </div>
          {!collapsed && (
            <div className="min-w-0 leading-tight">
              <div className="truncate text-sm font-medium text-sidebar-foreground">Ibrahim Waheed</div>
              <div className="truncate text-[11px] text-sidebar-foreground/60">Master · App Owner</div>
            </div>
          )}
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
