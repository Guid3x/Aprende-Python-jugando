
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { LEVELS } from './lessons';
import { GameState, ExecutionResult, Lesson, Level } from './types';
import Header from './components/Header';
import StoryPanel from './components/StoryPanel';
import CodeEditor from './components/CodeEditor';
import Console from './components/Console';
import FeedbackModal from './components/FeedbackModal';
import { Play, Loader2, Sparkles, Map } from 'lucide-react';

declare global {
  interface Window {
    loadPyodide: any;
  }
}

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(() => {
    const saved = localStorage.getItem('python-quest-save');
    if (saved) return JSON.parse(saved);
    return {
      currentLevelIndex: 0,
      currentLessonIndex: 0,
      xp: 0,
      completedLessonIds: [],
      isPyodideLoaded: false,
      unlockedLevels: [0],
    };
  });

  const [code, setCode] = useState("");
  const [output, setOutput] = useState<string[]>([]);
  const [isExecuting, setIsExecuting] = useState(false);
  const [showFeedback, setShowFeedback] = useState<'success' | 'error' | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [showLevelMap, setShowLevelMap] = useState(false);
  
  const pyodideRef = useRef<any>(null);

  // Save progress
  useEffect(() => {
    const { isPyodideLoaded, ...rest } = gameState;
    localStorage.setItem('python-quest-save', JSON.stringify(rest));
  }, [gameState]);

  // Load Pyodide on mount
  useEffect(() => {
    const initPyodide = async () => {
      try {
        pyodideRef.current = await window.loadPyodide();
        setGameState(prev => ({ ...prev, isPyodideLoaded: true }));
      } catch (err) {
        console.error("Failed to load Pyodide", err);
      }
    };
    initPyodide();
  }, []);

  const currentLevel = LEVELS[gameState.currentLevelIndex];
  const currentLesson = currentLevel.lessons[gameState.currentLessonIndex];

  // Update code when lesson changes
  useEffect(() => {
    if (currentLesson) {
      setCode(currentLesson.starterCode);
      setOutput([]);
      setShowFeedback(null);
    }
  }, [gameState.currentLevelIndex, gameState.currentLessonIndex]);

  const runCode = async () => {
    if (!pyodideRef.current || isExecuting) return;
    
    setIsExecuting(true);
    setOutput([]);
    setErrorMessage('');

    try {
      // Capture stdout
      pyodideRef.current.runPython(`
import sys
import io
sys.stdout = io.StringIO()
      `);

      // Inject code to expose it to validation
      pyodideRef.current.globals.set("_user_code", code);

      // Run user code
      await pyodideRef.current.runPythonAsync(code);
      
      const stdout = pyodideRef.current.runPython("sys.stdout.getvalue()");
      const cleanOutput = stdout.split('\n').filter((line: string) => line.length > 0);
      setOutput(cleanOutput);

      // Validation logic
      let passed = false;
      
      if (currentLesson.validationType === 'stdout') {
        const fullOutput = cleanOutput.join(" ").toLowerCase();
        passed = fullOutput.includes(currentLesson.expectedOutput || "");
        
        // Also run validation snippet if exists for structural checks
        if (passed && currentLesson.validationSnippet) {
          passed = !!(await pyodideRef.current.runPythonAsync(currentLesson.validationSnippet));
        }
      } else {
        // Run validation snippet for variable checks
        const validationResult = await pyodideRef.current.runPythonAsync(currentLesson.validationSnippet);
        passed = !!validationResult;
      }

      if (passed) {
        setShowFeedback('success');
        setGameState(prev => {
          const isNewCompletion = !prev.completedLessonIds.includes(currentLesson.id);
          return {
            ...prev,
            xp: isNewCompletion ? prev.xp + 50 : prev.xp,
            completedLessonIds: isNewCompletion ? [...prev.completedLessonIds, currentLesson.id] : prev.completedLessonIds
          };
        });
      } else {
        setShowFeedback('error');
        setErrorMessage("¡Casi lo tienes! El resultado no es exactamente el que buscaba el Guardián.");
      }
    } catch (err: any) {
      console.error(err);
      setShowFeedback('error');
      let msg = "Ups, algo no salió bien en el código.";
      if (err.message.includes("IndentationError")) msg = "¡Cuidado con los espacios! En Python la sangría es muy importante.";
      else if (err.message.includes("NameError")) msg = "Parece que usaste un nombre de variable que no existe.";
      else if (err.message.includes("SyntaxError")) msg = "Hay un pequeño error de escritura o te falta un ':' al final de un if.";
      setErrorMessage(msg);
    } finally {
      setIsExecuting(false);
    }
  };

  const nextLesson = () => {
    if (gameState.currentLessonIndex < currentLevel.lessons.length - 1) {
      setGameState(prev => ({ ...prev, currentLessonIndex: prev.currentLessonIndex + 1 }));
    } else {
      // Level Completed!
      const nextLevelIdx = gameState.currentLevelIndex + 1;
      if (nextLevelIdx < LEVELS.length) {
        setGameState(prev => ({
          ...prev,
          currentLevelIndex: nextLevelIdx,
          currentLessonIndex: 0,
          unlockedLevels: Array.from(new Set([...prev.unlockedLevels, nextLevelIdx]))
        }));
      } else {
        alert("¡Increíble! Has dominado todos los niveles disponibles. ¡Eres un maestro de la lógica!");
      }
    }
  };

  if (!gameState.isPyodideLoaded) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-green-50 p-6 text-center">
        <Loader2 className="w-16 h-16 text-green-500 animate-spin mb-4" />
        <h1 className="text-2xl font-bold text-green-800 mb-2">Preparando el Valle...</h1>
        <p className="text-green-600">Estamos cargando el motor de Python para tu aventura.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-green-50 overflow-hidden">
      <Header 
        levelName={currentLevel.name}
        levelIcon={currentLevel.icon}
        current={gameState.currentLessonIndex + 1} 
        total={currentLevel.lessons.length} 
        xp={gameState.xp}
        onOpenMap={() => setShowLevelMap(true)}
      />
      
      <main className="flex-1 flex flex-col p-4 gap-4 max-w-2xl mx-auto w-full overflow-y-auto pb-24">
        <StoryPanel lesson={currentLesson} />
        
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center px-2">
            <span className="text-sm font-bold text-green-700 uppercase tracking-wider flex items-center gap-1">
              <Sparkles size={14} /> Editor de Magia
            </span>
            <span className="text-xs text-green-600 bg-white px-2 py-0.5 rounded-full border border-green-200">
              Python 3.11
            </span>
          </div>
          <CodeEditor value={code} onChange={setCode} onRun={runCode} />
        </div>

        <Console lines={output} />
      </main>

      <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-green-100 p-4 flex justify-center z-20">
        <div className="max-w-2xl w-full">
          <button
            onClick={runCode}
            disabled={isExecuting}
            className={`w-full py-4 rounded-2xl flex items-center justify-center gap-3 text-xl font-bold transition-all shadow-lg active:scale-95 ${
              isExecuting 
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                : 'bg-green-500 hover:bg-green-600 text-white border-b-4 border-green-700'
            }`}
          >
            {isExecuting ? <Loader2 className="animate-spin" /> : <><Play fill="currentColor" /> EJECUTAR</>}
          </button>
        </div>
      </div>

      {showLevelMap && (
        <div className="fixed inset-0 z-50 bg-green-900/95 flex flex-col p-6 overflow-y-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-white flex items-center gap-2">
               <Map /> Mapa de Aventuras
            </h2>
            <button onClick={() => setShowLevelMap(false)} className="text-white bg-white/10 p-2 rounded-full">
              Cerrar
            </button>
          </div>
          <div className="grid gap-4 max-w-md mx-auto w-full">
            {LEVELS.map((level, idx) => {
              const isUnlocked = gameState.unlockedLevels.includes(idx);
              const isCurrent = gameState.currentLevelIndex === idx;
              return (
                <button
                  key={level.id}
                  disabled={!isUnlocked}
                  onClick={() => {
                    setGameState(prev => ({ ...prev, currentLevelIndex: idx, currentLessonIndex: 0 }));
                    setShowLevelMap(false);
                  }}
                  className={`p-6 rounded-3xl flex items-center gap-5 transition-all text-left border-b-4 ${
                    isCurrent 
                      ? 'bg-green-500 border-green-700 text-white scale-105 shadow-xl' 
                      : isUnlocked 
                        ? 'bg-white border-gray-200 text-green-900 hover:bg-green-50' 
                        : 'bg-gray-800 border-gray-900 text-gray-500 cursor-not-allowed opacity-50'
                  }`}
                >
                  <span className="text-4xl">{level.icon}</span>
                  <div>
                    <h3 className="font-bold text-lg">{level.name}</h3>
                    <p className="text-sm opacity-80">
                      {isUnlocked ? `${level.lessons.length} retos de lógica` : "Nivel bloqueado"}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {showFeedback && (
        <FeedbackModal 
          type={showFeedback} 
          message={showFeedback === 'success' ? (gameState.currentLessonIndex === currentLevel.lessons.length - 1 ? `¡Has completado ${currentLevel.name}!` : "¡Excelente trabajo! Has dominado este reto.") : errorMessage}
          hint={currentLesson.hint}
          onClose={() => setShowFeedback(null)}
          onNext={nextLesson}
          isLastLesson={gameState.currentLessonIndex === currentLevel.lessons.length - 1}
          badgeName={currentLevel.badgeName}
        />
      )}
    </div>
  );
};

export default App;
