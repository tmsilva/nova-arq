import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

function Counter({ value, label }: { value: number; label: string }) {
  const [hasInView, setHasInView] = useState(false);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 50,
    stiffness: 100,
  });
  const displayValue = useTransform(springValue, (current) => Math.round(current));

  useEffect(() => {
    if (hasInView) {
      motionValue.set(value);
    }
  }, [motionValue, value, hasInView]);

  return (
    <motion.div 
      className="text-center md:text-left"
      whileInView={() => { setHasInView(true); return {}; }}
      viewport={{ once: true, margin: "-50px" }}
    >
      <div className="text-4xl md:text-5xl font-serif text-brand-dark mb-2 flex items-center justify-center md:justify-start">
        <motion.span>{displayValue}</motion.span>
        <span className="text-brand-accent ml-1">+</span>
      </div>
      <p className="text-sm font-medium tracking-wide text-brand-muted uppercase">{label}</p>
    </motion.div>
  );
}

export function About() {
  return (
    <section id="sobre" className="py-24 md:py-32 bg-brand-light overflow-hidden border-t border-brand-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-muted mb-4">Sobre Nós</p>
            <h2 className="text-4xl md:text-5xl font-serif text-brand-dark mb-6">Nossa História</h2>
            
            <div className="space-y-6 text-brand-muted text-sm font-light leading-relaxed mb-12">
              <p>
                Fundada em 2011, a NOVA Arquitetura nasceu do desejo de criar espaços que respeitam sua preexistência enquanto projetam o futuro. Acreditamos que a arquitetura não é apenas construção, mas a materialização de vivências e narrativas.
              </p>
              <p>
                Nossa abordagem une o rigor técnico à sensibilidade estética. Buscamos a essência do minimalismo, onde cada linha tem um propósito e os materiais se expressam em sua forma mais pura: o concreto, a madeira, o vidro e o aço trabalhando em harmonia.
              </p>
              <p>
                Sediados em São Paulo, nosso estúdio atua em diversas escalas — do detalhe do mobiliário ao masterplan urbano — sempre com o compromisso inegociável com a inovação sustentável e o bem-estar humano.
              </p>
            </div>

            <a href="#contato" className="inline-block text-[10px] uppercase tracking-[0.3em] font-bold border-b-2 border-brand-accent pb-1 hover:text-brand-accent transition-colors">
              Entre em contato conosco
            </a>
          </motion.div>

          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative z-10"
            >
              <img 
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2069&auto=format&fit=crop" 
                alt="Escritório NOVA Arquitetura" 
                className="w-full aspect-[4/5] object-cover shadow-2xl grayscale brightness-90 hover:grayscale-0 hover:brightness-100 transition-all duration-700"
              />
            </motion.div>
            
            {/* Decorative block behind image */}
            <div className="absolute -bottom-8 -right-8 w-2/3 h-2/3 bg-brand-accent/20 z-0 hidden md:block"></div>
            
            {/* Stats Overlay */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute -left-8 md:-left-16 bottom-16 bg-brand-light p-8 shadow-xl z-20 max-w-xs hidden sm:block"
            >
              <p className="font-serif text-2xl text-brand-dark mb-4 leading-tight">
                "Arquitetura é música congelada."
              </p>
              <p className="text-sm font-medium text-brand-muted">— Johann von Goethe</p>
            </motion.div>
          </div>

        </div>

        {/* Counters */}
        <div className="mt-24 md:mt-32 pt-16 border-t border-brand-dark/10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
            <Counter value={15} label="Anos de Atuação" />
            <Counter value={120} label="Projetos Entregues" />
            <Counter value={35} label="Prêmios Ganhos" />
            <Counter value={98} label="% Clientes Satisfeitos" />
          </div>
        </div>

      </div>
    </section>
  );
}
