import { motion } from "framer-motion";
import { useRef, useState } from "react";
import type { Product } from "@/lib/products";
import { useCart } from "@/lib/cart-store";

export function ProductCard({ product, onCustomize, index }: { product: Product; onCustomize: (p: Product) => void; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const { add } = useCart();

  const handleMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const x = ((e.clientX - r.left) / r.width - 0.5) * 10;
    const y = ((e.clientY - r.top) / r.height - 0.5) * -10;
    setTilt({ x, y });
  };
  const reset = () => setTilt({ x: 0, y: 0 });

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ transform: `perspective(1000px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)` }}
      className="group relative glass rounded-3xl p-6 overflow-hidden transition-shadow hover:shadow-[var(--shadow-glow)]"
    >
      <div className="absolute -top-32 -right-32 size-64 rounded-full bg-[var(--glow)]/0 group-hover:bg-[var(--glow)]/15 blur-3xl transition-all duration-700" />
      <div className="aspect-square rounded-2xl overflow-hidden bg-[var(--ink)]/50 mb-5">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-[10px] tracking-[0.25em] uppercase text-[var(--glow)] mb-1">{product.tag}</div>
          <h3 className="font-display text-xl font-semibold">{product.name}</h3>
        </div>
        <div className="text-right">
          <div className="text-[10px] uppercase tracking-wider text-muted-foreground">From</div>
          <div className="font-display text-lg">{product.startingPrice ? `$${product.startingPrice}` : "POA"}</div>
        </div>
      </div>
      <p className="text-sm text-muted-foreground mt-2 leading-relaxed line-clamp-2">{product.description}</p>
      <div className="mt-5 flex items-center gap-2">
        <button
          onClick={() => onCustomize(product)}
          className="flex-1 rounded-full bg-foreground text-background px-4 py-2.5 text-sm font-medium hover:scale-[1.02] transition-transform"
        >
          Customize
        </button>
        <button
          onClick={() => add({
            product,
            color: "White",
            density: 30,
            thickness: 50,
            size: "100×200 cm",
            quantity: 1,
            unitPrice: product.startingPrice || 50,
          })}
          className="rounded-full glass hover:bg-white/10 px-4 py-2.5 text-sm transition-colors"
        >
          Add
        </button>
      </div>
    </motion.div>
  );
}
