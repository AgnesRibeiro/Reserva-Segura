import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Importação do Layout ÚNICO (Header + BottomNav)
import Layout from './components/Layout';

// Importação das suas páginas
import Login from './pages/Login';
import Cadastro from './pages/Cadastro';
import Dashboard from './pages/Dashboard';
import Lessons from './pages/Lessons';
import LessonList from './pages/LessonList';
import LessonDetail from './pages/LessonDetail';
import Avaliacao from './pages/Avaliacao'; 
import Perfil from './pages/Perfil';
import EditarPerfil from './pages/EditarPerfil'; 
import Configuracoes from './pages/Configuracoes';
import Ranking from './pages/Ranking';

function App() {
  return (
    <Router>
      <Routes>
        {/* 1. Rotas sem Menu (Login e Cadastro) */}
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />

        <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
        <Route path="/ranking" element={<Layout><Ranking /></Layout>} />
        <Route path="/licoes" element={<Layout><Lessons /></Layout>} />
        <Route path="/lista-licoes" element={<Layout><LessonList /></Layout>} />
        <Route path="/detalhe-licao" element={<Layout><LessonDetail /></Layout>} />

        {/* 3. Rotas de Perfil (Geralmente não usam o Layout padrão do app) */}
        <Route path="/perfil" element={<Perfil />} />
        <Route path="/perfil/editar" element={<EditarPerfil />} />
        <Route path="/configuracoes" element={<Configuracoes />} />
        <Route path="/avaliacao" element={<Avaliacao />} />

        {/* 4. Fallback */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;