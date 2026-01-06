
import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, User, Bot, Loader2, X, MessageSquare } from 'lucide-react';
import { getGeminiResponse } from '../services/geminiService';
import { GroundingSource } from '../types';

const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant', text: string, sources?: GroundingSource[] }[]>([
    { role: 'assistant', text: "Hola Fernanda. Estoy lista para ayudarte con tu cruzada estratégica de hoy. ¿Quieres que analicemos alguna convocatoria o redactemos algo?" }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    const response = await getGeminiResponse(userMsg, true);
    
    setMessages(prev => [...prev, { 
      role: 'assistant', 
      text: response.text, 
      sources: response.sources 
    }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen ? (
        <div className="w-80 md:w-96 h-[500px] bg-white rounded-3xl shadow-2xl border border-pink-100 flex flex-col overflow-hidden animate-in zoom-in duration-300">
          <div className="p-4 bg-gradient-to-r from-pink-500 to-rose-400 text-white flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              <h3 className="font-bold">Socialaw AI Strategist</h3>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded-lg">
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                  m.role === 'user' 
                  ? 'bg-pink-600 text-white rounded-tr-none' 
                  : 'bg-white text-slate-700 shadow-sm border border-slate-100 rounded-tl-none'
                }`}>
                  <div className="flex items-center gap-2 mb-1 opacity-70 text-[10px] uppercase font-bold tracking-widest">
                    {m.role === 'user' ? <><User size={10}/> Fernanda</> : <><Bot size={10}/> Gemini</>}
                  </div>
                  <p className="leading-relaxed">{m.text}</p>
                  
                  {m.sources && m.sources.length > 0 && (
                    <div className="mt-3 pt-2 border-t border-slate-100">
                      <p className="text-[9px] font-bold text-slate-400 uppercase mb-1">Fuentes Verificadas:</p>
                      <div className="flex flex-wrap gap-1">
                        {m.sources.map((s, si) => (
                          <a 
                            key={si} 
                            href={s.uri} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-[9px] px-2 py-0.5 bg-slate-100 hover:bg-slate-200 rounded text-pink-600 transition-colors"
                          >
                            {s.title}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-slate-100 flex items-center gap-2 shadow-sm">
                  <Loader2 className="w-4 h-4 animate-spin text-pink-500" />
                  <span className="text-xs italic text-slate-400">Analizando posibilidades...</span>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-white border-t border-slate-100">
            <div className="flex gap-2">
              <input 
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSend()}
                placeholder="Pregúntame sobre una beca..."
                className="flex-1 text-sm bg-slate-50 border-none focus:ring-2 focus:ring-pink-200 rounded-xl px-4 py-2"
              />
              <button 
                onClick={handleSend}
                className="p-2 rounded-xl bg-pink-600 text-white hover:bg-pink-700 transition-colors shadow-lg shadow-pink-200"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-gradient-to-tr from-pink-600 to-rose-400 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 animate-float border-4 border-white group"
        >
          <div className="relative">
             <MessageSquare className="w-7 h-7" />
             <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white"></div>
          </div>
        </button>
      )}
    </div>
  );
};

export default AIAssistant;
