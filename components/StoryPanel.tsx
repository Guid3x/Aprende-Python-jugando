
import React from 'react';
import { Lesson } from '../types';

interface StoryPanelProps {
  lesson: Lesson;
}

const StoryPanel: React.FC<StoryPanelProps> = ({ lesson }) => {
  return (
    <section className="bg-white rounded-3xl p-5 shadow-md border-2 border-green-100">
      <div className="flex gap-4 items-start mb-4">
        <div className="w-16 h-16 bg-green-500 rounded-2xl flex-shrink-0 flex items-center justify-center text-4xl shadow-inner border-b-4 border-green-700">
          🧙‍♂️
        </div>
        <div className="flex-1">
          <h2 className="text-xl font-bold text-green-900 leading-tight mb-1">
            {lesson.title}
          </h2>
          <p className="text-green-800 text-sm leading-snug">
            {lesson.narrative}
          </p>
        </div>
      </div>
      
      <div className="bg-green-50 rounded-2xl p-4 border-l-4 border-green-400 relative">
        <div className="absolute -top-2 left-4 w-4 h-4 bg-green-50 border-t border-l border-green-400 transform rotate-45"></div>
        <p className="text-green-900 font-medium text-sm">
          <span className="font-bold text-green-600 italic">Guardián dice: </span>
          "{lesson.npcDialog}"
        </p>
      </div>
    </section>
  );
};

export default StoryPanel;
