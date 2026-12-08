import React from 'react';
import { useAuth } from '../hooks/useAuth';
import '../styles/components/Header.css';

const Header: React.FC = () => {
  const { user } = useAuth();
  const isAdmin = user?.email === 'admin@clinicaba.com' || user?.nome?.toLowerCase().includes('administrador');
  const displayName = isAdmin ? 'Administrador' : (user?.nome?.trim() || 'Profissional');

  return (
    <header className="main-header">
      <div className="header-content">
        <div className="header-avatar" aria-hidden="true">
          {displayName.charAt(0).toUpperCase()}
        </div>
        <div className="header-copy">
          <span>Olá, <strong>{displayName}</strong></span>
          <small>Seu cuidado faz a diferença.</small>
        </div>
      </div>
    </header>
  );
};

export default Header;
