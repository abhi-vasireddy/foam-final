import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { MessageCircle, Sparkles, Send, X } from "lucide-react";

const PRESETS = [
  { q: "Product information", a: "We manufacture 10 product lines including PU, High-Density, Memory and Acoustic foams. Tap any product card to customize." },
  { q: "Pricing & bulk orders", a: "Bulk pricing kicks in at 100+ units with up to 28% off list. Share your specs in the contact form for a tailored quote." },
  { q: "Delivery timelines", a: "Standard orders ship within 5–7 business days. Custom formulations: 10–14 days. Express options available." },
  { q: "Custom foam solutions", a: "We design bespoke densities, dimensions and certifications — from medical-grade to OEM automotive." },
];

export function FloatingWidgets() {
  const [chatOpen, setChatOpen] = useState(false);
  const [msgs, setMsgs] = useState<{ role: "user" | "bot"; text: string }[]>([
    { role: "bot", text: "Hi, I'm Nova — your foam specialist. How can I help today?" },
  ]);

  const ask = (q: string) => {
    setMsgs((m) => [...m, { role: "user", text: q }]);
    const a = PRESETS.find((p) => p.q === q)?.a ?? "Our team will get back to you shortly.";
    setTimeout(() => setMsgs((m) => [...m, { role: "bot", text: a }]), 600);
  };

  return (
    <>
      {/* WhatsApp */}
      <a
        href="https://wa.me/919876543210?text=Hi%20NovaFoam%2C%20I%27d%20like%20a%20quote"
        target="_blank" rel="noreferrer"
        className="fixed bottom-6 left-6 z-[70] size-14 rounded-full glass-strong grid place-items-center hover:scale-105 transition-transform glow-ring"
        aria-label="WhatsApp"
      >
        <svg viewBox="0 0 24 24" className="size-6 fill-[#25D366]"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9s-.5-.1-.7.1-.8.9-.9 1.1c-.2.2-.3.2-.6.1s-1.2-.5-2.3-1.4c-.9-.8-1.4-1.7-1.6-2s0-.3.1-.4l.4-.5c.1-.2.2-.3.3-.5s0-.4-.1-.5-.7-1.7-1-2.3-.5-.5-.7-.5h-.6c-.2 0-.5.1-.7.4-.2.3-1 .9-1 2.3s1 2.7 1.1 2.9c.1.2 2 3.1 5 4.3.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.6.2-1.2.2-1.4s-.3-.2-.5-.3zM12 22a10 10 0 0 1-5.1-1.4L2 22l1.5-4.7A10 10 0 1 1 12 22z"/></svg>
      </a>

      {/* AI Chat trigger */}
      <button
        onClick={() => setChatOpen(true)}
        className="fixed bottom-6 right-6 z-[70] rounded-full glass-strong px-5 py-3.5 hover:scale-105 transition-transform glow-ring inline-flex items-center gap-2 text-sm"
      >
        <Sparkles className="size-4 text-[var(--glow)]" />
        Ask Nova
      </button>

      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 z-[80] w-[360px] max-w-[calc(100vw-3rem)] glass-strong rounded-3xl flex flex-col overflow-hidden shadow-[var(--shadow-elevate)]"
          >
            <div className="flex items-center justify-between p-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <div className="size-8 rounded-full bg-[var(--glow)]/20 grid place-items-center">
                  <Sparkles className="size-4 text-[var(--glow)]" />
                </div>
                <div>
                  <div className="text-sm font-display">Nova AI</div>
                  <div className="text-[10px] text-[var(--glow)]">● Online</div>
                </div>
              </div>
              <button onClick={() => setChatOpen(false)} className="size-8 grid place-items-center rounded-full hover:bg-white/10">
                <X className="size-4" />
              </button>
            </div>
            <div className="flex-1 max-h-80 overflow-y-auto p-4 space-y-3">
              {msgs.map((m, i) => (
                <motion.div
                  key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm ${m.role === "user" ? "ml-auto bg-foreground text-background" : "glass"}`}
                >{m.text}</motion.div>
              ))}
            </div>
            <div className="p-3 border-t border-white/10 space-y-2">
              <div className="flex flex-wrap gap-1.5">
                {PRESETS.map((p) => (
                  <button key={p.q} onClick={() => ask(p.q)} className="text-[11px] glass rounded-full px-3 py-1.5 hover:bg-white/10 transition-colors">
                    {p.q}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2 glass rounded-full pl-4 pr-1.5 py-1.5">
                <input placeholder="Ask anything…" className="flex-1 bg-transparent text-sm focus:outline-none" />
                <button className="size-8 grid place-items-center rounded-full bg-foreground text-background"><Send className="size-3.5" /></button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
