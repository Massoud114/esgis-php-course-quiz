import CodeBlock from './CodeBlock';

export default function QuestionCard({
  question,
  current,
  total,
  children
}) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 sm:p-6 md:p-10 w-full max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-4 text-slate-500 font-medium text-sm sm:text-base">
        <span>Question {current + 1} sur {total}</span>
      </div>

      <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-slate-800 leading-tight mt-2 sm:mt-4 mb-4 sm:mb-6 text-left">
        {question.question}
      </h2>

      {question.type === 'code' && question.code && (
        <CodeBlock code={question.code} language={question.codeLanguage} />
      )}

      {children}
    </div>
  );
}

