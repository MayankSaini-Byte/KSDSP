import { NavLink } from 'react-router-dom'

export default function Navbar() {
  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/journey", label: "Journey" },
    { to: "/skills", label: "Skills" },
    { to: "/projects", label: "Projects" },
    { to: "/contact", label: "Contact" }
  ]

  return (
    <nav className="fixed top-8 w-full z-50 glass-panel border-b border-on-surface/10">
      <div className="max-w-[1200px] mx-auto px-margin-desktop flex justify-between items-center h-16">
        <div className="font-headline-md text-headline-md font-bold tracking-tighter text-on-surface mix-blend-difference">
          KM.DS
        </div>
        <div className="hidden md:flex gap-8 items-center font-meta-code text-meta-code">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                isActive
                  ? "text-primary font-bold border-b-2 border-primary pb-1"
                  : "text-on-surface-variant hover:text-primary transition-colors"
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
        <div className="font-meta-code text-meta-code text-primary flex items-center gap-2">
          <span className="w-2 h-2 bg-secondary rounded-full amber-pulse hidden md:inline-block"></span>
          [Live Status]
        </div>
      </div>
    </nav>
  )
}
