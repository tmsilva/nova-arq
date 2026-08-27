/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FeaturedProjects } from './components/FeaturedProjects';
import { Gallery } from './components/Gallery';
import { About } from './components/About';
import { Team } from './components/Team';
import { Process } from './components/Process';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Chatbot } from './components/Chatbot';

export default function App() {
  return (
    <div className="min-h-screen bg-brand-light font-sans text-brand-dark flex flex-col md:flex-row overflow-x-hidden">
      <Header />
      <div className="flex flex-col relative w-full md:w-[calc(100%-80px)] md:ml-[80px]">
        <header className="hidden md:flex px-8 lg:px-16 py-10 justify-end items-center w-full max-w-7xl mx-auto">
          <div className="flex items-center gap-8">
            <a href="#contato" className="bg-brand-dark text-white px-8 py-3 text-xs uppercase tracking-widest font-bold hover:bg-brand-accent transition-colors">
              Orçamento
            </a>
          </div>
        </header>
        <main className="w-full">
          <Hero />
          <FeaturedProjects />
          <Gallery />
          <About />
          <Team />
          <Process />
          <Contact />
        </main>
        <Footer />
      </div>
      <Chatbot />
    </div>
  );
}
