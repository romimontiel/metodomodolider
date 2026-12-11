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
              <span className="bib-kicker">TIENDA DE MATERIAL DIGITAL · MÉTODO MODO LÍDER®</span>
              <h1 className="bib-h1">Biblioteca Modo Líder</h1>
              <p className="bib-lead">
                Recursos digitales descargables para transformar tu mentalidad, salir del bloqueo
                mental y expandir tu consciencia comercial y estratégica.
              </p>
              <a href="#la-mente-que-construye-resultados" className="bib-enter-btn">
                Entrar a la Tienda
              </a>
            </div>

            {/* Tarjetas flotantes derecha */}
            <div className="bib-float bib-float-r1" aria-hidden="true">
              <img src="/portada_primero_amate_3d.jpg" alt="" />
            </div>
            <div className="bib-float bib-float-r2" aria-hidden="true">
              <img src="/feria_libro_corrientes_sade_2025.jpg" alt="" />
            </div>
            <div className="bib-float bib-float-tag bib-float-r3" aria-hidden="true">
              8 MÓDULOS · 2 BONUS
            </div>
          </div>
        </section>

        <section id="la-mente-que-construye-resultados" className="bib-wrap">
          <article className="bib-card">
            <div className="bib-topbar">PRODUCTO 01 · YA DISPONIBLE</div>

            <div className="bib-grid">
              <div className="bib-media">
                <div className="bib-cover-wrap">
                  <img
                    src="/portada_workbook_la_mente_que_construye_resultados.jpg"
                    alt="Portada del cuaderno La Mente que Construye Resultados"
                    className="bib-cover"
                  />
                </div>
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
        .bib-header {
          position: relative;
          text-align: center;
          padding: 4.5rem 1.5rem 4.2rem;
          border-bottom: 1.5px solid #eae3d2;
          background: radial-gradient(circle at center, rgba(212, 175, 55, 0.12) 0%, #faf6f0 68%);
          overflow: hidden;
        }
        .bib-showcase {
          position: relative;
          max-width: 1220px;
          margin: 0 auto;
          min-height: 330px;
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
        .bib-header :global(.bib-back) { display: inline-block; color: #111827; text-decoration: none; font-size: 0.86rem; font-weight: 700; background: #fff; padding: 0.42rem 1.05rem; border-radius: 50px; border: 1.5px solid #8a623c; margin-bottom: 1.1rem; }
        .bib-kicker { display: block; font-size: 0.8rem; font-weight: 900; letter-spacing: 3px; color: #8a6405; margin-bottom: 0.55rem; }
        .bib-h1 { font-family: var(--font-display); font-size: clamp(2.2rem, 4.8vw, 3.3rem); font-weight: 900; color: #111827 !important; margin: 0 0 0.9rem; line-height: 1.12; }
        .bib-lead { max-width: 580px; margin: 0 auto 1.6rem; color: #1e293b; line-height: 1.7; font-size: 1.04rem; }
        .bib-enter-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0.88rem 2.1rem;
          border-radius: 999px;
          background: linear-gradient(135deg, #c8a27a 0%, #b08458 100%);
          border: 1.5px solid #8a623c;
          color: #111111;
          font-weight: 800;
          font-size: 0.96rem;
          letter-spacing: 0.4px;
          text-decoration: none;
          box-shadow: 0 10px 24px rgba(138, 98, 60, 0.28);
          transition: transform 0.2s ease, filter 0.2s ease;
        }
        .bib-enter-btn:hover { transform: translateY(-2px); filter: brightness(1.06); }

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

        .bib-wrap { max-width: 1140px; margin: 2.6rem auto 0; padding: 0 1.25rem; }
        .bib-card { background: #fff; border: 2px solid #d4af37; border-radius: 22px; overflow: hidden; box-shadow: 0 20px 50px rgba(60, 40, 20, 0.1); }
        .bib-topbar { background: #161a25; color: #f9d976; font-weight: 900; letter-spacing: 2px; font-size: 0.8rem; padding: 0.85rem 1.75rem; border-bottom: 2px solid #d4af37; }
        .bib-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2.2rem; padding: clamp(1.4rem, 3.4vw, 2.4rem); align-items: stretch; }
        .bib-media { display: flex; flex-direction: column; height: 100%; gap: 1rem; }
        .bib-cover-wrap { flex: 1; background: #f2f2f2; border-radius: 14px; display: flex; align-items: center; justify-content: center; padding: 1.5rem; box-shadow: 0 12px 28px rgba(15, 23, 42, 0.14); overflow: hidden; }
        .bib-cover { width: 100%; height: auto; max-height: 100%; object-fit: contain; border-radius: 8px; }
        .bib-specs { text-align: center; font-size: 0.8rem; font-weight: 700; color: #4a3528; }
        .bib-buy { display: block; text-align: center; padding: 0.95rem 1.1rem; border-radius: 12px; background: linear-gradient(135deg, #f9d976 0%, #e9b642 50%, #c38b1e 100%); color: #0e121b; font-weight: 900; text-decoration: none; box-shadow: 0 8px 22px rgba(212, 175, 55, 0.35); }
        .bib-buy-inline { margin: 1.4rem 0; max-width: 360px; }
        .bib-body p { font-size: 1rem; line-height: 1.72; color: #334155; margin: 0 0 0.9rem; text-align: justify; }
        .bib-hook { font-family: var(--font-display); font-size: clamp(1.4rem, 2.6vw, 1.85rem); line-height: 1.3; color: #0f172a !important; margin: 0 0 1rem; }
        .bib-body .bib-strong { font-weight: 800; color: #0f172a; }
        .bib-pains { margin: 0 0 1.1rem; padding-left: 1.2rem; color: #334155; line-height: 1.7; }
        .bib-h3 { font-size: 1.05rem; font-weight: 900; color: #0f172a !important; margin: 1.2rem 0 0.7rem; }
        .bib-checks { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.6rem; }
        .bib-checks li { display: flex; gap: 0.65rem; line-height: 1.6; color: #1e293b; }
        .bib-tick { color: #0f172a; font-weight: 900; font-size: 1.05rem; flex-shrink: 0; }
        .bib-box { background: #faf6f0; border: 1.5px solid #d4af37; border-left: 5px solid #d4af37; border-radius: 14px; padding: 0.4rem 1.3rem 0.6rem; margin-top: 1rem; }
        @media (max-width: 1100px) {
          .bib-float { display: none; }
          .bib-showcase { min-height: auto; }
        }
        @media (max-width: 900px) {
          .bib-grid { grid-template-columns: 1fr; }
          .bib-media { position: static; max-width: 360px; margin: 0 auto; }
        }
      `}</style>
      <Footer />
    </>
  );
}
