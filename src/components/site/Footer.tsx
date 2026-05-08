export function Footer() {
  return (
    <footer className="relative border-t border-white/5 mt-20">
      <div className="mx-auto max-w-7xl px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-2 font-display text-foreground">
          <span className="size-2 rounded-full bg-[var(--glow)]" /> NOVAFOAM
        </div>
        <div>© {new Date().getFullYear()} NovaFoam Industries. Engineered with precision.</div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-foreground">Privacy</a>
          <a href="#" className="hover:text-foreground">Terms</a>
        </div>
      </div>
    </footer>
  );
}
