import React from 'react';
import '../styles/Sidebar.css';
import Icon from './Icon';

function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {isOpen && <div className="sidebar-overlay active" onClick={onClose}></div>}
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-profile">
          <img 
            src="https://i.pravatar.cc/150?img=12" 
            alt="Gabriel Chumpitazi" 
            className="profile-avatar"
          />
          <h3 className="profile-name">Gabriel Chumpitazi</h3>
          <p className="profile-role">Contador Senior</p>
        </div>

        <nav className="sidebar-menu">

          <a href="#" className="menu-item active">
            <span className="menu-icon">
              <Icon name="home" size={20} />
            </span>
            <span>Datos Personales</span>
          </a>

          <a href="#" className="menu-item">
            <span className="menu-icon">
              <Icon name="empresa" size={20} />
            </span>
            <span>Empresas</span>
          </a>

          <a href="#" className="menu-item">
            <span className="menu-icon">
              <Icon name="datosFacturacion" size={20} />
            </span>
            <span>Datos de Facturación</span>
          </a>

          <a href="#" className="menu-item">
            <span className="menu-icon">
              <Icon name="buzon" size={20} />
            </span>
            <span>Buzon</span>
          </a>

          <a href="#" className="menu-item">
            <span className="menu-icon">
              <Icon name="tickets" size={20} />
            </span>
            <span>Tickets</span>
          </a>

          <a href="#" className="menu-item">
            <span className="menu-icon">
              <Icon name="mantenedores" size={20} />
            </span>
            <span>Mantenedores</span>
          </a>

          <div className="menu-section-title">Colaboración</div>

          <a href="#" className="menu-item">
            <span className="menu-icon">
              <Icon name="canjeMonedas" size={20} />
            </span>
            <span>Solicitudes de Canje de monedas</span>
          </a>

          <a href="#" className="menu-item">
            <span className="menu-icon">
              <Icon name="monedero" size={20} />
            </span>
            <span>Mi Monedero</span>
          </a>

          <a href="#" className="menu-item">
            <span className="menu-icon">
              <Icon name="colaboradores" size={20} />
            </span>
            <span>Invitar Colaboradores</span>
          </a>

          <a href="#" className="menu-item">
            <span className="menu-icon">
              <Icon name="monetizacion" size={20} />
            </span>
            <span>Plan de Monetizacion</span>
          </a>

        </nav>
      </aside>
    </>
  );
}

export default Sidebar;