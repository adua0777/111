import React from 'react';
import { CheckCircle2, Circle, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

const QuizCard = ({ question, options, selectedOption, onSelect, showResult, correctAnswer }) => {
  return (
    <div className="glass-card p-6 md:p-8 max-w-2xl mx-auto border border-white/5">
      <h3 className="text-xl font-semibold text-white mb-6 leading-relaxed">
        {question}
      </h3>
      <div className="space-y-3">
        {options.map((option, index) => {
          const isSelected = selectedOption === option;
          const isCorrect = option === correctAnswer;
          const isWrong = isSelected && !isCorrect;

          let variantClasses = "border-white/5 hover:border-primary/50 hover:bg-white/5 text-slate-300";
          if (showResult) {
            if (isCorrect) variantClasses = "border-emerald-500 bg-emerald-500/10 text-emerald-400";
            else if (isWrong) variantClasses = "border-red-500 bg-red-500/10 text-red-400";
            else variantClasses = "border-white/5 opacity-40 text-slate-500";
          } else if (isSelected) {
            variantClasses = "border-primary bg-primary/10 text-primary font-medium";
          }

          return (
            <button
              key={index}
              disabled={showResult}
              onClick={() => onSelect(option)}
              className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all duration-200 text-left ${variantClasses}`}
            >
              <span>{option}</span>
              <div className="flex-shrink-0 ml-3">
                {showResult ? (
                  isCorrect ? <CheckCircle2 className="text-emerald-500" size={20} /> :
                  isWrong ? <AlertCircle className="text-red-500" size={20} /> :
                  <Circle className="text-white/10" size={20} />
                ) : (
                  <div className={`w-5 h-5 rounded-full border-2 ${isSelected ? 'border-primary bg-primary' : 'border-white/20'}`}>
                    {isSelected && <div className="w-2 h-2 bg-white rounded-full m-auto mt-1" />}
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuizCard;
