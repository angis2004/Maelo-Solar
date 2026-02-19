import React, { useState, useRef, useEffect } from "react";
import "../styles/Dashboard.css";
import Icon from "../components/Icon";

function Dashboard() {
  const [activeTab, setActiveTab] = useState("post");
  const [activePostTab, setActivePostTab] = useState("post");

  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(124);
  const [showReactions, setShowReactions] = useState(false);
  const [activeReaction, setActiveReaction] = useState(null);
  
  // Timer para el delay de cierre del popup
  const closeTimeoutRef = useRef(null);

  // Función para manejar el cierre con delay
  const handleMouseLeaveButton = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setShowReactions(false);
    }, 500); // 500ms de delay antes de cerrar
  };

  const handleMouseEnterPopup = () => {
    // Cancelar el cierre si vuelves a entrar
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }
  };

  const handleMouseLeavePopup = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setShowReactions(false);
    }, 300);
  };

  // Long press para mobile
  const longPressTimer = useRef(null);
  const handleTouchStart = () => {
    longPressTimer.current = setTimeout(() => {
      setShowReactions(true);
    }, 500); // 500ms mantener presionado
  };

  const handleTouchEnd = () => {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
    }
  };

  // Cleanup
  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
      if (longPressTimer.current) clearTimeout(longPressTimer.current);
    };
  }, []);

  return (
    <div className="dashboard">
      <div className="dashboard-left">
        {/* Stats Cards */}
        <div className="stats-cards">
          <div className="stat-card">
            <div className="stat-header">
              <span className="stat-title">Tus post</span>
              <div className="stat-icon">
                <Icon name="tusPost" size={18} />
              </div>
            </div>
            <div className="stat-value">10</div>
            <div className="stat-change">
              <Icon name="flecha" size={18} />
              <span>+5% este mes</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-header">
              <span className="stat-title">Tus Videos</span>
              <div className="stat-icon">
                <Icon name="videos" size={20} />
              </div>
            </div>
            <div className="stat-value">10</div>
            <div className="stat-change">
              <Icon name="flecha" size={18} />
              <span>+5% este mes</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-header">
              <span className="stat-title">Compartidos</span>
              <div className="stat-icon">
                <Icon name="compartidos" size={18} />
              </div>
            </div>
            <div className="stat-value">10</div>
            <div className="stat-change">
              <Icon name="flecha" size={18} />
              <span>+5% este mes</span>
            </div>
          </div>
        </div>

        {/* Post Creator */}
        <div className="post-creator">
          <div className="post-creator-header">
            <img
              src="https://i.pravatar.cc/150?img=12"
              alt="Gabriel"
              className="post-creator-avatar"
            />
            <input
              type="text"
              placeholder="¿Qué estas pensando, Gabriel ?"
              className="post-input"
            />
          </div>
          <div className="post-actions">
            <div className="post-action-buttons">
              <button
                className={`post-action-btn ${activeTab === "post" ? "active" : ""}`}
                onClick={() => setActiveTab("post")}
              >
                <Icon name="post" size={18} />
                <span>Post</span>
              </button>
              <button
                className={`post-action-btn ${activeTab === "videos" ? "active" : ""}`}
                onClick={() => setActiveTab("videos")}
              >
                <Icon name="videos" size={18} />
                <span>Videos</span>
              </button>
              <button
                className={`post-action-btn ${activeTab === "encuesta" ? "active" : ""}`}
                onClick={() => setActiveTab("encuesta")}
              >
                <Icon name="encuesta" size={18} />
                <span>Encuesta</span>
              </button>
            </div>
            <button className="btn-publicar">Publicar</button>
          </div>
        </div>

        {/* Posts Tabs */}
        <div className="posts-tabs">
          <div
            className={`tab ${activePostTab === "post" ? "active" : ""}`}
            onClick={() => setActivePostTab("post")}
          >
            Post
          </div>
          <div
            className={`tab ${activePostTab === "videos" ? "active" : ""}`}
            onClick={() => setActivePostTab("videos")}
          >
            Videos
          </div>
          <div
            className={`tab ${activePostTab === "noticias" ? "active" : ""}`}
            onClick={() => setActivePostTab("noticias")}
          >
            Noticias
          </div>
        </div>

        {/* POST CONTENT */}
        {activePostTab === "post" && (
          <div className="post-card">
            <div className="post-header">
              <div className="post-user-info">
                <img
                  src="https://i.pravatar.cc/150?img=12"
                  alt="Gabriel Chumpitazi"
                  className="post-avatar"
                />
                <div>
                  <div className="post-user-name">Gabriel Chumpitazi</div>
                  <div className="post-time">Hace 2 Horas</div>
                </div>
              </div>
              <button className="post-menu-btn">⋯</button>
            </div>

            <div className="post-content">
              <p className="post-text">
                🎉 ¡Nuevo tutorial sobre cómo declarar el IGV correctamente!
                Espero que les sirva.
              </p>
              <div className="post-hashtags">
                <span className="hashtag">#Contabilidad</span>
                <span className="hashtag">#SUNAT</span>
              </div>
            </div>

            <div className="post-media">
              <div className="video-wrapper">
                <video
                  className="post-video-player"
                  src="https://www.pexels.com/es-es/download/video/3692634/"
                  controls
                  preload="metadata"
                  poster="https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800"
                />
              </div>
            </div>

            {/* ACCIONES DEL POST */}
            <div className="post-footer">
              {/* ESTADÍSTICAS - AVATARES DE USUARIOS QUE REACCIONARON */}
              <div className="post-stats">
                <div className="post-stats-left">
                  {/* Avatares de usuarios que reaccionaron (mockup) */}
                  <div className="reaction-avatars">
                    <img
                      src="https://i.pravatar.cc/150?img=20"
                      alt="Usuario"
                      className="reaction-avatar-img"
                      title="María López reaccionó"
                    />
                    <img
                      src="https://i.pravatar.cc/150?img=25"
                      alt="Usuario"
                      className="reaction-avatar-img"
                      title="Juan Pérez reaccionó"
                    />
                    <img
                      src="https://i.pravatar.cc/150?img=30"
                      alt="Usuario"
                      className="reaction-avatar-img"
                      title="Carlos Silva reaccionó"
                    />
                  </div>

                  {/* Contador de reacciones */}
                  <span className="reaction-count-text">
                    {likeCount} reacciones
                  </span>
                </div>

                <div className="post-stat-right">
                  <span className="stat-link">18 comentarios</span>
                  <span className="stat-link">5 compartidos</span>
                </div>
              </div>

              <div className="post-divider"></div>

              {/* BOTONES DE ACCIÓN */}
              <div className="post-action-row">
                {/* BOTÓN ME GUSTA CON POPUP */}
                <div className="post-react-btn-wrapper">
                  <button
                    className={`post-react-btn ${liked ? "reacted" : ""}`}
                    data-reaction={activeReaction?.label || ""}
                    onMouseEnter={() => setShowReactions(true)}
                    onMouseLeave={handleMouseLeaveButton}
                    onTouchStart={handleTouchStart}
                    onTouchEnd={handleTouchEnd}
                    onClick={() => {
                      // Si ya está en mobile con popup abierto, no hacer nada
                      if (showReactions && window.innerWidth <= 768) {
                        return;
                      }

                      if (liked) {
                        setLiked(false);
                        setActiveReaction(null);
                        setLikeCount((prev) => prev - 1);
                      } else {
                        setLiked(true);
                        setActiveReaction({
                          icon: "like",
                          label: "Me gusta",
                          color: "#7F0DF2",
                        });
                        setLikeCount((prev) => prev + 1);
                      }
                    }}
                    style={{ color: activeReaction?.color || "#475569" }}
                  >
                    <Icon
                      name={activeReaction?.icon || "like"}
                      size={20}
                      style={{ fill: activeReaction?.color || "#64748b" }}
                    />
                    <span>{activeReaction?.label || "Me gusta"}</span>
                  </button>

                  {/* POPUP DE REACCIONES */}
                  {showReactions && (
                    <div
                      className="reactions-popup"
                      onMouseEnter={handleMouseEnterPopup}
                      onMouseLeave={handleMouseLeavePopup}
                    >
                      {[
                        { icon: "like", label: "Me gusta", color: "#7F0DF2" },
                        { icon: "me_encanta", label: "Me encanta", color: "#ef4444" },
                        { icon: "asombro", label: "Asombro", color: "#f59e0b" },
                      ].map((reaction) => (
                        <button
                          key={reaction.label}
                          className="reaction-option"
                          onClick={(e) => {
                            e.stopPropagation();

                            if (activeReaction?.label === reaction.label) {
                              setActiveReaction(null);
                              setLiked(false);
                              setLikeCount((prev) => prev - 1);
                            } else {
                              if (!liked) {
                                setLikeCount((prev) => prev + 1);
                              }
                              setActiveReaction(reaction);
                              setLiked(true);
                            }

                            setShowReactions(false);
                          }}
                        >
                          <Icon name={reaction.icon} size={28} />
                          <span
                            className="reaction-label"
                            style={{ color: reaction.color }}
                          >
                            {reaction.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <button className="post-react-btn">
                  <Icon name="comment" size={20} />
                  <span>Comentar</span>
                </button>

                <button className="post-react-btn">
                  <Icon name="share" size={20} />
                  <span>Compartir</span>
                </button>
              </div>

              <div className="post-divider"></div>

              {/* COMENTARIOS */}
              <div className="comments-section">
                <div className="comment-item">
                  <img
                    src="https://i.pravatar.cc/150?img=20"
                    alt="Usuario"
                    className="comment-avatar"
                  />
                  <div className="comment-bubble">
                    <div className="comment-user-name">María López</div>
                    <div className="comment-text">
                      Excelente tutorial! Muy claro y preciso 🙌
                    </div>
                    <div className="comment-actions">
                      <span className="comment-time">Hace 1 hora</span>
                      <button className="comment-like-btn">Me gusta</button>
                      <button className="comment-like-btn">Responder</button>
                    </div>
                  </div>
                </div>

                <div className="comment-item">
                  <img
                    src="https://i.pravatar.cc/150?img=25"
                    alt="Usuario"
                    className="comment-avatar"
                  />
                  <div className="comment-bubble">
                    <div className="comment-user-name">Juan Pérez</div>
                    <div className="comment-text">
                      Justo lo que necesitaba para mi declaración mensual 👏
                    </div>
                    <div className="comment-actions">
                      <span className="comment-time">Hace 30 min</span>
                      <button className="comment-like-btn">Me gusta</button>
                      <button className="comment-like-btn">Responder</button>
                    </div>
                  </div>
                </div>

                <div className="comment-input-row">
                  <img
                    src="https://i.pravatar.cc/150?img=12"
                    alt="Gabriel"
                    className="comment-avatar"
                  />
                  <div className="comment-input-wrapper">
                    <input
                      type="text"
                      placeholder="Escribe un comentario..."
                      className="comment-input"
                    />
                    <button className="comment-send-btn">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="22" y1="2" x2="11" y2="13" />
                        <polygon points="22 2 15 22 11 13 2 9 22 2" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIDEOS TAB */}
        {activePostTab === "videos" && (
          <div className="post-card">
            <div className="empty-state" style={{ textAlign: "center", padding: "60px 20px" }}>
              <div style={{ fontSize: "64px", marginBottom: "16px" }}>🎥</div>
              <h3 style={{ color: "var(--text-dark)", marginBottom: "8px" }}>
                No hay videos aún
              </h3>
              <p style={{ color: "var(--sidebar-text)", fontSize: "14px" }}>
                Los videos compartidos aparecerán aquí
              </p>
            </div>
          </div>
        )}

        {/* NOTICIAS TAB */}
        {activePostTab === "noticias" && (
          <div className="post-card">
            <div className="empty-state" style={{ textAlign: "center", padding: "60px 20px" }}>
              <div style={{ fontSize: "64px", marginBottom: "16px" }}>📰</div>
              <h3 style={{ color: "var(--text-dark)", marginBottom: "8px" }}>
                No hay noticias aún
              </h3>
              <p style={{ color: "var(--sidebar-text)", fontSize: "14px" }}>
                Las noticias más recientes aparecerán aquí
              </p>
            </div>
          </div>
        )}
      </div>

      {/* SIDEBAR DERECHO */}
      <div className="dashboard-right">
        {/* Monedero */}
        <div className="monedero-card">
          <div className="monedero-header">
            <div className="monedero-icon">$</div>
            <span className="monedero-title">Mi Monedero</span>
            <Icon name="informacion" size={25} />
          </div>

          <div className="balance-circle">
            <svg viewBox="0 0 200 200">
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{ stopColor: "#7F0DF2", stopOpacity: 1 }} />
                  <stop offset="100%" style={{ stopColor: "#588CE5", stopOpacity: 1 }} />
                </linearGradient>
              </defs>
              <circle className="circle-bg" cx="100" cy="100" r="85" />
              <circle
                className="circle-progress"
                cx="100"
                cy="100"
                r="85"
                strokeDasharray="534"
                strokeDashoffset="133.5"
              />
            </svg>
            <div className="balance-content">
              <div className="balance-amount">1,250</div>
              <div className="balance-label">BALANCE TOTAL</div>
            </div>
          </div>

          <button className="btn-monedero-completo">Ir al Monedero Completo</button>

          <div className="balance-stats">
            <div className="balance-stat">
              <div className="stat-label">Ganadas Hoy</div>
              <div className="stat-amount positive">+ 45</div>
            </div>
            <div className="balance-stat">
              <div className="stat-label">Este mes</div>
              <div className="stat-amount positive">+ 320</div>
            </div>
          </div>
        </div>

        {/* Top Usuarios */}
        <div className="top-usuarios-card">
          <div className="card-header">
            <div>
              <div className="card-title">
                <span>📊</span>
                <span>Top Usuarios</span>
              </div>
            </div>
            <span className="card-subtitle">
              <span>⭐</span>
              <span>Semanal</span>
            </span>
          </div>

          <div className="usuarios-list">
            {[33, 34, 35, 36].map((img, index) => (
              <div className="usuario-item" key={index}>
                <div className="usuario-info">
                  <div className="usuario-rank">{index + 1}</div>
                  <img
                    src={`https://i.pravatar.cc/150?img=${img}`}
                    alt="Carlos"
                    className="usuario-avatar"
                  />
                  <div>
                    <div className="usuario-name">Carlos Valverde</div>
                    <div className="usuario-role">Contador</div>
                  </div>
                </div>
                <div className="usuario-stats">
                  <div className="usuario-percentage">98%</div>
                  <div className="usuario-label">SKILLS</div>
                  <div className="usuario-progress">
                    <div
                      className="usuario-progress-bar"
                      style={{ width: "98%" }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button className="btn-ver-todos">Ver todos los usuarios</button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;