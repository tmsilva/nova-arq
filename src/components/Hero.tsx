import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';

export function Hero() {
  return (
    <section id="hero" className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 pt-24 md:pt-8 pb-16">
      <div className="flex flex-col md:flex-row gap-8 md:gap-12 h-auto md:h-[600px]">
        {/* Image Side */}
        <div className="w-full md:w-[60%] relative bg-brand-gray overflow-hidden group h-[50vh] md:h-full">
          <div className="absolute inset-0 bg-black/20 z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200" 
            className="w-full h-full object-cover grayscale brightness-75 transition-transform duration-1000 group-hover:scale-105 group-hover:grayscale-0 group-hover:brightness-100"
            alt="Architecture Hero"
          />
          <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 z-20 text-white">
            <p className="text-[10px] uppercase tracking-[0.3em] mb-2 opacity-80 font-bold">Projeto em Destaque</p>
            <h3 className="text-2xl font-serif italic">Galeria Lumina, Curitiba</h3>
          </div>
        </div>

        {/* Text Side */}
        <div className="w-full md:w-[40%] flex flex-col justify-center relative md:pr-10 z-20">
          <motion.h1 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-[60px] md:text-[110px] leading-[0.85] font-bold font-serif md:-ml-32 z-30 pointer-events-none text-brand-dark"
          >
            NOVA <br/> <span className="text-brand-accent md:ml-20">ARQ.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ delay: 0.2 }}
            className="mt-8 md:mt-10 text-brand-muted text-sm leading-relaxed max-w-[280px]"
          >
            Espaços que transcendem o tempo. Arquitetura contemporânea que une funcionalidade e estética atemporal.
          </motion.p>
          
          <div className="mt-8 md:mt-10 flex gap-12">
            <div>
              <div className="text-3xl font-bold font-serif text-brand-dark">120+</div>
              <div className="text-[9px] uppercase tracking-[0.3em] font-bold text-brand-accent mt-1">Obras</div>
            </div>
            <div>
              <div className="text-3xl font-bold font-serif text-brand-dark">35</div>
              <div className="text-[9px] uppercase tracking-[0.3em] font-bold text-brand-accent mt-1">Prêmios</div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ delay: 0.4 }}
            className="mt-12 flex flex-col items-center gap-3 w-fit"
          >
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-dark">
              Conheça nossos projetos
            </span>
            <div className="text-brand-accent animate-bounce">
              <ArrowDown className="w-6 h-6 opacity-80" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
