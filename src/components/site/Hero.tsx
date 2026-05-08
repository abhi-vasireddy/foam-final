import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Sparkles, ChevronDown } from "lucide-react";
import heroImg from "@/assets/hero-foam.jpg";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section ref={ref} id="top" className="relative h-[100svh] min-h-[700px] w-full overflow-hidden">
      <motion.div style={{ scale, y }} className="absolute inset-0">
        <img src={heroImg} alt="Engineered foam" className="size-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background/30" />
      </motion.div>

      {/* floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 18 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-white/40 blur-[1px]"
            style={{
              width: Math.random() * 4 + 1,
              height: Math.random() * 4 + 1,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -60, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 6 + Math.random() * 6,
              repeat: Infinity,
              delay: Math.random() * 4,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <motion.div style={{ opacity }} className="relative z-10 h-full flex flex-col justify-center items-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs text-muted-foreground mb-8"
        >
          <Sparkles className="size-3.5 text-[var(--glow)]" />
          Precision foam engineering — since 2014
        </motion.div>

        <h1 className="font-display text-[clamp(2.75rem,8vw,7rem)] font-semibold leading-[0.95] tracking-tighter max-w-5xl">
          {"Engineered Foam".split(" ").map((w, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 0.5 + i * 0.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block mr-4"
            >
              {w}
            </motion.span>
          ))}
          <br />
          <motion.span
            initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.8, duration: 0.9 }}
            className="inline-block text-gradient"
          >
            for Modern Industry.
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="mt-8 text-lg md:text-xl text-muted-foreground max-w-xl"
        >
          Precision. Durability. Performance — crafted by NovaFoam for the world's most demanding products.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <a href="#contact" className="group relative rounded-full bg-foreground text-background px-7 py-3.5 text-sm font-medium hover:scale-[1.03] transition-transform glow-ring">
            <span className="inline-flex items-center gap-2">Get a Quote <ArrowRight className="size-4 group-hover:translate-x-0.5 transition-transform" /></span>
          </a>
          <a href="#sample" className="rounded-full glass hover:bg-white/10 transition-colors px-7 py-3.5 text-sm font-medium">
            Order Sample
          </a>
          <a href="#products" className="rounded-full px-7 py-3.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Explore Products →
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        style={{ opacity }}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground flex flex-col items-center gap-1 text-[10px] tracking-[0.3em] uppercase"
      >
        Scroll
        <ChevronDown className="size-4" />
      </motion.div>
    </section>
  );
}
