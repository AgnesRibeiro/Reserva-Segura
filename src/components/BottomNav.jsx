import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Trophy, PiggyBank, Target, User } from 'lucide-react';

const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: Home, label: 'Início', path: '/dashboard' },
    { icon: Trophy, label: 'Ligas', path: '/ranking' }, // Atualizado para /ranking
    { icon: PiggyBank, label: 'Caixinhas', path: '/caixinhas' },
    { icon: Target, label: 'Lições', path: '/licoes' },
    { icon: User, label: 'Perfil', path: '/perfil/editar' },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full bg-white border-t border-gray-100 flex justify-around items-center py-2 px-2 z-50 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] rounded-t-[32px]">
      {navItems.map((item) => {
        const Icon = item.icon;
        // Verifica se é o caminho exato para aplicar o estilo ativo
        const isActive = location.pathname === item.path;
        
        return (
          <button
            key={item.label}
            onClick={() => navigate(item.path)}
            className={`flex flex-col items-center justify-center gap-1 min-w-[64px] py-2 px-1 rounded-2xl transition-all ${
              isActive 
                ? 'bg-[#e7f5f0] text-[#599e8a]' 
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <Icon 
              size={22} 
              strokeWidth={isActive ? 2.5 : 2} 
              className="transition-colors"
            />
            <span className={`text-[9px] font-black uppercase tracking-tighter`}>
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};

export default BottomNav;