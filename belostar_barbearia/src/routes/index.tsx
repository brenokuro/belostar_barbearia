import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { PublicLayout } from '../layouts/PublicLayout';
import { AdminLayout } from '../layouts/AdminLayout';

// Páginas Públicas
import { Home } from '../pages/Home';
import { Services } from '../pages/Services';
import { Team } from '../pages/Team';
import { Gallery } from '../pages/Gallery';
import { Booking } from '../pages/Booking';
import { Contact } from '../pages/Contact';

// Páginas Administrativas
import { Login } from '../pages/admin/Login';
import { Dashboard } from '../pages/admin/Dashboard';
import { Agenda } from '../pages/admin/Agenda';
import { Appointments } from '../pages/admin/Appointments';
import { Customers } from '../pages/admin/Customers';
import { Barbers } from '../pages/admin/Barbers';
import { ServicesAdmin } from '../pages/admin/Services';
import { Financial } from '../pages/admin/Financial';
import { Commissions } from '../pages/admin/Commissions';
import { Loyalty } from '../pages/admin/Loyalty';
import { Settings } from '../pages/admin/Settings';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Rotas Públicas com Cabeçalho e Rodapé */}
      <Route path="/" element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="servicos" element={<Services />} />
        <Route path="equipe" element={<Team />} />
        <Route path="galeria" element={<Gallery />} />
        <Route path="agendamento" element={<Booking />} />
        <Route path="contato" element={<Contact />} />
      </Route>

      {/* Rota de Login do Painel - Isolada */}
      <Route path="/admin/login" element={<Login />} />

      {/* Rotas de Painel Administrativo Protegidas */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="agenda" element={<Agenda />} />
        <Route path="agendamentos" element={<Appointments />} />
        <Route path="clientes" element={<Customers />} />
        <Route path="barbeiros" element={<Barbers />} />
        <Route path="servicos" element={<ServicesAdmin />} />
        <Route path="financeiro" element={<Financial />} />
        <Route path="comissoes" element={<Commissions />} />
        <Route path="fidelidade" element={<Loyalty />} />
        <Route path="configuracoes" element={<Settings />} />
      </Route>

      {/* Fallback de rotas inexistentes */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};
