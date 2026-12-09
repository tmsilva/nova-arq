import { useState, type MouseEvent } from 'react';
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

const MOBILE_HEADER_HEIGHT = 72;

function DesktopNavItem({ link }: { link: typeof NAV_LINKS[0]; key?: string }) {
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

  const handleMobileNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);

    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const target = document.querySelector(href);
    if (target) {
      setTimeout(() => {
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - MOBILE_HEADER_HEIGHT;
        window.scrollTo({
          top: Math.max(0, offsetPosition),
          behavior: 'smooth',
        });
      }, 50);
    }
  };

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
      <header className="md:hidden fixed top-0 left-0 w-full h-[72px] z-50 bg-brand-light/95 backdrop-blur-md border-b border-brand-gray px-6 flex justify-between items-center">
        <a
          href="#"
          onClick={(e) => handleMobileNavClick(e, '#')}
          className="font-serif text-2xl font-bold tracking-tighter text-brand-dark"
        >
          N.
        </a>
        <button
          type="button"
          className="p-2 -mr-2 text-brand-dark touch-manipulation"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            key="mobile-menu-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileMenuOpen(false)}
            className="md:hidden fixed inset-0 top-[72px] bg-black/20 backdrop-blur-[1px] z-40"
          />
        )}
        {isMobileMenuOpen && (
          <motion.div
            key="mobile-menu-panel"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden fixed top-[72px] left-0 w-full bg-brand-light border-b border-brand-gray z-50 shadow-xl"
          >
            <nav className="flex flex-col py-4 px-6 divide-y divide-brand-gray/40 text-center">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleMobileNavClick(e, link.href)}
                  className="py-3.5 block w-full text-brand-dark text-xs uppercase font-bold tracking-[0.3em] hover:text-brand-accent active:text-brand-accent transition-colors touch-manipulation"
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
