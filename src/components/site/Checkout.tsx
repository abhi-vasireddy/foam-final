import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Check, X } from "lucide-react";
import { useCart } from "@/lib/cart-store";

const STEPS = ["Customer", "Business", "Delivery", "Summary"];

export function Checkout({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { items, subtotal, clear, setOpen } = useCart();
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);

  const close = () => {
    onClose(); setStep(0); setDone(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] grid place-items-center p-4 bg-background/80"
          onClick={close}
        >
          <motion.div
            initial={{ y: 40, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-strong rounded-3xl w-full max-w-2xl p-8 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-display text-2xl">{done ? "Order Confirmed" : "Checkout"}</h3>
              <button onClick={close} className="size-9 grid place-items-center rounded-full glass hover:bg-white/10">
                <X className="size-4" />
              </button>
            </div>

            {!done && (
              <>
                <div className="flex items-center gap-2 mb-8">
                  {STEPS.map((s, i) => (
                    <div key={s} className="flex-1 flex items-center gap-2">
                      <div className={`flex-1 h-1 rounded-full ${i <= step ? "bg-[var(--glow)]" : "bg-white/10"}`} />
                    </div>
                  ))}
                </div>
                <div className="text-[11px] tracking-[0.25em] uppercase text-[var(--glow)] mb-1">Step {step + 1} / 4</div>
                <h4 className="font-display text-xl mb-6">{STEPS[step]}</h4>

                <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="grid sm:grid-cols-2 gap-4">
                  {step === 0 && <>
                    <Field label="Full Name" /><Field label="Email" type="email" /><Field label="Phone" /><Field label="Position" />
                  </>}
                  {step === 1 && <>
                    <Field label="Company Name" /><Field label="GST / Tax ID" /><Field label="Industry" /><Field label="Website" />
                  </>}
                  {step === 2 && <>
                    <Field label="Address" full /><Field label="City" /><Field label="Postal Code" /><Field label="Delivery Notes" full />
                  </>}
                  {step === 3 && (
                    <div className="sm:col-span-2 space-y-3">
                      {items.map(i => (
                        <div key={i.uid} className="flex justify-between glass rounded-xl p-3 text-sm">
                          <span>{i.product.name} × {i.quantity}</span>
                          <span className="font-display">${(i.unitPrice * i.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                      <div className="flex justify-between pt-3 border-t border-white/10">
                        <span className="text-muted-foreground">Total</span>
                        <span className="font-display text-2xl">${subtotal().toFixed(2)}</span>
                      </div>
                    </div>
                  )}
                </motion.div>

                <div className="flex justify-between mt-8">
                  <button
                    onClick={() => setStep(Math.max(0, step - 1))}
                    disabled={step === 0}
                    className="rounded-full glass hover:bg-white/10 px-5 py-2.5 text-sm disabled:opacity-30"
                  >Back</button>
                  <button
                    onClick={() => {
                      if (step < 3) setStep(step + 1);
                      else { setDone(true); clear(); setTimeout(() => setOpen(false), 100); }
                    }}
                    className="rounded-full bg-foreground text-background px-6 py-2.5 text-sm font-medium glow-ring"
                  >{step === 3 ? "Place Order" : "Continue"}</button>
                </div>
              </>
            )}

            {done && (
              <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring" }} className="text-center py-12">
                <div className="size-20 mx-auto rounded-full bg-[var(--glow)]/20 grid place-items-center glow-ring mb-6">
                  <Check className="size-10 text-[var(--glow)]" />
                </div>
                <h4 className="font-display text-3xl mb-2">Thank you.</h4>
                <p className="text-muted-foreground">Your order has been placed.<br />Our team will reach out within 24 hours.</p>
                <button onClick={close} className="mt-8 rounded-full bg-foreground text-background px-8 py-3 text-sm font-medium">Close</button>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Field({ label, type = "text", full = false }: { label: string; type?: string; full?: boolean }) {
  return (
    <label className={`block ${full ? "sm:col-span-2" : ""}`}>
      <div className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-2">{label}</div>
      <input type={type} className="w-full rounded-2xl glass px-4 py-3 text-sm focus:outline-none focus:border-[var(--glow)] transition-colors" />
    </label>
  );
}
