import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Timer } from 'lucide-react';

const RankRow = ({ rank, name, xp, avatar, isUser, status }) => {
  const getRankColor = () => {
    if (rank === 1) return 'text-yellow-500';
    if (rank === 2) return 'text-slate-400';
    if (rank === 3) return 'text-amber-700';
    if (status === 'rebaixamento') return 'text-red-500';
    return 'text-emerald-500';
  };

  return (
    <div className={`flex items-center justify-between p-4 ${isUser ? 'bg-blue-50/50' : 'bg-white'} border-b border-gray-100`}>
      <div className="flex items-center gap-4">
        <span className={`w-6 text-center font-black text-lg ${getRankColor()}`}>
          {rank}
        </span>
        
        <div className="relative">
          <div className={`w-12 h-12 rounded-full overflow-hidden border-2 ${isUser ? 'border-yellow-400' : 'border-transparent'}`}>
            <img 
              src={avatar} 
              alt={name} 
              className="w-full h-full object-cover" 
              onError={(e) => { e.target.src = `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}` }}
            />
          </div>
          {isUser && <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white" />}
        </div>

        <span className={`font-bold ${isUser ? 'text-blue-900' : 'text-slate-700'}`}>
          {name}
        </span>
      </div>

      <span className={`font-black ${isUser ? 'text-blue-600' : 'text-slate-400'}`}>
        {xp} XP
      </span>
    </div>
  );
};

const Ranking = () => {
  const navigate = useNavigate();

  // Dados atualizados: Joao Lucas agora em 1º lugar com 3000 XP
  const players = [
    { 
      rank: 1, 
      name: "Joao Lucas", 
      xp: "3000", 
      avatar: "/avatar-joao.png", 
      isUser: true 
    },
    { rank: 2, name: "Gabrisa", xp: "1715", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Gabrisa" },
    { rank: 3, name: "vivienne parry", xp: "587", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=vivienne" },
    { rank: 4, name: "Giulialuiza", xp: "232", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Giulia" },
    { rank: 5, name: "Yena Bae", xp: "226", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Yena" },
    { rank: 6, name: "Ana Beatriz velasco", xp: "210", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ana" },
    { rank: 7, name: "Andutosgel", xp: "205", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Andu" },
    { rank: 8, name: "Heba amodi", xp: "180", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Heba" },
    { rank: 9, name: "Trung Kiên", xp: "150", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Trung", status: 'quase-rebaixado' },
    { rank: 10, name: "Bova Keht", xp: "90", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Bova", status: 'rebaixamento' },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans flex flex-col">
      {/* Header Fixo */}
      <div className="p-4 flex items-center justify-between border-b border-gray-100 bg-white sticky top-0 z-10">
        <button onClick={() => navigate(-1)} className="text-slate-400 p-1">
          <ChevronLeft size={24} />
        </button>
        <h1 className="font-black text-lg uppercase tracking-wider">Divisão Ouro</h1>
        <div className="flex items-center gap-1 text-orange-500 font-bold text-sm">
          <Timer size={18} />
          <span>3 DIAS</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-hide">
        {/* Banner de Incentivo */}
        <div className="p-8 text-center bg-gray-50/50 border-b border-gray-100">
          <p className="text-slate-500 font-bold text-lg leading-tight mb-8">
            Mantenha o 1º lugar pra ganhar<br/>uma grande recompensa!
          </p>
          
          {/* Troféus Estilizados conforme Imagem 01 */}
          <div className="flex justify-center items-end gap-2 h-24">
            <div className="w-12 h-14 bg-gray-200 rounded-t-full border-t-4 border-gray-300 opacity-40" />
            <div className="w-14 h-18 bg-gray-200 rounded-t-full border-t-4 border-gray-300 opacity-60" />
            
            {/* Troféu Central Dourado */}
            <div className="w-20 h-24 bg-yellow-400 rounded-t-full border-t-8 border-yellow-500 shadow-lg flex flex-col items-center justify-center relative z-10">
               <div className="w-10 h-10 rounded-full bg-yellow-200/50 mb-1" />
               <div className="w-8 h-2 bg-yellow-600 rounded-full opacity-30" />
            </div>

            <div className="w-14 h-18 bg-gray-200 rounded-t-full border-t-4 border-gray-300 opacity-60" />
            <div className="w-12 h-14 bg-gray-200 rounded-t-full border-t-4 border-gray-300 opacity-40" />
          </div>
        </div>

        {/* Lista de Ranking com Scroll */}
        <div className="flex flex-col pb-24">
          {players.map((player) => (
            <React.Fragment key={player.rank}>
              {player.status === 'quase-rebaixado' && (
                <div className="bg-orange-50 p-2 text-center border-y border-orange-100">
                  <span className="text-orange-600 text-[10px] font-black uppercase tracking-[3px]">Zona de Risco</span>
                </div>
              )}
              {player.status === 'rebaixamento' && (
                <div className="bg-red-50 p-2 text-center border-y border-red-100">
                  <span className="text-red-600 text-[10px] font-black uppercase tracking-[3px]">Zona de Rebaixamento</span>
                </div>
              )}
              <RankRow {...player} />
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Footer Fixo */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 text-center shadow-[0_-4px_10px_rgba(0,0,0,0.02)]">
        <span className="text-slate-400 text-[10px] font-black uppercase tracking-[2px]">
          Top 10 avançam para a próxima liga
        </span>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
};

export default Ranking;