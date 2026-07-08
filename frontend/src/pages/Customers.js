import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CUSTOMERS, ORDERS, ACTIVITIES } from "@/lib/mockData";
import { inr, num, shortDate } from "@/lib/format";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Search, Plus, Phone, Mail, MapPin, Star, MessageCircle, TrendingUp } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function Customers() {
  const [q, setQ] = useState("");
  const [tier, setTier] = useState("all");
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => {
    return CUSTOMERS.filter((c) => {
      const matches = `${c.name} ${c.business} ${c.city} ${c.email}`.toLowerCase().includes(q.toLowerCase());
      const tierOk = tier === "all" || c.tier.toLowerCase() === tier;
      return matches && tierOk;
    });
  }, [q, tier]);

  return (
    <div className="max-w-[1500px] mx-auto space-y-6" data-testid="customers-page">
      <div className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground font-medium">CRM</div>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight">Customers</h1>
          <p className="text-sm text-muted-foreground mt-1">{filtered.length} of {CUSTOMERS.length} shown · {CUSTOMERS.filter(c => c.dues > 0).length} with dues</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"/>
            <Input data-testid="customers-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, city…" className="pl-9 h-10 w-64 rounded-xl"/>
          </div>
          <Select value={tier} onValueChange={setTier}>
            <SelectTrigger data-testid="customers-tier-filter" className="w-36 h-10 rounded-xl"><SelectValue/></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All tiers</SelectItem>
              <SelectItem value="platinum">Platinum</SelectItem>
              <SelectItem value="gold">Gold</SelectItem>
              <SelectItem value="silver">Silver</SelectItem>
            </SelectContent>
          </Select>
          <Button data-testid="add-customer-btn" className="h-10 rounded-xl gap-2 bg-gradient-to-tr from-blue-600 to-purple-600"><Plus className="w-4 h-4"/>Add customer</Button>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        <div className="grid grid-cols-12 px-6 py-3 text-[11px] uppercase tracking-widest text-muted-foreground font-semibold bg-secondary/50">
          <div className="col-span-4">Customer</div>
          <div className="col-span-2 hidden md:block">City</div>
          <div className="col-span-2 text-right">Spent</div>
          <div className="col-span-1 text-right hidden md:block">Orders</div>
          <div className="col-span-2 text-right">Dues</div>
          <div className="col-span-1 text-right">Tier</div>
        </div>
        <div>
          {filtered.map((c, i) => (
            <motion.button
              key={c.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              onClick={() => setSelected(c)}
              data-testid={`customer-row-${c.id}`}
              className="w-full grid grid-cols-12 px-6 py-3.5 items-center border-t border-border hover:bg-secondary/50 transition text-left"
            >
              <div className="col-span-4 flex items-center gap-3 min-w-0">
                <Avatar className="w-9 h-9"><AvatarImage src={c.avatar}/><AvatarFallback>{c.name[0]}</AvatarFallback></Avatar>
                <div className="min-w-0">
                  <div className="font-medium truncate">{c.name}</div>
                  <div className="text-[11px] text-muted-foreground truncate">{c.business}</div>
                </div>
              </div>
              <div className="col-span-2 text-sm hidden md:block">{c.city}</div>
              <div className="col-span-2 text-right font-semibold">{inr(c.spent)}</div>
              <div className="col-span-1 text-right hidden md:block">{c.orders}</div>
              <div className={`col-span-2 text-right font-semibold ${c.dues > 0 ? "text-amber-600" : "text-muted-foreground"}`}>
                {c.dues > 0 ? inr(c.dues) : "—"}
              </div>
              <div className="col-span-1 text-right">
                <Badge variant="outline" className={
                  c.tier === "Platinum" ? "border-purple-300 text-purple-700 dark:text-purple-300"
                  : c.tier === "Gold" ? "border-amber-300 text-amber-700 dark:text-amber-300"
                  : "border-slate-300 text-slate-600 dark:text-slate-300"
                }>{c.tier}</Badge>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <Sheet open={!!selected} onOpenChange={(v) => !v && setSelected(null)}>
        <SheetContent className="sm:max-w-lg overflow-y-auto">
          {selected && (
            <div>
              <SheetHeader>
                <SheetTitle className="font-heading">{selected.name}</SheetTitle>
              </SheetHeader>
              <div className="mt-6 flex items-center gap-4">
                <Avatar className="w-16 h-16"><AvatarImage src={selected.avatar}/><AvatarFallback>{selected.name[0]}</AvatarFallback></Avatar>
                <div>
                  <div className="font-heading text-xl font-bold">{selected.business}</div>
                  <div className="text-sm text-muted-foreground">{selected.city} · joined {shortDate(selected.joined)}</div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3">
                <div className="rounded-xl border border-border p-3"><div className="text-[10px] uppercase text-muted-foreground">Spent</div><div className="font-heading text-lg font-bold mt-0.5">{inr(selected.spent, { compact: true })}</div></div>
                <div className="rounded-xl border border-border p-3"><div className="text-[10px] uppercase text-muted-foreground">Orders</div><div className="font-heading text-lg font-bold mt-0.5">{selected.orders}</div></div>
                <div className="rounded-xl border border-border p-3"><div className="text-[10px] uppercase text-muted-foreground">Dues</div><div className={`font-heading text-lg font-bold mt-0.5 ${selected.dues>0?"text-amber-600":""}`}>{inr(selected.dues)}</div></div>
              </div>

              <div className="mt-5 space-y-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground"><Phone className="w-4 h-4"/>{selected.phone}</div>
                <div className="flex items-center gap-2 text-muted-foreground"><Mail className="w-4 h-4"/>{selected.email}</div>
                <div className="flex items-center gap-2 text-muted-foreground"><MapPin className="w-4 h-4"/>{selected.city}</div>
              </div>

              <div className="mt-5 flex gap-2">
                <Button className="flex-1 rounded-xl gap-2" data-testid="customer-whatsapp"><MessageCircle className="w-4 h-4"/>WhatsApp</Button>
                <Button variant="outline" className="flex-1 rounded-xl gap-2" data-testid="customer-invoice"><TrendingUp className="w-4 h-4"/>New invoice</Button>
              </div>

              <div className="mt-6">
                <div className="text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-3">Purchase history</div>
                <div className="space-y-2">
                  {ORDERS.filter(o => o.customer === selected.name).slice(0, 5).map(o => (
                    <div key={o.id} className="flex items-center justify-between rounded-xl border border-border px-3 py-2">
                      <div>
                        <div className="text-sm font-medium">{o.id}</div>
                        <div className="text-[11px] text-muted-foreground">{shortDate(o.date)} · {o.items} items · {o.channel}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-sm">{inr(o.total)}</div>
                        <div className="text-[10px] text-muted-foreground">{o.status}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <div className="text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-3">Activity timeline</div>
                <div className="space-y-3">
                  {ACTIVITIES.slice(0,4).map(a => (
                    <div key={a.id} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0"/>
                      <div className="flex-1">
                        <div className="text-sm font-medium">{a.title}</div>
                        <div className="text-[11px] text-muted-foreground">{a.meta} · {a.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
