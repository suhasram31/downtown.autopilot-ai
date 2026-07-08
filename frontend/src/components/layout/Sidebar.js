import { NavLink } from "react-router-dom";
import {
  LayoutDashboard, Sparkles, Users, ShoppingCart, Package, FileText,
  Calendar, Banknote, LineChart, Megaphone, UserCog, Settings, ChevronsLeft, ChevronsRight
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard, testId: "nav-dashboard" },
  { to: "/ai", label: "AI Employee", icon: Sparkles, testId: "nav-ai", badge: "New" },
  { to: "/customers", label: "Customers", icon: Users, testId: "nav-customers" },
  { to: "/orders", label: "Orders", icon: ShoppingCart, testId: "nav-orders" },
  { to: "/inventory", label: "Inventory", icon: Package, testId: "nav-inventory" },
  { to: "/invoices", label: "Invoices", icon: FileText, testId: "nav-invoices" },
  { to: "/appointments", label: "Appointments", icon: Calendar, testId: "nav-appointments" },
  { to: "/payments", label: "Payments", icon: Banknote, testId: "nav-payments" },
  { to: "/analytics", label: "Analytics", icon: LineChart, testId: "nav-analytics" },
  { to: "/marketing", label: "Marketing", icon: Megaphone, testId: "nav-marketing" },
  { to: "/employees", label: "Employees", icon: UserCog, testId: "nav-employees" },
  { to: "/settings", label: "Settings", icon: Settings, testId: "nav-settings" },
];

export default function Sidebar({ collapsed, setCollapsed }) {
  return (
    <aside
      className={cn(
        "hidden lg:flex flex-col shrink-0 border-r border-border bg-card/50 backdrop-blur-xl transition-all duration-300",
        collapsed ? "w-[76px]" : "w-[248px]"
      )}
      data-testid="sidebar"
    >
      <div className="h-16 flex items-center gap-2 px-4 border-b border-border">
        <div className="w-9 h-9 shrink-0 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 grid place-items-center shadow-md">
          <Sparkles className="w-4 h-4 text-white" />
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <div className="font-heading font-bold tracking-tight truncate">AutoPilot AI</div>
            <div className="text-[11px] text-muted-foreground truncate">Business Autopilot</div>
          </div>
        )}
      </div>

      <nav className="flex-1 py-3 px-2 space-y-1 overflow-y-auto">
        {NAV.map((n) => (
          <NavLink
            key={n.to}
            to={n.to}
            data-testid={n.testId}
            className={({ isActive }) =>
              cn(
                "relative group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              )
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r bg-primary"
                  />
                )}
                <n.icon className="w-[18px] h-[18px] shrink-0" strokeWidth={1.75} />
                {!collapsed && <span className="truncate">{n.label}</span>}
                {!collapsed && n.badge && (
                  <span className="ml-auto text-[10px] px-1.5 py-0.5 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 text-white font-semibold">
                    {n.badge}
                  </span>
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-2 border-t border-border">
        <button
          data-testid="sidebar-collapse-btn"
          onClick={() => setCollapsed((v) => !v)}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-muted-foreground hover:bg-secondary"
        >
          {collapsed ? <ChevronsRight className="w-4 h-4" /> : <>
            <ChevronsLeft className="w-4 h-4" /> Collapse
          </>}
        </button>
      </div>
    </aside>
  );
}
