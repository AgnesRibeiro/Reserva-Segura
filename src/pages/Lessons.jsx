import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Play, Shield, BarChart3, TrendingUp, Flame, Trophy, Zap } from 'lucide-react';

const Lessons = () => {
  const navigate = useNavigate();
  
  // 1. Estado para controlar o filtro ativo
  const [filtroAtivo, setFiltroAtivo] = useState('Todas');

  // 2. Dados das lições
  const licoesData = [
    { id: 1, title: "Reserva de Emergência", progress: 68, icon: <Shield size={28} />, bg: "bg-[#86a687]", border: "border-[#6d8a6f]", status: "Andamento" },
    { id: 2, title: "Planejamento Orçamentário", progress: 45, icon: <BarChart3 size={28} />, bg: "bg-[#5ab2ac]", border: "border-[#468e89]", status: "Andamento" },
    { id: 3, title: "Noções de Investimento", progress: 0, icon: <TrendingUp size={28} />, bg: "bg-[#a8c2a3]", border: "border-[#8ba386]", status: "Andamento", showButton: true }
  ];

  // 3. Lógica de filtragem
  const licoesFiltradas = licoesData.filter(licao => {
    if (filtroAtivo === 'Todas') return true;
    return licao.status === filtroAtivo;
  });

  const StatRow = ({ label, value, color = "text-[#1a2b3c]" }) => (
    <div className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">{label}</span>
      <span className={`text-sm font-black ${color}`}>{value}</span>
    </div>
  );

  return (
    /* Removido o <header> e o <BottomNav> daqui, pois o <Layout> já os fornece */
    <div className="max-w-[1440px] mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 p-4 md:p-8 flex-1">
      
      {/* --- SIDEBAR DIREITA (ESTATÍSTICAS) --- */}
      <aside className="hidden md:block md:col-span-3">
        <div className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-100 flex flex-col space-y-8 sticky top-28">
          <div className="flex flex-col items-center justify-center w-full">
            <div className="relative mb-4 cursor-pointer group" onClick={() => navigate('/perfil')}>
              <div className="w-20 h-20 bg-[#86a687] rounded-full flex items-center justify-center text-2xl font-bold text-white shadow-lg border-4 border-white group-hover:border-[#599e8a] transition-all">JS</div>
              <span className="absolute -bottom-1 -right-1 bg-[#567462] text-white text-[10px] w-6 h-6 rounded-full flex items-center justify-center border-2 border-white font-black">12</span>
            </div>
            <div className="text-center">
              <h2 className="text-xl font-black text-[#1a2b3c]">João Silva</h2>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Aspirante Nível 08</p>
            </div>
          </div>

          <div className="w-full">
            <div className="flex justify-between items-center mb-1.5 px-1">
              <div className="flex items-center gap-1">
                <Zap size={10} className="text-[#86a687]" fill="currentColor" />
                <span className="text-[10px] font-black text-gray-500">2450 / 3000 XP</span>
              </div>
              <span className="text-[10px] font-black text-[#86a687]">81%</span>
            </div>
            <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden border border-gray-50">
              <div className="bg-[#599e8a] h-full w-[81%] shadow-sm transition-all duration-1000"></div>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Estatísticas</p>
            <div className="flex flex-col gap-4">
              <div className="bg-gradient-to-b from-[#639d84] to-[#7ed4a3] p-5 rounded-[24px] text-white shadow-md">
                <div className="bg-white/20 p-2 rounded-xl w-fit mb-4"><Flame size={20} fill="white" strokeWidth={0} /></div>
                <p className="text-[10px] font-bold opacity-80 uppercase leading-none">Sequência</p>
                <p className="text-2xl font-black italic">7 dias</p>
              </div>
              <div className="bg-gradient-to-b from-[#c28e2e] to-[#f5d061] p-5 rounded-[24px] text-white shadow-md">
                <div className="bg-white/20 p-2 rounded-xl w-fit mb-4"><Trophy size={20} fill="white" strokeWidth={0} /></div>
                <p className="text-[10px] font-bold opacity-80 uppercase leading-none">Conquistas</p>
                <p className="text-2xl font-black italic">23</p>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-gray-50">
            <h4 className="font-black text-[#1a2b3c] mb-4 px-2">Resumo Mensal</h4>
            <div className="space-y-1">
              <StatRow label="Lições Concluídas" value="12 / 48" />
              <StatRow label="Total Poupado" value="R$ 18.500" />
              <StatRow label="Meta do mês" value="R$ 20.000" color="text-[#599e8a]" />
              <StatRow label="Moedas acumuladas" value="1.850" color="text-orange-500" />
            </div>
          </div>
        </div>
      </aside>

      {/* --- CONTEÚDO PRINCIPAL --- */}
      <main className="col-span-1 md:col-span-9 space-y-8">
        
        {/* Header Mobile Interno (JS + Moedas) */}
        <div className="md:hidden flex justify-between items-center mb-4 px-1">
           <div onClick={() => navigate('/perfil')} className="flex items-center gap-3 cursor-pointer">
              <div className="relative">
                <div className="w-12 h-12 bg-[#86a687] rounded-full flex items-center justify-center text-white font-bold border-2 border-white shadow-sm">JS</div>
                <span className="absolute -bottom-1 -right-1 bg-[#567462] text-white text-[8px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-white font-black">12</span>
              </div>
              <h1 className="text-2xl font-black text-[#1a2b3c] tracking-tight">Lições</h1>
           </div>
           <div className="bg-[#567462] text-white px-4 py-1.5 rounded-full flex items-center gap-2 font-black text-xs shadow-md">
              <Zap size={14} fill="currentColor" /> 1850
           </div>
        </div>

        <section className="hidden md:block">
          <h1 className="text-[28px] font-black text-[#1a2b3c] mb-4 md:text-4xl tracking-tight px-1">Lições</h1>
          
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar px-1">
            <button 
              onClick={() => setFiltroAtivo('Todas')}
              className={`px-6 py-2.5 rounded-full text-sm font-bold flex items-center gap-2 shadow-md shrink-0 transition-all ${
                filtroAtivo === 'Todas' ? 'bg-[#599e8a] text-white' : 'bg-white text-gray-400 border border-gray-100'
              }`}
            >
              Todas
            </button>
            <button 
              onClick={() => setFiltroAtivo('Andamento')}
              className={`px-6 py-2.5 rounded-full text-sm font-bold border shadow-sm shrink-0 transition-all ${
                filtroAtivo === 'Andamento' ? 'bg-[#599e8a] text-white border-[#599e8a]' : 'bg-white text-gray-400 border-gray-100'
              }`}
            >
              Andamento
            </button>
            <button 
              onClick={() => setFiltroAtivo('Completas')}
              className={`px-6 py-2.5 rounded-full text-sm font-bold border shadow-sm shrink-0 transition-all ${
                filtroAtivo === 'Completas' ? 'bg-[#599e8a] text-white border-[#599e8a]' : 'bg-white text-gray-400 border-gray-100'
              }`}
            >
              Completas
            </button>
          </div>
        </section>

        <div className="mx-1 bg-[#86a687] rounded-[32px] p-6 md:p-10 text-white flex justify-between items-center relative overflow-hidden shadow-lg border-b-4 border-[#6d8a6f]">
          <div className="max-w-[70%] md:max-w-[60%] z-10">
            <h2 className="text-xl md:text-3xl font-black leading-tight mb-4">Encontre uma lição que você quer aprender</h2>
            <button 
              onClick={() => navigate('/lista-licoes')} 
              className="bg-white text-[#567462] px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-wider shadow-sm active:scale-95 transition-all hover:bg-gray-50"
            >
              Conferir Agora
            </button>
          </div>
          <BookOpen size={150} className="absolute -right-4 opacity-20 z-0 rotate-12" strokeWidth={1} />
        </div>

        <div className="flex flex-col gap-4 md:grid md:grid-cols-3 md:gap-6 pb-10 px-1">
          {licoesFiltradas.length > 0 ? (
            licoesFiltradas.map(licao => (
              <LessonCard 
                key={licao.id}
                title={licao.title} 
                progress={licao.progress} 
                icon={licao.icon} 
                bg={licao.bg} 
                border={licao.border} 
                showButton={licao.showButton} 
              />
            ))
          ) : (
            <div className="col-span-3 py-10 text-center text-gray-400 font-bold">Nenhuma lição encontrada.</div>
          )}
        </div>
      </main>

      <style dangerouslySetInnerHTML={{__html: `
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />
    </div>
  );
};

const LessonCard = ({ title, progress, icon, bg, border, showButton }) => (
  <div className={`${bg} rounded-[28px] p-6 text-white shadow-md border-b-4 ${border} flex flex-col h-full gap-4 transition-all hover:translate-y-[-4px]`}>
    <div className="flex justify-between items-start">
      <span className="bg-white/20 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest">Finanças</span>
      <span className="text-[10px] font-bold opacity-80 uppercase tracking-tighter">4h 20min</span>
    </div>
    <div className="flex gap-4 items-center">
      <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-sm">{icon}</div>
      <h3 className="text-xl font-black leading-tight flex-1">{title}</h3>
    </div>
    <div className="space-y-3 mt-auto">
      <div className="w-full h-3 bg-black/10 rounded-full overflow-hidden p-0.5">
        <div className="bg-white h-full rounded-full transition-all duration-700 shadow-sm" style={{ width: `${progress}%` }}></div>
      </div>
      <div className="flex justify-between items-center text-[10px] font-black uppercase opacity-80">
        <span>{progress}% completo</span>
        {progress > 0 && <span>+150 XP</span>}
      </div>
    </div>
    {showButton && (
      <button className="bg-white text-[#1a2b3c] w-full py-3.5 rounded-2xl font-black text-sm flex items-center justify-center gap-2 shadow-sm active:scale-95 transition-transform mt-2">
        <Play size={16} fill="currentColor" /> INICIAR
      </button>
    )}
  </div>
);

export default Lessons;