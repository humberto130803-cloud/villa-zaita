import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

const CTA_IMG = 'https://images.unsplash.com/photo-1586500036706-41963de24d8b?auto=format&fit=crop&w=1920&q=80'

export default function CTA() {
  return (
    <section
      className="relative py-32 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${CTA_IMG})` }}
      />
      <div className="absolute inset-0 bg-[#2E1F10]/70" />

      {/* Decorative organic shapes */}
      <svg
        className="absolute top-0 right-0 w-64 h-64 opacity-10 text-[#D4A96A]"
        viewBox="0 0 200 200"
        fill="currentColor"
      >
        <path d="M190 10 C190 10, 10 10, 10 190 C10 190, 80 120, 120 80 C160 40, 190 10, 190 10Z" />
      </svg>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-[#D4A96A] text-sm tracking-[0.3em] uppercase mb-6"
        >
          ¿Listo para escaparte?
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-heading text-4xl md:text-6xl text-[#F5F0E8] font-light leading-tight mb-6"
        >
          Tu próxima aventura<br />
          <em className="text-[#D4A96A]">comienza aquí</em>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-[#F5F0E8]/75 text-lg mb-10 max-w-xl mx-auto font-body font-light leading-relaxed"
        >
          Contáctanos directamente por WhatsApp para consultar disponibilidad, tarifas y paquetes especiales. Respondemos con gusto.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href={`https://wa.me/${siteConfig.whatsapp}?text=Hola,%20me%20gustar%C3%ADa%20consultar%20disponibilidad%20en%20Villa%20Zaita`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#D4A96A] text-[#2E1F10] px-10 py-4 rounded-full font-semibold text-base tracking-wide hover:bg-[#E8C890] transition-all duration-300 hover:scale-105 inline-flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            Reserva por WhatsApp
          </a>
          <a
            href="#contacto"
            className="border border-[#F5F0E8]/50 text-[#F5F0E8] px-10 py-4 rounded-full font-medium text-base tracking-wide hover:border-[#D4A96A] hover:text-[#D4A96A] transition-all duration-300"
          >
            Más información
          </a>
        </motion.div>
      </div>
    </section>
  )
}
