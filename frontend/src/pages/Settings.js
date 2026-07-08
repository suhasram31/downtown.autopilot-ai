import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Sparkles, Building2, Bell, Palette, Upload, Save } from "lucide-react";
import { toast } from "sonner";
import { AUTOMATIONS } from "@/lib/mockData";
import { Package, Users, MessageCircle, Mail, FileText } from "lucide-react";

const AUTOMATION_ICONS = {
  "file-text": FileText, "package": Package, "users": Users,
  "message-circle": MessageCircle, "mail": Mail, "bell": Bell, "sparkles": Sparkles,
};

export default function SettingsPage() {
  const { user } = useAuth();
  const { theme, toggle } = useTheme();
  const [name, setName] = useState(user?.name || "");
  const [biz, setBiz] = useState("AutoPilot Kirana");
  const [gst, setGst] = useState("07AABCU9603R1ZP");

  return (
    <div className="max-w-4xl mx-auto space-y-6" data-testid="settings-page">
      <div>
        <div className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Settings</div>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight">Preferences</h1>
      </div>

      {/* Business profile */}
      <div className="rounded-2xl border border-border bg-card p-6">
        <div className="flex items-center gap-2 mb-4">
          <Building2 className="w-4 h-4 text-primary"/>
          <div className="font-heading font-bold text-lg">Business profile</div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-6 items-start">
          <div className="flex flex-col items-center gap-3">
            <Avatar className="w-24 h-24"><AvatarImage src={user?.picture}/><AvatarFallback className="text-2xl">{(name || "A")[0]}</AvatarFallback></Avatar>
            <Button variant="outline" size="sm" className="rounded-lg gap-1" data-testid="upload-logo"><Upload className="w-3 h-3"/>Upload logo</Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div><Label>Owner name</Label><Input value={name} onChange={(e) => setName(e.target.value)} className="mt-1"/></div>
            <div><Label>Business name</Label><Input value={biz} onChange={(e) => setBiz(e.target.value)} className="mt-1"/></div>
            <div><Label>GSTIN</Label><Input value={gst} onChange={(e) => setGst(e.target.value)} className="mt-1"/></div>
            <div><Label>Phone</Label><Input placeholder="+91 98xxx xxxxx" className="mt-1"/></div>
            <div className="md:col-span-2"><Label>Address</Label><Input placeholder="Shop 12, Andheri West, Mumbai" className="mt-1"/></div>
            <div className="md:col-span-2"><Label>Email</Label><Input value={user?.email || ""} disabled className="mt-1"/></div>
          </div>
        </div>
        <div className="mt-5 flex justify-end">
          <Button data-testid="save-settings" onClick={() => toast.success("Settings saved")} className="rounded-xl gap-2"><Save className="w-4 h-4"/>Save changes</Button>
        </div>
      </div>

      {/* Theme + Notifications */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="flex items-center gap-2 mb-4"><Palette className="w-4 h-4 text-primary"/><div className="font-heading font-bold">Appearance</div></div>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium">Dark mode</div>
              <div className="text-xs text-muted-foreground">Currently: {theme}</div>
            </div>
            <Switch checked={theme === "dark"} onCheckedChange={toggle} data-testid="dark-mode-switch"/>
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="flex items-center gap-2 mb-4"><Bell className="w-4 h-4 text-primary"/><div className="font-heading font-bold">Notifications</div></div>
          {[
            { label: "Order updates", val: true },
            { label: "Payment reminders", val: true },
            { label: "Low stock alerts", val: true },
            { label: "Weekly digest", val: false },
          ].map((n, i) => (
            <div key={n.label} className={`flex items-center justify-between py-2 ${i>0 && "border-t border-border"}`}>
              <span className="text-sm">{n.label}</span>
              <Switch defaultChecked={n.val} data-testid={`notif-${n.label.toLowerCase().replace(/\s/g,'-')}`}/>
            </div>
          ))}
        </div>
      </div>

      {/* AI Automations */}
      <div className="rounded-2xl border border-border bg-card p-6">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-4 h-4 text-primary"/>
          <div className="font-heading font-bold text-lg">AI Automations</div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {AUTOMATIONS.map((a) => {
            const Icon = AUTOMATION_ICONS[a.icon] || Sparkles;
            return (
              <div key={a.key} data-testid={`automation-${a.key}`} className="rounded-2xl border border-border p-4 hover:border-primary/40 transition">
                <div className="flex items-start justify-between">
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-blue-600/10 to-purple-600/10 grid place-items-center"><Icon className="w-4 h-4 text-primary"/></div>
                  <Switch defaultChecked={a.enabled}/>
                </div>
                <div className="mt-3 font-heading font-bold text-sm">{a.name}</div>
                <div className="text-xs text-muted-foreground mt-1 leading-relaxed">{a.desc}</div>
                <div className="text-[10px] text-muted-foreground mt-2">{a.runs} runs this month</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
