import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

const HERO_IMG = 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=1920&q=80'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative w-full overflow-hidden isolate"
      style={{ height: '100dvh', WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${HERO_IMG})` }}
      />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#2E1F10]/60 via-[#2E1F10]/30 to-[#2E1F10]/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#2E1F10]/40 to-transparent" />

      {/* Decorative leaf SVG top-right */}
      <svg
        className="absolute top-0 right-0 w-64 h-64 opacity-10 text-[#4A5E45]"
        viewBox="0 0 200 200"
        fill="currentColor"
      >
        <path d="M190 10 C190 10, 10 10, 10 190 C10 190, 80 120, 120 80 C160 40, 190 10, 190 10Z" />
        <path d="M180 20 L30 170" stroke="currentColor" strokeWidth="2" fill="none" />
      </svg>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-[#D4A96A] text-sm tracking-[0.4em] uppercase mb-4 font-body"
        >
          Panamá · Refugio Privado
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="font-heading text-6xl md:text-8xl text-[#F5F0E8] font-light leading-none mb-2"
        >
          Villa
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="font-accent text-5xl md:text-7xl text-[#D4A96A] mb-8"
        >
          Zaita
        </motion.p>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="w-24 h-px bg-[#D4A96A] mb-8"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="text-[#F5F0E8]/80 text-lg md:text-xl font-body font-light max-w-xl leading-relaxed mb-10"
        >
          {siteConfig.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a
            href={`https://wa.me/${siteConfig.whatsapp}?text=Hola,%20me%20gustar%C3%ADa%20consultar%20disponibilidad%20en%20Villa%20Zaita`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#D4A96A] text-[#2E1F10] px-8 py-4 rounded-full font-semibold text-base tracking-wide hover:bg-[#E8C890] transition-all duration-300 hover:scale-105"
          >
            Reserva por WhatsApp
          </a>
          <a
            href="#bienvenidos"
            className="border border-[#F5F0E8]/50 text-[#F5F0E8] px-8 py-4 rounded-full font-medium text-base tracking-wide hover:border-[#D4A96A] hover:text-[#D4A96A] transition-all duration-300"
          >
            Descubre más
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[#F5F0E8]/40 text-xs tracking-widest uppercase">Desliza</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-px h-12 bg-gradient-to-b from-[#D4A96A] to-transparent"
        />
      </motion.div>
    </section>
  )
}
