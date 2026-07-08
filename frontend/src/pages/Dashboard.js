import { motion } from "framer-motion";
import { KPIS, REVENUE_SERIES, SALES_TREND, CATEGORY_MIX, ACTIVITIES, INVENTORY, AI_INSIGHTS } from "@/lib/mockData";
import KPICard from "@/components/KPICard";
import { inr, num, relTime } from "@/lib/format";
import {
  ResponsiveContainer, AreaChart, Area, LineChart, Line, XAxis, YAxis,
  Tooltip, CartesianGrid, PieChart, Pie, Cell, Legend
} from "recharts";
import { ArrowRight, FilePlus, PackagePlus, UserPlus, Sparkles, ShoppingCart, Banknote, AlertTriangle, FileText, UserPlus as UserPlusIcon, Calendar } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

const ICONS = {
  "shopping-cart": ShoppingCart, "banknote": Banknote, "alert-triangle": AlertTriangle,
  "file-text": FileText, "user-plus": UserPlusIcon, "calendar": Calendar,
};

export default function Dashboard() {
  const navigate = useNavigate();
  const primary = "hsl(var(--primary))";
  const accent = "hsl(var(--accent))";
  const lowStock = INVENTORY.filter(i => i.stock <= i.min).slice(0, 5);

  return (
    <div className="max-w-[1500px] mx-auto space-y-6" data-testid="dashboard-page">
      <div className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Overview</div>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight mt-1">Good morning, Demo 👋</h1>
          <p className="text-sm text-muted-foreground mt-1">Here&apos;s what your AI Employee handled today.</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button data-testid="quick-add-invoice" variant="outline" className="rounded-xl gap-2" onClick={() => navigate("/invoices")}>
            <FilePlus className="w-4 h-4" /> New Invoice
          </Button>
          <Button data-testid="quick-add-product" variant="outline" className="rounded-xl gap-2" onClick={() => navigate("/inventory")}>
            <PackagePlus className="w-4 h-4" /> Add Product
          </Button>
          <Button data-testid="quick-add-customer" variant="outline" className="rounded-xl gap-2" onClick={() => navigate("/customers")}>
            <UserPlus className="w-4 h-4" /> Add Customer
          </Button>
          <Button data-testid="dashboard-ask-ai" className="rounded-xl gap-2 bg-gradient-to-tr from-blue-600 to-purple-600" onClick={() => navigate("/ai")}>
            <Sparkles className="w-4 h-4" /> Ask AI
          </Button>
        </div>
      </div>

      {/* KPI grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
        <KPICard testId="kpi-today-revenue" label="Today's Revenue" value={KPIS[0].value} change={KPIS[0].change} trend={KPIS[0].trend} format="currency" delay={0.02}/>
        <KPICard testId="kpi-month-revenue" label="Monthly Revenue" value={KPIS[1].value} change={KPIS[1].change} trend={KPIS[1].trend} format="currency" delay={0.05}/>
        <KPICard testId="kpi-orders" label="Orders" value={KPIS[2].value} change={KPIS[2].change} trend={KPIS[2].trend} delay={0.08}/>
        <KPICard testId="kpi-customers" label="Customers" value={KPIS[3].value} change={KPIS[3].change} trend={KPIS[3].trend} delay={0.1}/>
        <KPICard testId="kpi-pending" label="Pending Payments" value={KPIS[4].value} change={KPIS[4].change} trend={KPIS[4].trend} format="currency" delay={0.12}/>
        <KPICard testId="kpi-alerts" label="Inventory Alerts" value={KPIS[5].value} change={KPIS[5].change} trend={KPIS[5].trend} delay={0.14}/>
        <KPICard testId="kpi-appointments" label="Appointments" value={KPIS[6].value} change={KPIS[6].change} trend={KPIS[6].trend} delay={0.16}/>
        <motion.div
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }}
          className="rounded-2xl p-5 relative overflow-hidden bg-gradient-to-br from-blue-600 to-purple-700 text-white shadow-xl shadow-blue-600/20"
          data-testid="kpi-ai-actions"
        >
          <div className="text-xs uppercase tracking-widest opacity-80 font-medium">AI Actions Today</div>
          <div className="mt-2 font-heading text-3xl font-bold">128</div>
          <div className="text-xs opacity-90 mt-1">Invoices · Reminders · Reorders</div>
          <Sparkles className="absolute right-3 top-3 w-6 h-6 opacity-70" />
          <button
            data-testid="kpi-ai-view"
            onClick={() => navigate("/ai")}
            className="mt-3 text-xs font-semibold inline-flex items-center gap-1 opacity-90 hover:opacity-100"
          >View activity <ArrowRight className="w-3 h-3"/></button>
        </motion.div>
      </div>

      {/* Charts grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 rounded-2xl border border-border bg-card p-6" data-testid="chart-revenue">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Revenue vs Expenses</div>
              <div className="font-heading text-2xl font-bold mt-1">{inr(1842500)}</div>
              <div className="text-xs text-green-600 font-semibold">+18.2% vs last month</div>
            </div>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-primary"/> Revenue</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[hsl(var(--accent))]"/> Profit</span>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer>
              <AreaChart data={REVENUE_SERIES} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                <defs>
                  <linearGradient id="gr1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={primary} stopOpacity={0.35}/>
                    <stop offset="100%" stopColor={primary} stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="gr2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={accent} stopOpacity={0.35}/>
                    <stop offset="100%" stopColor={accent} stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false}/>
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false}/>
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `${(v/100000).toFixed(0)}L`}/>
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12 }} formatter={(v) => inr(v)}/>
                <Area type="monotone" dataKey="revenue" stroke={primary} strokeWidth={2.5} fill="url(#gr1)" />
                <Area type="monotone" dataKey="profit" stroke={accent} strokeWidth={2.5} fill="url(#gr2)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6" data-testid="chart-sales-trend">
          <div className="text-xs uppercase tracking-widest text-muted-foreground font-medium">This Week</div>
          <div className="font-heading text-2xl font-bold mt-1">Sales Trend</div>
          <div className="h-52 mt-4">
            <ResponsiveContainer>
              <LineChart data={SALES_TREND} margin={{ top: 8, right: 4, left: -22, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false}/>
                <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false}/>
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${(v/1000).toFixed(0)}k`}/>
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12 }} formatter={(v) => inr(v)}/>
                <Line type="monotone" dataKey="sales" stroke={primary} strokeWidth={2.5} dot={{ r: 3, fill: primary }} activeDot={{ r: 5 }}/>
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-3 pt-3 border-t border-border grid grid-cols-2 gap-3 text-xs">
            <div><div className="text-muted-foreground">Best day</div><div className="font-semibold mt-0.5">Sat · {inr(118200)}</div></div>
            <div><div className="text-muted-foreground">Avg./day</div><div className="font-semibold mt-0.5">{inr(81664)}</div></div>
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Inventory overview */}
        <div className="rounded-2xl border border-border bg-card p-6" data-testid="widget-inventory-overview">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Inventory</div>
              <div className="font-heading text-lg font-bold mt-1">Low stock alerts</div>
            </div>
            <Link to="/inventory" className="text-xs text-primary font-medium hover:underline">View all</Link>
          </div>
          <div className="space-y-2.5">
            {lowStock.map((p) => (
              <div key={p.id} className="flex items-center justify-between gap-3 py-2 border-b border-border last:border-0">
                <div className="min-w-0">
                  <div className="text-sm font-medium truncate">{p.name}</div>
                  <div className="text-[11px] text-muted-foreground truncate">{p.category} · {p.supplier}</div>
                </div>
                <div className="text-right shrink-0">
                  <div className={`text-sm font-bold ${p.stock === 0 ? "text-red-600" : "text-amber-600"}`}>{p.stock}</div>
                  <div className="text-[10px] text-muted-foreground">min {p.min}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Category mix */}
        <div className="rounded-2xl border border-border bg-card p-6" data-testid="widget-category-mix">
          <div className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Sales by category</div>
          <div className="font-heading text-lg font-bold mt-1">Category mix</div>
          <div className="h-52 mt-2">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={CATEGORY_MIX} dataKey="value" innerRadius={45} outerRadius={72} paddingAngle={3}>
                  {CATEGORY_MIX.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12 }}/>
                <Legend iconType="circle" wrapperStyle={{ fontSize: 11 }}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Activity + AI insight */}
        <div className="rounded-2xl border border-border bg-card p-6" data-testid="widget-activity">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Live feed</div>
              <div className="font-heading text-lg font-bold mt-1">Recent activity</div>
            </div>
            <Link to="/ai" className="text-xs text-primary font-medium hover:underline">Ask AI</Link>
          </div>
          <div className="space-y-3">
            {ACTIVITIES.slice(0, 6).map((a) => {
              const Icon = ICONS[a.icon] || ShoppingCart;
              return (
                <div key={a.id} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-secondary grid place-items-center shrink-0">
                    <Icon className="w-4 h-4 text-primary" strokeWidth={1.75}/>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium truncate">{a.title}</div>
                    <div className="text-[11px] text-muted-foreground truncate">{a.meta}</div>
                  </div>
                  <div className="text-[10px] text-muted-foreground shrink-0">{a.time}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* AI Insight strip */}
      <div className="rounded-2xl p-6 mesh-bg border border-border" data-testid="ai-insights-strip">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-4 h-4 text-primary"/>
          <div className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">AI Insights for today</div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {AI_INSIGHTS.map((ins, i) => (
            <div key={i} className="glass rounded-2xl p-4">
              <div className="font-heading font-semibold text-sm">{ins.title}</div>
              <div className="text-xs text-muted-foreground mt-1 leading-relaxed">{ins.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
