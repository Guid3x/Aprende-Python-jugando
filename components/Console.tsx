
import React from 'react';
import { Terminal } from 'lucide-react';

interface ConsoleProps {
  lines: string[];
}

const Console: React.FC<ConsoleProps> = ({ lines }) => {
  return (
    <div className="bg-white rounded-2xl border-2 border-green-100 shadow-sm overflow-hidden">
      <div className="bg-green-100/50 px-4 py-2 flex items-center justify-between">
        <span className="text-[10px] font-bold text-green-700 uppercase tracking-widest flex items-center gap-1.5">
          <Terminal size={12} /> Salida de Consola
        </span>
        {lines.length > 0 && (
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
        )}
      </div>
      <div className="p-4 h-24 overflow-y-auto mono text-sm bg-green-50/30">
        {lines.length === 0 ? (
          <span className="text-green-300 italic">No hay resultados todavía...</span>
        ) : (
          lines.map((line, i) => (
            <div key={i} className="text-green-900 mb-1 flex gap-2">
              <span className="text-green-400 font-bold opacity-50">&gt;</span>
              {line}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Console;
