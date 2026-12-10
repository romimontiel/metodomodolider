"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function BibliotecaClient() {
  const whatsappBase = "https://wa.me/543794322272";

  const comprarMsg =
    "Hola Romina! Quiero adquirir el Workbook «La Mente que Construye Resultados» (Producto 01 de la Biblioteca Modo Líder - $18.900 ARS / USD 15) con los 2 formatos (HTML interactivo + PDF A4) y los 3 bonus. ¿Me pasás los datos para abonarlo?";

  const consultaMsg =
    "Hola Romina, tengo una consulta sobre el Workbook «La Mente que Construye Resultados» de la Biblioteca Modo Líder.";

  const beneficios = [
    {
      titulo: "Salir del bloqueo mental y la postergación:",
      texto:
        "regulás tu cerebro en 2 minutos (La Pausa Consciente) y transformás el miedo o perfeccionismo en acciones semanales sostenidas.",
    },
    {
      titulo: "Fortalecer tu identidad al frente de tu negocio:",
      texto:
        "detectás las 3 creencias que hoy te cuestan dinero, energía o paz y armás un plan concreto de 3 pasos diarios para transformarlas.",
    },
    {
      titulo: "Ordenar tu tiempo desde tu energía real:",
      texto:
        "ubicás tus zonas de Energía Alta, Media y Baja, cerrás fugas y priorizás cada día la acción estratégica que te trae clientes y ventas.",
    },
    {
      titulo: "Dejar de compararte y definir tu diferencial:",
      texto:
        "pasás de describir características a comunicar el resultado que busca tu cliente en una Declaración Maestra de Propuesta de Valor.",
    },
    {
      titulo: "Poner precios rentables sin culpa ni disculpas:",
      texto:
        "desarmás tus frenos con el dinero, calculás tu facturación mínima y valor hora real, y actualizás tu lista de precios con certeza.",
    },
    {
      titulo: "Elegir mejores clientes y poner límites sanos:",
      texto:
        "definís desde tus valores con quién SÍ elegís trabajar y qué situaciones ya no tolerás en tu negocio.",
    },
    {
      titulo: "Sostener constancia con resultados medibles:",
      texto:
        "instalás un ritual semanal de 15 minutos que une tu estado emocional, tus números y tus prioridades reales.",
    },
  ];

  const bonuses = [
    {
      tag: "BONUS 1",
      titulo: "Versión HTML Interactiva + Mini-Simulador de Precio Sostenible en vivo",
      texto:
        "Completá todo desde tu computadora con guardado automático y calculá en segundos tu meta de facturación mínima, tu valor hora y las ventas que necesitás al mes.",
    },
    {
      tag: "BONUS 2",
      titulo: "Calendario Mensual (4 semanas) + Ritual Semanal de 15 Minutos reutilizable",
      texto:
        "Planillas listas para imprimir y repetir mes a mes para tildar tus días, fijar tu hora y sostener tu disciplina sin improvisar.",
    },
    {
      tag: "BONUS 3",
      titulo: "Autoevaluación de Mentalidad Modo Líder (/35) + Hoja de Ruta a 90 Días",
      texto:
        "Medí exactamente dónde estás hoy, definí 3 objetivos concretos de negocio y comprobá tu evolución real en 90 días.",
    },
  ];

  return (
    <>
      <Navbar />

      <main
        style={{
          minHeight: "100vh",
          background: "#FAF6F0",
          color: "#0F172A",
          paddingBottom: "5.5rem",
        }}
      >
        {/* ================= HEADER EDITORIAL ================= */}
        <section
          style={{
            padding: "3.4rem 1.5rem 2.8rem 1.5rem",
            textAlign: "center",
            borderBottom: "1.5px solid #EAE3D2",
            background: "linear-gradient(180deg, #FAF6F0 0%, #F5EFE4 100%)",
          }}
        >
          <div style={{ maxWidth: "860px", margin: "0 auto" }}>
            <Link
              href="/"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                color: "#8A6405",
                textDecoration: "none",
                fontSize: "0.88rem",
                fontWeight: 750,
                marginBottom: "1.2rem",
                background: "#FFFFFF",
                padding: "0.42rem 1.05rem",
                borderRadius: "50px",
                border: "1px solid #D4AF37",
              }}
            >
              ← Volver al Inicio
            </Link>

            <span
              style={{
                display: "block",
                fontSize: "0.8rem",
                fontWeight: 900,
                letterSpacing: "3px",
                textTransform: "uppercase",
                color: "#8A6405",
                marginBottom: "0.55rem",
              }}
            >
              TIENDA DE MATERIAL DIGITAL • MÉTODO MODO LÍDER®
            </span>

            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2.1rem, 4.6vw, 3.2rem)",
                fontWeight: 900,
                color: "#0F172A",
                marginBottom: "1.05rem",
                lineHeight: 1.15,
              }}
            >
              Biblioteca Modo Líder
            </h1>

            <div
              style={{
                fontSize: "clamp(1.02rem, 1.8vw, 1.13rem)",
                color: "#334155",
                lineHeight: 1.72,
                maxWidth: "760px",
                margin: "0 auto",
                display: "flex",
                flexDirection: "column",
                gap: "0.85rem",
              }}
            >
              <p style={{ margin: 0 }}>
                En esta{" "}
                <strong style={{ color: "#0F172A" }}>
                  tienda de recursos digitales descargables
                </strong>{" "}
                vas a encontrar e-books, workbooks y herramientas prácticas para
                transformar tu mentalidad, salir del bloqueo mental, potenciar tu
                energía y expandir tu consciencia comercial y estratégica.
              </p>
              <p
                style={{
                  margin: "0.15rem 0 0 0",
                  color: "#8A6405",
                  fontWeight: 800,
                  fontSize: "clamp(1.04rem, 1.9vw, 1.18rem)",
                }}
              >
                Porque crecer no es solamente hacer más: es aprender a pensar,
                decidir y accionar en Modo Líder.
              </p>
            </div>
          </div>
        </section>

        {/* ================= PRODUCTO 01 · ESTRENO OFICIAL ================= */}
        <section
          id="la-mente-que-construye-resultados"
          style={{
            maxWidth: "1140px",
            margin: "2.8rem auto 0 auto",
            padding: "0 1.25rem",
          }}
        >
          <article className="bib-product-card">
            <div className="bib-product-topbar">
              <span className="bib-launch-pill">✨ PRODUCTO 01 · YA DISPONIBLE</span>
              <span className="bib-format-pill">
                📥 Descarga inmediata · HTML Interactivo + PDF A4 (30 págs · 8 Módulos)
              </span>
            </div>

            <div className="bib-product-grid">
              {/* COLUMNA IZQUIERDA: PORTADA REAL + PRECIO + CTA */}
              <div className="bib-product-media">
                <div className="bib-cover-frame">
                  <img
                    src="/portada_workbook_la_mente_que_construye_resultados.jpg"
                    alt="Portada oficial Workbook La Mente que Construye Resultados — Método Modo Líder"
                    className="bib-cover-img"
                  />
                </div>

                <div className="bib-specs-row">
                  <span>📘 30 páginas A4</span>
                  <span>🧠 8 Módulos</span>
                  <span>🧮 Simulador en vivo</span>
                </div>

                <div className="bib-price-box">
                  <div className="bib-price-label">PRECIO LANZAMIENTO BIBLIOTECA</div>
                  <div className="bib-price-strike">Precio regular: $28.000 ARS / USD 22</div>
                  <div className="bib-price-main">$18.900 ARS</div>
                  <div className="bib-price-usd">Exterior: USD 15 · Pago único</div>
                  <div className="bib-price-inc">
                    Incluye ambos formatos (HTML interactivo + PDF imprimible) + 3 Bonus
                  </div>

                  <a
                    href={`${whatsappBase}?text=${encodeURIComponent(comprarMsg)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bib-buy-btn"
                  >
                    📲 Quiero adquirir este Workbook
                  </a>

                  <a
                    href={`${whatsappBase}?text=${encodeURIComponent(consultaMsg)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bib-ask-btn"
                  >
                    💬 Tengo una consulta antes de comprar
                  </a>
                </div>
              </div>

              {/* COLUMNA DERECHA: PITCH + BENEFICIOS + BONUS */}
              <div className="bib-product-body">
                <span className="bib-product-kicker">
                  WORKBOOK PRÁCTICO · MENTALIDAD, ENERGÍA, PROPUESTA Y PRECIOS
                </span>
                <h2 className="bib-product-title">
                  La Mente que Construye Resultados
                </h2>

                <p className="bib-product-pitch">
                  <strong>«La Mente que Construye Resultados»</strong> es un workbook
                  práctico de <strong>8 módulos y 30 páginas</strong> que une
                  neuropsicoeducación, autoliderazgo e inteligencia de negocios para
                  que dejes de frenarte por miedo, comparación o desorden y empieces a
                  decidir con claridad y rentabilidad. No es teoría para leer y guardar:
                  es un cuaderno de entrenamiento paso a paso diseñado para ordenar tu
                  mente, tu energía, tu propuesta de valor y tus precios a favor de tu
                  negocio real.
                </p>

                <div className="bib-section-label">
                  🎯 Qué vas a ganar y lograr con esta herramienta
                </div>
                <ul className="bib-benefits-list">
                  {beneficios.map((item, idx) => (
                    <li key={idx}>
                      <span className="bib-check">✓</span>
                      <span>
                        <strong>{item.titulo}</strong> {item.texto}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="bib-bonuses-box">
                  <div className="bib-bonuses-title">
                    🎁 3 BONUS INCLUIDOS SIN COSTO EXTRA
                  </div>
                  <div className="bib-bonuses-list">
                    {bonuses.map((b, idx) => (
                      <div key={idx} className="bib-bonus-item">
                        <span className="bib-bonus-tag">{b.tag}</span>
                        <div>
                          <div className="bib-bonus-head">{b.titulo}</div>
                          <p className="bib-bonus-desc">{b.texto}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </article>
        </section>

        {/* ================= PRÓXIMOS LANZAMIENTOS ================= */}
        <section
          style={{
            maxWidth: "1140px",
            margin: "2.4rem auto 0 auto",
            padding: "0 1.25rem",
          }}
        >
          <div className="bib-soon-box">
            <div>
              <span className="bib-soon-badge">📚 CATÁLOGO EN EXPANSIÓN</span>
              <h2 className="bib-soon-title">
                Próximamente nuevos workbooks y guías Modo Líder
              </h2>
              <p className="bib-soon-desc">
                Seguimos sumando herramientas prácticas de{" "}
                <strong>Finanzas Conscientes, Propuesta de Valor, Energía Vital y Gestión</strong>.
                Si querés que te avisemos apenas salga el próximo lanzamiento,
                escribinos por WhatsApp.
              </p>
            </div>

            <div className="bib-soon-actions">
              <a
                href={`${whatsappBase}?text=${encodeURIComponent(
                  "Hola Romina, quiero que me avises cuando salgan los próximos recursos de la Biblioteca Modo Líder."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bib-gold-btn"
              >
                📲 Avisame los próximos lanzamientos
              </a>
              <Link href="/libroprimeroamate" className="bib-link-btn">
                📖 Libro «Primero Ámate»
              </Link>
              <Link href="/servicios" className="bib-link-btn">
                ✨ Servicios y Mentorías
              </Link>
            </div>
          </div>
        </section>

        {/* ================= 3 PILARES DEL MATERIAL ================= */}
        <section
          style={{
            maxWidth: "1140px",
            margin: "2.6rem auto 0 auto",
            padding: "0 1.25rem",
          }}
        >
          <div className="bib-pilares-grid">
            <article className="bib-pilar-card">
              <div className="bib-pilar-icon">🧠</div>
              <h3 className="bib-pilar-title">Mentalidad &amp; Desbloqueo Mental</h3>
              <p className="bib-pilar-desc">
                Guías y ejercicios prácticos para identificar creencias limitantes,
                salir de la parálisis y tomar decisiones con mayor claridad interna.
              </p>
            </article>

            <article className="bib-pilar-card">
              <div className="bib-pilar-icon">✨</div>
              <h3 className="bib-pilar-title">Energía &amp; Bienestar</h3>
              <p className="bib-pilar-desc">
                Herramientas de neuropsicoeducación y gestión emocional diseñadas
                para sostener tu foco, tu calma mental y tu energía vital al emprender.
              </p>
            </article>

            <article className="bib-pilar-card">
              <div className="bib-pilar-icon">🎯</div>
              <h3 className="bib-pilar-title">Negocios &amp; Pensamiento Estratégico</h3>
              <p className="bib-pilar-desc">
                Workbooks, matrices y recursos accionables para ordenar tu marca,
                tu propuesta de valor y el crecimiento sostenido de tu emprendimiento.
              </p>
            </article>
          </div>
        </section>
      </main>

      <style jsx>{`
        .bib-product-card {
          background: #ffffff;
          border: 2px solid #d4af37;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 22px 54px rgba(60, 40, 20, 0.11);
        }
        .bib-product-topbar {
          background: #161a25;
          padding: 0.9rem 1.75rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.75rem;
          border-bottom: 2px solid #d4af37;
        }
        .bib-launch-pill {
          display: inline-block;
          font-size: 0.76rem;
          font-weight: 900;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          color: #0e121b;
          background: linear-gradient(135deg, #f9d976 0%, #d4af37 100%);
          padding: 0.36rem 0.95rem;
          border-radius: 999px;
        }
        .bib-format-pill {
          font-size: 0.82rem;
          font-weight: 700;
          color: #f8e2a7;
        }
        .bib-product-grid {
          display: grid;
          grid-template-columns: 360px 1fr;
          gap: 2.2rem;
          padding: clamp(1.5rem, 3.5vw, 2.5rem);
          align-items: start;
        }
        .bib-product-media {
          display: flex;
          flex-direction: column;
          gap: 1.05rem;
        }
        .bib-cover-frame {
          background: linear-gradient(160deg, #efe7da 0%, #e1d4c0 100%);
          border: 1.5px solid #d8c6a8;
          border-radius: 18px;
          padding: 0.9rem;
          box-shadow: 0 14px 30px rgba(74, 53, 40, 0.14);
        }
        .bib-cover-img {
          width: 100%;
          height: auto;
          display: block;
          border-radius: 10px;
          box-shadow: 0 10px 24px rgba(15, 23, 42, 0.22);
        }
        .bib-specs-row {
          display: flex;
          justify-content: space-between;
          gap: 0.45rem;
          flex-wrap: wrap;
        }
        .bib-specs-row span {
          flex: 1;
          text-align: center;
          font-size: 0.76rem;
          font-weight: 800;
          color: #4a3528;
          background: #faf6f0;
          border: 1px solid #e5d9c3;
          border-radius: 10px;
          padding: 0.45rem 0.5rem;
          white-space: nowrap;
        }
        .bib-price-box {
          background: linear-gradient(165deg, #141926 0%, #090a0f 100%);
          border: 2px solid #d4af37;
          border-radius: 18px;
          padding: 1.35rem 1.25rem;
          text-align: center;
          color: #ffffff;
          box-shadow: 0 14px 32px rgba(14, 18, 27, 0.22);
        }
        .bib-price-label {
          font-size: 0.72rem;
          font-weight: 900;
          letter-spacing: 1.8px;
          color: #f9d976;
          margin-bottom: 0.35rem;
        }
        .bib-price-strike {
          font-size: 0.82rem;
          color: #94a3b8;
          text-decoration: line-through;
          margin-bottom: 0.2rem;
        }
        .bib-price-main {
          font-family: var(--font-display);
          font-size: 2.15rem;
          font-weight: 900;
          color: #ffffff;
          line-height: 1.1;
        }
        .bib-price-usd {
          font-size: 0.9rem;
          font-weight: 700;
          color: #6ee7b7;
          margin-top: 0.25rem;
        }
        .bib-price-inc {
          font-size: 0.78rem;
          color: #cbd5e1;
          line-height: 1.45;
          margin: 0.65rem 0 1rem 0;
        }
        .bib-buy-btn {
          display: block;
          width: 100%;
          padding: 0.95rem 1.1rem;
          border-radius: 12px;
          background: linear-gradient(135deg, #f9d976 0%, #e9b642 50%, #c38b1e 100%);
          color: #0e121b;
          font-weight: 900;
          font-size: 0.95rem;
          text-decoration: none;
          box-shadow: 0 8px 22px rgba(212, 175, 55, 0.35);
          transition: filter 0.2s ease, transform 0.2s ease;
          margin-bottom: 0.65rem;
        }
        .bib-buy-btn:hover {
          filter: brightness(1.06);
          transform: translateY(-1px);
        }
        .bib-ask-btn {
          display: block;
          width: 100%;
          padding: 0.72rem 1rem;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(212, 175, 55, 0.45);
          color: #f8e2a7;
          font-weight: 700;
          font-size: 0.84rem;
          text-decoration: none;
        }
        .bib-ask-btn:hover {
          background: rgba(212, 175, 55, 0.16);
        }

        .bib-product-kicker {
          display: block;
          font-size: 0.76rem;
          font-weight: 900;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          color: #8a6405;
          margin-bottom: 0.4rem;
        }
        .bib-product-title {
          font-family: var(--font-display);
          font-size: clamp(1.75rem, 3.2vw, 2.35rem);
          font-weight: 900;
          color: #0f172a;
          margin: 0 0 0.9rem 0;
          line-height: 1.18;
        }
        .bib-product-pitch {
          font-size: 1rem;
          color: #334155;
          line-height: 1.72;
          margin: 0 0 1.45rem 0;
          text-align: justify;
        }
        .bib-section-label {
          font-size: 0.94rem;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          color: #4a3528;
          margin-bottom: 0.75rem;
        }
        .bib-benefits-list {
          list-style: none;
          padding: 0;
          margin: 0 0 1.6rem 0;
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
        }
        .bib-benefits-list li {
          display: flex;
          align-items: flex-start;
          gap: 0.65rem;
          font-size: 0.94rem;
          color: #1e293b;
          line-height: 1.55;
        }
        .bib-check {
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: #ecfdf5;
          border: 1.5px solid #10b981;
          color: #065f46;
          font-weight: 900;
          font-size: 0.78rem;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-top: 2px;
        }
        .bib-bonuses-box {
          background: #faf6f0;
          border: 1.5px solid #d4af37;
          border-left: 5px solid #d4af37;
          border-radius: 16px;
          padding: 1.2rem 1.3rem;
        }
        .bib-bonuses-title {
          font-size: 0.86rem;
          font-weight: 900;
          letter-spacing: 1px;
          color: #6b470b;
          margin-bottom: 0.85rem;
        }
        .bib-bonuses-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        .bib-bonus-item {
          display: flex;
          align-items: flex-start;
          gap: 0.7rem;
          background: #ffffff;
          border: 1px solid #eadfcd;
          border-radius: 12px;
          padding: 0.75rem 0.9rem;
        }
        .bib-bonus-tag {
          font-size: 0.68rem;
          font-weight: 900;
          letter-spacing: 0.8px;
          color: #065f46;
          background: #ecfdf5;
          border: 1px solid #6ee7b7;
          border-radius: 8px;
          padding: 0.25rem 0.5rem;
          white-space: nowrap;
          margin-top: 2px;
        }
        .bib-bonus-head {
          font-size: 0.9rem;
          font-weight: 800;
          color: #0f172a;
          margin-bottom: 0.2rem;
        }
        .bib-bonus-desc {
          font-size: 0.84rem;
          color: #475569;
          line-height: 1.5;
          margin: 0;
        }

        .bib-soon-box {
          background: linear-gradient(165deg, #141926 0%, #090a0f 100%);
          border: 1.5px solid rgba(212, 175, 55, 0.7);
          border-radius: 22px;
          padding: clamp(1.6rem, 3.6vw, 2.3rem);
          text-align: center;
          box-shadow: 0 18px 40px rgba(15, 23, 42, 0.18);
          color: #f8fafc;
        }
        .bib-soon-badge {
          display: inline-block;
          font-size: 0.74rem;
          font-weight: 900;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: #0e121b;
          background: linear-gradient(135deg, #f9d976 0%, #e9b642 50%, #c38b1e 100%);
          padding: 0.34rem 0.95rem;
          border-radius: 999px;
          margin-bottom: 0.85rem;
        }
        .bib-soon-title {
          font-family: var(--font-display);
          font-size: clamp(1.45rem, 3vw, 1.95rem);
          font-weight: 900;
          color: #ffffff;
          margin: 0 0 0.65rem 0;
          line-height: 1.22;
        }
        .bib-soon-desc {
          font-size: 0.95rem;
          color: #cbd5e1;
          line-height: 1.65;
          max-width: 660px;
          margin: 0 auto 1.45rem auto;
        }
        .bib-soon-actions {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 0.75rem;
        }
        .bib-gold-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.45rem;
          padding: 0.82rem 1.4rem;
          border-radius: 12px;
          background: linear-gradient(135deg, #f9d976 0%, #e9b642 50%, #c38b1e 100%);
          color: #0e121b;
          font-weight: 900;
          font-size: 0.9rem;
          text-decoration: none;
          box-shadow: 0 8px 22px rgba(212, 175, 55, 0.28);
        }
        .bib-link-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          padding: 0.8rem 1.2rem;
          border-radius: 12px;
          background: rgba(212, 175, 55, 0.12);
          border: 1px solid rgba(212, 175, 55, 0.45);
          color: #f8e2a7;
          font-weight: 700;
          font-size: 0.88rem;
          text-decoration: none;
        }

        .bib-pilares-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.35rem;
        }
        .bib-pilar-card {
          background: #ffffff;
          border: 1.5px solid #e5d9c3;
          border-top: 4px solid #d4af37;
          border-radius: 20px;
          padding: 1.75rem 1.5rem;
          box-shadow: 0 12px 28px rgba(60, 40, 20, 0.06);
        }
        .bib-pilar-icon {
          font-size: 1.9rem;
          margin-bottom: 0.65rem;
        }
        .bib-pilar-title {
          font-family: var(--font-heading);
          font-size: 1.12rem;
          font-weight: 800;
          color: #0f172a;
          margin: 0 0 0.55rem 0;
          line-height: 1.3;
        }
        .bib-pilar-desc {
          font-size: 0.92rem;
          color: #475569;
          line-height: 1.62;
          margin: 0;
        }

        @media (max-width: 960px) {
          .bib-product-grid {
            grid-template-columns: 1fr;
          }
          .bib-cover-frame {
            max-width: 360px;
            margin: 0 auto;
          }
          .bib-pilares-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 600px) {
          .bib-gold-btn,
          .bib-link-btn {
            width: 100%;
          }
          .bib-bonus-item {
            flex-direction: column;
          }
        }
      `}</style>

      <Footer />
    </>
  );
}
