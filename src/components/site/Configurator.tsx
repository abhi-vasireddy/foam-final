import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useState, useEffect } from "react";
import type { Product } from "@/lib/products";
import { COLORS } from "@/lib/products";
import { useCart } from "@/lib/cart-store";

export function Configurator({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const { add } = useCart();
  const [color, setColor] = useState("White");
  const [density, setDensity] = useState(30);
  const [thickness, setThickness] = useState(50);
  const [size, setSize] = useState("100×200 cm");
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (product) {
      setColor("White"); setDensity(30); setThickness(50); setSize("100×200 cm"); setQty(1);
    }
  }, [product]);

  if (!product) return null;
  const unitPrice = (product.startingPrice || 4000) + (density * 30) + (thickness * 10);
  const total = unitPrice * qty;
  const selected = COLORS.find((c) => c.name === color);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] grid place-items-center p-4 bg-background/70"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 40, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-strong rounded-3xl w-full max-w-5xl max-h-[90vh] overflow-y-auto grid md:grid-cols-2 gap-0"
          >
            <div className="relative aspect-square md:aspect-auto bg-gradient-to-br from-[var(--midnight)] to-[var(--ink)] overflow-hidden">
              <motion.img
                key={color}
                initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                src={product.image} alt={product.name}
                className="size-full object-cover"
                style={{ filter: `hue-rotate(${color === "White" ? 0 : color === "Blue" ? 200 : color === "Red" ? 340 : color === "Green" ? 120 : color === "Yellow" ? 50 : 0}deg) saturate(${color === "White" || color === "Grey" || color === "Black" ? 0.2 : 1.2}) brightness(${color === "Black" ? 0.4 : color === "Grey" ? 0.7 : 1})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <div className="text-[10px] tracking-[0.25em] uppercase text-[var(--glow)]">{product.tag}</div>
                <div className="font-display text-2xl">{product.name}</div>
              </div>
            </div>

            <div className="p-8 space-y-6 relative">
              <button onClick={onClose} className="absolute top-5 right-5 size-9 grid place-items-center rounded-full glass hover:bg-white/10">
                <X className="size-4" />
              </button>

              <div>
                <h3 className="font-display text-2xl mb-1">Customize</h3>
                <p className="text-sm text-muted-foreground">Tune every detail. Live price updates instantly.</p>
              </div>

              <div>
                <Label>Color · {color}</Label>
                <div className="flex flex-wrap gap-2.5 mt-3">
                  {COLORS.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setColor(c.name)}
                      title={c.name}
                      className={`size-9 rounded-full border-2 transition-all ${color === c.name ? "border-[var(--glow)] scale-110 shadow-[0_0_16px_var(--glow)]" : "border-white/20 hover:scale-105"}`}
                      style={{ background: c.hex }}
                    />
                  ))}
                </div>
              </div>

              <Slider label="Density" value={density} min={15} max={80} unit="kg/m³" onChange={setDensity} />
              <Slider label="Thickness" value={thickness} min={10} max={200} unit="mm" onChange={setThickness} />

              <div>
                <Label>Size</Label>
                <select
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  className="mt-3 w-full rounded-2xl glass px-4 py-3 text-sm focus:outline-none focus:border-[var(--glow)]"
                >
                  {["50×100 cm", "100×200 cm", "150×200 cm", "200×200 cm", "Custom"].map(s => <option key={s} className="bg-[var(--ink)]">{s}</option>)}
                </select>
              </div>

              <div className="flex items-center gap-3">
                <Label>Quantity</Label>
                <div className="ml-auto flex items-center glass rounded-full">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} className="size-9 grid place-items-center hover:bg-white/10 rounded-full">−</button>
                  <span className="w-10 text-center text-sm">{qty}</span>
                  <button onClick={() => setQty(qty + 1)} className="size-9 grid place-items-center hover:bg-white/10 rounded-full">+</button>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-end justify-between">
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Total</div>
                  <div className="font-display text-3xl">₹{total.toFixed(2)}</div>
                </div>
                <button
                  onClick={() => {
                    add({ product, color, density, thickness, size, quantity: qty, unitPrice });
                    onClose();
                  }}
                  className="rounded-full bg-foreground text-background px-6 py-3.5 text-sm font-medium glow-ring hover:scale-[1.03] transition-transform"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <div className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground">{children}</div>;
}

function Slider({ label, value, min, max, unit, onChange }: { label: string; value: number; min: number; max: number; unit: string; onChange: (n: number) => void }) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <Label>{label}</Label>
        <div className="text-sm font-display">{value} <span className="text-muted-foreground text-xs">{unit}</span></div>
      </div>
      <input
        type="range" min={min} max={max} value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 w-full accent-[var(--glow)]"
      />
    </div>
  );
}
