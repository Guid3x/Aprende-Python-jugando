
import React from 'react';

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  onRun: () => void;
}

const CodeEditor: React.FC<CodeEditorProps> = ({ value, onChange, onRun }) => {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = (e.target as HTMLTextAreaElement).selectionStart;
      const end = (e.target as HTMLTextAreaElement).selectionEnd;
      const newValue = value.substring(0, start) + "    " + value.substring(end);
      onChange(newValue);
      
      // Reset cursor position (hacky but works for simple textarea)
      setTimeout(() => {
        (e.target as HTMLTextAreaElement).selectionStart = (e.target as HTMLTextAreaElement).selectionEnd = start + 4;
      }, 0);
    }
    
    if (e.ctrlKey && e.key === 'Enter') {
      onRun();
    }
  };

  return (
    <div className="relative group">
      <div className="absolute inset-0 bg-green-500 rounded-2xl blur opacity-10 group-focus-within:opacity-20 transition-opacity"></div>
      <div className="relative bg-zinc-900 rounded-2xl overflow-hidden shadow-inner border-2 border-zinc-800 group-focus-within:border-green-500 transition-colors">
        <div className="flex gap-1.5 p-3 border-b border-zinc-800 bg-zinc-900/50">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
        </div>
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          className="w-full h-48 p-4 bg-transparent text-zinc-100 mono text-sm focus:outline-none resize-none leading-relaxed"
          placeholder="# Escribe tu código de mago aquí..."
        />
      </div>
    </div>
  );
};

export default CodeEditor;
