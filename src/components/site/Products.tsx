import { useState } from "react";
import { motion } from "framer-motion";
import { PRODUCTS, type Product } from "@/lib/products";
import { ProductCard } from "./ProductCard";
import { Configurator } from "./Configurator";

export function Products() {
  const [active, setActive] = useState<Product | null>(null);
  return (
    <section id="products" className="relative py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
        >
          <div>
            <div className="text-[11px] tracking-[0.3em] uppercase text-[var(--glow)] mb-3">Catalogue</div>
            <h2 className="font-display text-5xl md:text-7xl font-semibold tracking-tighter max-w-2xl">
              Ten products. <span className="text-gradient">Infinite configurations.</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm">Every block is engineered, every spec adjustable. Build the foam your product deserves.</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {PRODUCTS.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} onCustomize={setActive} />
          ))}
        </div>
      </div>
      <Configurator product={active} onClose={() => setActive(null)} />
    </section>
  );
}
