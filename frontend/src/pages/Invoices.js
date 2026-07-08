import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { INVOICES } from "@/lib/mockData";
import { inr, shortDate } from "@/lib/format";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Search, Plus, Download, Printer, Mail, Send } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

const statusStyle = {
  Paid: "bg-green-100 text-green-800 dark:bg-green-500/10 dark:text-green-300",
  Pending: "bg-amber-100 text-amber-800 dark:bg-amber-500/10 dark:text-amber-300",
  Overdue: "bg-red-100 text-red-800 dark:bg-red-500/10 dark:text-red-300",
};

const InvoicePreview = ({ inv }) => (
  <div className="bg-white text-slate-900 p-8 rounded-xl shadow-2xl max-w-2xl mx-auto">
    <div className="flex items-start justify-between border-b border-slate-200 pb-4">
      <div>
        <div className="font-heading text-xl font-bold">AutoPilot AI</div>
        <div className="text-xs text-slate-500 mt-1">GSTIN: 07AABCU9603R1ZP · Mumbai, MH</div>
      </div>
      <div className="text-right">
        <div className="text-xs uppercase text-slate-500">Invoice</div>
        <div className="font-heading text-xl font-bold">{inv.id}</div>
        <div className="text-xs text-slate-500">Date: {shortDate(inv.date)}</div>
      </div>
    </div>
    <div className="grid grid-cols-2 gap-6 mt-6 text-sm">
      <div>
        <div className="text-xs uppercase text-slate-500 mb-1">Billed to</div>
        <div className="font-semibold">{inv.customer}</div>
        <div className="text-slate-600 text-xs">{inv.business}</div>
      </div>
      <div className="text-right">
        <div className="text-xs uppercase text-slate-500 mb-1">Due</div>
        <div className="font-semibold">{shortDate(inv.due)}</div>
        <div className="text-slate-600 text-xs">Net 7 days</div>
      </div>
    </div>
    <table className="w-full mt-6 text-sm">
      <thead className="bg-slate-50 text-xs uppercase text-slate-500">
        <tr><th className="text-left py-2 px-3">Item</th><th className="text-right py-2 px-3">Amount</th></tr>
      </thead>
      <tbody>
        <tr className="border-b border-slate-100"><td className="py-3 px-3">Professional services</td><td className="text-right py-3 px-3">{inr(inv.amount)}</td></tr>
        <tr className="border-b border-slate-100"><td className="py-2 px-3 text-slate-600">GST @ 18%</td><td className="text-right py-2 px-3">{inr(inv.gst)}</td></tr>
      </tbody>
      <tfoot>
        <tr className="font-bold"><td className="py-3 px-3">Total</td><td className="text-right py-3 px-3 font-heading text-lg">{inr(inv.total)}</td></tr>
      </tfoot>
    </table>
    <div className="mt-6 text-[11px] text-slate-500">Thank you for your business. Payment via UPI: autopilot@upi</div>
  </div>
);

export default function Invoices() {
  const [q, setQ] = useState("");
  const [tab, setTab] = useState("all");

  const rows = useMemo(() => INVOICES.filter(i =>
    (tab === "all" || i.status === tab) &&
    `${i.id} ${i.customer} ${i.business}`.toLowerCase().includes(q.toLowerCase())
  ), [q, tab]);

  return (
    <div className="max-w-[1500px] mx-auto space-y-6" data-testid="invoices-page">
      <div className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Billing</div>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight">Invoices</h1>
          <p className="text-sm text-muted-foreground mt-1">{INVOICES.length} invoices · {INVOICES.filter(i => i.status === "Overdue").length} overdue</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"/>
            <Input data-testid="invoices-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search invoice, customer…" className="pl-9 h-10 w-64 rounded-xl"/>
          </div>
          <Button data-testid="new-invoice-btn" className="rounded-xl gap-2 h-10 bg-gradient-to-tr from-blue-600 to-purple-600"><Plus className="w-4 h-4"/>New invoice</Button>
        </div>
      </div>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList className="bg-secondary rounded-xl">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="Paid">Paid</TabsTrigger>
          <TabsTrigger value="Pending">Pending</TabsTrigger>
          <TabsTrigger value="Overdue">Overdue</TabsTrigger>
        </TabsList>
        <TabsContent value={tab} className="mt-4">
          <div className="rounded-2xl border border-border bg-card overflow-hidden">
            <div className="grid grid-cols-12 px-6 py-3 text-[11px] uppercase tracking-widest text-muted-foreground font-semibold bg-secondary/50">
              <div className="col-span-2">Invoice</div>
              <div className="col-span-3">Customer</div>
              <div className="col-span-2 hidden md:block">Date</div>
              <div className="col-span-2 text-right">Total</div>
              <div className="col-span-2 text-right">Status</div>
              <div className="col-span-1 text-right">Actions</div>
            </div>
            {rows.map((inv, i) => (
              <motion.div
                key={inv.id} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.02 }}
                className="grid grid-cols-12 px-6 py-3.5 items-center border-t border-border hover:bg-secondary/50 transition"
                data-testid={`invoice-row-${inv.id}`}
              >
                <div className="col-span-2 font-medium">{inv.id}</div>
                <div className="col-span-3 min-w-0">
                  <div className="truncate">{inv.customer}</div>
                  <div className="text-[11px] text-muted-foreground truncate">{inv.business}</div>
                </div>
                <div className="col-span-2 text-sm hidden md:block">{shortDate(inv.date)}</div>
                <div className="col-span-2 text-right font-semibold">{inr(inv.total)}</div>
                <div className="col-span-2 text-right"><Badge className={statusStyle[inv.status]}>{inv.status}</Badge></div>
                <div className="col-span-1 text-right">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button data-testid={`invoice-preview-${inv.id}`} size="sm" variant="ghost" className="rounded-lg">Preview</Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-3xl">
                      <div className="flex items-center justify-end gap-2 mb-4">
                        <Button size="sm" variant="outline" className="gap-2 rounded-lg"><Download className="w-3 h-3"/>PDF</Button>
                        <Button size="sm" variant="outline" className="gap-2 rounded-lg"><Printer className="w-3 h-3"/>Print</Button>
                        <Button size="sm" variant="outline" className="gap-2 rounded-lg"><Mail className="w-3 h-3"/>Email</Button>
                        <Button size="sm" className="gap-2 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600"><Send className="w-3 h-3"/>WhatsApp</Button>
                      </div>
                      <InvoicePreview inv={inv}/>
                    </DialogContent>
                  </Dialog>
                </div>
              </motion.div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
