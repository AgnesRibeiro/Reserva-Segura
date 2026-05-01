import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Lock } from 'lucide-react';

const AchievementCard = ({ pose, isLocked }) => (
  <div className="relative flex flex-col items-center justify-center group">
    {isLocked ? (
      <div className="w-[80px] h-[80px] sm:w-[110px] sm:h-[110px] bg-slate-100 rounded-full flex items-center justify-center border-2 border-dashed border-slate-200 shadow-inner">
        <Lock size={20} className="text-slate-300" />
      </div>
    ) : (
      <div className="w-[80px] h-[80px] sm:w-[110px] sm:h-[110px] bg-white rounded-full flex items-center justify-center shadow-md active:scale-95 transition-all duration-200 border-2 border-slate-50">
        <img 
          src={pose} 
          alt="Tuto" 
          className="w-[65px] h-[65px] sm:w-[95px] sm:h-[95px] object-contain drop-shadow-sm" 
        />
      </div>
    )}
  </div>
);

const StatusCard = ({ label, value }) => (
  <div className="bg-white p-3 sm:p-5 rounded-[24px] sm:rounded-[32px] border border-slate-100 text-center shadow-sm flex flex-col items-center justify-center flex-1">
    <p className="text-[8px] sm:text-[9px] font-black text-slate-300 uppercase tracking-tighter mb-1">{label}</p>
    <p className="text-lg sm:text-xl font-black text-[#2d3a35] tracking-tight">{value}</p>
  </div>
);

const Configuracoes = () => {
  const navigate = useNavigate();

  const tutoPoses = [
    '/tuto-conquista.png', 
    '/tuto-muito-bem.png',   
    '/tuto-vai-dar-certo.png',    
  ];

  return (
    <div className="min-h-screen bg-[#f1f5f2] font-sans flex flex-col">
      {/* Header Mobile Fixado */}
      <div className="sticky top-0 z-10 bg-[#f1f5f2]/80 backdrop-blur-md p-4 flex items-center justify-between md:hidden">
        <button onClick={() => navigate(-1)} className="p-3 bg-white rounded-full shadow-sm text-slate-400 active:text-[#8da684]">
          <ChevronLeft size={20} />
        </button>
        <span className="font-black text-[#2d3a35] text-sm uppercase tracking-widest">Meu Perfil</span>
        <div className="w-10" /> {/* Espaçador para centralizar título */}
      </div>

      <div className="flex-1 flex flex-col md:flex-row md:p-12 md:items-center md:justify-center">
        <div className="w-full md:max-w-[1100px] bg-white md:rounded-[60px] shadow-xl overflow-hidden flex flex-col md:flex-row transition-all min-h-screen md:min-h-[800px]">
          
          {/* Lado Esquerdo/Topo: Perfil */}
          <div className="w-full md:w-[400px] bg-[#f8faf9]/50 p-6 sm:p-12 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-slate-100 relative">
            <button onClick={() => navigate(-1)} className="hidden md:flex absolute top-10 left-10 p-3 bg-white rounded-full shadow-sm text-slate-300 hover:text-[#8da684] transition-all">
              <ChevronLeft size={20} />
            </button>

            <div className="relative mb-6 group">
              <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-[35px] sm:rounded-[45px] border-[8px] sm:border-[12px] border-white shadow-2xl overflow-hidden bg-slate-100">
                <img 
                  src="/avatar-joao.png" 
                  alt="Joao Lucas" 
                  className="w-full h-full object-cover" 
                />
              </div>
              <div className="absolute -bottom-1 -right-1 bg-[#6b967b] w-8 h-8 sm:w-10 sm:h-10 rounded-full border-4 border-white shadow-lg flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
              </div>
            </div>

            <div className="text-center mb-6 sm:mb-10">
              <h2 className="text-2xl sm:text-3xl font-black text-[#2d3a35] tracking-tight">Joao Lucas</h2>
              <p className="text-[#8da684] font-black text-[10px] sm:text-[11px] uppercase tracking-widest mt-2">Beginner • Nível 10</p>
            </div>

            <div className="flex gap-3 sm:gap-4 w-full max-w-sm">
              <StatusCard label="OFENSIVA" value="12 Dias" />
              <StatusCard label="TOTAL XP" value="2.450" />
            </div>
          </div>

          {/* Lado Direito/Baixo: Área de Cards */}
          <div className="flex-1 flex flex-col bg-white overflow-hidden">
            <div className="flex-1 px-6 py-8 sm:px-12 sm:py-16 overflow-y-auto scrollbar-hide">
              <div className="bg-[#f8faf9] rounded-[40px] sm:rounded-[50px] p-6 sm:p-10 border border-slate-50 min-h-full">
                <div className="flex items-center justify-between mb-8 sm:mb-12">
                  <h4 className="text-[#2d3a35] font-black text-lg sm:text-xl tracking-tight">Seus Cards</h4>
                  <span className="text-[10px] bg-[#6b967b] text-white px-3 py-1 rounded-full uppercase tracking-widest font-black">3/6</span>
                </div>
                
                <div className="grid grid-cols-3 sm:grid-cols-2 lg:grid-cols-3 gap-y-10 gap-x-4 sm:gap-x-8 justify-items-center">
                  <AchievementCard pose={tutoPoses[0]} />
                  <AchievementCard pose={tutoPoses[1]} />
                  <AchievementCard pose={tutoPoses[2]} />
                  <AchievementCard isLocked />
                  <AchievementCard isLocked />
                  <AchievementCard isLocked />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        @media (max-width: 768px) {
          .min-h-screen { min-height: -webkit-fill-available; }
        }
      `}</style>
    </div>
  );
};

export default Configuracoes;