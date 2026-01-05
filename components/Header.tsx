
import React from 'react';
import { Trophy, Map as MapIcon } from 'lucide-react';

interface HeaderProps {
  levelName: string;
  levelIcon: string;
  current: number;
  total: number;
  xp: number;
  onOpenMap: () => void;
}

const Header: React.FC<HeaderProps> = ({ levelName, levelIcon, current, total, xp, onOpenMap }) => {
  const progress = (current / total) * 100;

  return (
    <header className="bg-white border-b border-green-100 p-4 sticky top-0 z-10 shadow-sm">
      <div className="max-w-2xl mx-auto flex items-center gap-4">
        <button 
          onClick={onOpenMap}
          className="bg-green-100 text-green-700 p-2 hover:bg-green-200 rounded-2xl flex items-center justify-center transition-colors"
          title="Ver mapa de niveles"
        >
          <MapIcon size={24} />
        </button>
        
        <div className="flex-1">
          <div className="flex justify-between items-end mb-1">
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-green-600 uppercase tracking-widest">{levelIcon} {levelName}</span>
              <span className="text-xs font-bold text-green-900 uppercase">Reto {current} de {total}</span>
            </div>
            <span className="flex items-center gap-1 text-orange-500 font-bold text-sm bg-orange-50 px-2 py-0.5 rounded-full">
              <Trophy size={14} /> {xp}
            </span>
          </div>
          <div className="h-3 bg-gray-100 rounded-full overflow-hidden border border-gray-200">
            <div 
              className="h-full bg-green-500 transition-all duration-500 ease-out rounded-full"
              style={{ width: `${progress}%` }}
            >
              <div className="h-1 w-full bg-white opacity-20 mt-0.5"></div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
