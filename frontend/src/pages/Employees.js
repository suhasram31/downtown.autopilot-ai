import { motion } from "framer-motion";
import { EMPLOYEES } from "@/lib/mockData";
import { inr } from "@/lib/format";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { UserPlus, TrendingUp, Wallet } from "lucide-react";

export default function Employees() {
  const totalSalary = EMPLOYEES.reduce((s, e) => s + e.salary, 0);
  const present = EMPLOYEES.filter(e => e.present).length;
  const tasksDone = EMPLOYEES.reduce((s, e) => s + e.done, 0);
  const tasksTotal = EMPLOYEES.reduce((s, e) => s + e.tasks, 0);

  return (
    <div className="max-w-[1500px] mx-auto space-y-6" data-testid="employees-page">
      <div className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Team</div>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight">Employees</h1>
          <p className="text-sm text-muted-foreground mt-1">{EMPLOYEES.length} members · {present} present today</p>
        </div>
        <Button data-testid="add-employee-btn" className="h-10 rounded-xl gap-2 bg-gradient-to-tr from-blue-600 to-purple-600"><UserPlus className="w-4 h-4"/>Add employee</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Attendance today</div>
          <div className="font-heading text-3xl font-bold mt-2">{present}/{EMPLOYEES.length}</div>
          <Progress value={(present/EMPLOYEES.length)*100} className="mt-3"/>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Tasks completed</div>
          <div className="font-heading text-3xl font-bold mt-2">{tasksDone}/{tasksTotal}</div>
          <div className="mt-2 text-xs text-green-600 font-semibold flex items-center gap-1"><TrendingUp className="w-3 h-3"/>+8% vs yesterday</div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Monthly payroll</div>
          <div className="font-heading text-3xl font-bold mt-2">{inr(totalSalary, { compact: true })}</div>
          <div className="mt-2 text-xs text-muted-foreground flex items-center gap-1"><Wallet className="w-3 h-3"/>Due Feb 28</div>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        <div className="grid grid-cols-12 px-6 py-3 text-[11px] uppercase tracking-widest text-muted-foreground font-semibold bg-secondary/50">
          <div className="col-span-4">Employee</div>
          <div className="col-span-2 hidden md:block">Role</div>
          <div className="col-span-2 text-center">Attendance</div>
          <div className="col-span-2">Tasks</div>
          <div className="col-span-2 text-right">Salary</div>
        </div>
        {EMPLOYEES.map((e, i) => (
          <motion.div
            key={e.id} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
            className="grid grid-cols-12 px-6 py-3.5 items-center border-t border-border hover:bg-secondary/50 transition"
            data-testid={`employee-row-${e.id}`}
          >
            <div className="col-span-4 flex items-center gap-3 min-w-0">
              <Avatar className="w-9 h-9"><AvatarImage src={e.avatar}/><AvatarFallback>{e.name[0]}</AvatarFallback></Avatar>
              <div className="min-w-0">
                <div className="font-medium truncate">{e.name}</div>
                <div className="text-[11px] text-muted-foreground truncate md:hidden">{e.role}</div>
              </div>
            </div>
            <div className="col-span-2 text-sm hidden md:block">{e.role}</div>
            <div className="col-span-2 text-center">
              <Badge className={e.present ? "bg-green-100 text-green-800 dark:bg-green-500/10 dark:text-green-300" : "bg-red-100 text-red-800 dark:bg-red-500/10 dark:text-red-300"}>
                {e.present ? "Present" : "Absent"}
              </Badge>
            </div>
            <div className="col-span-2">
              <div className="text-xs mb-1">{e.done}/{e.tasks}</div>
              <Progress value={(e.done/e.tasks)*100} className="h-1.5"/>
            </div>
            <div className="col-span-2 text-right font-semibold">{inr(e.salary)}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
