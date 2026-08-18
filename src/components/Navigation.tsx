import React, { useState } from "react"
import { Menu, X } from "lucide-react"

interface NavLink {
  label: string
  href: string
  active?: boolean
}

const navLinks: NavLink[] = [
  { label: "Home", href: "#", active: true },
  { label: "Stories", href: "#stories" },
  { label: "Heritage Map", href: "#map" },
  { label: "Interview", href: "#interview" },
  { label: "About", href: "#about" },
]

interface NavigationProps {
  onNavigateToMap?: () => void
}

export const Navigation: React.FC<NavigationProps> = ({ onNavigateToMap }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, label: string) => {
    if (label === "Heritage Map" && onNavigateToMap) {
      e.preventDefault()
      onNavigateToMap()
    }
  }

  return (
    <header className="relative z-10 w-full">
      <nav className="max-w-7xl mx-auto flex justify-between items-center px-8 py-6">
        {/* Logo with Staggered Fade-in */}
        <a
          href="#"
          className="font-serif text-3xl tracking-tight text-white select-none hover:opacity-90 transition-opacity animate-fade-rise"
          style={{ animationDelay: "0.05s" }}
        >
          Smriti Kosha
        </a>

        {/* Desktop Navigation Links with Staggered Fade-in & Premium Hovers */}
        <div className="hidden md:flex items-center gap-8 text-sm font-normal">
          {navLinks.map((link, idx) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.label)}
              className={`nav-link-hover opacity-0 animate-fade-rise ${
                link.label === "Home"
                  ? "text-foreground font-medium"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              style={{
                animationDelay: `${0.1 + idx * 0.08}s`,
                animationFillMode: "forwards",
              }}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA Button with Staggered Fade-in & spec highlight */}
        <div 
          className="hidden md:block opacity-0 animate-fade-rise"
          style={{ animationDelay: "0.55s", animationFillMode: "forwards" }}
        >
          <button
            type="button"
            onClick={onNavigateToMap}
            className="liquid-glass rounded-full px-6 py-2.5 text-sm font-medium text-foreground transition-all duration-500 hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
          >
            Explore Memories
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="md:hidden flex items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-muted-foreground hover:text-foreground p-2 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full px-8 py-6 liquid-glass border-t border-border flex flex-col gap-5 z-50">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => {
                setMobileMenuOpen(false)
                handleLinkClick(e, link.label)
              }}
              className={`text-base transition-colors ${
                link.label === "Home"
                  ? "text-foreground font-medium"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false)
              if (onNavigateToMap) onNavigateToMap()
            }}
            className="liquid-glass rounded-full px-6 py-3 text-sm font-medium text-foreground w-full mt-2 hover:scale-[1.02] cursor-pointer"
          >
            Explore Memories
          </button>
        </div>
      )}
    </header>
  )
}
