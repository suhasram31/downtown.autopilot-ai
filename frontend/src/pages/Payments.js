import { motion } from "framer-motion";
import { INVOICES, ORDERS } from "@/lib/mockData";
import { inr, shortDate } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Banknote, Send, TrendingUp, TrendingDown, Clock } from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { toast } from "sonner";

export default function Payments() {
  const collected = INVOICES.filter(i => i.status === "Paid").reduce((s, i) => s + i.total, 0);
  const pending = INVOICES.filter(i => i.status !== "Paid").reduce((s, i) => s + i.total, 0);
  const overdue = INVOICES.filter(i => i.status === "Overdue").reduce((s, i) => s + i.total, 0);

  const weekly = [
    { day: "Mon", value: 42000 }, { day: "Tue", value: 61000 }, { day: "Wed", value: 38000 },
    { day: "Thu", value: 88000 }, { day: "Fri", value: 72000 }, { day: "Sat", value: 118000 }, { day: "Sun", value: 84000 },
  ];

  return (
    <div className="max-w-[1500px] mx-auto space-y-6" data-testid="payments-page">
      <div>
        <div className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Payments</div>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight">Payments Dashboard</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: "Collected", value: collected, icon: Banknote, tint: "text-green-600", bg: "bg-green-500/10", trend: TrendingUp, delta: "+18%" },
          { label: "Pending", value: pending, icon: Clock, tint: "text-amber-600", bg: "bg-amber-500/10", trend: TrendingDown, delta: "-6%" },
          { label: "Overdue", value: overdue, icon: Send, tint: "text-red-600", bg: "bg-red-500/10", trend: TrendingUp, delta: "+3%" },
        ].map((s, i) => {
          const Icon = s.icon, Trend = s.trend;
          return (
            <motion.div
              key={s.label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="rounded-2xl border border-border bg-card p-6"
              data-testid={`payment-stat-${s.label.toLowerCase()}`}
            >
              <div className="flex items-center justify-between">
                <div className={`w-10 h-10 rounded-xl grid place-items-center ${s.bg}`}><Icon className={`w-5 h-5 ${s.tint}`}/></div>
                <span className="text-xs text-muted-foreground flex items-center gap-1"><Trend className="w-3 h-3"/>{s.delta}</span>
              </div>
              <div className="mt-4 text-xs uppercase tracking-widest text-muted-foreground font-medium">{s.label}</div>
              <div className="font-heading text-3xl font-bold mt-1">{inr(s.value, { compact: true })}</div>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 rounded-2xl border border-border bg-card p-6">
          <div className="text-xs uppercase tracking-widest text-muted-foreground font-medium">This week</div>
          <div className="font-heading text-lg font-bold mt-1">Collections</div>
          <div className="h-64 mt-4">
            <ResponsiveContainer>
              <BarChart data={weekly} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false}/>
                <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false}/>
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${v/1000}k`}/>
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12 }} formatter={(v) => inr(v)}/>
                <Bar dataKey="value" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]}/>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Reminders</div>
          <div className="font-heading text-lg font-bold mt-1">Send payment reminders</div>
          <div className="mt-4 space-y-2">
            {INVOICES.filter(i => i.status !== "Paid").slice(0, 4).map(i => (
              <div key={i.id} className="flex items-center justify-between rounded-xl border border-border px-3 py-2.5">
                <div className="min-w-0">
                  <div className="text-sm font-medium truncate">{i.customer}</div>
                  <div className="text-[11px] text-muted-foreground">{i.id} · due {shortDate(i.due)}</div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-semibold">{inr(i.total)}</div>
                  <Button size="sm" variant="ghost" onClick={() => toast.success(`Reminder sent to ${i.customer}`)} className="text-xs h-7 px-2 gap-1"><Send className="w-3 h-3"/>Nudge</Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        <div className="p-6 pb-3">
          <div className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Transactions</div>
          <div className="font-heading text-lg font-bold mt-1">Recent history</div>
        </div>
        <div className="grid grid-cols-12 px-6 py-3 text-[11px] uppercase tracking-widest text-muted-foreground font-semibold bg-secondary/50">
          <div className="col-span-2">Ref</div>
          <div className="col-span-4">Customer</div>
          <div className="col-span-2 hidden md:block">Method</div>
          <div className="col-span-2 text-right">Amount</div>
          <div className="col-span-2 text-right">Status</div>
        </div>
        {ORDERS.slice(0, 10).map((o, i) => (
          <div key={o.id} className="grid grid-cols-12 px-6 py-3 items-center border-t border-border hover:bg-secondary/40 transition text-sm">
            <div className="col-span-2 font-medium">TXN-{2400 + i}</div>
            <div className="col-span-4 truncate">{o.customer}</div>
            <div className="col-span-2 hidden md:block text-muted-foreground">{["UPI","Card","Bank","Cash"][i%4]}</div>
            <div className="col-span-2 text-right font-semibold">{inr(o.total)}</div>
            <div className="col-span-2 text-right">
              <Badge className={o.payment === "Paid" ? "bg-green-100 text-green-800 dark:bg-green-500/10 dark:text-green-300" : "bg-amber-100 text-amber-800 dark:bg-amber-500/10 dark:text-amber-300"}>
                {o.payment}
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
