import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Check, Package } from "lucide-react";

const STORAGE = "novafoam_sample_phones";

export function SampleOrder() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [err, setErr] = useState("");
  const [form, setForm] = useState({ name: "", email: "", business: "", address: "", foam: "PU Foam Sheet" });
  const [done, setDone] = useState(false);

  const reset = () => { setStep(0); setPhone(""); setOtp(""); setErr(""); setDone(false); };

  const next = () => {
    setErr("");
    if (step === 0) {
      if (!/^\d{10}$/.test(phone)) return setErr("Enter a valid 10-digit number");
      const used: string[] = JSON.parse(localStorage.getItem(STORAGE) || "[]");
      if (used.includes(phone)) return setErr("Sample already requested with this number");
      setStep(1);
    } else if (step === 1) {
      if (otp.length !== 4) return setErr("Enter the 4-digit OTP (any digits)");
      setStep(2);
    } else {
      const used: string[] = JSON.parse(localStorage.getItem(STORAGE) || "[]");
      localStorage.setItem(STORAGE, JSON.stringify([...used, phone]));
      setDone(true);
    }
  };

  return (
    <section id="sample" className="relative py-24 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="glass-strong rounded-3xl p-10 md:p-16 grid md:grid-cols-2 gap-10 items-center overflow-hidden relative">
          <div className="absolute -right-20 -bottom-20 size-72 rounded-full bg-[var(--glow)]/20 blur-3xl" />
          <div className="relative">
            <div className="text-[11px] tracking-[0.3em] uppercase text-[var(--glow)] mb-3">Try Before You Buy</div>
            <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-tighter">Order a complimentary sample.</h2>
            <p className="text-muted-foreground mt-5 max-w-md">One free sample per business. Verified delivery. Touch our materials before you commit.</p>
          </div>
          <div className="relative">
            <button onClick={() => { setOpen(true); reset(); }} className="w-full md:w-auto rounded-full bg-foreground text-background px-8 py-4 text-sm font-medium glow-ring hover:scale-[1.02] transition-transform inline-flex items-center gap-3">
              <Package className="size-4" /> Request Sample
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] grid place-items-center p-4 bg-background/80"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ y: 40, opacity: 0, scale: 0.96 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 40, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong rounded-3xl w-full max-w-md p-8"
            >
              {!done ? (
                <>
                  <div className="text-[10px] tracking-[0.25em] uppercase text-[var(--glow)] mb-2">Step {step + 1} / 3</div>
                  <h3 className="font-display text-2xl mb-6">
                    {step === 0 && "Verify your number"}
                    {step === 1 && "Enter OTP"}
                    {step === 2 && "Your details"}
                  </h3>
                  <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                    {step === 0 && (
                      <input value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                        placeholder="Mobile number" className="w-full rounded-2xl glass px-4 py-3.5 text-sm focus:outline-none" />
                    )}
                    {step === 1 && (
                      <>
                        <p className="text-xs text-muted-foreground mb-3">A 4-digit OTP was sent to +91 {phone} (demo: enter any 4 digits)</p>
                        <input value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 4))}
                          placeholder="• • • •" className="w-full rounded-2xl glass px-4 py-3.5 text-center tracking-[0.5em] focus:outline-none" />
                      </>
                    )}
                    {step === 2 && (
                      <div className="space-y-3">
                        {(["name", "email", "business", "address"] as const).map((k) => (
                          <input key={k} value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })}
                            placeholder={k[0].toUpperCase() + k.slice(1)} className="w-full rounded-2xl glass px-4 py-3 text-sm focus:outline-none" />
                        ))}
                        <select value={form.foam} onChange={(e) => setForm({ ...form, foam: e.target.value })}
                          className="w-full rounded-2xl glass px-4 py-3 text-sm focus:outline-none">
                          {["PU Foam Sheet", "High Density", "Memory Foam", "Acoustic", "Custom"].map(s => <option key={s} className="bg-[var(--ink)]">{s}</option>)}
                        </select>
                      </div>
                    )}
                  </motion.div>
                  {err && <div className="text-destructive text-xs mt-3">{err}</div>}
                  <button onClick={next} className="mt-6 w-full rounded-full bg-foreground text-background py-3 text-sm font-medium glow-ring">
                    {step === 2 ? "Submit" : "Continue"}
                  </button>
                </>
              ) : (
                <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center py-6">
                  <div className="size-20 mx-auto rounded-full bg-[var(--glow)]/20 grid place-items-center glow-ring mb-6">
                    <Check className="size-10 text-[var(--glow)]" />
                  </div>
                  <h4 className="font-display text-2xl">Sample on its way.</h4>
                  <p className="text-sm text-muted-foreground mt-2">Track updates on +91 {phone}.</p>
                  <button onClick={() => setOpen(false)} className="mt-6 rounded-full glass px-6 py-2.5 text-sm">Close</button>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
