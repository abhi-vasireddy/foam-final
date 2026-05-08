import { motion, useInView, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const STATS = [
  { value: 500, suffix: "+", label: "Active Clients" },
  { value: 10, suffix: "+ yrs", label: "Experience" },
  { value: 24, suffix: "/7", label: "Bulk Supply" },
  { value: 28, suffix: "", label: "States Served" },
];

const FEATURES = ["Precision manufacturing", "Custom formulations", "Fast nationwide delivery", "Industrial-grade reliability", "Sustainable processes"];

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 2, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{n}{suffix}</span>;
}

export function WhyUs() {
  return (
    <section id="why" className="relative py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.8 }}
          className="max-w-3xl mb-16"
        >
          <div className="text-[11px] tracking-[0.3em] uppercase text-[var(--glow)] mb-3">Why NovaFoam</div>
          <h2 className="font-display text-5xl md:text-7xl font-semibold tracking-tighter">
            A decade of <span className="text-gradient">precision at scale.</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.08 }}
              className="glass rounded-3xl p-8"
            >
              <div className="font-display text-5xl md:text-6xl tracking-tighter">
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <div className="text-sm text-muted-foreground mt-2">{s.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="glass-strong rounded-3xl p-10 md:p-14 grid md:grid-cols-2 gap-10">
          <div>
            <h3 className="font-display text-3xl md:text-4xl tracking-tight">Built for the world's most demanding products.</h3>
            <p className="text-muted-foreground mt-4">From hospital-grade mattress cores to OEM automotive trim, every block leaves our line audited and certified.</p>
          </div>
          <ul className="space-y-3">
            {FEATURES.map((f, i) => (
              <motion.li
                key={f}
                initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }}
                className="flex items-center gap-3 text-sm"
              >
                <span className="size-1.5 rounded-full bg-[var(--glow)] shadow-[0_0_8px_var(--glow)]" />
                {f}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
