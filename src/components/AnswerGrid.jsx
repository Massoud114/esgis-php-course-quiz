import AnswerCard from './AnswerCard';

export default function AnswerGrid({ choices, selectedIndex, isRevealed, correctIndex, onSelect }) {
  if (!choices) return null;
  
  return (
    <ul role="list" className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8 p-0 list-none">
      {choices.map((choice, index) => (
        <li key={index}>
          <AnswerCard 
            index={index}
            choice={choice}
            isSelected={selectedIndex === index}
            isRevealed={isRevealed}
            isCorrect={index === correctIndex}
            onSelect={onSelect}
          />
        </li>
      ))}
    </ul>
  );
}

