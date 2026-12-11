"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function TiendaClient() {
  const whatsappBase = "https://wa.me/543794322272";
  const comprarMsg =
    "Hola Romina! Quiero mi cuaderno «La Mente que Construye Resultados» de la Tienda Modo Líder ($16.450 ARS / USD 9,50). ¿Me pasás los datos de pago?";
  const comprarHref = `${whatsappBase}?text=${encodeURIComponent(comprarMsg)}`;

  const dolores = [
    "Sabés lo que tendrías que hacer, pero lo postergás.",
    "Te comparás y sentís que estás llegando tarde o que no es suficiente.",
    "Tus días se llenan de cosas urgentes, y lo que trae clientes no se hace.",
    "Ponés precios que se quedan cortos o hacés descuentos que nadie te pidió.",
    "Aceptás clientes que te drenan porque ni siquiera sabés a quiénes decirles que no.",
  ];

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
          <div className="bib-hero-banner">
            <img
              src="/banner_inicio_cuaderno_mente.jpg"
              alt="Cuaderno de Entrenamiento: La Mente que Construye Resultados"
              className="bib-hero-banner-img"
            />
          </div>

          <div className="bib-body bib-body-single">
            <div className="bib-top-cta">
              <div className="bib-specs">8 módulos · 30 páginas A4 · PDF imprimible + versión interactiva</div>
              <a href={comprarHref} target="_blank" rel="noopener noreferrer" className="bib-buy bib-buy-center">
                Quiero mi cuaderno ahora
              </a>
            </div>

            <h2 className="bib-hook">
              ¿Hace cuánto que deseás orden, dejar de compararte, salir de las creencias que
              bloquean que puedas cobrar acorde a lo que das?
            </h2>
            <p>
              Dejar de frenarte por miedo y lograr expandir tus ventas o avanzar en tu negocio
              comienza por entrenarte en alcanzar la mentalidad que hace que lo logres.
            </p>
            <p className="bib-strong">
              Tenés el talento, las ganas y el negocio. Lo que te frena no es la falta de
              capacidad: es tu mentalidad.
            </p>
            <ul className="bib-pains">
              {dolores.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
            <p>
              <strong>«La Mente que Construye Resultados»</strong> es un cuaderno de
              entrenamiento paso a paso para ordenar tu mente, tu energía, tu propuesta de valor,
              tus creencias, tus prioridades y tus precios a favor de tu vida y tu negocio.
            </p>
          </div>

          <div className="bib-full-banner">
            <img
              src="/portada_workbook_la_mente_que_construye_resultados.jpg"
              alt="Cuando ordenás tu mente y tu energía, tu negocio deja de sobrevivir y empieza a facturar"
              className="bib-full-banner-img"
            />
          </div>

          <div className="bib-body bib-body-single">
            <h3 className="bib-h3">Con este cuaderno:</h3>
            <ul className="bib-checks">
              {logros.map((l, i) => (
                <li key={i}>
                  <span className="bib-tick">✓</span>
                  <span>{l}</span>
                </li>
              ))}
            </ul>

            <a href={comprarHref} target="_blank" rel="noopener noreferrer" className="bib-buy bib-buy-inline">
              Quiero mi cuaderno ahora
            </a>

            <div className="bib-box">
              <h3 className="bib-h3">Y además, 2 BONUS sin costo extra</h3>
              <p>
                <strong>BONUS 1 · Calendario mensual para integrar tus prioridades.</strong>{" "}
                Planillas listas para imprimir y repetir mes a mes. Tildás tus días, fijás tu hora
                y sostenés tu disciplina sin improvisar.
              </p>
              <p>
                <strong>BONUS 2 · Test de Mentalidad Modo Líder para comprobar tu evolución.</strong>{" "}
                Autoevaluación puntuable sobre 7 pilares clave para saber dónde estás hoy, fijar 3
                objetivos concretos y comprobar tu evolución real en 90 días.
              </p>
            </div>

            <div className="bib-box bib-pay">
              <h3 className="bib-h3">Cómo es el pago y cómo lo recibís</h3>
              <p><strong>Inversión (pago único):</strong> USD 9,50 o $16.450 (pesos argentinos).</p>
              <p><strong>Medios de pago:</strong> Mercado Pago, PayPal o transferencia en pesos.</p>
              <p>
                <strong>Entrega:</strong> pagás y recibís un mail para descargar el material. Si no
                lo ves, revisá la carpeta de spam. Ante cualquier duda, escribinos por WhatsApp.
              </p>
            </div>

            <a href={comprarHref} target="_blank" rel="noopener noreferrer" className="bib-buy bib-buy-inline">
              Quiero mi cuaderno ahora
            </a>
          </div>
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

        .bib-hero-banner {
          width: 100%;
          padding: 0;
          margin: 0;
          overflow: hidden;
          background: #faf6f0;
        }
        .bib-hero-banner-img {
          width: 100%;
          height: auto;
          display: block;
        }
        .bib-full-banner {
          width: 100%;
          background: #efefef;
          padding: 1.2rem 0;
          margin: 1rem 0;
        }
        .bib-full-banner-img {
          width: 100%;
          max-width: 1200px;
          height: auto;
          display: block;
          margin: 0 auto;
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
        .bib-box { background: #faf6f0; border: 1.5px solid #d4af37; border-left: 5px solid #d4af37; border-radius: 14px; padding: 0.4rem 1.3rem 0.6rem; margin-top: 1rem; }
      `}</style>
      <Footer />
    </>
  );
}
