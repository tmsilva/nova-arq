import { useState, useRef, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Loader2, Headset } from 'lucide-react';

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'model', text: string}[]>([
    { role: 'model', text: 'Olá. Sou o assistente virtual da NOVA Arquitetura. Como posso ajudar com sua visão hoje?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    const newMessages = [...messages, { role: 'user' as const, text: userMessage }];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages }),
      });

      if (!response.ok) throw new Error('API Error');

      const data = await response.json();
      setMessages([...newMessages, { role: 'model', text: data.text }]);
    } catch (error) {
      console.error(error);
      setMessages([...newMessages, { role: 'model', text: 'Desculpe, nosso assistente não está disponível no momento. Por favor, tente novamente mais tarde.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 p-4 bg-brand-dark text-white rounded-full shadow-2xl hover:scale-105 transition-transform ${isOpen ? 'hidden' : 'block'}`}
        aria-label="Abrir assistente virtual"
      >
        <Headset className="w-6 h-6" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-50 w-[90vw] md:w-[380px] h-[75vh] md:h-[550px] bg-brand-light border border-brand-gray shadow-[0_8px_40px_rgb(0,0,0,0.12)] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex justify-between items-center p-5 border-b border-brand-gray bg-brand-light">
              <div>
                <h3 className="font-serif text-xl text-brand-dark">Assistente NOVA</h3>
                <p className="text-[9px] uppercase tracking-[0.2em] font-bold text-brand-muted mt-1">Concierge Digital</p>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-brand-muted hover:text-brand-dark transition-colors p-1">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-brand-light">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-4 text-sm font-light leading-relaxed ${msg.role === 'user' ? 'bg-brand-dark text-white' : 'bg-brand-gray/50 text-brand-dark'}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="max-w-[85%] p-4 bg-brand-gray/50 text-brand-dark">
                    <Loader2 className="w-4 h-4 animate-spin text-brand-accent" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} className="p-4 border-t border-brand-gray bg-brand-light flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Como podemos ajudar?"
                className="flex-1 px-4 py-3 bg-[#F5F5F5] border border-transparent focus:border-brand-gray focus:outline-none text-sm font-light text-brand-dark transition-colors placeholder:text-brand-muted/70"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="p-3 bg-brand-dark text-white hover:bg-brand-accent transition-colors disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
