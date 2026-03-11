import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function Testimonials() {
  return (
    <section
      id="testimonios"
      className="bg-[#4A5E45] py-24 md:py-32 relative overflow-hidden"
    >
      {/* Decorative large quote mark */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 text-[#F5F0E8]/5 font-heading text-[20rem] leading-none select-none pointer-events-none">
        "
      </div>

      {/* Organic shape bottom */}
      <svg
        className="absolute bottom-0 left-0 right-0 h-16 w-full"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
      >
        <path d="M0,60 C480,0 960,80 1440,20 L1440,80 L0,80 Z" fill="#F5F0E8" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#D4A96A] text-sm tracking-[0.3em] uppercase mb-4">Testimonios</p>
          <h2 className="font-heading text-4xl md:text-5xl text-[#F5F0E8] font-light leading-tight mb-4">
            Lo que dicen nuestros<br />
            <em className="text-[#D4A96A]">huéspedes</em>
          </h2>
          <div className="w-16 h-px bg-[#D4A96A] mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {siteConfig.testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-[#F5F0E8]/10 backdrop-blur-sm border border-[#F5F0E8]/15 rounded-2xl p-8 flex flex-col"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <span key={j} className="text-[#D4A96A] text-lg">★</span>
                ))}
              </div>

              <p className="text-[#F5F0E8]/85 text-base leading-relaxed font-body font-light flex-1 mb-6 italic">
                "{t.text}"
              </p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#D4A96A]/30 flex items-center justify-center">
                  <span className="text-[#D4A96A] font-heading text-lg font-light">
                    {t.author[0]}
                  </span>
                </div>
                <div>
                  <p className="text-[#F5F0E8] font-semibold text-sm">{t.author}</p>
                  <p className="text-[#F5F0E8]/50 text-xs">{t.origin}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
