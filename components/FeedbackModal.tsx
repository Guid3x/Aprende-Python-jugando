
import React from 'react';
import { CheckCircle2, AlertCircle, ArrowRight, X, Lightbulb, Medal } from 'lucide-react';

interface FeedbackModalProps {
  type: 'success' | 'error';
  message: string;
  hint: string;
  onClose: () => void;
  onNext: () => void;
  isLastLesson: boolean;
  badgeName?: string;
}

const FeedbackModal: React.FC<FeedbackModalProps> = ({ type, message, hint, onClose, onNext, isLastLesson, badgeName }) => {
  const isLevelComplete = type === 'success' && isLastLesson;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/50 backdrop-blur-md">
      <div className={`w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl transform transition-all duration-300 ${type === 'success' ? 'border-b-8 border-green-500' : 'border-b-8 border-red-500'}`}>
        <div className="flex justify-between items-start mb-4">
          <div className={`p-3 rounded-2xl ${type === 'success' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
            {isLevelComplete ? <Medal size={48} className="animate-bounce" /> : (type === 'success' ? <CheckCircle2 size={32} /> : <AlertCircle size={32} />)}
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:bg-gray-100 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        {isLevelComplete && badgeName && (
          <div className="mb-4 bg-yellow-50 p-4 rounded-2xl text-center border-2 border-yellow-200">
             <span className="text-xs font-bold text-yellow-700 uppercase block mb-1">¡Insignia Desbloqueada!</span>
             <h4 className="text-xl font-bold text-yellow-900">{badgeName}</h4>
          </div>
        )}

        <h3 className={`text-2xl font-bold mb-2 ${type === 'success' ? 'text-green-700' : 'text-red-700'}`}>
          {isLevelComplete ? "¡Nivel Superado!" : (type === 'success' ? "¡Genial!" : "¡Casi!")}
        </h3>
        
        <p className="text-gray-700 mb-6 font-medium">
          {message}
        </p>

        {type === 'error' && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4 mb-6 flex gap-3">
            <Lightbulb className="text-yellow-600 shrink-0" size={20} />
            <div className="text-sm text-yellow-800">
              <span className="font-bold">Pista:</span> {hint}
            </div>
          </div>
        )}

        <div className="flex gap-3">
          {type === 'error' ? (
            <button
              onClick={onClose}
              className="flex-1 py-4 bg-red-500 text-white rounded-2xl font-bold border-b-4 border-red-700 hover:bg-red-600 transition-colors shadow-lg"
            >
              INTENTAR DE NUEVO
            </button>
          ) : (
            <button
              onClick={() => {
                onClose();
                onNext();
              }}
              className="flex-1 py-4 bg-green-500 text-white rounded-2xl font-bold border-b-4 border-green-700 hover:bg-green-600 flex items-center justify-center gap-2 transition-colors shadow-lg"
            >
              {isLastLesson ? "SIGUIENTE NIVEL" : "CONTINUAR"}
              <ArrowRight size={20} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default FeedbackModal;
