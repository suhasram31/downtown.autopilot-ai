import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, Lock, Sparkles, ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";

// REMINDER: DO NOT HARDCODE THE URL, OR ADD ANY FALLBACKS OR REDIRECT URLS, THIS BREAKS THE AUTH
const startGoogleLogin = () => {
  const redirect = window.location.origin + "/dashboard";
  window.location.href = `https://auth.emergentagent.com/?redirect=${encodeURIComponent(redirect)}`;
};

export default function Login() {
  const { user, demoLogin } = useAuth();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  if (user) return <Navigate to="/dashboard" replace />;

  const onDemo = async () => {
    try {
      setBusy(true);
      await demoLogin();
      toast.success("Welcome to AutoPilot AI");
      navigate("/dashboard");
    } catch {
      toast.error("Demo login failed. Please retry.");
    } finally {
      setBusy(false);
    }
  };

  const onEmailAuth = async (e) => {
    e.preventDefault();
    // Email/password is intentionally routed through demo login for MVP.
    // Google OAuth is the production auth path.
    await onDemo();
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background">
      {/* Left — brand panel */}
      <div className="relative hidden lg:flex flex-col justify-between p-12 mesh-bg overflow-hidden">
        <div className="flex items-center gap-2 relative z-10">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 grid place-items-center shadow-lg">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="font-heading text-lg font-bold tracking-tight">AutoPilot AI</div>
            <div className="text-xs text-muted-foreground">The AI Employee for Every Small Business</div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 max-w-lg"
        >
          <h1 className="font-heading text-5xl xl:text-6xl font-bold leading-[1.05] tracking-tight">
            One chat replaces
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              your entire back office.
            </span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Invoicing, inventory, CRM, appointments, marketing — done by AI in one place.
            Built for Indian SMBs. Ready in 60 seconds.
          </p>
          <div className="mt-8 flex items-center gap-3 text-sm text-muted-foreground">
            <ShieldCheck className="w-4 h-4 text-green-600" />
            <span>GST-compliant · WhatsApp-native · INR-first</span>
          </div>
        </motion.div>

        <div className="relative z-10 grid grid-cols-3 gap-4 max-w-lg">
          {[
            { k: "18.2%", v: "Revenue lift avg." },
            { k: "6h", v: "Saved weekly" },
            { k: "2,400+", v: "Businesses onboard" },
          ].map((s) => (
            <div key={s.k} className="rounded-2xl bg-white/60 dark:bg-black/40 backdrop-blur-lg border border-white/40 dark:border-white/10 p-4">
              <div className="font-heading text-2xl font-bold">{s.k}</div>
              <div className="text-xs text-muted-foreground">{s.v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right — auth panel */}
      <div className="flex items-center justify-center p-6 sm:p-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md"
        >
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 grid place-items-center shadow-lg">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div className="font-heading text-lg font-bold">AutoPilot AI</div>
          </div>

          <h2 className="font-heading text-3xl font-bold tracking-tight">Sign in to your workspace</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Continue with Google, or try the live demo — no signup needed.
          </p>

          <div className="mt-8 space-y-3">
            <Button
              data-testid="google-login-btn"
              onClick={startGoogleLogin}
              variant="outline"
              className="w-full h-11 gap-3 rounded-xl border-border hover:bg-secondary"
            >
              <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.25 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
              Continue with Google
            </Button>

            <Button
              data-testid="demo-login-btn"
              onClick={onDemo}
              disabled={busy}
              className="w-full h-11 gap-2 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 hover:opacity-95 shadow-lg shadow-blue-600/20"
            >
              <Sparkles className="w-4 h-4" />
              {busy ? "Signing you in..." : "Try the live demo"}
              <ArrowRight className="w-4 h-4 ml-auto" />
            </Button>
          </div>

          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs text-muted-foreground">or with email</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <Tabs defaultValue="login">
            <TabsList className="grid grid-cols-2 mb-4 bg-secondary">
              <TabsTrigger value="login" data-testid="tab-login">Login</TabsTrigger>
              <TabsTrigger value="signup" data-testid="tab-signup">Sign up</TabsTrigger>
            </TabsList>
            <TabsContent value="login">
              <form onSubmit={onEmailAuth} className="space-y-3">
                <div>
                  <Label htmlFor="email">Email</Label>
                  <div className="relative mt-1">
                    <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      data-testid="input-email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-9 h-11 rounded-xl"
                      placeholder="you@business.in"
                    />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password">Password</Label>
                    <button
                      type="button"
                      data-testid="forgot-password-link"
                      className="text-xs text-primary hover:underline"
                      onClick={() => toast.info("Reset link sent (demo)")}
                    >Forgot password?</button>
                  </div>
                  <div className="relative mt-1">
                    <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="password"
                      type="password"
                      data-testid="input-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-9 h-11 rounded-xl"
                      placeholder="••••••••"
                    />
                  </div>
                </div>
                <Button type="submit" data-testid="submit-login-btn" className="w-full h-11 rounded-xl" disabled={busy}>
                  {busy ? "Signing in..." : "Sign in"}
                </Button>
              </form>
            </TabsContent>
            <TabsContent value="signup">
              <form onSubmit={onEmailAuth} className="space-y-3">
                <div>
                  <Label htmlFor="name">Full name</Label>
                  <Input id="name" data-testid="input-name" className="mt-1 h-11 rounded-xl" placeholder="Rajesh Kumar" />
                </div>
                <div>
                  <Label htmlFor="email2">Email</Label>
                  <Input id="email2" type="email" data-testid="input-email-signup" className="mt-1 h-11 rounded-xl" placeholder="you@business.in" />
                </div>
                <div>
                  <Label htmlFor="password2">Password</Label>
                  <Input id="password2" type="password" data-testid="input-password-signup" className="mt-1 h-11 rounded-xl" placeholder="Create a password" />
                </div>
                <Button type="submit" data-testid="submit-signup-btn" className="w-full h-11 rounded-xl">Create account</Button>
              </form>
            </TabsContent>
          </Tabs>

          <p className="mt-6 text-xs text-muted-foreground text-center">
            By continuing you agree to AutoPilot AI&apos;s Terms of Service and Privacy Policy.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
