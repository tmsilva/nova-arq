import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Lightbulb, PenTool, Layers, Hammer } from 'lucide-react';

const STEPS = [
  {
    id: 1,
    title: 'Imersão & Diagnóstico',
    description: 'Compreensão profunda das necessidades, do local e das restrições. Cada projeto começa com a escuta ativa.',
    icon: Lightbulb
  },
  {
    id: 2,
    title: 'Conceito & Desenho',
    description: 'Exploração volumétrica e espacial. Transformamos as premissas em um partido arquitetônico forte e coeso.',
    icon: PenTool
  },
  {
    id: 3,
    title: 'Desenvolvimento & Detalhamento',
    description: 'Refinamento técnico. Especificação de materiais, soluções estruturais e integração de engenharias.',
    icon: Layers
  },
  {
    id: 4,
    title: 'Execução & Acompanhamento',
    description: 'Materialização da ideia. Presença constante no canteiro para garantir a fidelidade ao projeto aprovado.',
    icon: Hammer
  }
];

export function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="processo" className="py-24 md:py-32 bg-brand-dark text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16" ref={containerRef}>
        <div className="text-center mb-20">
          <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/50 mb-4">Metodologia</p>
          <h2 className="text-4xl md:text-5xl font-serif mb-4">Processo Criativo</h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line Connector (Background) */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-white/10 -translate-x-1/2 hidden md:block" />
          
          {/* Animated Vertical Line Connector */}
          <motion.div 
            className="absolute left-6 md:left-1/2 top-0 w-[2px] bg-brand-accent -translate-x-1/2 hidden md:block origin-top"
            style={{ height: lineHeight }}
          />

          <div className="space-y-16 md:space-y-24">
            {STEPS.map((step, index) => {
              const isEven = index % 2 === 0;
              const Icon = step.icon;

              return (
                <div key={step.id} className={`relative flex flex-col md:flex-row items-start md:items-center ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  
                  {/* Icon Node */}
                  <div className="absolute left-6 md:left-1/2 top-0 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 z-10 w-12 h-12 rounded-full bg-brand-dark border-2 border-brand-accent flex items-center justify-center hidden md:flex">
                    <Icon className="w-5 h-5 text-brand-accent" />
                  </div>

                  {/* Mobile Icon */}
                  <div className="w-12 h-12 rounded-full bg-brand-dark border-2 border-brand-accent flex items-center justify-center mb-6 md:hidden">
                    <Icon className="w-5 h-5 text-brand-accent" />
                  </div>

                  {/* Content */}
                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className={`md:w-1/2 ${isEven ? 'md:pr-16 text-left md:text-right' : 'md:pl-16 text-left'}`}
                  >
                    <span className="text-brand-accent font-mono text-sm tracking-widest uppercase mb-2 block">Etapa 0{step.id}</span>
                    <h3 className="text-2xl font-serif mb-4">{step.title}</h3>
                    <p className="text-white/70 font-light leading-relaxed">
                      {step.description}
                    </p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
