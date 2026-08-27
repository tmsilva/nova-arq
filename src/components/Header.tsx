import { useState, useEffect } from 'react';
import { Menu, X, Building2, Image, Info, Users, GitMerge, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const NAV_LINKS = [
  { label: 'Projetos', href: '#projetos', icon: Building2 },
  { label: 'Galeria', href: '#galeria', icon: Image },
  { label: 'Sobre', href: '#sobre', icon: Info },
  { label: 'Equipe', href: '#equipe', icon: Users },
  { label: 'Processo', href: '#processo', icon: GitMerge },
  { label: 'Contato', href: '#contato', icon: Mail },
];

function DesktopNavItem({ link }: { link: typeof NAV_LINKS[0] }) {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = link.icon;

  return (
    <motion.a
      href={link.href}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      layout
      className="flex flex-col items-center justify-center text-brand-muted hover:text-brand-accent transition-colors cursor-pointer w-full"
    >
      <AnimatePresence mode="wait">
        {isHovered ? (
          <motion.div
            key="text"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.15 }}
            className="py-6"
          >
            <span className="vertical-text block text-[10px] uppercase font-bold tracking-[0.3em] whitespace-nowrap">
              {link.label}
            </span>
          </motion.div>
        ) : (
          <motion.div
            key="icon"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.15 }}
            className="py-4"
          >
            <Icon className="w-5 h-5" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.a>
  );
}

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Desktop Sidebar Nav */}
      <nav className="hidden md:flex h-full w-[80px] border-r border-brand-gray fixed left-0 top-0 flex-col items-center py-8 bg-brand-light z-50">
        <a href="#" className="text-2xl font-bold tracking-tighter mb-8 font-serif text-brand-dark shrink-0">
          N.
        </a>
        <div className="flex-1 flex flex-col items-center justify-center w-full">
          {NAV_LINKS.map((link) => (
            <DesktopNavItem key={link.href} link={link} />
          ))}
        </div>
        <div className="mt-auto flex flex-col gap-6 opacity-30 shrink-0 pt-8">
          <div className="w-4 h-4 rounded-full border border-brand-dark"></div>
          <div className="w-4 h-4 rounded-full border border-brand-dark"></div>
        </div>
      </nav>

      {/* Mobile Top Header */}
      <header className="md:hidden fixed top-0 left-0 w-full z-50 bg-brand-light/95 backdrop-blur-md border-b border-brand-gray py-4 px-6 flex justify-between items-center">
        <a href="#" className="font-serif text-2xl font-bold tracking-tighter text-brand-dark">
          N.
        </a>
        <button
          className="p-2 text-brand-dark"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden fixed top-[65px] left-0 w-full bg-brand-light border-b border-brand-gray z-40 overflow-hidden shadow-xl"
          >
            <nav className="flex flex-col py-6 px-6 space-y-6 text-center">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-brand-dark text-xs uppercase font-bold tracking-[0.3em] hover:text-brand-accent transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
