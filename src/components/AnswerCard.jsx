import { CheckCircle2, XCircle } from 'lucide-react';

export default function AnswerCard({ 
  choice, 
  index, 
  isSelected, 
  isRevealed, 
  isCorrect, 
  onSelect 
}) {
  let stateClasses = "border-slate-200 bg-white text-slate-700";
  let Icon = null;
  
  if (!isRevealed) {
    stateClasses += " hover:border-blue-300 hover:shadow-md cursor-pointer";
  }
  
  if (isRevealed) {
    if (isCorrect) {
      stateClasses += " border-green-500 bg-green-50 text-green-900 shadow-sm ring-2 ring-green-500/20 cursor-default";
      Icon = <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0" />;
    } else {
      stateClasses += " border-red-200 bg-red-50/50 text-slate-600 opacity-80 cursor-default";
      Icon = <XCircle className="w-6 h-6 text-red-400 shrink-0" />;
    }
  } else if (isSelected) {
    stateClasses += " border-blue-500 ring-2 ring-blue-500/20 bg-blue-50 shadow-sm text-blue-900";
  }

  // A11y helper text for screen readers
  const getScreenReaderLabel = () => {
    let label = choice;
    if (isRevealed) {
      label += isCorrect ? " (Réponse correcte)" : " (Réponse incorrecte)";
    }
    if (isSelected) {
      label += " (Votre sélection)";
    }
    return label;
  };

  return (
    <button
      type="button"
      onClick={() => !isRevealed && onSelect(index)}
      disabled={isRevealed}
      aria-pressed={isSelected}
      aria-label={getScreenReaderLabel()}
      className={`w-full p-4 sm:p-5 md:p-6 rounded-xl border-2 transition-all duration-200 flex items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${stateClasses} ${!isRevealed ? 'active:scale-[0.98]' : ''}`}
    >
      <span className="text-lg sm:text-xl font-medium">{choice}</span>
      {Icon}
    </button>
  );
}

