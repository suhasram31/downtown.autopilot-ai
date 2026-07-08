import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { INVENTORY } from "@/lib/mockData";
import { inr, num, shortDate } from "@/lib/format";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, Package, AlertTriangle, XCircle, Layers, Barcode } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

const statusOf = (p) => {
  if (p.stock === 0) return "out";
  if (p.stock <= p.min) return "low";
  return "ok";
};

const StatusBadge = ({ s }) => {
  if (s === "out") return <Badge className="bg-red-100 text-red-800 dark:bg-red-500/10 dark:text-red-300"><XCircle className="w-3 h-3 mr-1"/>Out of stock</Badge>;
  if (s === "low") return <Badge className="bg-amber-100 text-amber-800 dark:bg-amber-500/10 dark:text-amber-300"><AlertTriangle className="w-3 h-3 mr-1"/>Low</Badge>;
  return <Badge className="bg-green-100 text-green-800 dark:bg-green-500/10 dark:text-green-300">In stock</Badge>;
};

export default function Inventory() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");

  const categories = useMemo(() => ["all", ...new Set(INVENTORY.map(p => p.category))], []);
  const stats = useMemo(() => ({
    total: INVENTORY.length,
    low: INVENTORY.filter(p => statusOf(p) === "low").length,
    out: INVENTORY.filter(p => statusOf(p) === "out").length,
    value: INVENTORY.reduce((s, p) => s + p.stock * p.price, 0),
  }), []);

  const rows = useMemo(() => INVENTORY.filter(p =>
    (cat === "all" || p.category === cat) &&
    `${p.name} ${p.id} ${p.barcode}`.toLowerCase().includes(q.toLowerCase())
  ), [q, cat]);

  return (
    <div className="max-w-[1500px] mx-auto space-y-6" data-testid="inventory-page">
      <div className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Warehouse</div>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight">Inventory</h1>
          <p className="text-sm text-muted-foreground mt-1">{stats.total} SKUs · {stats.low} low · {stats.out} out</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"/>
            <Input data-testid="inventory-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="SKU, name, barcode…" className="pl-9 h-10 w-64 rounded-xl"/>
          </div>
          <Select value={cat} onValueChange={setCat}>
            <SelectTrigger data-testid="inventory-cat-filter" className="w-44 h-10 rounded-xl"><SelectValue/></SelectTrigger>
            <SelectContent>
              {categories.map(c => <SelectItem key={c} value={c}>{c === "all" ? "All categories" : c}</SelectItem>)}
            </SelectContent>
          </Select>
          <Dialog>
            <DialogTrigger asChild>
              <Button data-testid="add-product-btn" className="rounded-xl gap-2 h-10 bg-gradient-to-tr from-blue-600 to-purple-600"><Plus className="w-4 h-4"/>Add product</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle className="font-heading">Add product</DialogTitle></DialogHeader>
              <div className="space-y-3">
                <div><Label>Product name</Label><Input placeholder="e.g. Britannia Marie 1kg" className="mt-1"/></div>
                <div className="grid grid-cols-2 gap-3">
                  <div><Label>Category</Label><Input placeholder="Snacks" className="mt-1"/></div>
                  <div><Label>Supplier</Label><Input placeholder="Britannia" className="mt-1"/></div>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div><Label>Stock</Label><Input type="number" placeholder="50" className="mt-1"/></div>
                  <div><Label>Min stock</Label><Input type="number" placeholder="10" className="mt-1"/></div>
                  <div><Label>Price (₹)</Label><Input type="number" placeholder="99" className="mt-1"/></div>
                </div>
                <Button className="w-full rounded-xl">Save product</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-border bg-card p-5"><div className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Total SKUs</div><div className="mt-2 flex items-center gap-2"><Layers className="w-4 h-4 text-primary"/><span className="font-heading text-2xl font-bold">{stats.total}</span></div></div>
        <div className="rounded-2xl border border-border bg-card p-5"><div className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Low stock</div><div className="mt-2 flex items-center gap-2"><AlertTriangle className="w-4 h-4 text-amber-600"/><span className="font-heading text-2xl font-bold">{stats.low}</span></div></div>
        <div className="rounded-2xl border border-border bg-card p-5"><div className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Out of stock</div><div className="mt-2 flex items-center gap-2"><XCircle className="w-4 h-4 text-red-600"/><span className="font-heading text-2xl font-bold">{stats.out}</span></div></div>
        <div className="rounded-2xl border border-border bg-card p-5"><div className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Stock value</div><div className="mt-2 font-heading text-2xl font-bold">{inr(stats.value, { compact: true })}</div></div>
      </div>

      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        <div className="grid grid-cols-12 px-6 py-3 text-[11px] uppercase tracking-widest text-muted-foreground font-semibold bg-secondary/50">
          <div className="col-span-4">Product</div>
          <div className="col-span-2 hidden md:block">Category</div>
          <div className="col-span-2 hidden md:block">Supplier</div>
          <div className="col-span-1 text-right">Stock</div>
          <div className="col-span-1 text-right">Price</div>
          <div className="col-span-2 text-right">Status</div>
        </div>
        {rows.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.02 }}
            data-testid={`inventory-row-${p.id}`}
            className="grid grid-cols-12 px-6 py-3.5 items-center border-t border-border hover:bg-secondary/50 transition"
          >
            <div className="col-span-4 min-w-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-secondary grid place-items-center shrink-0"><Package className="w-4 h-4"/></div>
                <div className="min-w-0">
                  <div className="font-medium truncate">{p.name}</div>
                  <div className="text-[11px] text-muted-foreground truncate inline-flex items-center gap-1"><Barcode className="w-3 h-3"/>{p.barcode}</div>
                </div>
              </div>
            </div>
            <div className="col-span-2 text-sm hidden md:block">{p.category}</div>
            <div className="col-span-2 text-sm hidden md:block truncate">{p.supplier}</div>
            <div className="col-span-1 text-right font-semibold">{p.stock}</div>
            <div className="col-span-1 text-right">{inr(p.price)}</div>
            <div className="col-span-2 text-right"><StatusBadge s={statusOf(p)}/></div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
