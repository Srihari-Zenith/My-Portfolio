
import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Achievements", href: "#achievements" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="fixed inset-x-0 top-0 z-50 w-full"
    >
      <nav className="w-full border-b border-white/5 bg-[#11111b]/90 backdrop-blur-xl">
        <div className="relative mx-auto flex w-full max-w-7xl items-center justify-center px-5 py-4 sm:px-8 md:px-10 md:py-5">

          {/* Desktop Navigation */}
          <div className="hidden items-center justify-center gap-6 lg:flex xl:gap-9">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="whitespace-nowrap text-sm text-gray-400 transition-colors duration-300 hover:text-violet-300"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Contact Button */}
          <a
            href="#contact"
            className="absolute right-5 hidden shrink-0 items-center gap-2 rounded-full border border-violet-400/40 px-5 py-2.5 text-sm text-violet-300 transition-all duration-300 hover:bg-violet-400 hover:text-[#11111b] lg:flex"
          >
            Let's Talk
            <ArrowUpRight size={16} />
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="ml-auto flex items-center justify-center text-white lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="border-t border-white/10 bg-[#171725] px-6 py-6 lg:hidden">
            <div className="mx-auto flex max-w-7xl flex-col gap-5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-gray-300 transition-colors hover:text-violet-300"
                >
                  {link.name}
                </a>
              ))}

              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 text-violet-300"
              >
                Let's Talk
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        )}
      </nav>
    </motion.header>
  );
}

export default Navbar;
