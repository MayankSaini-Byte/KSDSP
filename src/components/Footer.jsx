export default function Footer() {
  return (
    <footer className="w-full mt-24 glass-panel border-t border-on-surface/10 relative z-20">
      <div className="max-w-[1200px] mx-auto px-margin-desktop py-16 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="font-display text-2xl font-bold tracking-tighter text-on-surface">
          KM.DS
        </div>
        <div className="font-meta-code text-[11px] uppercase tracking-widest text-on-surface-variant text-center md:text-left flex flex-col gap-1 items-center md:items-start">
          <span className="">Handcrafted with curiosity and 0.12s of compute.</span>
          <span className="opacity-60">© 2024 Kshitij Maheshwari. System v2.0</span>
        </div>
        <div className="flex gap-8 font-meta-code text-sm">
          <a className="text-on-surface-variant hover:text-primary transition-colors relative group" href="#">
            GitHub
            <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-primary group-hover:w-full transition-all duration-300"></span>
          </a>
          <a className="text-on-surface-variant hover:text-primary transition-colors relative group" href="#">
            LinkedIn
            <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-primary group-hover:w-full transition-all duration-300"></span>
          </a>
          <a className="text-on-surface-variant hover:text-primary transition-colors relative group" href="#">
            Twitter
            <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-primary group-hover:w-full transition-all duration-300"></span>
          </a>
        </div>
      </div>
    </footer>
  )
}
