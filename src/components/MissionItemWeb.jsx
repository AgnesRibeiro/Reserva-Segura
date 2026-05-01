import React from 'react';
import { Check, Gift } from 'lucide-react';

const MissionItemWeb = ({ title, subtitle, xp, coins, isCompleted, icon }) => {
  return (
    <div className={`
      flex flex-col md:flex-row items-center justify-between 
      p-4 md:p-5 rounded-[20px] md:rounded-[24px] border transition-all gap-4
      ${isCompleted ? 'bg-[#e7f5f0] border-[#a7f3d0]' : 'bg-white border-gray-100 shadow-sm'}
    `}>
      <div className="flex items-center gap-3 md:gap-4 w-full md:w-auto">
        {/* Ícone à esquerda */}
        <div className={`
          w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center flex-shrink-0
          ${isCompleted ? 'bg-[#639d84] text-white' : 'bg-[#f3f6f9] text-[#a3a8b8]'}
        `}>
          {isCompleted ? <Check size={24} md:size={28} strokeWidth={3} /> : (icon || <Gift size={24} />)}
        </div>

        {/* Textos - Hierarquia ajustada para compacto no mobile */}
        <div className="flex-1 min-w-0">
          <h4 className={`
            font-black text-xs md:text-base leading-tight md:leading-normal truncate
            ${isCompleted ? 'text-[#639d84] line-through opacity-60' : 'text-[#1a2b3c]'}
          `}>
            {title}
          </h4>
          <p className="text-[9px] md:text-xs text-gray-400 font-medium line-clamp-1 md:line-clamp-none">
            {subtitle}
          </p>
        </div>
      </div>

      {/* --- CONTAINER DE RECOMPENSAS E BOTÃO --- */}
      {/* Mobile: Alinhado horizontalmente em linha | Web: Horizontal em linha */}
      <div className="flex items-center justify-between md:justify-end gap-3 md:gap-4 w-full md:w-auto pt-2 md:pt-0 border-t md:border-t-0 border-gray-50">
        
        {/* Recompensas: Layout de linha para Mobile (Imagem 02) e Web */}
        <div className="flex items-center gap-2">
          {/* XP */}
          <div className="bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
            <span className="text-[#86a687] font-black text-[9px] md:text-[11px] uppercase whitespace-nowrap">
              +{xp} XP
            </span>
          </div>
          {/* MOEDAS */}
          <div className="bg-orange-50 px-2.5 py-1 rounded-full border border-orange-100">
            <span className="text-[#c27829] font-black text-[9px] md:text-[11px] uppercase whitespace-nowrap">
              +{coins} moedas
            </span>
          </div>
        </div>
        
        {/* Botão de Ação: Mobile Target | Web Plus Tracejado */}
        {isCompleted ? (
          <div className="bg-[#639d84] text-white px-3 md:px-4 py-1.5 rounded-xl flex items-center gap-1 md:gap-2 font-bold text-[10px] md:text-xs whitespace-nowrap">
            <Check size={12} strokeWidth={3} /> <span className="hidden xs:inline">Completo</span>
          </div>
        ) : (
          <button className="w-10 h-10 rounded-xl flex items-center justify-center border-2 border-gray-100 flex-shrink-0 bg-white text-gray-300 hover:border-gray-300 hover:text-gray-400">
            <span className="font-light text-xl md:text-2xl leading-none">+</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default MissionItemWeb;