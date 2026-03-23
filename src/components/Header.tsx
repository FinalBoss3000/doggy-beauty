import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "#home", label: "בית" },
  { href: "#services", label: "שירותים" },
  { href: "#before-after", label: "לפני ואחרי" },
  { href: "#reviews", label: "ביקורות" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-card-strong py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto max-w-6xl flex items-center justify-between px-4">
        {/* Logo - right side in RTL */}
        <a href="#home" className="flex items-center gap-2">
          <span className="text-2xl">🐩</span>
          <span className="text-xl font-bold text-foreground">דוגי ביוטי</span>
        </a>

        {/* Desktop nav - left side in RTL */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors duration-200"
            >
              {l.label}
            </a>
          ))}
          <a href="#booking" className="btn-luxury text-sm">
            קבע תור עכשיו
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden glass-card-strong mx-4 mt-2 rounded-xl p-4 space-y-3"
        >
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="block py-2 text-foreground/80 hover:text-primary transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#booking"
            onClick={() => setMenuOpen(false)}
            className="btn-luxury block text-center text-sm"
          >
            קבע תור עכשיו
          </a>
        </motion.div>
      )}
    </motion.header>
  );
}
