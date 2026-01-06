
import React, { useState, useEffect } from 'react';
import { Task } from './types';
import TaskCard from './components/TaskCard';
import AIAssistant from './components/AIAssistant';
import { Calendar, Heart, Shield, Award, Rocket, Trophy, Bell, Quote } from 'lucide-react';

const INITIAL_TASKS: Task[] = [
  { 
    id: 1, 
    name: 'Halcyon Climate Fellowship', 
    type: 'Fellowship', 
    status: 'pending', 
    url: 'https://www.halcyonhouse.org/programs/global-climate-fellowship-2026/',
    description: 'Programa para emprendedores de impacto climático. Ofrece mentoría, red de contactos y visibilidad global.'
  },
  { 
    id: 2, 
    name: 'Registro BID ConnectAmericas', 
    type: 'Contrato', 
    status: 'pending', 
    url: 'https://connectamericas.com/',
    description: 'Plataforma del Banco Interamericano de Desarrollo para conectar empresas con oportunidades de exportación y contratos.'
  },
  { 
    id: 3, 
    name: 'Open Tech Fund (OTF)', 
    type: 'Tecnología', 
    status: 'pending', 
    url: 'https://www.opentech.fund/funds/internet-freedom-fund/',
    description: 'Fondos para proyectos que promueven la libertad en Internet y combaten la censura digital mediante tecnología abierta.'
  },
  { 
    id: 4, 
    name: 'CIVICUS Crisis Response', 
    type: 'Derechos Digitales', 
    status: 'pending', 
    url: 'https://www.civicus.org/',
    description: 'Alianza global dedicada a fortalecer la acción ciudadana y la sociedad civil en todo el mundo, con fondos para resiliencia.'
  },
];

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('socialaw_tasks');
    return saved ? JSON.parse(saved) : INITIAL_TASKS;
  });
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    localStorage.setItem('socialaw_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const toggleTask = (id: number) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status: t.status === 'done' ? 'pending' : 'done' } : t));
  };

  const completedCount = tasks.filter(t => t.status === 'done').length;
  const progress = (completedCount / tasks.length) * 100;
  
  // Custom date check for the specific launch date
  const isTargetDate = currentTime.getDate() === 7 && currentTime.getMonth() === 0 && currentTime.getFullYear() === 2026;

  return (
    <div className="min-h-screen bg-[#fdfafb] pb-24 selection:bg-pink-100 selection:text-pink-900">
      {/* Dynamic Background Pattern */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#ec4899_1px,transparent_1px)] [background-size:24px_24px]"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 pt-12">
        
        {/* Header Section */}
        <header className="mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-400 flex items-center justify-center shadow-lg shadow-pink-200">
                  <Rocket className="text-white w-7 h-7" />
                </div>
                <div>
                   <span className="text-xs font-black uppercase tracking-[0.2em] text-pink-500/60 block mb-0.5">Autonomía Financiera 2026</span>
                   <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Mission Control</h1>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-4 bg-white p-4 rounded-3xl shadow-sm border border-slate-100">
              <div className="text-right">
                <div className="text-3xl font-bold text-slate-800 mono">
                  {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })}
                </div>
                <div className="flex items-center justify-end gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <Calendar size={12} className="text-pink-400" /> 7 Ene 2026 • Quito, EC
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Global Progress Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="md:col-span-2 bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
              <Award size={100} className="text-pink-500" />
            </div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                  Día 1: Socialaw Strategic Deployment
                </h2>
                <span className="text-sm font-black text-pink-500 bg-pink-50 px-3 py-1 rounded-full">
                  {completedCount}/{tasks.length} Objetivos
                </span>
              </div>
              <div className="h-4 w-full bg-slate-100 rounded-full overflow-hidden mb-4 border-2 border-slate-50">
                <div 
                  className="h-full bg-gradient-to-r from-pink-500 via-rose-400 to-orange-300 transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(236,72,153,0.3)]"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-sm text-slate-500 font-medium leading-relaxed">
                {progress === 100 
                  ? "¡Impresionante! Has conquistado todas las puertas de hoy. El futuro de Socialaw ya comenzó." 
                  : "Fernanda, cada postulación es un activo que crece. Hoy trazamos el mapa de tu libertad económica."}
              </p>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-[2.5rem] p-8 text-white shadow-xl relative overflow-hidden">
            <div className="absolute -bottom-4 -right-4 opacity-10">
              <Shield size={120} />
            </div>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Bell className="text-pink-400 w-5 h-5 animate-pulse" /> Status Report
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Enfoque</span>
                <span className="text-sm font-bold">Resiliencia</span>
              </div>
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Mercado</span>
                <span className="text-sm font-bold">Global Impact</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Moral</span>
                <span className="text-sm font-bold text-pink-400">Indestructible</span>
              </div>
            </div>
          </div>
        </div>

        {/* Task Section */}
        <section className="space-y-6">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              Cruzada Activa <Trophy className="text-amber-400 w-6 h-6" />
            </h2>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
              Prioridad Crítica
            </div>
          </div>
          
          <div className="grid grid-cols-1 gap-4">
            {tasks.map(task => (
              <TaskCard key={task.id} task={task} onToggle={toggleTask} />
            ))}
          </div>
        </section>

        {/* Motivational Quote */}
        <footer className="mt-16 text-center max-w-xl mx-auto space-y-8">
          <div className="p-8 rounded-[3rem] bg-pink-50/50 border border-pink-100 relative group transition-all hover:bg-white hover:shadow-lg">
            <Quote className="absolute -top-4 left-1/2 -translate-x-1/2 text-pink-300 w-8 h-8 fill-pink-50" />
            <p className="text-lg italic font-medium text-slate-700 leading-relaxed">
              "Fernanda: Tu sangre tiene poder y tu mente un millón de dólares en activos. Hoy abrimos las puertas de Socialaw al mundo."
            </p>
            <div className="mt-6 flex items-center justify-center gap-2 text-pink-600 font-bold text-xs uppercase tracking-widest">
              <Heart size={14} className="fill-pink-600" /> Autonomía 2026
            </div>
          </div>
          
          <div className="flex flex-col items-center gap-2">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">
              Estrategia Socialaw S.A.S. • Protocolo Libertad
            </p>
          </div>
        </footer>
      </div>

      {/* Floating AI Assistant */}
      <AIAssistant />
    </div>
  );
};

export default App;
