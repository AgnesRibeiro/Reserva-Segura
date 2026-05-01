import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Play, Volume2, Maximize, CheckCircle, Trophy } from 'lucide-react';
import BottomNav from '../components/BottomNav';

const LessonDetail = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('vídeos');

  const videoPlaylist = [
    { id: 1, title: 'Introdução', time: '06:25 / 17:41', completed: true },
    { id: 2, title: 'Por que ter uma reserva?', time: '10:00 / 10:20', completed: true },
    { id: 3, title: 'Quanto guardar mensalmente', time: '10:00 / 10:20', completed: false },
    { id: 4, title: 'Onde investir sua reserva', time: '15:20 / 15:20', completed: false }
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col font-sans">
      {/* Header ajustado para o padrão do projeto */}
      <header className="bg-white px-4 py-6 flex items-center sticky top-0 z-50">
        <button onClick={() => navigate('/lista-licoes')} className="text-[#1a2b3c] mr-3 active:scale-90 transition-transform">
          <ChevronLeft size={24} strokeWidth={3} />
        </button>
        <h1 className="text-xl font-black text-[#1a2b3c] tracking-tight">Reserva de Emergência</h1>
      </header>

      <main className="p-4 flex-1 space-y-6 pb-32">
        {/* Video Player com gradiente da imagem */}
        <div className="bg-gradient-to-br from-[#94ad9a] to-[#6d8a78] rounded-[32px] aspect-video relative flex items-center justify-center shadow-xl overflow-hidden border-4 border-white/20">
          <div className="bg-white/20 backdrop-blur-md p-5 rounded-full shadow-inner border border-white/30">
             <Play size={40} className="text-white ml-1" fill="currentColor" />
          </div>
          <div className="absolute bottom-0 left-0 right-0 bg-black/20 backdrop-blur-sm px-5 py-3 flex items-center justify-between text-white/90">
             <div className="flex items-center gap-4">
                <Play size={16} fill="currentColor" />
                <span className="text-xs font-bold tracking-wider">06:25 / 17:45</span>
             </div>
             <div className="flex items-center gap-3">
                <Volume2 size={16} />
                <Maximize size={16} />
             </div>
          </div>
        </div>

        {/* Abas de Navegação */}
        <div className="bg-white p-1.5 rounded-[30px] flex shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-50">
          <button 
            onClick={() => setActiveTab('vídeos')} 
            className={`flex-1 py-3.5 rounded-[25px] text-sm font-black transition-all duration-300 ${
              activeTab === 'vídeos' 
              ? 'bg-[#94ad9a] text-white shadow-lg shadow-[#94ad9a]/40' 
              : 'text-[#a1b0c0]'
            }`}
          >
             Lista de Vídeos
          </button>
          <button 
            onClick={() => setActiveTab('descrição')} 
            className={`flex-1 py-3.5 rounded-[25px] text-sm font-black transition-all duration-300 ${
              activeTab === 'descrição' 
              ? 'bg-[#94ad9a] text-white shadow-lg shadow-[#94ad9a]/40' 
              : 'text-[#a1b0c0]'
            }`}
          >
             Descrição
          </button>
        </div>

        {/* Conteúdo das Abas */}
        {activeTab === 'vídeos' && (
          <section className="space-y-4">
            {videoPlaylist.map((lesson) => (
              <div key={lesson.id} className="bg-white p-5 rounded-[28px] flex items-center gap-4 border border-gray-50 shadow-[0_8px_20px_rgb(0,0,0,0.04)]">
                {lesson.completed ? (
                  <div className="w-12 h-12 bg-[#e7f5f0] rounded-full flex items-center justify-center text-[#599e8a] shrink-0">
                    <CheckCircle size={26} strokeWidth={2.5} />
                  </div>
                ) : (
                  <div className="w-12 h-12 bg-[#f1f5f9] rounded-full flex items-center justify-center text-gray-400 font-black text-lg shrink-0">
                    {lesson.id}
                  </div>
                )}
                <div className="flex-1">
                  <h3 className="text-sm font-black text-[#1a2b3c] leading-tight">{lesson.title}</h3>
                  <p className="text-[10px] font-bold text-gray-300 uppercase mt-0.5 tracking-tight">{lesson.time}</p>
                </div>
                <button className="bg-[#60a5fa] text-white w-10 h-10 rounded-full shadow-lg shadow-blue-100 flex items-center justify-center active:scale-90">
                  <Play size={16} fill="currentColor" className="ml-0.5" />
                </button>
              </div>
            ))}
          </section>
        )}

        {activeTab === 'descrição' && (
          <section className="bg-white p-6 rounded-[28px] border border-gray-100 shadow-sm text-gray-600 font-medium text-sm leading-relaxed space-y-3">
             <h2 className="font-black text-lg text-[#1a2b3c] mb-2">Sobre esta lição</h2>
             <p>A reserva de emergência é o pilar fundamental do seu percurso financeiro. É o dinheiro guardado especificamente para cobrir imprevistos.</p>
             <p>Nesta lição, você aprenderá a calcular o valor ideal e onde investir com segurança.</p>
          </section>
        )}

        {/* Botão de Iniciar Avaliação com Navegação */}
        <div className="pt-4 pb-10">
           <button 
             onClick={() => navigate('/avaliacao')}
             className="w-full bg-gradient-to-r from-[#d4af37] via-[#f5d061] to-[#c29330] text-white py-5 rounded-[24px] font-black text-lg flex items-center justify-center gap-3 shadow-[0_12px_24px_rgba(212,175,55,0.35)] active:scale-95 transition-all border-t border-white/40"
           >
              <Trophy size={22} fill="white" />
              Iniciar Avaliação
           </button>
        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default LessonDetail;