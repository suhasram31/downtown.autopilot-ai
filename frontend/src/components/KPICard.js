import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { LineChart, Line, ResponsiveContainer } from "recharts";
import { inr, num, pct } from "@/lib/format";

export default function KPICard({ label, value, change, trend, format = "number", testId, delay = 0 }) {
  const isPositive = change >= 0;
  const formatted = format === "currency" ? inr(value, { compact: value >= 100000 }) : num(value);
  const data = trend.map((v, i) => ({ i, v }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      data-testid={testId}
      className="group relative rounded-2xl bg-card border border-border p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
    >
      <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{label}</div>
      <div className="mt-2 flex items-end justify-between gap-3">
        <div className="font-heading text-3xl font-bold tracking-tight">{formatted}</div>
        <div className={`text-xs font-semibold flex items-center gap-0.5 px-2 py-1 rounded-full ${
          isPositive ? "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400"
                     : "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400"
        }`}>
          {isPositive ? <ArrowUpRight className="w-3 h-3"/> : <ArrowDownRight className="w-3 h-3"/>}
          {pct(change)}
        </div>
      </div>
      <div className="mt-3 h-10 -mx-1">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <Line
              type="monotone"
              dataKey="v"
              stroke={isPositive ? "hsl(var(--primary))" : "hsl(var(--destructive))"}
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
