"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function TiendaClient() {
  const [mostrarDetalle, setMostrarDetalle] = useState(false);
  const whatsappBase = "https://wa.me/543794322272";
  const comprarMsg =
    "Hola Romina! Quiero mi cuaderno «La Mente que Construye Resultados» de la Tienda Modo Líder ($15.350 ARS / USD 9,50). ¿Me pasás los datos de pago?";
  const comprarHref = `${whatsappBase}?text=${encodeURIComponent(comprarMsg)}`;

  const logros = [
    "Regulás tu cerebro y transformás el miedo y el perfeccionismo en acciones semanales concretas y sostenidas.",
    "Fortalecés tu identidad y tu accionar, mientras soltás esas creencias que hoy te cuestan dinero, energía o paz.",
    "Ordenás tu tiempo desde tu energía real y cada día priorizás la acción estratégica que te trae clientes y ventas.",
    "Dejás de compararte y te ponés a trabajar en aquello que cuenta para construir tu propio diferencial.",
    "Ponés precios sin culpa, desarmás tus frenos con el dinero y actualizás tu lista de precios con certeza.",
    "Elegís mejores clientes y entendés dónde poner límites energéticamente sanos.",
    "Reconocés cómo se construye la constancia de sostener las metas que son prioridad para tu negocio, sin agotarte.",
  ];

  return (
    <>
      <Navbar />
      <main className="tienda-main">
        <section className="tienda-header">
          <div className="tienda-header-inner">
            <Link href="/biblioteca" className="tienda-back">← Volver a Biblioteca</Link>
            <span className="tienda-kicker">RECURSOS DIGITALES · MÉTODO MODO LÍDER®</span>
            <h1 className="tienda-h1">Tienda Modo Líder</h1>
          </div>
        </section>

        {/* PRODUCTO 01: LA MENTE QUE CONSTRUYE RESULTADOS */}
        <section id="la-mente-que-construye-resultados">
          <div className="tienda-hero-banner">
            <div className="thb-inner">
              {/* Columna Izquierda: Tipografía nítida */}
              <div className="thb-copy">
                <span className="thb-pill">Método Modo Líder</span>
                <h2 className="thb-title">Cuaderno de Entrenamiento</h2>
                <p className="thb-subtitle">&ldquo;La Mente que Construye Resultados&rdquo;</p>
                <p className="thb-desc">
                  Ordená tu mente, tu energía, tus prioridades y tus precios.
                </p>
                <p className="thb-specs">
                  8 módulos · 30 páginas A4 · PDF imprimible + versión interactiva
                </p>
                <div className="thb-price">
                  <strong>$15.350 ARS</strong>
                  <span>USD 9,50 · Pago único</span>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "center" }}>
                  <a
                    href={comprarHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bib-buy thb-cta-btn"
                  >
                    Comprar
                  </a>
                  <button
                    type="button"
                    className="bib-buy thb-cta-btn"
                    style={{ background: "#ffffff", color: "#111111" }}
                    aria-expanded={mostrarDetalle}
                    onClick={() => setMostrarDetalle((prev) => !prev)}
                  >
                    {mostrarDetalle ? "Ocultar detalles" : "Saber más"}
                  </button>
                </div>
              </div>

              {/* Columna Derecha: Órbitas SVG HD + Retrato + Tarjetas */}
              <div className="thb-visual">
                <svg className="thb-orbits" viewBox="0 0 460 460" fill="none" aria-hidden="true">
                  <circle cx="210" cy="230" r="138" stroke="#D4AF37" strokeWidth="1.4" strokeDasharray="6 6" opacity="0.65" />
                  <circle cx="210" cy="230" r="172" stroke="#D4AF37" strokeWidth="1.2" opacity="0.45" />
                  <circle cx="210" cy="230" r="208" stroke="#E5C76B" strokeWidth="1" opacity="0.35" />
                </svg>

                <div className="thb-portrait-ring">
                  <img
                    src="/romina_cuaderno_hd.png"
                    alt="Lic. Romina Lorena Montiel — Cuaderno de Entrenamiento"
                    className="thb-portrait"
                  />
                </div>

                <div className="thb-badge-top">Entrena tu mente</div>

                <div className="thb-card thb-card-1">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="9 12 11.5 14.5 16 9.5"/></svg>
                  <span>Impacto directo en tu negocio</span>
                </div>

                <div className="thb-card thb-card-2">
                  <strong>+10 Años</strong>
                  <span>Mentora de Mentes y Negocios</span>
                </div>

                <div className="thb-card thb-card-3">
                  <strong>7 Pilares</strong>
                  <span>para impactar en tu Mentalidad</span>
                  <div className="thb-stars" aria-label="5 estrellas">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} width="13" height="13" viewBox="0 0 24 24" fill="#D4AF37"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                    ))}
                  </div>
                </div>

                <div className="thb-card thb-card-4">
                  Incluye <strong>Calendario Mensual</strong> + <strong>Test de Mentalidad</strong> de regalo
                </div>
              </div>
            </div>
          </div>

          {mostrarDetalle && (
            <>
              <div className="bib-body bib-body-single" style={{ textAlign: "center", paddingBottom: "1.6rem" }}>
                <h2
                  className="bib-hook"
                  style={{
                    maxWidth: "700px",
                    margin: "0 auto",
                    fontSize: "clamp(1.45rem, 3vw, 2.05rem)",
                    lineHeight: 1.32,
                  }}
                >
                  &ldquo;Cuando ordenás tu mente y tu energía, tu negocio deja de sobrevivir y empieza a facturar.&rdquo;
                </h2>
              </div>

              <div className="bib-split-row">
                <div className="bib-mockup-col">
                  <img
                    src="/cuaderno_la_mente_mockup.jpg"
                    alt="Cuaderno de Entrenamiento La Mente que Construye Resultados"
                    className="bib-mockup-img"
                  />
                </div>
                <div className="bib-checks-col">
                  <h3 className="bib-h3" style={{ marginTop: 0 }}>Con este cuaderno:</h3>
                  <ul className="bib-checks">
                    {logros.map((l, i) => (
                      <li key={i}>
                        <span className="bib-tick">✓</span>
                        <span>{l}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bib-body bib-body-single" style={{ paddingTop: "0.8rem" }}>
                <a href={comprarHref} target="_blank" rel="noopener noreferrer" className="bib-buy bib-buy-inline">
                  Quiero mi cuaderno ahora
                </a>

                <h2 className="bib-bonus-heading">BONUS</h2>

                <div className="bib-box">
                  <ul className="bib-checks">
                    <li>
                      <span className="bib-tick">✓</span>
                      <span>
                        <strong>Calendario mensual para integrar tus prioridades.</strong>{" "}
                        Planillas listas para imprimir y repetir mes a mes. Tildás tus días, fijás tu hora
                        y sostenés tu disciplina sin improvisar.
                      </span>
                    </li>
                    <li>
                      <span className="bib-tick">✓</span>
                      <span>
                        <strong>Test de Mentalidad Modo Líder para comprobar tu evolución.</strong>{" "}
                        Autoevaluación puntuable sobre 7 pilares clave para saber dónde estás hoy, fijar 3
                        objetivos concretos y comprobar tu evolución real en 90 días.
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="bib-close-banner">
                  <div className="bib-close-copy">
                    <h2 className="bib-close-title">
                      PAGALO AHORA Y LO <span>RECIBÍS AL INSTANTE</span>
                    </h2>
                    <div className="bib-close-price-pill">
                      USD 9,50 o $15.350 (pago único)
                    </div>
                    <p className="bib-close-line">
                      <strong>PAGO:</strong> Mercado Pago, PayPal o transferencia en pesos
                    </p>
                    <p className="bib-close-line">
                      <strong>ENTREGA:</strong> Por mail al instante · Dudas por WhatsApp
                    </p>
                    <div style={{ marginTop: "1.35rem" }}>
                      <a
                        href={comprarHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bib-buy"
                        style={{ margin: 0 }}
                      >
                        Comprar ahora
                      </a>
                    </div>
                  </div>
                  <div className="bib-close-icon" aria-hidden="true">
                    <svg width="132" height="132" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M54 24V68M54 68L36 50M54 68L72 50" stroke="#F6D87A" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M22 72V88C22 92.4183 25.5817 96 30 96H78C82.4183 96 86 92.4183 86 88V72" stroke="#F6D87A" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
                      <circle cx="88" cy="34" r="19" fill="#18120C" stroke="#F6D87A" strokeWidth="4.5" />
                      <path d="M80 34.5L85.5 40L97 28.5" stroke="#F6D87A" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </div>
            </>
          )}
        </section>

        {/* ESPACIO PREPARADO PARA FUTUROS PRODUCTOS DE LA TIENDA */}
      </main>

      <style jsx>{`
        .tienda-main { min-height: 100vh; background: #faf6f0; color: #0f172a; padding-bottom: 5rem; }
        .tienda-header {
          text-align: center;
          padding: 2.2rem 1.5rem 2rem;
          border-bottom: 1.5px solid #eae3d2;
          background: #faf6f0;
        }
        .tienda-header-inner { max-width: 900px; margin: 0 auto; }
        .tienda-header :global(.tienda-back) {
          display: inline-block;
          color: #111827;
          text-decoration: none;
          font-size: 0.85rem;
          font-weight: 700;
          background: #fff;
          padding: 0.42rem 1.05rem;
          border-radius: 50px;
          border: 1.5px solid #d4af37;
          margin-bottom: 0.9rem;
        }
        .tienda-kicker { display: block; font-size: 0.78rem; font-weight: 900; letter-spacing: 3px; color: #8a6405; margin-bottom: 0.4rem; }
        .tienda-h1 { font-family: var(--font-display); font-size: clamp(2rem, 4.2vw, 2.9rem); font-weight: 900; color: #111827 !important; margin: 0; line-height: 1.15; }

        .tienda-hero-banner {
          width: 100%;
          background: radial-gradient(circle at 70% 50%, #f6efe0 0%, #fdfbf7 62%, #ffffff 100%);
          border-bottom: 1.5px solid #eae3d2;
          padding: clamp(2.4rem, 5vw, 4rem) 1.5rem;
          overflow: hidden;
        }
        .thb-inner {
          max-width: 1180px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1.1fr;
          align-items: center;
          gap: 2.5rem;
        }
        .thb-copy {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }
        .thb-pill {
          display: inline-block;
          padding: 0.38rem 1rem;
          border-radius: 999px;
          border: 1.5px solid #1e293b;
          color: #111827;
          font-size: 0.82rem;
          font-weight: 700;
          margin-bottom: 1.2rem;
          background: #ffffff;
        }
        .thb-title {
          font-family: var(--font-heading);
          font-size: clamp(2.1rem, 4.2vw, 3.3rem);
          font-weight: 800;
          color: #111827 !important;
          line-height: 1.08;
          margin: 0 0 0.9rem;
        }
        .thb-subtitle {
          font-family: var(--font-heading);
          font-size: clamp(1.2rem, 2.1vw, 1.55rem);
          font-weight: 600;
          color: #1e293b;
          line-height: 1.3;
          margin: 0 0 0.9rem;
        }
        .thb-desc {
          font-size: 1.04rem;
          color: #475569;
          line-height: 1.55;
          max-width: 440px;
          margin: 0 0 0.85rem;
        }
        .thb-specs {
          font-size: 0.9rem;
          font-weight: 700;
          color: #334155;
          margin: 0 0 1.05rem;
        }
        .thb-price {
          display: inline-flex;
          align-items: baseline;
          flex-wrap: wrap;
          gap: 0.55rem 0.85rem;
          padding: 0.55rem 1.05rem;
          border-radius: 12px;
          background: #ffffff;
          border: 1.5px solid #d4af37;
          box-shadow: 0 6px 18px rgba(138, 98, 60, 0.1);
          margin-bottom: 1.2rem;
        }
        .thb-price strong {
          font-family: var(--font-heading);
          font-size: 1.45rem;
          font-weight: 900;
          color: #111827;
          letter-spacing: -0.02em;
        }
        .thb-price span {
          font-size: 0.86rem;
          font-weight: 700;
          color: #8a6405;
        }
        .thb-cta-btn {
          cursor: pointer;
          font-family: inherit;
          font-size: 0.96rem;
        }

        .thb-visual {
          position: relative;
          min-height: 410px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .thb-orbits {
          position: absolute;
          width: 440px;
          height: 440px;
          left: 50%;
          top: 50%;
          transform: translate(-54%, -50%);
          pointer-events: none;
        }
        .thb-portrait-ring {
          position: relative;
          width: 245px;
          height: 245px;
          border-radius: 50%;
          overflow: hidden;
          border: 3px solid #d4af37;
          background: #faf6f0;
          box-shadow: 0 18px 40px rgba(138, 98, 60, 0.22);
          z-index: 2;
          margin-right: 4.5rem;
        }
        .thb-portrait {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 15%;
          display: block;
        }
        .thb-badge-top {
          position: absolute;
          top: 12px;
          left: 44%;
          transform: translateX(-50%);
          background: linear-gradient(135deg, #e9b642 0%, #c8962e 100%);
          color: #111827;
          font-weight: 800;
          font-size: 0.85rem;
          padding: 0.48rem 1.25rem;
          border-radius: 10px;
          box-shadow: 0 8px 20px rgba(212, 175, 55, 0.35);
          z-index: 4;
          white-space: nowrap;
        }
        .thb-card {
          position: absolute;
          background: #ffffff;
          border: 1px solid rgba(212, 175, 55, 0.35);
          border-radius: 14px;
          box-shadow: 0 12px 28px rgba(15, 23, 42, 0.08);
          color: #111827;
          z-index: 4;
        }
        .thb-card-1 {
          top: 70px;
          right: 4px;
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.5rem 0.9rem;
          font-size: 0.82rem;
          font-weight: 700;
        }
        .thb-card-2 {
          top: 132px;
          right: 20px;
          padding: 0.75rem 1rem;
          text-align: center;
          max-width: 165px;
        }
        .thb-card-2 strong {
          display: block;
          font-size: 1.15rem;
          font-weight: 800;
          color: #111827;
        }
        .thb-card-2 span {
          display: block;
          font-size: 0.76rem;
          color: #475569;
          line-height: 1.3;
        }
        .thb-card-3 {
          bottom: 72px;
          right: 22px;
          padding: 0.75rem 1rem;
          text-align: center;
          max-width: 165px;
        }
        .thb-card-3 strong {
          display: block;
          font-size: 1.1rem;
          font-weight: 800;
          color: #111827;
        }
        .thb-card-3 span {
          display: block;
          font-size: 0.75rem;
          color: #475569;
          line-height: 1.3;
          margin-bottom: 0.35rem;
        }
        .thb-stars {
          display: flex;
          justify-content: center;
          gap: 2px;
        }
        .thb-card-4 {
          bottom: 8px;
          right: 12px;
          padding: 0.65rem 1rem;
          font-size: 0.8rem;
          color: #1e293b;
          max-width: 260px;
          text-align: center;
          line-height: 1.35;
        }
        @media (max-width: 960px) {
          .thb-inner {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .thb-copy {
            align-items: center;
          }
          .thb-portrait-ring {
            margin-right: 0;
            width: 210px;
            height: 210px;
          }
          .thb-visual {
            min-height: 360px;
            flex-direction: column;
            gap: 0.8rem;
            padding-top: 2.2rem;
          }
          .thb-orbits {
            display: none;
          }
          .thb-badge-top {
            top: 0;
            left: 50%;
          }
          .thb-card {
            position: static;
            max-width: 320px;
            width: 100%;
          }
        }
        .bib-split-row {
          max-width: 1040px;
          margin: 0 auto;
          padding: 0.5rem 1.5rem 2rem;
          display: grid;
          grid-template-columns: minmax(260px, 380px) 1fr;
          gap: 2.4rem;
          align-items: center;
        }
        .bib-mockup-img {
          width: 100%;
          height: auto;
          border-radius: 18px;
          box-shadow: 0 18px 40px rgba(15, 23, 42, 0.12);
          display: block;
        }
        @media (max-width: 820px) {
          .bib-split-row {
            grid-template-columns: 1fr;
            gap: 1.6rem;
          }
          .bib-mockup-col {
            max-width: 340px;
            margin: 0 auto;
            width: 100%;
          }
        }
        .bib-bonus-heading {
          font-family: var(--font-display);
          font-size: clamp(1.12rem, 2vw, 1.35rem);
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 1.4px;
          color: #111827 !important;
          text-align: left;
          margin: 1.9rem 0 0.65rem;
        }
        .bib-body-single { max-width: 820px; margin: 0 auto; padding: clamp(2rem, 4vw, 3.2rem) 1.5rem; }
        .bib-top-cta { display: flex; flex-direction: column; align-items: center; gap: 0.9rem; padding-bottom: 1.8rem; margin-bottom: 1.8rem; border-bottom: 1.5px solid #eae3d2; }
        .bib-specs { text-align: center; font-size: 0.86rem; font-weight: 700; color: #4a3528; }
        .bib-buy { display: inline-block; text-align: center; padding: 0.92rem 2.2rem; border-radius: 999px; background: #111111; border: 1.5px solid #d4af37; color: #f7e7ce; font-weight: 800; text-decoration: none; box-shadow: 0 10px 24px rgba(17, 17, 17, 0.22); transition: transform 0.2s ease, background 0.2s ease, color 0.2s ease; }
        .bib-buy:hover { background: #1c1f2a; color: #ffffff; transform: translateY(-2px); }
        .bib-buy-center { min-width: 280px; }
        .bib-buy-inline { margin: 1.4rem 0 0; max-width: 360px; width: 100%; }
        .bib-body p { font-size: 1rem; line-height: 1.72; color: #334155; margin: 0 0 0.9rem; text-align: justify; }
        .bib-hook { font-family: var(--font-display); font-size: clamp(1.4rem, 2.6vw, 1.85rem); line-height: 1.3; color: #0f172a !important; margin: 0 0 1rem; }
        .bib-body .bib-strong { font-weight: 800; color: #0f172a; }
        .bib-pains { margin: 0 0 1.1rem; padding-left: 1.2rem; color: #334155; line-height: 1.7; }
        .bib-h3 { font-size: 1.05rem; font-weight: 900; color: #0f172a !important; margin: 1.2rem 0 0.7rem; }
        .bib-checks { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.6rem; }
        .bib-checks li { display: flex; gap: 0.65rem; line-height: 1.6; color: #1e293b; }
        .bib-tick { color: #0f172a; font-weight: 900; font-size: 1.05rem; flex-shrink: 0; }
        .bib-box { background: transparent; border: none; border-radius: 0; padding: 0.2rem 0 0.4rem; margin-top: 0.4rem; }
        .bib-close-banner {
          margin-top: 2.2rem;
          background: radial-gradient(circle at 82% 48%, rgba(212, 175, 55, 0.16) 0%, rgba(27, 20, 14, 0) 48%), linear-gradient(135deg, #211810 0%, #14110e 60%, #1d160f 100%);
          border: 1.5px solid #d4af37;
          border-radius: 22px;
          padding: clamp(1.8rem, 4vw, 2.6rem);
          display: grid;
          grid-template-columns: 1.45fr 0.75fr;
          align-items: center;
          gap: 1.8rem;
          box-shadow: 0 20px 44px rgba(15, 10, 6, 0.28);
        }
        .bib-close-title {
          font-family: var(--font-heading);
          font-size: clamp(1.45rem, 3vw, 2.05rem);
          font-weight: 900;
          line-height: 1.15;
          color: #f7e7ce !important;
          margin: 0 0 1rem;
          text-transform: uppercase;
        }
        .bib-close-title span {
          display: block;
          color: #e5be53;
        }
        .bib-close-price-pill {
          display: inline-block;
          padding: 0.48rem 1.15rem;
          border-radius: 999px;
          background: #f7e7ce;
          border: 1.5px solid #d4af37;
          color: #14110e;
          font-weight: 900;
          font-size: 0.96rem;
          margin-bottom: 1.1rem;
        }
        .bib-close-line {
          color: #e7dfd2 !important;
          font-size: 0.95rem !important;
          line-height: 1.5 !important;
          margin: 0 0 0.35rem !important;
          text-align: left !important;
        }
        .bib-close-line strong {
          color: #ffffff;
        }
        .bib-close-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          filter: drop-shadow(0 0 18px rgba(246, 216, 122, 0.42));
        }
        @media (max-width: 720px) {
          .bib-close-banner {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .bib-close-line {
            text-align: center !important;
          }
          .bib-close-icon {
            order: -1;
          }
        }
      `}</style>
      <Footer />
    </>
  );
}
