import React, { useState } from "react";
import "../styles/Header.css";
import Icon from "./Icon";

function Header({ onMenuToggle }) {
  const [showSlider, setShowSlider] = useState(false);

  return (
    <>
      <header className="header">
        <div className="header-left">
          <button className="menu-toggle" onClick={onMenuToggle}>
            ☰
          </button>
          <div className="logo">
            <div className="logo-icon">C</div>
            <span>Codeplex</span>
          </div>
          <button className="btn-add-company">
            <span>+</span>
            <span>Agregar Empresa</span>
          </button>
          <button className="btn-red-social">Red Social</button>
        </div>

        <div className="header-right">
          <button className="btn-aplicaciones">Aplicaciones</button>

          <button className="icon-btn" title="Ayuda">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
          </button>

          <button className="icon-btn has-notification">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </button>

          <img
            src="https://i.pravatar.cc/150?img=12"
            alt="Gabriel Chumpitazi"
            className="user-avatar"
            onClick={() => setShowSlider(true)}
          />
          <span className="user-name" onClick={() => setShowSlider(true)}>
            Gabriel Chumpitazi
          </span>
        </div>
      </header>

      {showSlider && (
        <>
          <div
            className="slider-overlay"
            onClick={() => setShowSlider(false)}
          ></div>
          <div className="slider-cuenta">
            <div className="slider-header">
              <h3 className="slider-title">Mi Cuenta</h3>
              <button
                className="slider-close"
                onClick={() => setShowSlider(false)}
              >
                ×
              </button>
            </div>

            <div className="slider-body">
              <img
                src="https://i.pravatar.cc/150?img=12"
                alt="Gabriel Chumpitazi"
                className="slider-avatar"
              />
              <h3 className="slider-user-name">Gabriel Chumpitazi</h3>
              <p className="slider-user-role">Contador Senior</p>
              <p className="slider-user-email">gabriel@info.com</p>

              <button className="btn-ir-ficha">
                <span>Ir a mi ficha</span>
                <Icon name="exportar" size={18} />
              </button>

              <div className="slider-options">
                <div className="option-row">
                  <span className="option-label">Idioma</span>
                  <select className="option-select">
                    <option>Español</option>
                    <option>English</option>
                    <option>Português</option>
                  </select>
                </div>

                <div className="option-link">
                  <span>Cambiar Contraseña</span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="slider-actions">
              <button className="btn-guardar-cambios">Guardar Cambios</button>
              <button className="btn-cerrar-sesion">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
                <span>Cerrar Sesión</span>
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
}

export default Header;
