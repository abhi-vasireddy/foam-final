import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Activity, Package, Users, TrendingUp } from "lucide-react";

const SEEDS = [
  { icon: Activity, label: "Live Inquiries", base: 12, range: 4 },
  { icon: Package, label: "Samples Today", base: 47, range: 8 },
  { icon: Users, label: "Active Clients", base: 528, range: 6 },
  { icon: TrendingUp, label: "Orders Processed", base: 1842, range: 12 },
];

export function LiveActivity() {
  const [vals, setVals] = useState(SEEDS.map((s) => s.base));
  useEffect(() => {
    const t = setInterval(() => {
      setVals((v) => v.map((x, i) => x + Math.floor(Math.random() * SEEDS[i].range)));
    }, 2800);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative py-24 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="glass-strong rounded-3xl p-8 md:p-10">
          <div className="flex items-center gap-3 mb-8">
            <span className="relative flex size-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--glow)] opacity-75" />
              <span className="relative inline-flex rounded-full size-2.5 bg-[var(--glow)]" />
            </span>
            <span className="text-[11px] tracking-[0.3em] uppercase text-muted-foreground">Live · Right now</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {SEEDS.map((s, i) => (
              <div key={s.label}>
                <s.icon className="size-5 text-[var(--glow)] mb-3" />
                <motion.div key={vals[i]} initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="font-display text-3xl md:text-4xl tracking-tight">
                  {vals[i].toLocaleString()}
                </motion.div>
                <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
