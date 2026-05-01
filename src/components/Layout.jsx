import React from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { Zap, Home, Trophy, PiggyBank, Target, ShoppingBag } from 'lucide-react';
import BottomNav from './BottomNav';

const Layout = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen bg-[#f3f6f9] flex flex-col font-sans pb-24 md:pb-0">
      
      {/* --- HEADER DESKTOP ÚNICO --- */}
      <header className="hidden md:flex bg-white border-b px-8 py-4 justify-between items-center sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/dashboard')}>
          <div className="bg-[#599e8a] w-12 h-12 rounded-full text-white flex items-center justify-center font-black text-2xl shadow-lg border-2 border-white">
             <span>R</span>
          </div>
          <h1 className="font-extrabold text-[#1a2b3c] text-xl tracking-tighter">Reserva Segura</h1>
        </div>
        
        <nav className="flex gap-4 p-1 bg-[#fcfdfe] rounded-full text-gray-400 font-bold text-sm border border-gray-100 px-4">
          {[
            { to: '/dashboard', icon: Home, label: 'Início' },
            { to: '/ranking', icon: Trophy, label: 'Ligas' },
            { to: '/caixinhas', icon: PiggyBank, label: 'Caixinhas' },
            { to: '/licoes', icon: Target, label: 'Lições' },
            { to: '/loja', icon: ShoppingBag, label: 'Loja' },
          ].map((item) => (
            <Link 
              key={item.to} 
              to={item.to} 
              className={`flex flex-col items-center px-4 py-1 rounded-2xl transition-all ${
                isActive(item.to) ? 'bg-[#e7f5f0] text-[#599e8a]' : 'hover:text-[#599e8a]'
              }`}
            >
              <item.icon size={20} strokeWidth={isActive(item.to) ? 2.5 : 2} />
              <span className="text-[10px] font-black uppercase">{item.label}</span>
            </Link>
          ))}
        </nav>
        
        <div className="flex items-center gap-3">
           <div className="bg-[#567462] text-white px-6 py-2.5 rounded-full flex items-center gap-2.5 font-black text-sm">
             <Zap size={18} fill="currentColor" /> 1850
           </div>
           <div onClick={() => navigate('/perfil')} className="w-12 h-12 bg-[#86a687] rounded-full border-2 border-white flex items-center justify-center font-bold text-white shadow-md cursor-pointer">
             JS
           </div>
        </div>
      </header>

      {/* --- RENDERIZA O CONTEÚDO PURO --- */}
      <main className="flex-1 w-full">
        {children}
      </main>

      <BottomNav />
    </div>
  );
};

export default Layout;