
import React, { useState } from 'react';
import { Task } from '../types';
import { CheckCircle, Clock, ExternalLink, Sparkles, Loader2, ChevronDown, ChevronUp } from 'lucide-react';
import { generateDraft } from '../services/geminiService';

interface TaskCardProps {
  task: Task;
  onToggle: (id: number) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onToggle }) => {
  const [isDrafting, setIsDrafting] = useState(false);
  const [draft, setDraft] = useState<string | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleGenerateDraft = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsDrafting(true);
    setIsExpanded(true);
    const response = await generateDraft(task.name, task.description);
    setDraft(response.text);
    setIsDrafting(false);
  };

  return (
    <div 
      className={`group relative overflow-hidden transition-all duration-300 rounded-3xl border-2 cursor-pointer
        ${task.status === 'done' 
          ? 'bg-slate-50/80 border-slate-200 opacity-75' 
          : 'bg-white border-transparent hover:border-pink-200 shadow-sm hover:shadow-xl hover:-translate-y-1'}`}
      onClick={() => onToggle(task.id)}
    >
      <div className="p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-2xl transition-colors duration-300 ${task.status === 'done' ? 'bg-green-100' : 'bg-pink-50'}`}>
              {task.status === 'done' 
                ? <CheckCircle className="text-green-500 w-6 h-6" /> 
                : <Clock className="text-pink-400 w-6 h-6" />}
            </div>
            <div>
              <h3 className={`text-lg font-bold leading-tight ${task.status === 'done' ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                {task.name}
              </h3>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[10px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">
                  {task.type}
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
             <button 
              onClick={handleGenerateDraft}
              disabled={isDrafting}
              className="p-2.5 rounded-xl bg-gradient-to-tr from-pink-500 to-rose-400 text-white hover:shadow-lg transition-all disabled:opacity-50"
              title="IA Drafting"
            >
              {isDrafting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
            </button>
            <a 
              href={task.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-slate-100 text-slate-400 hover:text-slate-800 hover:bg-slate-200 transition-all"
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink className="w-5 h-5" />
            </a>
            <button 
              onClick={(e) => { e.stopPropagation(); setIsExpanded(!isExpanded); }}
              className="p-2.5 rounded-xl bg-slate-50 text-slate-400"
            >
              {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {isExpanded && (
          <div className="mt-4 pt-4 border-t border-slate-100 animate-in fade-in slide-in-from-top-2 duration-300" onClick={(e) => e.stopPropagation()}>
            {isDrafting ? (
              <div className="flex flex-col items-center justify-center py-6 text-slate-400 gap-2">
                <Loader2 className="animate-spin" />
                <p className="text-sm italic font-medium">Gemini está analizando la convocatoria y redactando tu pitch...</p>
              </div>
            ) : draft ? (
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <div className="flex items-center gap-2 mb-2 text-pink-600 font-bold text-xs uppercase tracking-widest">
                  <Sparkles size={14} /> AI Draft Suggestion
                </div>
                <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                  {draft}
                </p>
                <button 
                  onClick={() => navigator.clipboard.writeText(draft)}
                  className="mt-3 text-[10px] font-bold text-slate-400 hover:text-pink-500 uppercase tracking-widest"
                >
                  Copiar borrador
                </button>
              </div>
            ) : (
              <p className="text-sm text-slate-500 leading-relaxed italic">
                {task.description}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskCard;
