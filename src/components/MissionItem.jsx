import React from 'react';
import { Check, Gift } from 'lucide-react';

const MissionItem = ({ title, xp, coins, isCompleted, icon }) => {
  return (
    <div className={`
      flex items-center justify-between p-4 rounded-[24px] border transition-all
      ${isCompleted 
        ? 'bg-[#f0fdf4] border-[#bbf7d0] shadow-sm' 
        : 'bg-white border-gray-100 shadow-sm'}
    `}>
      <div className="flex items-center gap-4">
        {/* Ícone da Esquerda */}
        <div className={`
          w-12 h-12 rounded-full flex items-center justify-center shadow-md
          ${isCompleted ? 'bg-[#639d84] text-white' : 'bg-[#a3a8b8] text-white'}
        `}>
          {isCompleted ? <Check size={24} /> : (icon || <Gift size={22} />)}
        </div>

        {/* Textos */}
        <div>
          <h4 className={`
            font-black text-[15px] leading-tight
            ${isCompleted ? 'text-[#639d84] line-through opacity-70' : 'text-[#1a2b3c]'}
          `}>
            {title}
          </h4>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-[#c27829] font-bold text-xs flex items-center gap-1">
              <span className="text-sm">🪙</span> +{coins} moedas
            </span>
            {xp && (
              <span className="text-[#86a687] font-bold text-[10px] bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                +{xp} XP
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Check de Confirmação à Direita (Apenas se completado) */}
      {isCompleted && (
        <div className="bg-[#639d84] w-6 h-6 rounded-full flex items-center justify-center text-white shadow-sm">
          <Check size={14} strokeWidth={3} />
        </div>
      )}
    </div>
  );
};

export default MissionItem;