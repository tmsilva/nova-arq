import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Maximize2 } from 'lucide-react';
import { Project } from '../types';

const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Residência Horizonte',
    location: 'São Paulo, SP',
    year: '2025',
    area: '450m²',
    description: 'Um refúgio urbano que integra concreto aparente e painéis de madeira, criando um diálogo entre a brutalidade e o acolhimento.',
    imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop'
  },
  {
    id: '2',
    title: 'Galeria Lumina',
    location: 'Curitiba, PR',
    year: '2024',
    area: '1200m²',
    description: 'Espaço de arte contemporânea desenhado para capturar e moldar a luz natural através de brises metálicos paramétricos.',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop'
  }
];

export function FeaturedProjects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projetos" className="py-24 md:py-32 bg-brand-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between"
        >
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-muted mb-4">Portfólio</p>
            <h2 className="text-4xl md:text-5xl font-serif text-brand-dark mb-4">Projetos em Destaque</h2>
          </div>
          <p className="text-brand-muted text-sm max-w-sm mt-6 md:mt-0 leading-relaxed">
            Uma curadoria de nossas obras mais recentes que refletem nossa filosofia de design atemporal e integridade estrutural.
          </p>
        </motion.div>

        {/* Editorial Asymmetric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-16 md:gap-x-8 md:gap-y-24">
          {PROJECTS.map((project, index) => {
            // Create asymmetric layout
            const isOdd = index % 2 !== 0;
            const spanClass = index % 3 === 0 ? 'md:col-span-8' : (index % 3 === 1 ? 'md:col-span-4' : 'md:col-span-6');
            const mtClass = isOdd && index % 3 !== 1 ? 'md:mt-24' : '';

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: index % 2 === 0 ? 0 : 0.2 }}
                className={`group cursor-pointer ${spanClass} ${mtClass}`}
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative overflow-hidden mb-6 bg-brand-gray aspect-[4/3]">
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    loading="lazy"
                    className="w-full h-full object-cover grayscale brightness-90 transition-all duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0 group-hover:brightness-100"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500 flex items-center justify-center">
                    <Maximize2 className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-8 h-8" />
                  </div>
                </div>
                <div className="border-t border-brand-gray pt-6">
                  <div className="flex justify-between items-baseline mb-3">
                    <p className="text-[9px] uppercase tracking-[0.3em] font-bold text-[#999999]">0{index + 1}. {project.year}</p>
                    <span className="text-[9px] font-bold tracking-widest text-brand-accent">{project.area}</span>
                  </div>
                  <h4 className="text-xl font-serif group-hover:text-brand-accent transition-colors text-brand-dark">{project.title}</h4>
                  <p className="text-xs text-[#666666] mt-2">{project.location} — {project.description.substring(0, 50)}...</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Lightbox / Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-brand-light/95 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <button 
              className="absolute top-6 right-6 p-2 text-brand-dark hover:text-brand-accent transition-colors"
              onClick={() => setSelectedProject(null)}
            >
              <X className="w-8 h-8" />
            </button>
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="max-w-6xl w-full bg-brand-light shadow-2xl overflow-hidden flex flex-col md:flex-row"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full md:w-2/3 h-[40vh] md:h-[70vh]">
                <img 
                  src={selectedProject.imageUrl} 
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-full md:w-1/3 p-8 md:p-12 flex flex-col justify-center">
                <h3 className="text-3xl md:text-4xl font-serif text-brand-dark mb-4">{selectedProject.title}</h3>
                <div className="flex flex-wrap gap-4 text-sm font-mono text-brand-muted mb-8 pb-8 border-b border-brand-gray">
                  <span>{selectedProject.location}</span>
                  <span>{selectedProject.year}</span>
                  <span>{selectedProject.area}</span>
                </div>
                <p className="text-brand-dark/80 leading-relaxed">
                  {selectedProject.description}
                </p>
                <div className="mt-12">
                  <span className="text-brand-accent font-medium tracking-widest uppercase text-sm cursor-pointer hover:text-brand-dark transition-colors">
                    Ver projeto completo &rarr;
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
