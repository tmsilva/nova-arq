import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Mail, ArrowRight, ChevronDown } from 'lucide-react';

export function Contact() {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [projectType, setProjectType] = useState('Residencial');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const projectTypes = ['Residencial', 'Comercial', 'Corporativo', 'Outro'];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormState('success');
      setTimeout(() => setFormState('idle'), 5000);
    }, 1500);
  };

  return (
    <section id="contato" className="py-24 md:py-32 bg-brand-light">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-16">
        <div className="flex flex-col gap-16">
          
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-muted mb-4">Orçamento</p>
            <h2 className="text-4xl md:text-5xl font-serif text-brand-dark mb-6">Inicie seu Projeto</h2>
            
            <p className="text-brand-muted text-sm font-light mb-12">
              Estamos prontos para ouvir sua visão e transformá-la em realidade. Preencha o formulário ou visite nosso estúdio.
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-brand-gray rounded-full text-brand-dark group-hover:bg-brand-accent group-hover:text-white transition-colors">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-dark mb-1">Nosso Estúdio</h4>
                  <p className="text-brand-muted">Av. Faria Lima, 3000, 15º andar<br/>Itaim Bibi, São Paulo - SP</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-brand-gray rounded-full text-brand-dark group-hover:bg-brand-accent group-hover:text-white transition-colors">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-dark mb-1">Telefone</h4>
                  <p className="text-brand-muted">+55 11 3000-0000</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-brand-gray rounded-full text-brand-dark group-hover:bg-brand-accent group-hover:text-white transition-colors">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-dark mb-1">E-mail</h4>
                  <p className="text-brand-muted">contato@novaarquitetura.com.br</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-brand-light p-8 md:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
          >
            {formState === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <h3 className="text-2xl font-serif text-brand-dark">Mensagem Enviada!</h3>
                <p className="text-brand-muted">Agradecemos o contato. Nossa equipe retornará em até 24 horas.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-brand-dark mb-2">Nome Completo</label>
                  <input required type="text" id="name" className="w-full border-b border-brand-gray py-3 px-2 bg-transparent focus:outline-none focus:border-brand-accent transition-colors" placeholder="João Silva" />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-brand-dark mb-2">E-mail</label>
                    <input required type="email" id="email" className="w-full border-b border-brand-gray py-3 px-2 bg-transparent focus:outline-none focus:border-brand-accent transition-colors" placeholder="joao@exemplo.com" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-brand-dark mb-2">Telefone</label>
                    <input required type="tel" id="phone" className="w-full border-b border-brand-gray py-3 px-2 bg-transparent focus:outline-none focus:border-brand-accent transition-colors" placeholder="(11) 90000-0000" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-brand-dark mb-2">Tipo de Projeto</label>
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                      className="w-full border-b border-brand-gray py-3 px-3 bg-brand-gray/30 hover:bg-brand-gray/50 focus:outline-none focus:border-brand-accent transition-colors text-brand-dark flex justify-between items-center text-left"
                    >
                      <span>{projectType}</span>
                      <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                    </button>

                    <AnimatePresence>
                      {isDropdownOpen && (
                        <>
                          <div 
                            className="fixed inset-0 z-10" 
                            onClick={() => setIsDropdownOpen(false)}
                          />
                          <motion.div
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -5 }}
                            transition={{ duration: 0.2 }}
                            className="absolute z-20 w-full mt-1 bg-brand-dark shadow-xl"
                          >
                            <ul className="py-1">
                              {projectTypes.map((type) => (
                                <li key={type}>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setProjectType(type);
                                      setIsDropdownOpen(false);
                                    }}
                                    className={`w-full text-left px-4 py-3 hover:bg-white/10 transition-colors text-sm ${
                                      projectType === type ? 'text-brand-accent font-medium' : 'text-white/70'
                                    }`}
                                  >
                                    {type}
                                  </button>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        </>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-brand-dark mb-2">Descrição do Projeto</label>
                  <textarea required id="message" rows={4} className="w-full border-b border-brand-gray py-3 px-2 bg-transparent focus:outline-none focus:border-brand-accent transition-colors resize-none" placeholder="Conte-nos um pouco sobre suas ideias..."></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={formState === 'submitting'}
                  className="w-full bg-brand-dark text-white py-4 px-8 text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-brand-accent transition-colors flex items-center justify-center gap-2 group disabled:opacity-70"
                >
                  {formState === 'submitting' ? 'Enviando...' : 'Solicitar Orçamento'}
                  {!formState && <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
