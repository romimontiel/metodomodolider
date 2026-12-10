"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function BibliotecaClient() {
  const whatsappBase = "https://wa.me/543794322272";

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
            padding: "3.6rem 1.5rem 3rem 1.5rem",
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
                marginBottom: "1.25rem",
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
                marginBottom: "1.1rem",
                lineHeight: 1.15,
              }}
            >
              Biblioteca Modo Líder
            </h1>

            <div
              style={{
                fontSize: "clamp(1.02rem, 1.8vw, 1.15rem)",
                color: "#334155",
                lineHeight: 1.75,
                maxWidth: "760px",
                margin: "0 auto",
                display: "flex",
                flexDirection: "column",
                gap: "0.95rem",
              }}
            >
              <p style={{ margin: 0 }}>
                En esta{" "}
                <strong style={{ color: "#0F172A" }}>
                  tienda de recursos digitales descargables
                </strong>{" "}
                vas a encontrar e-books, herramientas y materiales prácticos para
                transformar tu mentalidad, salir del bloqueo mental, potenciar tu
                energía y expandir tu consciencia comercial y estratégica.
              </p>
              <p style={{ margin: 0 }}>
                Recursos diseñados para acompañarte a desarrollar tu autoliderazgo,
                tomar decisiones con mayor claridad y potenciar el crecimiento de tu
                marca personal, emprendimiento o negocio.
              </p>
              <p
                style={{
                  margin: "0.25rem 0 0 0",
                  color: "#8A6405",
                  fontWeight: 800,
                  fontSize: "clamp(1.06rem, 1.9vw, 1.2rem)",
                }}
              >
                Porque crecer no es solamente hacer más: es aprender a pensar, decidir
                y accionar en Modo Líder.
              </p>
            </div>
          </div>
        </section>

        {/* ================= CARTEL PROTAGONISTA: ESTA TIENDA ABRIRÁ PRONTO ================= */}
        <section
          style={{
            maxWidth: "840px",
            margin: "3rem auto 0 auto",
            padding: "0 1.25rem",
          }}
        >
          <div className="bib-soon-box">
            <span className="bib-soon-badge">✨ PRÓXIMAMENTE</span>
            <h2 className="bib-soon-title">Esta tienda abrirá pronto</h2>
            <p className="bib-soon-desc">
              Estamos preparando el espacio oficial para que puedas adquirir y
              descargar <strong>e-books, recursos y herramientas</strong> de{" "}
              <strong>Modo Líder</strong> pensados para trabajar la mentalidad,
              salir del bloqueo mental, potenciar la energía y expandir la
              consciencia comercial y estratégica de quienes conducen marcas,
              emprendimientos o negocios.
            </p>

            <div className="bib-soon-actions">
              <a
                href={`${whatsappBase}?text=${encodeURIComponent(
                  "Hola Romina, quiero que me avises cuando abra la Biblioteca Modo Líder (material de mentalidad, negocios y desbloqueo mental)."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bib-gold-btn"
              >
                📲 Avisame cuando abra la tienda
              </a>
              <Link href="/libroprimeroamate" className="bib-link-btn">
                📖 Libro «Primero Ámate»
              </Link>
              <Link href="/servicios" className="bib-link-btn">
                ✨ Productos y Servicios
              </Link>
            </div>
          </div>
        </section>

        {/* ================= 3 PILARES DEL MATERIAL ================= */}
        <section
          style={{
            maxWidth: "1120px",
            margin: "3rem auto 0 auto",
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
        .bib-soon-box {
          background: linear-gradient(165deg, #141926 0%, #090a0f 100%);
          border: 2px solid #d4af37;
          border-radius: 24px;
          padding: clamp(2.1rem, 4.8vw, 3.2rem);
          text-align: center;
          box-shadow: 0 22px 50px rgba(15, 23, 42, 0.24);
          color: #f8fafc;
        }
        .bib-soon-badge {
          display: inline-block;
          font-size: 0.78rem;
          font-weight: 900;
          letter-spacing: 2.2px;
          text-transform: uppercase;
          color: #0e121b;
          background: linear-gradient(135deg, #f9d976 0%, #e9b642 50%, #c38b1e 100%);
          padding: 0.4rem 1.05rem;
          border-radius: 999px;
          margin-bottom: 1.15rem;
        }
        .bib-soon-title {
          font-family: var(--font-display);
          font-size: clamp(1.85rem, 3.8vw, 2.55rem);
          font-weight: 900;
          color: #ffffff;
          margin: 0 0 0.85rem 0;
          line-height: 1.2;
        }
        .bib-soon-desc {
          font-size: 1rem;
          color: #cbd5e1;
          line-height: 1.72;
          max-width: 620px;
          margin: 0 auto 2rem auto;
        }
        .bib-soon-actions {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 0.8rem;
        }
        .bib-gold-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.45rem;
          padding: 0.9rem 1.55rem;
          border-radius: 12px;
          background: linear-gradient(135deg, #f9d976 0%, #e9b642 50%, #c38b1e 100%);
          color: #0e121b;
          font-weight: 900;
          font-size: 0.95rem;
          text-decoration: none;
          box-shadow: 0 8px 22px rgba(212, 175, 55, 0.32);
          transition: filter 0.2s ease, transform 0.2s ease;
        }
        .bib-gold-btn:hover {
          filter: brightness(1.06);
          transform: translateY(-1px);
        }
        .bib-link-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          padding: 0.88rem 1.25rem;
          border-radius: 12px;
          background: rgba(212, 175, 55, 0.12);
          border: 1px solid rgba(212, 175, 55, 0.45);
          color: #f8e2a7;
          font-weight: 700;
          font-size: 0.9rem;
          text-decoration: none;
          transition: background 0.2s ease;
        }
        .bib-link-btn:hover {
          background: rgba(212, 175, 55, 0.22);
        }

        .bib-pilares-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.4rem;
        }
        .bib-pilar-card {
          background: #ffffff;
          border: 1.5px solid #e5d9c3;
          border-top: 4px solid #d4af37;
          border-radius: 20px;
          padding: 1.9rem 1.55rem;
          box-shadow: 0 12px 28px rgba(60, 40, 20, 0.06);
        }
        .bib-pilar-icon {
          font-size: 2rem;
          margin-bottom: 0.75rem;
        }
        .bib-pilar-title {
          font-family: var(--font-heading);
          font-size: 1.18rem;
          font-weight: 800;
          color: #0f172a;
          margin: 0 0 0.6rem 0;
          line-height: 1.3;
        }
        .bib-pilar-desc {
          font-size: 0.93rem;
          color: #475569;
          line-height: 1.65;
          margin: 0;
        }

        @media (max-width: 860px) {
          .bib-pilares-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 600px) {
          .bib-gold-btn,
          .bib-link-btn {
            width: 100%;
          }
        }
      `}</style>

      <Footer />
    </>
  );
}
