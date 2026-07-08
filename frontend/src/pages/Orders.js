import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ORDERS } from "@/lib/mockData";
import { inr, shortDate } from "@/lib/format";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Search, Filter, Plus, MoreHorizontal, CheckCircle2, Clock, XCircle } from "lucide-react";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";

const statusColor = {
  Pending: "bg-amber-100 text-amber-800 dark:bg-amber-500/10 dark:text-amber-300",
  Completed: "bg-green-100 text-green-800 dark:bg-green-500/10 dark:text-green-300",
  Cancelled: "bg-red-100 text-red-800 dark:bg-red-500/10 dark:text-red-300",
};

export default function Orders() {
  const [q, setQ] = useState("");
  const [tab, setTab] = useState("all");

  const counts = useMemo(() => ({
    all: ORDERS.length,
    Pending: ORDERS.filter(o => o.status === "Pending").length,
    Completed: ORDERS.filter(o => o.status === "Completed").length,
    Cancelled: ORDERS.filter(o => o.status === "Cancelled").length,
  }), []);

  const rows = useMemo(() => {
    return ORDERS.filter(o => (tab === "all" || o.status === tab) &&
      `${o.id} ${o.customer}`.toLowerCase().includes(q.toLowerCase()));
  }, [q, tab]);

  return (
    <div className="max-w-[1500px] mx-auto space-y-6" data-testid="orders-page">
      <div className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Orders</div>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight">Order Management</h1>
          <p className="text-sm text-muted-foreground mt-1">{counts.all} total · {counts.Pending} pending · {counts.Completed} completed</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"/>
            <Input data-testid="orders-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search order or customer" className="pl-9 h-10 w-64 rounded-xl"/>
          </div>
          <Button variant="outline" className="rounded-xl gap-2 h-10"><Filter className="w-4 h-4"/>Filters</Button>
          <Button data-testid="new-order-btn" className="rounded-xl gap-2 h-10 bg-gradient-to-tr from-blue-600 to-purple-600"><Plus className="w-4 h-4"/>New order</Button>
        </div>
      </div>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList className="bg-secondary rounded-xl">
          <TabsTrigger value="all" data-testid="tab-all">All ({counts.all})</TabsTrigger>
          <TabsTrigger value="Pending" data-testid="tab-pending">Pending ({counts.Pending})</TabsTrigger>
          <TabsTrigger value="Completed" data-testid="tab-completed">Completed ({counts.Completed})</TabsTrigger>
          <TabsTrigger value="Cancelled" data-testid="tab-cancelled">Cancelled ({counts.Cancelled})</TabsTrigger>
        </TabsList>
        <TabsContent value={tab} className="mt-4">
          <div className="rounded-2xl border border-border bg-card overflow-hidden">
            <div className="grid grid-cols-12 px-6 py-3 text-[11px] uppercase tracking-widest text-muted-foreground font-semibold bg-secondary/50">
              <div className="col-span-2">Order</div>
              <div className="col-span-3">Customer</div>
              <div className="col-span-2 hidden md:block">Date</div>
              <div className="col-span-1 text-right">Items</div>
              <div className="col-span-2 text-right">Total</div>
              <div className="col-span-2 text-right">Status</div>
            </div>
            {rows.map((o, i) => (
              <motion.div
                key={o.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.02 }}
                data-testid={`order-row-${o.id}`}
                className="grid grid-cols-12 px-6 py-3.5 items-center border-t border-border hover:bg-secondary/50 transition"
              >
                <div className="col-span-2 font-medium">{o.id}</div>
                <div className="col-span-3 min-w-0">
                  <div className="truncate">{o.customer}</div>
                  <div className="text-[10px] text-muted-foreground">{o.channel}</div>
                </div>
                <div className="col-span-2 text-sm hidden md:block">{shortDate(o.date)}</div>
                <div className="col-span-1 text-right">{o.items}</div>
                <div className="col-span-2 text-right font-semibold">{inr(o.total)}</div>
                <div className="col-span-2 text-right flex items-center justify-end gap-2">
                  <Badge className={statusColor[o.status]}>
                    {o.status === "Completed" && <CheckCircle2 className="w-3 h-3 mr-1"/>}
                    {o.status === "Pending" && <Clock className="w-3 h-3 mr-1"/>}
                    {o.status === "Cancelled" && <XCircle className="w-3 h-3 mr-1"/>}
                    {o.status}
                  </Badge>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button data-testid={`order-actions-${o.id}`} className="p-1 rounded hover:bg-secondary"><MoreHorizontal className="w-4 h-4"/></button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>View details</DropdownMenuItem>
                      <DropdownMenuItem>Send invoice</DropdownMenuItem>
                      <DropdownMenuItem>Mark as paid</DropdownMenuItem>
                      <DropdownMenuItem className="text-red-600">Cancel order</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </motion.div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
