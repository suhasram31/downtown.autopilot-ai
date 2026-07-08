import { useState } from "react";
import { motion } from "framer-motion";
import { APPOINTMENTS } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Calendar as CalendarIcon, Clock, MapPin, Plus, Video } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";

const statusStyle = {
  Upcoming: "bg-blue-100 text-blue-800 dark:bg-blue-500/10 dark:text-blue-300",
  Completed: "bg-green-100 text-green-800 dark:bg-green-500/10 dark:text-green-300",
  Cancelled: "bg-red-100 text-red-800 dark:bg-red-500/10 dark:text-red-300",
};

export default function Appointments() {
  const [date, setDate] = useState(new Date());
  const [tab, setTab] = useState("Today");

  const filtered = APPOINTMENTS.filter(a => tab === "all" || a.date === tab || a.status === tab);

  return (
    <div className="max-w-[1500px] mx-auto space-y-6" data-testid="appointments-page">
      <div className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Schedule</div>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight">Appointments</h1>
          <p className="text-sm text-muted-foreground mt-1">{APPOINTMENTS.filter(a => a.status === "Upcoming").length} upcoming</p>
        </div>
        <Button data-testid="new-appointment-btn" className="rounded-xl gap-2 h-10 bg-gradient-to-tr from-blue-600 to-purple-600"><Plus className="w-4 h-4"/>New appointment</Button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="text-xs uppercase tracking-widest text-muted-foreground font-medium mb-3">Calendar</div>
          <Calendar mode="single" selected={date} onSelect={setDate} className="rounded-md" data-testid="appointment-calendar"/>
        </div>

        <div className="xl:col-span-2">
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList className="bg-secondary rounded-xl">
              <TabsTrigger value="Today">Today</TabsTrigger>
              <TabsTrigger value="Tomorrow">Upcoming</TabsTrigger>
              <TabsTrigger value="Completed">Completed</TabsTrigger>
              <TabsTrigger value="all">All</TabsTrigger>
            </TabsList>
            <TabsContent value={tab} className="mt-4 space-y-3">
              {filtered.map((a, i) => (
                <motion.div
                  key={a.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  data-testid={`appointment-${a.id}`}
                  className="rounded-2xl border border-border bg-card p-5 flex items-start gap-4 hover:shadow-md transition"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 grid place-items-center text-white shrink-0">
                    <CalendarIcon className="w-5 h-5"/>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-heading font-bold">{a.title}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{a.customer}</div>
                    <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3"/>{a.time} · {a.date}</span>
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3"/>{a.type}</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <Badge className={statusStyle[a.status]}>{a.status}</Badge>
                    <Button size="sm" variant="outline" className="rounded-lg gap-1"><Video className="w-3 h-3"/>Join</Button>
                  </div>
                </motion.div>
              ))}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
