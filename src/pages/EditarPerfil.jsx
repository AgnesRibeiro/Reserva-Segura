import React, { useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const EditarPerfil = () => {
  const navigate = useNavigate();

  // Estados para controlar os inputs
  const [nome, setNome] = useState("João Silva");
  const [email, setEmail] = useState("joao.silva@email.com");

  // Função direta para salvar e voltar
  const handleSave = () => {
    // Lógica de salvamento (opcional: console.log para debug)
    // console.log("Dados salvos:", { nome, email });
    
    // Volta para a tela anterior (Menu) sem exibir alertas
    navigate(-1); 
  };

  return (
    <div className="min-h-screen bg-white p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <button 
          onClick={() => navigate(-1)} 
          className="p-2 bg-gray-50 rounded-full active:scale-90 transition-transform"
        >
          <ChevronLeft size={24} className="text-slate-800" />
        </button>
        <h1 className="text-lg font-black text-[#1a2b3c]">Editar Perfil</h1>
        <div className="w-10"></div>
      </div>

      {/* Avatar Estático */}
      <div className="flex flex-col items-center mb-10">
        <div className="w-28 h-28 rounded-full bg-[#00e676] flex items-center justify-center text-white text-3xl font-bold shadow-xl border-4 border-white">
          JS
        </div>
      </div>

      {/* Formulário */}
      <div className="space-y-6">
        <div>
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">
            Nome Completo
          </label>
          <input 
            type="text" 
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className="w-full mt-1 p-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-[#00e676] focus:bg-white outline-none font-bold text-[#1a2b3c] transition-all" 
          />
        </div>

        <div>
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">
            E-mail
          </label>
          <input 
            type="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full mt-1 p-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-[#00e676] focus:bg-white outline-none font-bold text-[#1a2b3c] transition-all" 
          />
        </div>

        {/* Botão Salvar - Apenas redireciona */}
        <button 
          onClick={handleSave}
          className="w-full bg-[#00e676] text-white py-5 rounded-2xl font-black text-sm uppercase tracking-[0.2em] shadow-lg shadow-green-100 active:scale-[0.98] transition-all mt-4"
        >
          Salvar Alterações
        </button>
      </div>
    </div>
  );
};

export default EditarPerfil;