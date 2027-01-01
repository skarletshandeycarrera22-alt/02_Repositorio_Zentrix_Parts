import { useState } from "react";
import { Link } from "react-router-dom";
import { asset } from "@/utils/assets";
import "./Header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
    setInfoOpen(false);
  };

  return (
    <header className="header">
      <div className="header-container">

        {/* LOGO */}
        <Link
          to="/"
          className="header-logo-link"
          onClick={closeMenu}
        >
          <img
            src={asset("logos/zentrix-parts.png")}
            alt="Zentrix Parts Logo"
            className="header-logo"
          />
        </Link>

        {/* NAV DESKTOP */}
        <nav className="header-nav">

          <Link to="/">Inicio</Link>

          <Link to="/productos">Productos</Link>

          <Link to="/soporte-tecnico">
            Soporte Técnico
          </Link>

          {/* Información */}
          <div className="header-dropdown">

            <button
              type="button"
              className="header-dropdown-trigger"
            >
              <span>Información</span>
              <span className="dropdown-arrow">▾</span>
            </button>

            <div className="header-dropdown-menu">

              <Link to="/como-cotizar">
                Cómo Cotizar
              </Link>

              <Link to="/politica-compra">
                Política de Compra
              </Link>

              <Link to="/cobertura">
                Cobertura
              </Link>

              <Link to="/medios-pago">
                Medios de Pago
              </Link>

            </div>

          </div>

          <Link to="/contacto">
            Contacto y Taller
          </Link>

        </nav>

        {/* BOTÓN COTIZAR DESKTOP */}
        <a
          href="https://wa.me/51935624189?text=Hola%2C%20quisiera%20solicitar%20una%20cotizaci%C3%B3n."
          target="_blank"
          rel="noopener noreferrer"
          className="header-button"
        >
          Cotizar →
        </a>

        {/* BOTÓN HAMBURGUESA */}
        <button
          type="button"
          className={`mobile-menu-button ${
            menuOpen ? "active" : ""
          }`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menú"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

      </div>

      {/* MENÚ MÓVIL */}
      <div
        className={`mobile-menu ${
          menuOpen ? "mobile-menu-open" : ""
        }`}
      >

        <nav className="mobile-nav">

          <Link to="/" onClick={closeMenu}>
            Inicio
          </Link>

          <Link to="/productos" onClick={closeMenu}>
            Productos
          </Link>

          <Link
            to="/soporte-tecnico"
            onClick={closeMenu}
          >
            Soporte Técnico
          </Link>

          {/* Información móvil */}
          <div className="mobile-dropdown">

            <button
              type="button"
              className="mobile-dropdown-trigger"
              onClick={() => setInfoOpen(!infoOpen)}
            >
              <span>Información</span>

              <span
                className={`mobile-dropdown-arrow ${
                  infoOpen ? "open" : ""
                }`}
              >
                ▾
              </span>
            </button>

            <div
              className={`mobile-dropdown-menu ${
                infoOpen ? "open" : ""
              }`}
            >
              <Link
                to="/como-cotizar"
                onClick={closeMenu}
              >
                Cómo Cotizar
              </Link>

              <Link
                to="/politica-compra"
                onClick={closeMenu}
              >
                Política de Compra
              </Link>

              <Link
                to="/cobertura"
                onClick={closeMenu}
              >
                Cobertura
              </Link>

              <Link
                to="/medios-pago"
                onClick={closeMenu}
              >
                Medios de Pago
              </Link>
            </div>

          </div>

          <Link
            to="/contacto"
            onClick={closeMenu}
          >
            Contacto y Taller
          </Link>

          {/* Cotizar móvil */}
          <a
            href="https://wa.me/51935624189?text=Hola%2C%20quisiera%20solicitar%20una%20cotizaci%C3%B3n."
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-header-button"
            onClick={closeMenu}
          >
            Cotizar →
          </a>

        </nav>

      </div>
    </header>
  );
}

export default Header;