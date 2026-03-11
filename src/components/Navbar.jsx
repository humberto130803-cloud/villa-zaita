import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { siteConfig } from '../siteConfig'

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Bienvenidos', href: '#bienvenidos' },
  { label: 'Amenidades', href: '#amenidades' },
  { label: 'Galería', href: '#galeria' },
  { label: 'Testimonios', href: '#testimonios' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#2E1F10]/95 backdrop-blur-md shadow-lg py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a href="#inicio" className="flex items-center gap-2">
            <img src="/logo.svg" alt="Villa Zaita" className="h-12 w-auto" />
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                className="text-[#F5F0E8]/80 hover:text-[#D4A96A] text-sm tracking-widest uppercase font-medium transition-colors duration-300"
              >
                {label}
              </a>
            ))}
            <a
              href={`https://wa.me/${siteConfig.whatsapp}?text=Hola,%20me%20gustar%C3%ADa%20consultar%20disponibilidad%20en%20Villa%20Zaita`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#D4A96A] text-[#2E1F10] px-5 py-2 rounded-full text-sm font-semibold tracking-wider hover:bg-[#E8C890] transition-colors duration-300"
            >
              Reservar
            </a>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-[#F5F0E8] p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menú"
          >
            <span
              className={`block w-6 h-0.5 bg-current mb-1.5 transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}
            />
            <span
              className={`block w-6 h-0.5 bg-current mb-1.5 transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`}
            />
            <span
              className={`block w-6 h-0.5 bg-current transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}
            />
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#2E1F10] flex flex-col items-center justify-center gap-8"
          >
            <button
              className="absolute top-6 right-6 text-[#F5F0E8] text-3xl"
              onClick={() => setMenuOpen(false)}
            >
              ✕
            </button>
            {navLinks.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="text-[#F5F0E8] text-2xl font-heading hover:text-[#D4A96A] transition-colors"
              >
                {label}
              </a>
            ))}
            <a
              href={`https://wa.me/${siteConfig.whatsapp}?text=Hola,%20me%20gustar%C3%ADa%20consultar%20disponibilidad%20en%20Villa%20Zaita`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-4 bg-[#D4A96A] text-[#2E1F10] px-8 py-3 rounded-full font-semibold text-lg hover:bg-[#E8C890] transition-colors"
            >
              Reservar ahora
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
