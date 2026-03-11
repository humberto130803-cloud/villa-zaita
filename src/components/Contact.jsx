import { motion } from 'framer-motion'
import { MdPhone, MdEmail, MdLocationOn } from 'react-icons/md'
import { siteConfig } from '../siteConfig'

export default function Contact() {
  return (
    <section id="contacto" className="bg-[#2E1F10] py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-start">
        {/* Info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[#D4A96A] text-sm tracking-[0.3em] uppercase mb-4">Contacto</p>
          <h2 className="font-heading text-4xl md:text-5xl text-[#F5F0E8] font-light leading-tight mb-6">
            Estamos aquí<br />
            <em className="text-[#D4A96A]">para ti</em>
          </h2>
          <div className="w-16 h-px bg-[#D4A96A] mb-8" />

          <p className="text-[#F5F0E8]/60 text-base leading-relaxed mb-10 font-body font-light">
            ¿Tienes preguntas sobre disponibilidad, precios o eventos especiales? Escríbenos directamente y te respondemos con gusto. Cada estadía en Villa Zaita es única — cuéntanos qué estás buscando.
          </p>

          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#D4A96A]/15 flex items-center justify-center flex-shrink-0">
                <MdPhone className="text-[#D4A96A] text-lg" />
              </div>
              <div>
                <p className="text-[#F5F0E8]/40 text-xs uppercase tracking-widest mb-0.5">Teléfono</p>
                <p className="text-[#F5F0E8] font-body">{siteConfig.phone}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#D4A96A]/15 flex items-center justify-center flex-shrink-0">
                <MdEmail className="text-[#D4A96A] text-lg" />
              </div>
              <div>
                <p className="text-[#F5F0E8]/40 text-xs uppercase tracking-widest mb-0.5">Correo</p>
                <p className="text-[#F5F0E8] font-body">{siteConfig.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#D4A96A]/15 flex items-center justify-center flex-shrink-0">
                <MdLocationOn className="text-[#D4A96A] text-lg" />
              </div>
              <div>
                <p className="text-[#F5F0E8]/40 text-xs uppercase tracking-widest mb-0.5">Ubicación</p>
                <p className="text-[#F5F0E8] font-body">{siteConfig.address}</p>
              </div>
            </div>
          </div>

          {/* WhatsApp big button */}
          <a
            href={`https://wa.me/${siteConfig.whatsapp}?text=Hola,%20me%20gustar%C3%ADa%20consultar%20disponibilidad%20en%20Villa%20Zaita`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-full font-semibold text-base hover:bg-[#1ebe5a] transition-all duration-300 hover:scale-105"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            Escríbenos en WhatsApp
          </a>
        </motion.div>

        {/* Map embed placeholder + decorative */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative"
        >
          <div className="rounded-2xl overflow-hidden bg-[#3D2B18] h-96 flex flex-col items-center justify-center border border-[#D4A96A]/20 shadow-xl">
            <svg className="w-16 h-16 text-[#D4A96A]/40 mb-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
            </svg>
            <p className="text-[#F5F0E8]/30 text-sm font-body">Panamá, República de Panamá</p>
            <p className="text-[#F5F0E8]/20 text-xs mt-2">Las instrucciones de llegada se comparten al confirmar la reserva</p>
          </div>

          {/* Decorative card on top */}
          <div className="absolute -top-6 -right-6 bg-[#C4886B] text-[#F5F0E8] rounded-xl p-5 shadow-xl max-w-[180px]">
            <p className="font-accent text-2xl mb-1">Disponible</p>
            <p className="text-xs opacity-80">para estadías privadas todo el año</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
