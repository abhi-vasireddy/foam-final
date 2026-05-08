import { motion } from "framer-motion";
import { Sofa, Package, Car, Bed } from "lucide-react";

const INDUSTRIES = [
  { icon: Sofa, name: "Furniture", text: "Premium cushioning that retains its shape through a decade of use." },
  { icon: Package, name: "Packaging", text: "Anti-static, custom-cut protection for the world's most fragile shipments." },
  { icon: Car, name: "Automotive", text: "OEM-certified seat foams built for thermal and impact stability." },
  { icon: Bed, name: "Bedding", text: "Luxury sleep layers tuned for hospitality and high-end retail." },
];

export function Industries() {
  return (
    <section id="industries" className="relative py-32 px-6 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.8 }}
          className="max-w-2xl mb-16"
        >
          <div className="text-[11px] tracking-[0.3em] uppercase text-[var(--glow)] mb-3">Industries</div>
          <h2 className="font-display text-5xl md:text-7xl font-semibold tracking-tighter">
            Trusted across <span className="text-gradient">four worlds.</span>
          </h2>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {INDUSTRIES.map((it, i) => (
            <motion.div
              key={it.name}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass rounded-3xl p-8 group hover:bg-white/[0.06] transition-colors"
            >
              <div className="size-12 rounded-2xl glass grid place-items-center mb-6 group-hover:shadow-[0_0_24px_var(--glow)] transition-shadow">
                <it.icon className="size-5 text-[var(--glow)]" />
              </div>
              <h3 className="font-display text-2xl mb-2">{it.name}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{it.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
