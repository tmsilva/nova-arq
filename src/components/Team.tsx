import { motion } from 'motion/react';
import { Linkedin, Instagram } from 'lucide-react';
import { TeamMember } from '../types';

const TEAM: TeamMember[] = [
  {
    id: '1',
    name: 'Helena Moraes',
    role: 'Arquiteta Titular / Fundadora',
    bio: 'Especialista em conforto térmico e design passivo.',
    imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop',
    social: { linkedin: '#', instagram: '#' }
  },
  {
    id: '2',
    name: 'Carlos Mendes',
    role: 'Diretor de Projetos',
    bio: 'Mestre em estruturas complexas de concreto e aço.',
    imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop',
    social: { linkedin: '#' }
  },
  {
    id: '3',
    name: 'Sofia Linhares',
    role: 'Arquiteta Paisagista',
    bio: 'Foco na integração entre ambiente construído e biomas locais.',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop',
    social: { linkedin: '#', instagram: '#' }
  },
  {
    id: '4',
    name: 'Rafael Costa',
    role: 'Coordenador BIM',
    bio: 'Otimização de processos e compatibilização digital de projetos.',
    imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1974&auto=format&fit=crop',
    social: { linkedin: '#' }
  }
];

export function Team() {
  return (
    <section id="equipe" className="py-24 md:py-32 bg-brand-light border-t border-brand-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16">
        <div className="text-center mb-16 md:mb-24">
          <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-muted mb-4">Liderança</p>
          <h2 className="text-4xl md:text-5xl font-serif text-brand-dark mb-4">Mentes Criativas</h2>
          <p className="text-brand-muted text-sm max-w-2xl mx-auto mt-6">
            Uma equipe multidisciplinar apaixonada pelo que faz. Arquitetos, engenheiros e designers trabalhando em sinergia para transformar ideias em matéria.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {TEAM.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative overflow-hidden mb-6 aspect-[3/4] bg-brand-gray">
                <img 
                  src={member.imageUrl} 
                  alt={member.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-out transform group-hover:scale-105"
                />
                
                {/* Social Overlay */}
                <div className="absolute inset-0 bg-brand-dark/0 group-hover:bg-brand-dark/40 transition-colors duration-300 flex items-end justify-center p-6 opacity-0 group-hover:opacity-100">
                  <div className="flex gap-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    {member.social.linkedin && (
                      <a href={member.social.linkedin} className="text-white hover:text-brand-accent transition-colors bg-white/20 backdrop-blur-sm p-2 rounded-full">
                        <Linkedin className="w-5 h-5" />
                      </a>
                    )}
                    {member.social.instagram && (
                      <a href={member.social.instagram} className="text-white hover:text-brand-accent transition-colors bg-white/20 backdrop-blur-sm p-2 rounded-full">
                        <Instagram className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="text-center transform group-hover:-translate-y-1 transition-transform duration-300">
                <h3 className="text-xl font-serif text-brand-dark mb-2">{member.name}</h3>
                <p className="text-[9px] font-bold text-brand-accent uppercase tracking-widest mb-2">{member.role}</p>
                <p className="text-xs text-brand-muted">{member.bio}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
