import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Grid, Maximize } from 'lucide-react';

const GALLERY_IMAGES = [
  { id: 1, url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2069&auto=format&fit=crop', caption: 'Interior minimalista, Casa Pedra' },
  { id: 3, url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop', caption: 'Lobby principal, Galeria Lumina' },
  { id: 4, url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1935&auto=format&fit=crop', caption: 'Detalhe concreto aparente' },
  { id: 5, url: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1931&auto=format&fit=crop', caption: 'Integração paisagística, Villa Neva' },
];

export function Gallery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'carousel' | 'grid'>('carousel');

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % GALLERY_IMAGES.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
  };

  return (
    <section id="galeria" className="py-24 bg-brand-dark text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 mb-12 flex justify-between items-end">
        <div>
          <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/50 mb-4">Arquivo</p>
          <h2 className="text-4xl md:text-5xl font-serif mb-4">Galeria de Obras</h2>
        </div>
        <button 
          onClick={() => setViewMode(viewMode === 'carousel' ? 'grid' : 'carousel')}
          className="p-2 text-white/70 hover:text-white transition-colors flex items-center gap-2 text-sm uppercase tracking-widest"
        >
          {viewMode === 'carousel' ? <><Grid className="w-5 h-5"/> Grid</> : <><Maximize className="w-5 h-5"/> Carrossel</>}
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16">
        <AnimatePresence mode="wait">
          {viewMode === 'carousel' ? (
            <motion.div 
              key="carousel"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative h-[60vh] md:h-[80vh] w-full"
            >
              <img 
                src={GALLERY_IMAGES[currentIndex].url} 
                alt={GALLERY_IMAGES[currentIndex].caption}
                className="w-full h-full object-cover transition-opacity duration-500 grayscale brightness-90 hover:grayscale-0 hover:brightness-100"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
              
              <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
                <p className="text-lg md:text-xl font-light">{GALLERY_IMAGES[currentIndex].caption}</p>
                <div className="flex gap-2">
                  {GALLERY_IMAGES.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-1 transition-all duration-300 ${idx === currentIndex ? 'w-8 bg-brand-accent' : 'w-4 bg-white/30 hover:bg-white/50'}`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>

              <button 
                onClick={prevSlide}
                className="absolute top-1/2 -translate-y-1/2 left-4 md:left-8 w-12 h-12 flex items-center justify-center bg-black/20 backdrop-blur-sm border border-white/20 text-white hover:bg-brand-accent hover:border-brand-accent transition-all duration-300"
              >
                <ChevronLeft />
              </button>
              <button 
                onClick={nextSlide}
                className="absolute top-1/2 -translate-y-1/2 right-4 md:right-8 w-12 h-12 flex items-center justify-center bg-black/20 backdrop-blur-sm border border-white/20 text-white hover:bg-brand-accent hover:border-brand-accent transition-all duration-300"
              >
                <ChevronRight />
              </button>
            </motion.div>
          ) : (
            <motion.div 
              key="grid"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
            >
              {GALLERY_IMAGES.map((img, idx) => (
                <div key={img.id} className="relative group break-inside-avoid overflow-hidden">
                  <img 
                    src={img.url} 
                    alt={img.caption}
                    className="w-full object-cover transform transition-all duration-700 group-hover:scale-105 grayscale brightness-90 group-hover:grayscale-0 group-hover:brightness-100"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <p className="text-white font-medium">{img.caption}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
