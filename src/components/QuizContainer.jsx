import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Eye, EyeOff } from 'lucide-react';
import QuestionCard from './QuestionCard';
import AnswerGrid from './AnswerGrid';
import RevealPanel from './RevealPanel';
import FinalReview from './FinalReview';
import ProgressBar from './ProgressBar';

export default function QuizContainer() {
  const [data, setData] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userSelections, setUserSelections] = useState([]);
  const [revealedQuestions, setRevealedQuestions] = useState([]);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    fetch('/questions.json')
      .then(res => res.json())
      .then(data => {
        setData(data);
        setUserSelections(new Array(data.questions.length).fill(null));
        setRevealedQuestions(new Array(data.questions.length).fill(false));
      })
      .catch(err => console.error("Failed to load questions:", err));
  }, []);

  const selectedIndex = userSelections[currentIndex] ?? null;
  const isRevealed = revealedQuestions[currentIndex] ?? false;

  const handleNext = useCallback(() => {
    if (!data) return;
    if (currentIndex < data.questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setIsFinished(true);
    }
  }, [currentIndex, data]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0 && !isFinished) {
      setCurrentIndex(prev => prev - 1);
    }
  }, [currentIndex, isFinished]);

  const handleReveal = useCallback(() => {
    if (!isFinished && !isRevealed) {
      setRevealedQuestions(prev => {
        const next = [...prev];
        next[currentIndex] = true;
        return next;
      });
    }
  }, [currentIndex, isFinished, isRevealed]);

  const handleReset = useCallback(() => {
    if (!isFinished) {
      setUserSelections(prev => {
        const next = [...prev];
        next[currentIndex] = null;
        return next;
      });
      setRevealedQuestions(prev => {
        const next = [...prev];
        next[currentIndex] = false;
        return next;
      });
    }
  }, [currentIndex, isFinished]);

  const handleSelect = useCallback((index) => {
    if (isRevealed) return; // Prevent selections if already revealed
    
    setUserSelections(prev => {
      const next = [...prev];
      next[currentIndex] = index;
      return next;
    });
    
    // Instantly reveal answer on selection
    setRevealedQuestions(prev => {
      const next = [...prev];
      next[currentIndex] = true;
      return next;
    });
  }, [currentIndex, isRevealed]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      switch(e.key) {
        case 'ArrowRight':
          handleNext();
          break;
        case 'ArrowLeft':
          handlePrev();
          break;
        case ' ': // Space
          e.preventDefault();
          handleReveal();
          break;
        case 'r':
        case 'R':
          handleReset();
          break;
        default:
          break;
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev, handleReveal, handleReset]);

  if (!data) return <div className="p-8 text-slate-500 font-medium">Chargement du quiz...</div>;

  if (isFinished) {
    return <FinalReview questions={data.questions} userSelections={userSelections} />;
  }

  const question = data.questions[currentIndex];

  return (
    <div className="w-full max-w-4xl mx-auto pb-16 px-4 sm:px-6">
      <h1 className="text-xl sm:text-2xl font-bold text-slate-800 mb-4 sm:mb-8 text-center">{data.title}</h1>
      
      <ProgressBar 
        current={currentIndex}
        total={data.questions.length}
        userSelections={userSelections}
        revealedQuestions={revealedQuestions}
        onJumpToQuestion={setCurrentIndex}
      />

      <QuestionCard 
        question={question} 
        current={currentIndex} 
        total={data.questions.length}
      >
        <AnswerGrid 
          choices={question.choices}
          selectedIndex={selectedIndex}
          isRevealed={isRevealed}
          correctIndex={question.correctAnswer}
          onSelect={handleSelect}
        />
        
        <RevealPanel 
          isRevealed={isRevealed} 
          explanation={question.explanation}
          keyTakeaway={question.keyTakeaway}
        />
      </QuestionCard>

      {/* Boutons de contrôle tactiles et accessibles */}
      <div className="flex items-center justify-between gap-4 mt-6 sm:mt-8 w-full">
        <button
          type="button"
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 active:bg-slate-100 text-slate-700 font-semibold transition-all text-sm sm:text-base disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 shadow-xs"
          aria-label="Question précédente"
        >
          <ChevronLeft className="w-5 h-5 shrink-0" />
          <span className="hidden xs:inline">Précédent</span>
        </button>

        {isRevealed ? (
          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl border border-slate-200 bg-slate-100 hover:bg-slate-200 active:bg-slate-300 text-slate-700 font-semibold transition-all text-sm sm:text-base cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 focus-visible:ring-offset-2 shadow-xs"
          >
            <EyeOff className="w-5 h-5 text-slate-500 shrink-0" />
            <span>Masquer</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={handleReveal}
            className="flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold transition-all text-sm sm:text-base shadow-xs hover:shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
          >
            <Eye className="w-5 h-5 shrink-0" />
            <span>Révéler</span>
          </button>
        )}

        <button
          type="button"
          onClick={handleNext}
          className="flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl bg-slate-800 hover:bg-slate-900 active:bg-black text-white font-semibold transition-all text-sm sm:text-base shadow-xs hover:shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-800 focus-visible:ring-offset-2"
          aria-label={currentIndex === data.questions.length - 1 ? "Terminer le quiz" : "Question suivante"}
        >
          <span>{currentIndex === data.questions.length - 1 ? 'Terminer' : 'Suivant'}</span>
          <ChevronRight className="w-5 h-5 shrink-0" />
        </button>
      </div>
      
      {/* Guide des raccourcis clavier pour PC/Projecteur */}
      <div className="hidden md:flex mt-6 justify-center gap-x-4 gap-y-2 text-slate-400 text-xs font-medium">
        <span><kbd className="bg-white border border-slate-200 rounded px-1.5 py-0.5 shadow-2xs">←</kbd> Précédent</span>
        <span>•</span>
        <span><kbd className="bg-white border border-slate-200 rounded px-1.5 py-0.5 shadow-2xs">Espace</kbd> pour révéler</span>
        <span>•</span>
        <span><kbd className="bg-white border border-slate-200 rounded px-1.5 py-0.5 shadow-2xs">R</kbd> pour masquer</span>
        <span>•</span>
        <span><kbd className="bg-white border border-slate-200 rounded px-1.5 py-0.5 shadow-2xs">→</kbd> Suivant</span>
      </div>
    </div>
  );
}

