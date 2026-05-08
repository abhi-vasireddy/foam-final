import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-store";

export function Nav() {
  const { setOpen, count } = useCart();
  const c = count();
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 inset-x-0 z-50"
    >
      <div className="mx-auto max-w-7xl px-6 mt-4">
        <div className="glass rounded-full px-6 py-3 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2 font-display font-semibold tracking-tight">
            <span className="size-2 rounded-full bg-[var(--glow)] shadow-[0_0_12px_var(--glow)]" />
            NOVAFOAM
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#products" className="hover:text-foreground transition-colors">Products</a>
            <a href="#industries" className="hover:text-foreground transition-colors">Industries</a>
            <a href="#why" className="hover:text-foreground transition-colors">Why us</a>
            <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
          </nav>
          <button
            onClick={() => setOpen(true)}
            className="relative flex items-center gap-2 rounded-full bg-foreground/10 hover:bg-foreground/20 transition-colors px-4 py-2 text-sm"
          >
            <ShoppingBag className="size-4" />
            <span className="hidden sm:inline">Cart</span>
            {c > 0 && (
              <span className="absolute -top-1 -right-1 size-5 rounded-full bg-[var(--glow)] text-[10px] font-semibold text-background grid place-items-center">{c}</span>
            )}
          </button>
        </div>
      </div>
    </motion.header>
  );
}
