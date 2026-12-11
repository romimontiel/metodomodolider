"use client";

import Link from "next/link";

export default function Historia() {
  return (
    <section className="historia-banner-section" id="historia">
      <div className="historia-banner-overlay" />
      <div className="historia-banner-content">
        <span className="historia-banner-kicker">TRAYECTORIA &amp; PROPÓSITO</span>
        <h2 className="historia-banner-title">Así Nació Método Modo Líder</h2>
        <Link href="/historia" className="historia-banner-btn">
          Entrar a Leer
        </Link>
      </div>

      <style jsx>{`
        .historia-banner-section {
          position: relative;
          width: 100%;
          min-height: 500px;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 4.5rem 1.5rem;
          background-image: url('/banner_historia_auditorio.jpg');
          background-size: cover;
          background-position: center;
          overflow: hidden;
          border-top: 1.5px solid #d4af37;
          border-bottom: 1.5px solid #d4af37;
        }
        .historia-banner-overlay {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at center, rgba(10, 12, 18, 0.42) 0%, rgba(10, 12, 18, 0.68) 100%);
          z-index: 1;
        }
        .historia-banner-content {
          position: relative;
          z-index: 2;
          max-width: 780px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.15rem;
          padding-bottom: 1.5rem;
        }
        .historia-banner-kicker {
          font-family: var(--font-heading);
          font-size: 0.85rem;
          font-weight: 800;
          letter-spacing: 3.5px;
          text-transform: uppercase;
          color: #f7e7ce;
          text-shadow: 0 2px 10px rgba(0, 0, 0, 0.65);
        }
        .historia-banner-title {
          font-family: var(--font-display);
          font-size: clamp(2.1rem, 4.5vw, 3.4rem);
          font-weight: 900;
          color: #ffffff;
          line-height: 1.15;
          margin: 0;
          text-shadow: 0 4px 20px rgba(0, 0, 0, 0.75);
        }
        .historia-banner-content :global(.historia-banner-btn) {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          margin-top: 0.35rem;
          padding: 0.9rem 2.3rem;
          border-radius: 999px;
          background: #111111;
          border: 1.5px solid #d4af37;
          color: #f7e7ce;
          font-family: var(--font-heading);
          font-size: 0.95rem;
          font-weight: 800;
          letter-spacing: 0.4px;
          text-decoration: none;
          box-shadow: 0 10px 26px rgba(0, 0, 0, 0.45);
          transition: transform 0.2s ease, background 0.2s ease, color 0.2s ease;
        }
        .historia-banner-content :global(.historia-banner-btn:hover) {
          transform: translateY(-2px);
          background: #1c1f2a;
          color: #ffffff;
        }
        @media (max-width: 768px) {
          .historia-banner-section {
            min-height: 360px;
            padding: 3.5rem 1.2rem;
          }
        }
      `}</style>
    </section>
  );
}
