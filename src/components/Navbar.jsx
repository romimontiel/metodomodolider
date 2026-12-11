'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <nav className="top-nav">
      <Link href="/" className="nav-brand">
        <img 
          src="/logo modolider.png" 
          alt="Logo Método Modo Líder" 
          className="nav-brand-logo"
        />
        <span className="brand-logo-text">
          MÉTODO MODO LÍDER
        </span>
      </Link>
      
      {!isHome && (
        <div className="nav-actions">
          <Link href="/libroprimeroamate" className="nav-link-item nav-link-servicios">
            📖 Libro Primero Ámate
          </Link>
          <Link href="/servicios" className="nav-link-item nav-link-servicios">
            ✨ Productos y Servicios
          </Link>
          <a href="/miembros_activos.html" className="nav-link-item nav-link-servicios">
            👥 Ingresar a la Comunidad
          </a>
          <Link href="/biblioteca" className="nav-link-item nav-link-biblioteca">
            📚 Biblioteca Modo Líder
          </Link>
          <a href="/campus_modo_lider.html" className="nav-link-item nav-link-campus">
            🎓 Curso Desde Cero a Impacto
          </a>
        </div>
      )}
    </nav>
  );
}
