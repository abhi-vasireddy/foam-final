import { AnimatePresence, motion } from "framer-motion";
import { X, Trash2 } from "lucide-react";
import { useCart } from "@/lib/cart-store";
import { useState } from "react";
import { Checkout } from "./Checkout";

export function Cart() {
  const { open, setOpen, items, remove, update, subtotal, clear } = useCart();
  const [checkout, setCheckout] = useState(false);
  return (
    <>
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[80] bg-background/60 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 220 }}
            className="fixed right-0 top-0 bottom-0 z-[90] w-full max-w-md glass-strong flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <h3 className="font-display text-xl">Your Cart</h3>
              <button onClick={() => setOpen(false)} className="size-9 grid place-items-center rounded-full glass hover:bg-white/10">
                <X className="size-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 && (
                <div className="h-full grid place-items-center text-muted-foreground text-sm text-center">
                  Your cart is empty.<br />Configure a product to begin.
                </div>
              )}
              <AnimatePresence>
                {items.map((i) => (
                  <motion.div
                    key={i.uid}
                    layout
                    initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }}
                    className="glass rounded-2xl p-4 flex gap-4"
                  >
                    <img src={i.product.image} alt="" className="size-16 rounded-xl object-cover" />
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between gap-2">
                        <div className="font-display truncate">{i.product.name}</div>
                        <button onClick={() => remove(i.uid)} className="text-muted-foreground hover:text-destructive">
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                      <div className="text-xs text-muted-foreground mt-0.5">{i.color} · {i.density} kg/m³ · {i.thickness}mm · {i.size}</div>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center glass rounded-full text-sm">
                          <button onClick={() => update(i.uid, i.quantity - 1)} className="size-7 grid place-items-center">−</button>
                          <span className="w-6 text-center">{i.quantity}</span>
                          <button onClick={() => update(i.uid, i.quantity + 1)} className="size-7 grid place-items-center">+</button>
                        </div>
                        <div className="font-display">${(i.unitPrice * i.quantity).toFixed(2)}</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            <div className="p-6 border-t border-white/10 space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-display text-xl">${subtotal().toFixed(2)}</span>
              </div>
              <button
                disabled={items.length === 0}
                onClick={() => setCheckout(true)}
                className="w-full rounded-full bg-foreground text-background py-3.5 text-sm font-medium disabled:opacity-40 disabled:cursor-not-allowed glow-ring hover:scale-[1.02] transition-transform"
              >
                Checkout
              </button>
              {items.length > 0 && (
                <button onClick={clear} className="w-full text-xs text-muted-foreground hover:text-foreground transition-colors">Clear cart</button>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
    <Checkout open={checkout} onClose={() => setCheckout(false)} />
    </>
  );
}
