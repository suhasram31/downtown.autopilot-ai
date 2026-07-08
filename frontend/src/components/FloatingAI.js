import { useState } from "react";
import { Sparkles, X } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

export default function FloatingAI() {
  const navigate = useNavigate();
  const location = useLocation();
  const [showTip, setShowTip] = useState(false);

  if (location.pathname.startsWith("/ai")) return null;
  if (location.pathname === "/login") return null;

  return (
    <>
      <AnimatePresence>
        {showTip && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            className="fixed bottom-24 left-6 z-[9998] max-w-xs glass rounded-2xl p-4 shadow-2xl"
            data-testid="floating-ai-tip"
          >
            <div className="flex items-start gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 grid place-items-center shrink-0">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div className="text-sm">
                <div className="font-semibold">Ask AutoPilot</div>
                <div className="text-muted-foreground text-xs mt-0.5">
                  {`"How much did I earn today?" · "Show low stock items"`}
                </div>
              </div>
              <button onClick={() => setShowTip(false)} className="text-muted-foreground hover:text-foreground">
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        data-testid="floating-ai-btn"
        onClick={() => navigate("/ai")}
        onMouseEnter={() => setShowTip(true)}
        onMouseLeave={() => setShowTip(false)}
        className="fixed bottom-6 left-6 z-[9999] w-14 h-14 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 shadow-2xl shadow-purple-600/30 grid place-items-center text-white pulse-ring hover:scale-105 transition"
        aria-label="Open AI Employee"
      >
        <Sparkles className="w-6 h-6" />
      </button>
    </>
  );
}
