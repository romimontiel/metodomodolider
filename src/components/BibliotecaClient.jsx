"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function BibliotecaClient() {
  const whatsappBase = "https://wa.me/543794322272";
  const comprarMsg =
    "Hola Romina! Quiero mi cuaderno «La Mente que Construye Resultados» de la Biblioteca Modo Líder ($16.450 ARS / USD 9,50). ¿Me pasás los datos de pago?";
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
      <main className="bib-main">
        <section className="bib-header">
          <Link href="/" className="bib-back">← Volver al Inicio</Link>
          <span className="bib-kicker">TIENDA DE MATERIAL DIGITAL · MÉTODO MODO LÍDER®</span>
          <h1 className="bib-h1">Biblioteca Modo Líder</h1>
          <p className="bib-lead">
            Recursos digitales descargables para transformar tu mentalidad, salir del bloqueo
            mental y expandir tu consciencia comercial y estratégica.
          </p>
        </section>

        <section id="la-mente-que-construye-resultados" className="bib-wrap">
          <article className="bib-card">
            <div className="bib-topbar">PRODUCTO 01 · YA DISPONIBLE</div>

            <div className="bib-grid">
              <div className="bib-media">
                <img
                  src="/portada_workbook_la_mente_que_construye_resultados.jpg"
                  alt="Portada del cuaderno La Mente que Construye Resultados"
                  className="bib-cover"
                />
                <div className="bib-specs">8 módulos · 30 páginas A4 · PDF imprimible + versión interactiva</div>
                <a href={comprarHref} target="_blank" rel="noopener noreferrer" className="bib-buy">
                  Quiero mi cuaderno ahora
                </a>
              </div>

              <div className="bib-body">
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
            </div>
          </article>
        </section>
      </main>

      <style jsx>{`
        .bib-main { min-height: 100vh; background: #faf6f0; color: #0f172a; padding-bottom: 5rem; }
        .bib-header { text-align: center; padding: 3.2rem 1.5rem 2.4rem; border-bottom: 1.5px solid #eae3d2; }
        .bib-header :global(.bib-back) { display: inline-block; color: #8a6405; text-decoration: none; font-size: 0.88rem; font-weight: 700; background: #fff; padding: 0.42rem 1.05rem; border-radius: 50px; border: 1px solid #d4af37; margin-bottom: 1.1rem; }
        .bib-kicker { display: block; font-size: 0.8rem; font-weight: 900; letter-spacing: 3px; color: #8a6405; margin-bottom: 0.5rem; }
        .bib-h1 { font-family: var(--font-display); font-size: clamp(2.1rem, 4.6vw, 3.1rem); font-weight: 900; margin: 0 0 0.9rem; }
        .bib-lead { max-width: 720px; margin: 0 auto; color: #334155; line-height: 1.7; }
        .bib-wrap { max-width: 1140px; margin: 2.6rem auto 0; padding: 0 1.25rem; }
        .bib-card { background: #fff; border: 2px solid #d4af37; border-radius: 22px; overflow: hidden; box-shadow: 0 20px 50px rgba(60, 40, 20, 0.1); }
        .bib-topbar { background: #161a25; color: #f9d976; font-weight: 900; letter-spacing: 2px; font-size: 0.8rem; padding: 0.85rem 1.75rem; border-bottom: 2px solid #d4af37; }
        .bib-grid { display: grid; grid-template-columns: 340px 1fr; gap: 2.2rem; padding: clamp(1.4rem, 3.4vw, 2.4rem); align-items: start; }
        .bib-media { position: sticky; top: 6rem; display: flex; flex-direction: column; gap: 0.9rem; }
        .bib-cover { width: 100%; border-radius: 12px; box-shadow: 0 12px 28px rgba(15, 23, 42, 0.22); }
        .bib-specs { text-align: center; font-size: 0.8rem; font-weight: 700; color: #4a3528; }
        .bib-buy { display: block; text-align: center; padding: 0.95rem 1.1rem; border-radius: 12px; background: linear-gradient(135deg, #f9d976 0%, #e9b642 50%, #c38b1e 100%); color: #0e121b; font-weight: 900; text-decoration: none; box-shadow: 0 8px 22px rgba(212, 175, 55, 0.35); }
        .bib-buy-inline { margin: 1.4rem 0; max-width: 360px; }
        .bib-body p { font-size: 1rem; line-height: 1.72; color: #334155; margin: 0 0 0.9rem; text-align: justify; }
        .bib-hook { font-family: var(--font-display); font-size: clamp(1.4rem, 2.6vw, 1.85rem); line-height: 1.3; margin: 0 0 1rem; }
        .bib-body .bib-strong { font-weight: 800; color: #0f172a; }
        .bib-pains { margin: 0 0 1.1rem; padding-left: 1.2rem; color: #334155; line-height: 1.7; }
        .bib-h3 { font-size: 1.05rem; font-weight: 900; color: #0f172a; margin: 1.2rem 0 0.7rem; }
        .bib-checks { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.6rem; }
        .bib-checks li { display: flex; gap: 0.65rem; line-height: 1.6; color: #1e293b; }
        .bib-tick { color: #0f172a; font-weight: 900; font-size: 1.05rem; flex-shrink: 0; }
        .bib-box { background: #faf6f0; border: 1.5px solid #d4af37; border-left: 5px solid #d4af37; border-radius: 14px; padding: 0.4rem 1.3rem 0.6rem; margin-top: 1rem; }
        @media (max-width: 900px) {
          .bib-grid { grid-template-columns: 1fr; }
          .bib-media { position: static; max-width: 360px; margin: 0 auto; }
        }
      `}</style>
      <Footer />
    </>
  );
}
