import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import hero from "@/assets/hero-foam.jpg";

export function Cinematic() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.1]);
  const textY = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);

  return (
    <section ref={ref} className="relative h-[120vh] overflow-hidden">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img src={hero} alt="Foam detail" className="size-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
        <div className="absolute inset-0 bg-background/40" />
      </motion.div>
      <motion.div style={{ y: textY }} className="sticky top-0 h-screen flex items-center justify-center px-6">
        <div className="max-w-4xl text-center">
          <div className="text-[11px] tracking-[0.3em] uppercase text-[var(--glow)] mb-4">The Material</div>
          <h2 className="font-display text-5xl md:text-8xl font-semibold tracking-tighter leading-[0.95]">
            Every cell, <br/><span className="text-gradient">engineered.</span>
          </h2>
          <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Density tuned to the gram. Resilience measured to the cycle. Durability proven across millions of compression tests.
          </p>
          <div className="grid grid-cols-3 gap-4 mt-14 max-w-2xl mx-auto">
            {[
              ["35–80", "kg/m³ density"],
              ["95%", "shape retention"],
              ["1M+", "compression cycles"],
            ].map(([n, l]) => (
              <div key={l} className="glass rounded-2xl p-5">
                <div className="font-display text-2xl md:text-3xl">{n}</div>
                <div className="text-xs text-muted-foreground mt-1">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
