export default function ProgressBar({
  current,
  total,
  userSelections = [],
  revealedQuestions = [],
  onJumpToQuestion
}) {
  return (
    <nav className="w-full mb-4 sm:mb-6" aria-label="Navigation des questions">
      <div 
        className="flex items-center gap-1.5 overflow-x-auto py-2 px-1 max-w-full no-scrollbar"
      >
        {Array.from({ length: total }).map((_, index) => {
          const isActive = index === current;
          const isAnswered = userSelections[index] !== undefined && userSelections[index] !== null;
          const isRevealed = revealedQuestions[index] === true;

          let btnClasses = "w-8 h-8 rounded-lg flex items-center justify-center text-xs font-semibold shrink-0 cursor-pointer border-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1 ";

          if (isActive) {
            btnClasses += "bg-blue-600 border-blue-600 text-white shadow-sm ring-2 ring-blue-500/20";
          } else if (isRevealed) {
            btnClasses += "bg-green-500 border-green-500 text-white";
          } else if (isAnswered) {
            btnClasses += "bg-blue-50 border-blue-300 text-blue-700";
          } else {
            btnClasses += "bg-white border-slate-200 text-slate-500 hover:border-blue-300 hover:text-blue-600";
          }

          return (
            <button
              key={index}
              type="button"
              onClick={() => onJumpToQuestion(index)}
              className={btnClasses}
              aria-label={`Aller à la question ${index + 1}`}
              aria-current={isActive ? "page" : undefined}
            >
              {index + 1}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
