export function Footer() {
  return (
    <footer className="w-full px-8 lg:px-16 pt-8 pb-24 md:pb-8 border-t border-brand-gray flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest font-bold text-[#999999] bg-brand-light gap-6">
      <div className="text-center md:text-left">&copy; {new Date().getFullYear()} NOVA Arquitetura. Todos os direitos reservados.</div>
      <div className="flex gap-8 uppercase">
        <a href="#" className="hover:text-brand-accent transition-colors">Instagram</a>
        <a href="#" className="hover:text-brand-accent transition-colors">LinkedIn</a>
        <a href="#" className="hover:text-brand-accent transition-colors">Behance</a>
      </div>
    </footer>
  );
}

