import React from 'react';

const GoalCard = ({ title, icon, saved, target, percentage, stars, category, xpBonus }) => {
  return (
    <div className="bg-white rounded-[32px] overflow-hidden border border-gray-100 shadow-sm flex-shrink-0 w-[280px] md:w-full snap-center transition-all">
      
      {/* --- VISUAL DESKTOP: HEADER COM GRADIENTE --- */}
      {/* Escondido no mobile, aparece no desktop */}
      <div className="hidden md:block relative h-32 bg-gradient-to-b from-[#86a687] to-[#599e8a] p-4">
        <span className="absolute top-4 left-4 bg-white/20 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full border border-white/30">
          {category || 'Finanças'}
        </span>
        <div className="absolute top-4 right-4 bg-amber-400 p-1.5 rounded-full border-2 border-white text-white">
          <div className="w-2 h-2 bg-white rounded-full"></div>
        </div>
        
        {/* Ícone Desktop: Flutuante e Centralizado */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 bg-white p-4 rounded-2xl shadow-md border border-gray-50 z-10">
          <span className="text-3xl block">{icon}</span>
        </div>
      </div>

      {/* --- CONTEÚDO DO CARD --- */}
      <div className="p-5 pt-6 md:pt-14 space-y-4">
        
        {/* HEADER MOBILE: ÍCONE + TÍTULO (Renderização Forçada para Mobile) */}
        <div className="flex items-center gap-3 md:hidden">
          {/* Este bloco é o que garante a exibição do AVIÃO no celular */}
          <div className="bg-[#639d84] min-w-[56px] h-[56px] rounded-2xl text-2xl shadow-inner flex items-center justify-center flex-shrink-0">
            <span className="leading-none">{icon}</span>
          </div>
          <h4 className="font-black text-lg text-[#1a2b3c] leading-tight break-words">
            {title}
          </h4>
        </div>

        {/* TÍTULO DESKTOP: Escondido no mobile para não duplicar com o de cima */}
        <div className="hidden md:flex justify-between items-start">
          <h4 className="font-black text-lg text-[#1a2b3c] leading-tight">{title}</h4>
          <div className="flex text-amber-400 text-xs">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={i < stars ? "opacity-100" : "opacity-30 text-gray-400"}>★</span>
            ))}
          </div>
        </div>

        {/* VALORES FINANCEIROS */}
        <div className="flex justify-between items-end pt-1 md:pt-0">
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Poupado</p>
            <p className="text-xl font-black text-[#1a2b3c]">
              R$ {saved?.toLocaleString('pt-BR')}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Meta</p>
            <p className="text-sm font-bold text-gray-500">
              R$ {target?.toLocaleString('pt-BR')}
            </p>
          </div>
        </div>

        {/* INDICADOR DE XP */}
        <div className="flex items-center gap-1.5 text-[#86a687] text-[11px] font-bold italic">
          <span className="not-italic">⚡</span>
          <span>+{xpBonus || 150} XP ao adquirir</span>
        </div>

        {/* BARRA DE PROGRESSO */}
        <div className="space-y-2">
          <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden border border-gray-50">
            <div 
              className="bg-[#86a687] h-full rounded-full transition-all duration-700 shadow-[0_0_8px_rgba(134,166,135,0.3)]"
              style={{ width: `${percentage}%` }}
            ></div>
          </div>
          
          <div className="flex justify-between items-center text-[10px] font-bold">
            <span className="text-gray-400 uppercase tracking-widest">Progresso geral</span>
            <div className="flex items-center gap-2">
               {/* Estrelas Mobile: Exibição compacta ao lado da % */}
               <div className="flex md:hidden text-amber-400 text-[8px]">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={i < stars ? "opacity-100" : "opacity-30"}>★</span>
                ))}
              </div>
              <span className="text-[#86a687] text-sm font-black">{percentage}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoalCard;