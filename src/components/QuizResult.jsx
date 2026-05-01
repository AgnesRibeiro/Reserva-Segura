import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Heart } from 'lucide-react';

const QuizResult = ({ score, total, lives, onRefazer }) => {
  const navigate = useNavigate();
  const percentage = Math.round((score / total) * 100);

  return (
    <div className="flex-1 flex flex-col items-center px-6 py-8 animate-in fade-in zoom-in duration-500">
      <div className="w-full max-w-md bg-white rounded-[32px] p-10 shadow-[0_10px_40px_rgba(0,0,0,0.06)] flex flex-col items-center text-center border border-white">
        
        {/* ÍCONE DE SUCESSO */}
        <div className="w-20 h-20 bg-[#e7f5f0] rounded-full flex items-center justify-center mb-6 shadow-inner">
          <CheckCircle2 size={48} className="text-[#22c55e]" strokeWidth={2.5} />
        </div>

        {/* TEXTOS PRINCIPAIS */}
        <h2 className="text-2xl font-black text-[#1a2b3c] mb-2">Parabéns!</h2>
        <p className="text-gray-400 text-sm font-bold mb-6 leading-relaxed px-4">
          Excelente! Você dominou o conteúdo.
        </p>

        {/* EXIBIÇÃO DE VIDAS (CORAÇÕES) */}
        <div className="flex gap-2 mb-8">
          {[1, 2, 3].map((h) => (
            <Heart 
              key={h} 
              size={28} 
              fill={h <= lives ? "#ff4b4b" : "#d1d8df"} 
              className={h <= lives ? "text-[#ff4b4b]" : "text-[#d1d8df]"} 
            />
          ))}
        </div>

        {/* BOX DE SCORE */}
        <div className="w-full bg-[#f8fafc] rounded-3xl p-6 mb-10 border border-gray-50">
          <span className="text-5xl font-black text-[#1a2b3c] tracking-tighter">{percentage}%</span>
          <p className="text-gray-400 text-xs font-black uppercase mt-2 tracking-widest">
            {score} de {total} questões corretas
          </p>
        </div>

        {/* BOTÕES CLICÁVEIS */}
        <div className="w-full space-y-3">
          <button 
            onClick={() => navigate('/detalhe-licao')}
            className="w-full bg-[#86a687] text-white py-4 rounded-2xl font-black text-sm uppercase tracking-widest shadow-lg shadow-[#86a687]/20 active:scale-95 transition-all"
          >
            Voltar a Lição
          </button>
          
          <button 
            onClick={onRefazer}
            className="w-full bg-white text-[#86a687] py-4 rounded-2xl font-black text-sm uppercase tracking-widest border-2 border-[#86a687] active:scale-95 transition-all"
          >
            Refazer Avaliação
          </button>

          <button 
            onClick={() => navigate('/lista-licoes')}
            className="w-full bg-white text-[#86a687] py-4 rounded-2xl font-black text-sm uppercase tracking-widest border-2 border-[#86a687] active:scale-95 transition-all"
          >
            Voltar a Lista de Lições
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuizResult;