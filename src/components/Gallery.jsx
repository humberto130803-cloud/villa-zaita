import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const photos = [
  {
    src: 'https://images.unsplash.com/photo-1544550581-5f7ceaf7f992?auto=format&fit=crop&w=800&q=80',
    alt: 'Piscina privada con vista al jardín',
    span: 'col-span-2 row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80',
    alt: 'Terraza con vista tropical',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&w=600&q=80',
    alt: 'Habitación principal con luz natural',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=600&q=80',
    alt: 'Sala de estar abierta al jardín',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=600&q=80',
    alt: 'Jardines tropicales al atardecer',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1578645510447-e20b4311e3ce?auto=format&fit=crop&w=800&q=80',
    alt: 'Baño de lujo con materiales naturales',
    span: 'col-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1501426026826-31c667bdf23d?auto=format&fit=crop&w=600&q=80',
    alt: 'Vista aérea de la propiedad',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=600&q=80',
    alt: 'Entorno natural al amanecer',
    span: '',
  },
]

export default function Gallery() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="galeria" className="bg-[#EDE8DE] py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#C4886B] text-sm tracking-[0.3em] uppercase mb-4">Galería</p>
          <h2 className="font-heading text-4xl md:text-5xl text-[#2E1F10] font-light leading-tight mb-4">
            Vive Villa Zaita<br />
            <em className="text-[#4A5E45]">con tus propios ojos</em>
          </h2>
          <div className="w-16 h-px bg-[#D4A96A] mx-auto" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[200px] gap-3">
          {photos.map((photo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className={`relative overflow-hidden rounded-xl cursor-pointer group ${photo.span}`}
              onClick={() => setSelected(photo)}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-[#2E1F10]/0 group-hover:bg-[#2E1F10]/30 transition-all duration-300 flex items-center justify-center">
                <span className="text-[#F5F0E8] text-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">+</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#2E1F10]/95 flex items-center justify-center p-6"
            onClick={() => setSelected(null)}
          >
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={selected.src.replace('w=600', 'w=1200').replace('w=800', 'w=1400')}
              alt={selected.alt}
              className="max-w-full max-h-[85vh] rounded-xl object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              className="absolute top-6 right-6 text-[#F5F0E8] text-3xl hover:text-[#D4A96A] transition-colors"
              onClick={() => setSelected(null)}
            >
              ✕
            </button>
            <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[#F5F0E8]/60 text-sm">
              {selected.alt}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
