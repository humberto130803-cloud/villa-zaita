import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'
import { FaInstagram, FaFacebook, FaWhatsapp } from 'react-icons/fa'

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Bienvenidos', href: '#bienvenidos' },
  { label: 'Amenidades', href: '#amenidades' },
  { label: 'Galería', href: '#galeria' },
  { label: 'Testimonios', href: '#testimonios' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Footer() {
  return (
    <footer className="bg-[#1A0F06] text-[#F5F0E8]/60 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-12 border-b border-[#F5F0E8]/10">
          {/* Brand */}
          <div>
            <img src="/logo.svg" alt="Villa Zaita" className="h-14 w-auto mb-4 opacity-90" />
            <p className="text-sm leading-relaxed font-body font-light max-w-xs">
              Un refugio natural privado en el corazón de Panamá. Vive la experiencia de desconectarte del mundo sin renunciar al confort.
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href={siteConfig.instagram}
                className="w-9 h-9 rounded-full border border-[#F5F0E8]/20 flex items-center justify-center hover:border-[#D4A96A] hover:text-[#D4A96A] transition-all duration-300"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
              <a
                href={siteConfig.facebook}
                className="w-9 h-9 rounded-full border border-[#F5F0E8]/20 flex items-center justify-center hover:border-[#D4A96A] hover:text-[#D4A96A] transition-all duration-300"
                aria-label="Facebook"
              >
                <FaFacebook />
              </a>
              <a
                href={`https://wa.me/${siteConfig.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-[#F5F0E8]/20 flex items-center justify-center hover:border-[#25D366] hover:text-[#25D366] transition-all duration-300"
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <p className="text-[#F5F0E8] text-sm tracking-widest uppercase mb-6">Navegación</p>
            <ul className="space-y-3">
              {navLinks.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-sm hover:text-[#D4A96A] transition-colors duration-300"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <p className="text-[#F5F0E8] text-sm tracking-widest uppercase mb-6">Contacto</p>
            <div className="space-y-3 text-sm">
              <p>{siteConfig.address}</p>
              <p>
                <a href={`tel:${siteConfig.phone}`} className="hover:text-[#D4A96A] transition-colors">
                  {siteConfig.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${siteConfig.email}`} className="hover:text-[#D4A96A] transition-colors">
                  {siteConfig.email}
                </a>
              </p>
            </div>

            <a
              href={`https://wa.me/${siteConfig.whatsapp}?text=Hola,%20me%20gustar%C3%ADa%20consultar%20disponibilidad%20en%20Villa%20Zaita`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 bg-[#D4A96A]/15 border border-[#D4A96A]/30 text-[#D4A96A] px-5 py-2.5 rounded-full text-sm hover:bg-[#D4A96A]/25 transition-all duration-300"
            >
              <FaWhatsapp />
              Reservar ahora
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#F5F0E8]/30">
          <p>© 2026 Villa Zaita. Todos los derechos reservados.</p>
          <p>
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D4A96A]/60 hover:text-[#D4A96A] transition-colors"
            >
              Axiom Software &amp; AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
