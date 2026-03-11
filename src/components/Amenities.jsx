import { motion } from 'framer-motion'
import {
  MdPool,
  MdNaturePeople,
  MdKingBed,
  MdCelebration,
  MdKitchen,
  MdOutdoorGrill,
} from 'react-icons/md'
import { siteConfig } from '../siteConfig'

const iconMap = {
  pool: MdPool,
  nature: MdNaturePeople,
  bed: MdKingBed,
  event: MdCelebration,
  kitchen: MdKitchen,
  bbq: MdOutdoorGrill,
}

const BG_IMG = 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1920&q=80'

export default function Amenities() {
  return (
    <section
      id="amenidades"
      className="relative py-24 md:py-32 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${BG_IMG})` }}
      />
      <div className="absolute inset-0 bg-[#2E1F10]/85" />

      {/* Decorative leaf top-left */}
      <svg
        className="absolute top-0 left-0 w-48 h-48 opacity-10 text-[#4A5E45]"
        viewBox="0 0 200 200"
        fill="currentColor"
      >
        <path d="M0 0 C0 0 0 200, 200 200 C200 200 120 120, 80 80 C40 40 0 0 0 0Z" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#D4A96A] text-sm tracking-[0.3em] uppercase mb-4">Lo que te espera</p>
          <h2 className="font-heading text-4xl md:text-5xl text-[#F5F0E8] font-light leading-tight mb-4">
            Amenidades &amp; Experiencias
          </h2>
          <div className="w-16 h-px bg-[#D4A96A] mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.amenities.map((item, i) => {
            const Icon = iconMap[item.icon]
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-[#F5F0E8]/8 backdrop-blur-sm border border-[#F5F0E8]/10 rounded-2xl p-8 hover:bg-[#F5F0E8]/15 hover:border-[#D4A96A]/30 transition-all duration-400"
              >
                <div className="w-12 h-12 rounded-full bg-[#D4A96A]/20 flex items-center justify-center mb-5 group-hover:bg-[#D4A96A]/30 transition-colors">
                  {Icon && <Icon className="text-[#D4A96A] text-2xl" />}
                </div>
                <h3 className="font-heading text-xl text-[#F5F0E8] font-light mb-3">{item.title}</h3>
                <p className="text-[#F5F0E8]/60 text-sm leading-relaxed font-body">{item.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
