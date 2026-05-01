import React from 'react';
import { XCircle, CheckCircle2 } from 'lucide-react';

const QuestionCard = ({ 
  questao, 
  currentStep, 
  totalQuestoes, 
  selectedOption, 
  onSelectOption, 
  isAnswered 
}) => {
  return (
    <div className="w-full max-w-md bg-white rounded-[32px] p-8 shadow-[0_10px_40px_rgba(0,0,0,0.06)] flex flex-col gap-6 border border-white">
      
      {/* PROGRESSO */}
      <div className="space-y-4">
        <span className="text-gray-400 text-[10px] font-black uppercase tracking-[0.2em]">
          Questão {currentStep + 1} de {totalQuestoes}
        </span>
        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
          <div 
            className="bg-[#599e8a] h-full transition-all duration-500" 
            style={{ width: `${((currentStep + 1) / totalQuestoes) * 100}%` }}
          />
        </div>
        <h2 className="text-[#1a2b3c] text-xl font-black leading-tight">
          {questao.pergunta}
        </h2>
      </div>

      {/* OPÇÕES */}
      <div className="flex flex-col gap-3">
        {questao.opcoes.map((option) => {
          const isSelected = selectedOption === option.id;
          const isCorrect = option.id === questao.correta;
          
          let borderClass = "border-gray-100";
          let bgClass = "bg-white";
          
          if (isAnswered) {
            if (isCorrect) {
              borderClass = "border-[#22c55e]";
              bgClass = "bg-[#f0fdf4]";
            } else if (isSelected && !isCorrect) {
              borderClass = "border-[#ef4444]";
              bgClass = "bg-[#fef2f2]";
            }
          } else if (isSelected) {
            borderClass = "border-[#599e8a]";
            bgClass = "bg-[#e7f5f0]";
          }

          return (
            <button
              key={option.id}
              disabled={isAnswered}
              onClick={() => onSelectOption(option.id)}
              className={`flex items-center gap-4 w-full p-4 rounded-2xl border-2 transition-all text-left ${borderClass} ${bgClass}`}
            >
              <div className="shrink-0">
                {isAnswered && isCorrect ? (
                  <CheckCircle2 size={24} className="text-[#22c55e]" fill="#22c55e" color="white" />
                ) : isAnswered && isSelected && !isCorrect ? (
                  <XCircle size={24} className="text-[#ef4444]" fill="#ef4444" color="white" />
                ) : (
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${isSelected ? 'border-[#599e8a]' : 'border-gray-200'}`}>
                    {isSelected && <div className="w-3 h-3 bg-[#599e8a] rounded-full" />}
                  </div>
                )}
              </div>
              <span className={`text-sm font-bold ${isAnswered && isCorrect ? 'text-[#166534]' : isAnswered && isSelected && !isCorrect ? 'text-[#991b1b]' : 'text-gray-600'}`}>
                {option.text}
              </span>
            </button>
          );
        })}
      </div>

      {/* FEEDBACK */}
      {isAnswered && (
        <div className={`p-4 rounded-2xl flex items-start gap-3 animate-in fade-in slide-in-from-top-2 duration-300 ${
          selectedOption === questao.correta ? 'bg-[#f0fdf4] border border-[#bcf0da]' : 'bg-[#fef2f2] border border-[#fecaca]'
        }`}>
          {selectedOption === questao.correta ? (
            <CheckCircle2 className="text-[#22c55e] shrink-0 mt-0.5" size={24} />
          ) : (
            <XCircle className="text-[#ef4444] shrink-0 mt-0.5" size={24} />
          )}
          <div>
            <p className={`font-black text-sm ${selectedOption === questao.correta ? 'text-[#166534]' : 'text-[#ef4444]'}`}>
              {selectedOption === questao.correta ? 'Parabéns! Resposta correta' : 'Ops! Resposta incorreta'}
            </p>
            <p className="text-gray-500 text-xs font-bold mt-1 leading-relaxed">
              {selectedOption === questao.correta 
                ? 'Você domina este assunto! Continue assim.' 
                : `A resposta correta é: ${questao.opcoes.find(o => o.id === questao.correta).text}`}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuestionCard;