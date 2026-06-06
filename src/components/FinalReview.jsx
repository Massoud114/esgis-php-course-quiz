export default function FinalReview({ questions, userSelections = [] }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 sm:p-6 md:p-10 w-full max-w-4xl mx-auto text-left">
      <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-slate-800 mb-6 sm:mb-8 text-center">Correction Finale</h2>
      <div className="space-y-4 sm:space-y-6">
        {questions.map((q, i) => {
          const userSel = userSelections[i];
          const isCorrect = userSel === q.correctAnswer;
          const hasAnswered = userSel !== undefined && userSel !== null;
          
          return (
            <div key={i} className="pb-4 sm:pb-6 border-b border-slate-100 last:border-0">
              <h3 className="text-base sm:text-lg font-medium text-slate-700 mb-2">
                <span className="text-slate-400 mr-2">Q{i + 1}.</span>
                {q.question}
              </h3>
              
              <div className="pl-4 sm:pl-8 space-y-1.5 sm:space-y-2">
                {hasAnswered ? (
                  isCorrect ? (
                    <div className="flex gap-2 text-green-700 text-sm sm:text-base">
                      <span className="font-semibold shrink-0">Votre réponse :</span>
                      <span>{q.choices[userSel]} (Correct)</span>
                    </div>
                  ) : (
                    <>
                      <div className="flex gap-2 text-red-600 text-sm sm:text-base">
                        <span className="font-semibold shrink-0">Votre réponse :</span>
                        <span>{q.choices[userSel]} (Incorrect)</span>
                      </div>
                      <div className="flex gap-2 text-green-700 text-sm sm:text-base">
                        <span className="font-semibold shrink-0">Bonne réponse :</span>
                        <span>{q.choices[q.correctAnswer]}</span>
                      </div>
                    </>
                  )
                ) : (
                  <>
                    <div className="flex gap-2 text-amber-600 text-sm sm:text-base">
                      <span className="font-semibold shrink-0">Votre réponse :</span>
                      <span>Non répondu</span>
                    </div>
                    <div className="flex gap-2 text-green-700 text-sm sm:text-base">
                      <span className="font-semibold shrink-0">Bonne réponse :</span>
                      <span>{q.choices[q.correctAnswer]}</span>
                    </div>
                  </>
                )}
                
                {q.keyTakeaway && (
                  <div className="flex gap-2 text-blue-700 bg-blue-50/50 p-2 rounded-lg text-xs sm:text-sm mt-2">
                    <span className="font-semibold shrink-0">Notion clé :</span>
                    <span>{q.keyTakeaway}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}


