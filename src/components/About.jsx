import { motion } from 'framer-motion'

const ABOUT_IMG = 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=80'

export default function About() {
  return (
    <section id="bienvenidos" className="bg-[#F5F0E8] py-24 md:py-32 relative overflow-hidden">
      {/* Decorative wave top */}
      <div className="absolute top-0 left-0 right-0 h-16 overflow-hidden">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-full">
          <path
            d="M0,0 C360,80 1080,0 1440,60 L1440,0 Z"
            fill="#2E1F10"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        {/* Image with decorative frame */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
            <img
              src={ABOUT_IMG}
              alt="Villa Zaita — Vista de la propiedad"
              className="w-full h-[500px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2E1F10]/30 to-transparent" />
          </div>
          {/* Decorative border offset */}
          <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-[#D4A96A]/40 rounded-2xl" />
          {/* Small accent badge */}
          <div className="absolute -top-5 -left-5 w-24 h-24 bg-[#4A5E45] rounded-full flex items-center justify-center z-20 shadow-lg">
            <span className="text-[#F5F0E8] text-center text-xs font-heading leading-tight px-2">Villa<br/>Privada</span>
          </div>
        </motion.div>

        {/* Text content */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <p className="text-[#C4886B] text-sm tracking-[0.3em] uppercase mb-4 font-body">Bienvenidos</p>
          <h2 className="font-heading text-4xl md:text-5xl text-[#2E1F10] font-light leading-tight mb-6">
            Un lugar donde la naturaleza<br />
            <em className="text-[#4A5E45]">te abraza</em>
          </h2>
          <div className="w-16 h-px bg-[#D4A96A] mb-6" />
          <p className="text-[#5C3D22]/80 text-lg leading-relaxed mb-6 font-body font-light">
            Villa Zaita es más que un lugar para quedarse — es una experiencia. Rodeados de vegetación tropical exuberante, te ofrecemos un espacio privado diseñado para el descanso genuino, la reconexión y los momentos que se convierten en recuerdos para toda la vida.
          </p>
          <p className="text-[#5C3D22]/80 text-lg leading-relaxed mb-10 font-body font-light">
            Cada rincón de nuestra villa fue pensado con intención: materiales naturales, espacios abiertos, luz dorada que entra entre los árboles. Aquí, el tiempo pasa diferente.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6">
            {[
              { value: '10+', label: 'Huéspedes' },
              { value: '100%', label: 'Privada' },
              { value: '24/7', label: 'Disponible' },
            ].map(({ value, label }) => (
              <div key={label} className="text-center border-r border-[#C4886B]/30 last:border-0">
                <p className="font-heading text-3xl text-[#C4886B] font-light">{value}</p>
                <p className="text-xs text-[#5C3D22]/60 uppercase tracking-widest mt-1">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
