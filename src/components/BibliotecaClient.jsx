"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function BibliotecaClient() {
  return (
    <>
      <Navbar />
      <main className="bib-main">
        <section className="bib-header">
          <div className="bib-showcase">
            {/* Tarjetas flotantes izquierda */}
            <div className="bib-float bib-float-l1" aria-hidden="true">
              <img src="/portada_workbook_la_mente_que_construye_resultados.jpg" alt="" />
            </div>
            <div className="bib-float bib-float-l2" aria-hidden="true">
              <img src="/romina_autora_libro.jpg" alt="" />
            </div>
            <div className="bib-float bib-float-tag bib-float-l3" aria-hidden="true">
              PDF + INTERACTIVO
            </div>

            {/* Centro */}
            <div className="bib-hero-center">
              <Link href="/" className="bib-back">← Volver al Inicio</Link>
              <span className="bib-kicker">TIENDA DE MATERIAL DIGITAL PARA ENTRENAR TU MENTALIDAD DE NEGOCIOS</span>
              <h1 className="bib-h1">Biblioteca Modo Líder</h1>
              <p className="bib-lead">
                Recursos digitales descargables para transformar tu mentalidad, salir del bloqueo
                mental y expandir tu consciencia comercial y estratégica.
              </p>
              <Link href="/tienda" className="bib-enter-btn">
                Entrar a la Tienda
              </Link>
            </div>

            {/* Tarjetas flotantes derecha */}
            <div className="bib-float bib-float-r1" aria-hidden="true">
              <img src="/portada_primero_amate_3d.jpg" alt="" />
            </div>
            <div className="bib-float bib-float-r2" aria-hidden="true">
              <img src="/feria_libro_corrientes_sade_2025.jpg" alt="" />
            </div>
            <div className="bib-float bib-float-tag bib-float-r3" aria-hidden="true">
              PODCASTS DE MENTALIDAD
            </div>
            <div className="bib-float bib-float-tag bib-float-r4" aria-hidden="true">
              MINICURSOS
            </div>
          </div>
        </section>
      </main>

      <style jsx>{`
        .bib-main { min-height: calc(100vh - 120px); background: #faf6f0; color: #0f172a; display: flex; flex-direction: column; }
        .bib-header {
          flex: 1;
          position: relative;
          text-align: center;
          padding: 4.5rem 1.5rem 4.5rem;
          background: radial-gradient(circle at center, rgba(212, 175, 55, 0.12) 0%, #faf6f0 68%);
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .bib-showcase {
          position: relative;
          width: 100%;
          max-width: 1220px;
          margin: 0 auto;
          min-height: 360px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .bib-hero-center {
          position: relative;
          z-index: 3;
          max-width: 620px;
          margin: 0 auto;
          padding: 1rem 1.5rem;
        }
        .bib-header :global(.bib-back) { display: inline-block; color: #111827; text-decoration: none; font-size: 0.86rem; font-weight: 700; background: #fff; padding: 0.42rem 1.05rem; border-radius: 50px; border: 1.5px solid #d4af37; margin-bottom: 1.1rem; }
        .bib-kicker { display: block; font-size: 0.8rem; font-weight: 900; letter-spacing: 3px; color: #8a6405; margin-bottom: 0.55rem; }
        .bib-h1 { font-family: var(--font-display); font-size: clamp(2.2rem, 4.8vw, 3.3rem); font-weight: 900; color: #111827 !important; margin: 0 0 0.9rem; line-height: 1.12; }
        .bib-lead { max-width: 580px; margin: 0 auto 1.6rem; color: #1e293b; line-height: 1.7; font-size: 1.04rem; }
        .bib-header :global(.bib-enter-btn) {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0.88rem 2.2rem;
          border-radius: 999px;
          background: #111111;
          border: 1.5px solid #d4af37;
          color: #f7e7ce;
          font-weight: 800;
          font-size: 0.96rem;
          letter-spacing: 0.4px;
          text-decoration: none;
          box-shadow: 0 10px 24px rgba(17, 17, 17, 0.22);
          transition: transform 0.2s ease, filter 0.2s ease;
        }
        .bib-header :global(.bib-enter-btn:hover) { transform: translateY(-2px); filter: brightness(1.08); }

        .bib-float {
          position: absolute;
          border-radius: 16px;
          overflow: hidden;
          background: #ffffff;
          box-shadow: 0 18px 40px rgba(30, 20, 10, 0.16);
          border: 2px solid rgba(212, 175, 55, 0.45);
          z-index: 2;
        }
        .bib-float img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .bib-float-l1 { width: 145px; height: 180px; left: 2%; top: 10px; transform: rotate(-8deg); }
        .bib-float-l2 { width: 130px; height: 160px; left: 13%; bottom: -8px; transform: rotate(6deg); }
        .bib-float-l3 { left: 15%; top: 18px; transform: rotate(-4deg); }
        .bib-float-r1 { width: 145px; height: 180px; right: 2%; top: 14px; transform: rotate(7deg); }
        .bib-float-r2 { width: 135px; height: 160px; right: 13%; bottom: -6px; transform: rotate(-6deg); }
        .bib-float-r3 { right: 14%; top: 14px; transform: rotate(4deg); }
        .bib-float-r4 { right: 25%; bottom: 10px; transform: rotate(-3deg); }
        .bib-float-tag {
          padding: 0.55rem 1rem;
          border-radius: 12px;
          background: #fffdf7;
          color: #111827;
          font-weight: 800;
          font-size: 0.78rem;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        @media (max-width: 1100px) {
          .bib-float { display: none; }
          .bib-showcase { min-height: auto; }
        }
      `}</style>
      <Footer />
    </>
  );
}
