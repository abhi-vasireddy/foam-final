import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, Check } from "lucide-react";

export function Contact() {
  const [sent, setSent] = useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => setSent(true), 600);
  };
  return (
    <section id="contact" className="relative py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.8 }}
          className="max-w-2xl mb-16"
        >
          <div className="text-[11px] tracking-[0.3em] uppercase text-[var(--glow)] mb-3">Contact</div>
          <h2 className="font-display text-5xl md:text-7xl font-semibold tracking-tighter">
            Let's <span className="text-gradient">build something.</span>
          </h2>
        </motion.div>
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="glass-strong rounded-3xl p-10 space-y-8">
            <ContactRow icon={MapPin} label="Headquarters" value="Plot 42, Industrial Park, Mumbai 400070, IN" />
            <ContactRow icon={Mail} label="Email" value="hello@novafoam.io" />
            <ContactRow icon={Phone} label="Phone" value="+91 98765 43210" />
            <ContactRow icon={Clock} label="Hours" value="Mon–Sat · 09:00 – 19:00 IST" />
          </div>
          <form onSubmit={submit} className="glass rounded-3xl p-10 space-y-4 relative">
            {sent ? (
              <div className="text-center py-12">
                <div className="size-16 mx-auto rounded-full bg-[var(--glow)]/20 grid place-items-center glow-ring mb-4">
                  <Check className="size-8 text-[var(--glow)]" />
                </div>
                <h4 className="font-display text-2xl">Inquiry received.</h4>
                <p className="text-sm text-muted-foreground mt-2">We've received your inquiry. Our team will contact you shortly.</p>
              </div>
            ) : (
              <>
                <Input label="Name" />
                <Input label="Phone" />
                <Input label="Email" type="email" />
                <Input label="Requirement" textarea />
                <button type="submit" className="w-full rounded-full bg-foreground text-background py-3.5 text-sm font-medium glow-ring inline-flex items-center justify-center gap-2 hover:scale-[1.01] transition-transform">
                  <Send className="size-4" /> Send Inquiry
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function ContactRow({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="flex gap-4">
      <div className="size-11 rounded-2xl glass grid place-items-center shrink-0">
        <Icon className="size-4 text-[var(--glow)]" />
      </div>
      <div>
        <div className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{label}</div>
        <div className="font-display mt-1">{value}</div>
      </div>
    </div>
  );
}

function Input({ label, type = "text", textarea = false }: { label: string; type?: string; textarea?: boolean }) {
  return (
    <label className="block">
      <div className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-2">{label}</div>
      {textarea ? (
        <textarea rows={4} className="w-full rounded-2xl glass px-4 py-3 text-sm focus:outline-none focus:border-[var(--glow)] transition-colors resize-none" />
      ) : (
        <input type={type} className="w-full rounded-2xl glass px-4 py-3 text-sm focus:outline-none focus:border-[var(--glow)] transition-colors" />
      )}
    </label>
  );
}
