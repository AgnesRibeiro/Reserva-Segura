import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, BarChart3, PiggyBank, Zap, Flame, Trophy, Diamond } from 'lucide-react';

const LessonList = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('Todas');
  const filters = ['Todas', 'Básico', 'Intermediário', 'Avançado'];

  const allLessons = [
    {
      id: 1,
      title: "Reserva de Emergência",
      subtitle: "Aprenda a criar e manter uma reserva financeira para imprevistos",
      modules: "6 módulos • 45 min",
      xp: "+300 XP",
      icon: <Shield size={24} />,
      color: "bg-[#86a687]",
      level: "Básico",
      path: "/detalhe-licao"
    },
    {
      id: 2,
      title: "Planejamento Orçamentário",
      subtitle: "Domine técnicas para organizar suas finanças mensais",
      modules: "8 módulos • 60 min",
      xp: "+400 XP",
      icon: <BarChart3 size={24} />,
      color: "bg-[#5ab2ac]",
      level: "Intermediário"
    },
    {
      id: 3,
      title: "Como Economizar Dinheiro",
      subtitle: "Estratégias práticas para guardar dinheiro todo mês",
      modules: "5 módulos • 30 min",
      xp: "+250 XP",
      icon: <PiggyBank size={24} />,
      color: "bg-[#a8c2a3]",
      level: "Básico"
    }
  ];

  const filteredLessons = activeFilter === 'Todas' 
    ? allLessons 
    : allLessons.filter(lesson => lesson.level === activeFilter);

  const StatRow = ({ label, value, color = "text-[#1a2b3c]" }) => (
    <div className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">{label}</span>
      <span className={`text-sm font-black ${color}`}>{value}</span>
    </div>
  );

  return (
    /* Removido: header desktop, header mobile e div de min-h-screen com padding do BottomNav */
    <div className="max-w-[1440px] mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 p-4 md:p-8">
      
    {/* --- SIDEBAR ESQUERDA --- */}
<aside className="hidden md:block md:col-span-3">
  <div className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-100 flex flex-col space-y-8 sticky top-28">
    
    {/* --- ÁREA DO PERFIL CLICÁVEL (SEM ANIMAÇÕES) --- */}
    <div 
      onClick={() => navigate('/perfil')} 
      className="flex flex-col items-center justify-center w-full cursor-pointer"
    >
      <div className="relative mb-4">
        {/* Removido o group-hover e scale */}
        <div className="w-20 h-20 bg-[#86a687] rounded-full flex items-center justify-center text-2xl font-bold text-white shadow-lg border-4 border-white">
          JS
        </div>
        <span className="absolute -bottom-1 -right-1 bg-[#567462] text-white text-[10px] w-6 h-6 rounded-full flex items-center justify-center border-2 border-white font-black">
          12
        </span>
      </div>
      <div className="text-center">
        {/* Texto agora permanece com a cor original no hover */}
        <h2 className="text-xl font-black text-[#1a2b3c]">
          João Silva
        </h2>
        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
          Aspirante Nível 08
        </p>
      </div>
    </div>

    {/* Barra de XP */}
    <div className="w-full">
      <div className="flex justify-between items-center mb-1.5 px-1">
        <div className="flex items-center gap-1">
          <Zap size={10} className="text-[#86a687]" fill="currentColor" />
          <span className="text-[10px] font-black text-gray-500">2450 / 3000 XP</span>
        </div>
        <span className="text-[10px] font-black text-[#86a687]">81%</span>
      </div>
      <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden border border-gray-50">
        <div className="bg-[#639d84] h-full w-[81%] shadow-sm"></div>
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
              <StatRow label="Total poupado" value="R$ 18.500" />
              <StatRow label="Meta do mês" value="R$ 20.000" color="text-[#639d84]" />
              <StatRow label="Lições Concluídas" value="12 / 48" />
              <StatRow label="Moedas acumuladas" value="1.850" color="text-orange-500" />
            </div>
          </div>
        </div>
      </aside>

      {/* --- CONTEÚDO PRINCIPAL --- */}
      <main className="col-span-1 md:col-span-9 space-y-6 overflow-hidden">
        <div className="flex gap-3 overflow-x-auto md:flex-wrap pb-4 pt-1 px-1 flex-nowrap no-scrollbar touch-pan-x">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-8 py-2.5 rounded-full text-sm font-bold shrink-0 transition-all duration-200 shadow-sm ${
                activeFilter === filter
                  ? 'bg-[#599e8a] text-white scale-105 shadow-md'
                  : 'bg-white text-gray-400 border border-gray-100 hover:border-[#599e8a]/30'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <section className="space-y-4 pt-2">
          <h2 className="text-lg font-black text-[#1a2b3c] md:text-2xl px-1">
            {activeFilter === 'Todas' ? 'Fundamentos Financeiros' : `Lições: ${activeFilter}`}
          </h2>
          
          <div className="flex flex-col gap-4">
            {filteredLessons.length > 0 ? (
              filteredLessons.map((lesson) => (
                <LessonRowCard 
                  key={lesson.id}
                  title={lesson.title}
                  subtitle={lesson.subtitle}
                  modules={lesson.modules}
                  xp={lesson.xp}
                  icon={lesson.icon}
                  color={lesson.color}
                  level={lesson.level}
                  onClick={() => lesson.path ? navigate(lesson.path) : null}
                />
              ))
            ) : (
              <div className="bg-white rounded-[24px] p-10 text-center border border-dashed border-gray-200">
                <p className="text-gray-400 font-bold">Nenhuma lição encontrada para este nível.</p>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Estilo para esconder scrollbar mantido localmente */}
      <style dangerouslySetInnerHTML={{__html: `
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />
    </div>
  );
};

// Componente do Card (Mantido sem alterações, apenas removido props não usadas)
const LessonRowCard = ({ title, subtitle, modules, xp, icon, color, level, onClick }) => {
  const getBadgeColor = (lvl) => {
    if (lvl === 'Básico') return 'bg-[#94ad9a]';
    if (lvl === 'Intermediário') return 'bg-[#6a908a]';
    return 'bg-[#567462]';
  };

  return (
    <div className="bg-white rounded-[24px] p-5 border border-gray-100 shadow-sm relative flex flex-col md:flex-row md:items-center md:justify-between gap-4 transition-all hover:shadow-md mx-1">
      <div className="absolute right-5 top-5">
        <span className={`${getBadgeColor(level)} text-white px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-wider`}>
          {level}
        </span>
      </div>
      
      <div className="flex gap-4 flex-1">
        <div className={`${color} w-14 h-14 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-inner`}>
          {icon}
        </div>

        <div className="flex-1 space-y-1 pr-20 md:pr-4 text-left">
          <h3 className="text-base font-black text-[#1a2b3c] leading-tight break-words">
            {title}
          </h3>
          <p className="text-[10px] font-bold text-gray-400">{modules}</p>
          <p className="text-xs text-gray-500 font-medium leading-relaxed mt-2 md:mt-1">
            {subtitle}
          </p>
        </div>
      </div>

      <div className="flex justify-between items-center mt-3 md:mt-0 md:gap-8 border-t md:border-0 pt-4 md:pt-0">
        <div className="flex items-center gap-1">
          <Diamond size={14} className="text-blue-400" fill="currentColor" />
          <span className="text-xs font-black text-gray-400">{xp}</span>
        </div>
        <button 
          onClick={onClick}
          className="bg-[#599e8a] text-white px-8 py-2.5 rounded-full text-sm font-black shadow-md hover:bg-[#4a8574] active:scale-95 transition-all"
        >
          Começar
        </button>
      </div>
    </div>
  );
};

export default LessonList;