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
      
      <div className="nav-actions">
        {!isHome && (
          <>
            <Link href="/curso" className="nav-link-item nav-link-curso">
              Cursos y Talleres
            </Link>
            <Link href="/biblioteca" className="nav-link-item nav-link-biblioteca">
              Biblioteca Modo Líder
            </Link>
            <Link href="/libroprimeroamate" className="nav-link-item nav-link-curso">
              Mi Libro Primero Ámate
            </Link>
          </>
        )}
        <Link href="/servicios" className="nav-link-item nav-link-access">
          Productos y Servicios
        </Link>
        <a href="/#testimonios-servicios" className="nav-link-item nav-link-access">
          Testimonios
        </a>
        <a href="/miembros_activos.html" className="nav-link-item nav-link-access">
          Entrada a la Comunidad
        </a>
        <a href="/campus_modo_lider.html" className="nav-link-item nav-link-access">
          Entrada al Campus Alumnas
        </a>
      </div>
    </nav>
  );
}
