import { motion } from "framer-motion";
import { REVENUE_SERIES, SALES_TREND, CATEGORY_MIX, AI_INSIGHTS, INVENTORY } from "@/lib/mockData";
import { inr } from "@/lib/format";
import {
  ResponsiveContainer, AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, Tooltip, CartesianGrid, RadialBarChart, RadialBar
} from "recharts";
import { Sparkles, TrendingUp, TrendingDown, ArrowRight, Flame } from "lucide-react";

const TOP_PRODUCTS = INVENTORY
  .slice()
  .sort((a, b) => (b.stock * b.price) - (a.stock * a.price))
  .slice(0, 6)
  .map(p => ({ name: p.name.split(" ").slice(0, 2).join(" "), value: Math.round(p.stock * p.price / 100) }));

const HEATMAP = Array.from({ length: 7 }).map((_, r) =>
  Array.from({ length: 12 }).map((_, c) => Math.round(Math.random() * 100))
);
const HOURS = ["9a","10a","11a","12p","1p","2p","3p","4p","5p","6p","7p","8p"];
const DAYS = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

export default function Analytics() {
  const primary = "hsl(var(--primary))";
  const accent = "hsl(var(--accent))";

  return (
    <div className="max-w-[1500px] mx-auto space-y-6" data-testid="analytics-page">
      <div className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Business Intelligence</div>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight">Analytics</h1>
          <p className="text-sm text-muted-foreground mt-1">Understand your revenue, customer growth, and hot hours.</p>
        </div>
      </div>

      {/* AI insight cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {AI_INSIGHTS.map((ins, i) => (
          <motion.div
            key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="rounded-2xl border border-border bg-card p-5 relative overflow-hidden"
            data-testid={`ai-insight-${i}`}
          >
            <div className="absolute -right-4 -top-4 w-20 h-20 rounded-full bg-gradient-to-tr from-blue-500/20 to-purple-500/20 blur-2xl"/>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary"/>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">AI insight</div>
            </div>
            <div className="mt-2 font-heading font-bold text-lg">{ins.title}</div>
            <div className="text-xs text-muted-foreground leading-relaxed mt-1">{ins.detail}</div>
          </motion.div>
        ))}
      </div>

      {/* Revenue + Profit vs Expenses */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 rounded-2xl border border-border bg-card p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Revenue · Profit · Expenses</div>
              <div className="font-heading text-2xl font-bold mt-1">Financial trend</div>
            </div>
            <div className="text-xs text-muted-foreground">Last 7 months</div>
          </div>
          <div className="h-72">
            <ResponsiveContainer>
              <AreaChart data={REVENUE_SERIES} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                <defs>
                  <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={primary} stopOpacity={0.35}/><stop offset="100%" stopColor={primary} stopOpacity={0}/></linearGradient>
                  <linearGradient id="exp" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#DC2626" stopOpacity={0.28}/><stop offset="100%" stopColor="#DC2626" stopOpacity={0}/></linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false}/>
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false}/>
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${(v/100000).toFixed(0)}L`}/>
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12 }} formatter={(v) => inr(v)}/>
                <Area type="monotone" dataKey="revenue" stroke={primary} strokeWidth={2.5} fill="url(#rev)"/>
                <Area type="monotone" dataKey="expenses" stroke="#DC2626" strokeWidth={2} fill="url(#exp)"/>
                <Line type="monotone" dataKey="profit" stroke={accent} strokeWidth={2.5} dot={false}/>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Forecast</div>
          <div className="font-heading text-2xl font-bold mt-1">Next 3 months</div>
          <div className="h-56 mt-2">
            <ResponsiveContainer>
              <RadialBarChart data={[
                { name: "Feb", uv: 92, fill: primary },
                { name: "Mar (Fcst)", uv: 78, fill: accent },
                { name: "Apr (Fcst)", uv: 64, fill: "#16A34A" },
              ]} innerRadius="30%" outerRadius="90%" startAngle={90} endAngle={-270}>
                <RadialBar minAngle={15} background clockWise dataKey="uv" cornerRadius={10}/>
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12 }}/>
              </RadialBarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 flex items-center gap-2 text-sm text-green-600 font-semibold">
            <TrendingUp className="w-4 h-4"/> Expected +18% growth in March
          </div>
        </div>
      </div>

      {/* Top products + Heatmap */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-1 rounded-2xl border border-border bg-card p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Top selling</div>
              <div className="font-heading text-lg font-bold mt-1">Products</div>
            </div>
            <Flame className="w-4 h-4 text-amber-600"/>
          </div>
          <div className="h-64">
            <ResponsiveContainer>
              <BarChart data={TOP_PRODUCTS} layout="vertical" margin={{ top: 4, right: 8, left: 8, bottom: 0 }}>
                <XAxis type="number" hide/>
                <YAxis dataKey="name" type="category" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} width={100}/>
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12 }}/>
                <Bar dataKey="value" fill={primary} radius={[4, 4, 4, 4]}/>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="xl:col-span-2 rounded-2xl border border-border bg-card p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Sales heatmap</div>
              <div className="font-heading text-lg font-bold mt-1">Peak hours (day × hour)</div>
            </div>
            <div className="text-xs text-muted-foreground">Peak: <span className="text-primary font-semibold">6–9 PM</span></div>
          </div>
          <div className="overflow-x-auto">
            <div className="min-w-[600px]">
              <div className="grid grid-cols-[60px_repeat(12,minmax(0,1fr))] gap-1 mb-2">
                <div/>
                {HOURS.map(h => <div key={h} className="text-[10px] text-center text-muted-foreground">{h}</div>)}
              </div>
              {HEATMAP.map((row, r) => (
                <div key={r} className="grid grid-cols-[60px_repeat(12,minmax(0,1fr))] gap-1 mb-1">
                  <div className="text-xs text-muted-foreground flex items-center">{DAYS[r]}</div>
                  {row.map((v, c) => (
                    <div
                      key={c}
                      title={`${v}%`}
                      className="h-6 rounded-md"
                      style={{ background: `hsl(221, 83%, ${95 - v * 0.55}%)` }}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Customer growth */}
      <div className="rounded-2xl border border-border bg-card p-6">
        <div className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Customer growth · Repeat customers</div>
        <div className="font-heading text-lg font-bold mt-1">Retention curve</div>
        <div className="h-64 mt-3">
          <ResponsiveContainer>
            <LineChart data={SALES_TREND} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false}/>
              <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false}/>
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false}/>
              <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12 }}/>
              <Line type="monotone" dataKey="orders" stroke={accent} strokeWidth={2.5} dot={{ r: 3, fill: accent }}/>
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
