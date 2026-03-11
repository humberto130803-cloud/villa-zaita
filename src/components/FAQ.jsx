import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { siteConfig } from '../siteConfig'

function FAQItem({ q, a, index }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="border-b border-[#C4886B]/20 last:border-0"
    >
      <button
        className="w-full flex items-center justify-between py-5 text-left group"
        onClick={() => setOpen(!open)}
      >
        <span className="font-heading text-lg text-[#2E1F10] font-light group-hover:text-[#C4886B] transition-colors pr-4">
          {q}
        </span>
        <span
          className={`text-[#C4886B] text-xl flex-shrink-0 transition-transform duration-300 ${open ? 'rotate-45' : ''}`}
        >
          +
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-[#5C3D22]/75 leading-relaxed font-body font-light">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  return (
    <section className="bg-[#F5F0E8] py-24 md:py-32">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#C4886B] text-sm tracking-[0.3em] uppercase mb-4">Preguntas</p>
          <h2 className="font-heading text-4xl md:text-5xl text-[#2E1F10] font-light leading-tight mb-4">
            Preguntas frecuentes
          </h2>
          <div className="w-16 h-px bg-[#D4A96A] mx-auto" />
        </motion.div>

        <div className="bg-white/60 rounded-2xl p-6 md:p-10 shadow-sm border border-[#C4886B]/10">
          {siteConfig.faqs.map((item, i) => (
            <FAQItem key={i} q={item.q} a={item.a} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
