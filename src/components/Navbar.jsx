import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

function LogoMark() {
  return (
    <svg
      viewBox="0 0 44 44"
      className="w-[44px] h-[44px] flex-shrink-0"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="22" cy="22" r="21" fill="#FDF8EE" stroke="#C49A2C" strokeWidth="1.5" />
      <circle cx="22" cy="22" r="17.5" fill="none" stroke="#C49A2C" strokeWidth="0.4" opacity="0.3" />
      <text
        x="22"
        y="27.5"
        textAnchor="middle"
        fontFamily="'Playfair Display', Georgia, serif"
        fontWeight="700"
        fontSize="15"
        fill="#C49A2C"
        letterSpacing="0.5"
      >
        SC
      </text>
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
          scrolled
            ? 'bg-white/85 backdrop-blur-xl shadow-[0_1px_0_0_rgba(0,0,0,0.04)]'
            : 'bg-transparent'
        }`}
      >
        <nav className="container-site flex items-center justify-between h-[90px]">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group flex-shrink-0">
            <motion.div whileHover={{ rotate: -8 }} transition={{ type: 'spring', stiffness: 400, damping: 15 }}>
              <LogoMark />
            </motion.div>
            <div className="flex flex-col leading-none">
              <span className="font-[family-name:var(--font-display)] text-[17px] font-semibold tracking-[0.01em] text-text">
                Swathi Infrastructure
              </span>
              <span className="text-[9.5px] uppercase tracking-[0.28em] text-gold font-medium mt-[2px]">
                Design & Build
              </span>
            </div>
          </a>

          {/* Center Nav */}
          <div className="hidden lg:flex items-center justify-center flex-1">
            <div className="flex items-center gap-[40px]">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="relative py-2 text-[13.5px] font-medium text-text-light hover:text-text transition-colors duration-300 group"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left rounded-full" />
                </a>
              ))}
            </div>
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center flex-shrink-0">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="relative inline-flex items-center px-7 py-[11px] bg-gold text-white text-[13px] font-semibold rounded-md overflow-hidden group transition-shadow duration-300 hover:shadow-[0_4px_20px_-2px_rgba(196,154,44,0.35)]"
            >
              <span className="relative z-10">Book Consultation</span>
              <span className="absolute inset-0 bg-gold-dark translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            </motion.a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden w-10 h-10 flex items-center justify-center text-text"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <HiX size={22} /> : <HiMenuAlt3 size={22} />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-black/20 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="absolute right-0 top-0 bottom-0 w-[300px] bg-white shadow-2xl"
            >
              <div className="pt-24 px-8">
                <div className="space-y-1">
                  {navLinks.map((link, i) => (
                    <motion.a
                      key={link.name}
                      href={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 + i * 0.05 }}
                      className="block py-3 text-[15px] font-medium text-text hover:text-gold transition-colors duration-200 border-b border-border/50"
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.name}
                    </motion.a>
                  ))}
                </div>
                <motion.a
                  href="#contact"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="block mt-8 w-full py-3 bg-gold text-white text-center text-[14px] font-semibold rounded-md"
                  onClick={() => setMobileOpen(false)}
                >
                  Book Consultation
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
