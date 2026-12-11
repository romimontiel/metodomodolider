"use client";

import { useState } from "react";

export default function Libro({ headingAs = "h2" }) {
  const HeadingTag = headingAs;
  const [mostrarResena, setMostrarResena] = useState(false);
  const bookstores = [
    {
      country: "Argentina • Editorial Oficial",
      name: "Tinta Libre Ediciones",
      format: "Libro Impreso en Papel y E-book Digital (Formato ePub)",
      url: "https://www.tintalibre.com.ar/books/category/all/search/1/PRIMERO%20AMATE",
      primary: true,
      cta: "Comprar en Tinta Libre"
    },
    {
      country: "España & Europa • Digital",
      name: "La Casa del Libro (España)",
      format: "E-book Digital (Formato ePub) • España y Europa",
      url: "https://www.casadellibro.com/?srsltid=AYCX9vLJtZp56nomPDXU_kpAjfvDxwGGL7UV1319ORwN1_yzRLYgew6D&query=ROMINA%20LORENA%20MONTIEL",
      primary: true,
      cta: "Comprar en La Casa del Libro"
    },
    {
      country: "Argentina • Digital",
      name: "Yenny - El Ateneo (Ebooks)",
      format: "E-book Digital (Formato ePub • Lectura inmediata)",
      url: "https://ebooks.yenny-elateneo.com/library/publication/primero-amate",
      primary: true,
      cta: "Comprar E-book en Yenny"
    },
    {
      country: "Argentina • Digital",
      name: "SBS Librería Internacional",
      format: "E-book Digital (Formato ePub) • Tienda Online",
      url: "https://ebooks.sbs.com.ar/library/publication/primero-amate",
      primary: false,
      cta: "Comprar E-book en SBS"
    },
    {
      country: "Argentina • Impreso",
      name: "Mercado Libre Argentina",
      format: "Ejemplar Impreso en Papel • Envíos a todo el país",
      url: "https://www.mercadolibre.com.ar/tt-lbr--primero-amate/up/MLAU3551926505",
      primary: false,
      cta: "Comprar en Mercado Libre"
    },
    {
      country: "México • Digital",
      name: "Librerías Gonvill",
      format: "E-book Digital (Formato ePub) • México",
      url: "https://ebooks.gonvill.com.mx/library/publication/primero-amate",
      primary: false,
      cta: "Comprar E-book en Gonvill"
    },
    {
      country: "Panamá & Latam • Digital",
      name: "Librería El Hombre de la Mancha",
      format: "E-book Digital (Formato ePub) • Latinoamérica",
      url: "https://ebooks.hombredelamancha.com/library/publication/primero-amate",
      primary: false,
      cta: "Comprar E-book Digital"
    },
    {
      country: "Internacional • Digital",
      name: "Librería Española (Ebooks)",
      format: "E-book Digital (Formato ePub) • Catálogo Internacional",
      url: "https://ebooks.libreriaespanola.com/library/publication/primero-amate",
      primary: false,
      cta: "Comprar E-book Digital"
    }
  ];

  return (
    <section className="libro-section" id="libroprimeroamate">
      <div id="libro" style={{ position: "relative", top: "-80px" }}></div>
      <div id="libro-primero-amate" style={{ position: "relative", top: "-80px" }}></div>
      <div className="container">
        
        {/* Encabezado de la Sección con el Libro Arriba */}
        <div className="libro-header">
          <div style={{ display: "flex", justifyContent: "center", marginBottom: "1.8rem" }}>
            <img
              src="/libro_primero_amate_transparent.png"
              alt="Libro Primero Ámate - Lic. Romina Lorena Montiel"
              style={{
                width: "100%",
                maxWidth: "350px",
                height: "auto",
                background: "transparent",
                border: "none",
                filter: "drop-shadow(0 22px 38px rgba(30, 21, 15, 0.22))"
              }}
            />
          </div>
          <span className="section-tag" style={{ color: "#8A6405" }}>
            Autora Publicada • Lic. Romina Lorena Montiel
          </span>
          <HeadingTag className="libro-title">Libro Primero Ámate</HeadingTag>
          <p className="libro-subtitle">
            Una guía práctica respaldada por la neurociencia, la psicología y el coaching para descubrir tu verdadero valor personal, desbloquear tu mente y liderar tu vida desde el amor propio.
          </p>
        </div>

        {/* Foto principal con frase y botón para desplegar la reseña del libro */}
        <div
          style={{
            maxWidth: "540px",
            margin: "0 auto 2.2rem auto",
            background: "#FFFFFF",
            border: "1.5px solid #E5D9C3",
            borderTop: "3.5px solid #D4AF37",
            borderRadius: "24px",
            padding: "1rem",
            boxShadow: "0 15px 35px rgba(60, 40, 20, 0.07)",
          }}
        >
          <div style={{ position: "relative", borderRadius: "16px", overflow: "hidden" }}>
            <img
              src="/romina_autora_libro.jpg"
              alt="Lic. Romina Lorena Montiel - Autora de Primero Ámate"
              style={{
                width: "100%",
                height: "auto",
                objectFit: "contain",
                display: "block",
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: "auto 0 0 0",
                padding: "4.5rem 1.4rem 1.5rem",
                background:
                  "linear-gradient(to top, rgba(15, 23, 42, 0.92) 0%, rgba(15, 23, 42, 0.68) 62%, rgba(15, 23, 42, 0) 100%)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "1rem",
              }}
            >
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.18rem, 2.4vw, 1.5rem)",
                  color: "#FFFFFF",
                  fontWeight: 700,
                  lineHeight: 1.32,
                  margin: 0,
                  textShadow: "0 2px 10px rgba(0, 0, 0, 0.55)",
                }}
              >
                «¿Te has detenido a pensar en ti? ¿Cuán valiosa te sientes?»
              </h3>
              <button
                type="button"
                aria-expanded={mostrarResena}
                onClick={() => setMostrarResena((prev) => !prev)}
                style={{
                  padding: "0.85rem 2rem",
                  borderRadius: "999px",
                  background: "#111111",
                  border: "1.5px solid #D4AF37",
                  color: "#F7E7CE",
                  fontWeight: 800,
                  fontSize: "0.95rem",
                  cursor: "pointer",
                  boxShadow: "0 10px 24px rgba(0, 0, 0, 0.35)",
                }}
              >
                {mostrarResena ? "Ocultar reseña del libro" : "Leer reseña del libro"}
              </button>
            </div>
          </div>
        </div>

        {/* Contenido desplegable detrás del botón: Sinopsis y Los 4 Pilares */}
        {mostrarResena && (
          <>
            <div
              className="libro-content-col"
              style={{
                maxWidth: "860px",
                margin: "0 auto 2rem auto",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              <div className="libro-synopsis-badge">
                SINOPSIS OFICIAL DE LA OBRA
              </div>

              <div className="libro-synopsis-text">
                <p>
                  A través de una combinación única de <strong>neurociencia, psicología, coaching, narración de historias y técnicas prácticas de autoconocimiento</strong>, este libro brinda una guía paso a paso para ayudarte a descubrir tu verdadero valor personal, reconectar contigo mismo y encender la chispa del amor propio que reside en ti.
                </p>
                <p>
                  La obra explora, con sensibilidad y claridad, los obstáculos más comunes que afectan nuestra autoestima: <strong>el perfeccionismo, la rumiación mental, los bloqueos emocionales, la ansiedad, el trauma, las heridas emocionales, la dependencia emocional y el estrés</strong>, entre otros.
                </p>
                <p style={{ marginBottom: 0 }}>
                  <em>Primero ámate</em> ofrece herramientas respaldadas por la ciencia, como ejercicios de autoconocimiento, formas de autocuidado, técnicas de respiración consciente, prácticas de atención plena y meditación. Herramientas que te ayudarán a comprender y gestionar las situaciones difíciles que puedas estar atravesando.
                </p>
              </div>
            </div>

            <div className="libro-pillars-box" style={{ marginBottom: "2.8rem" }}>
              <h4 className="libro-pillars-title" style={{ textAlign: "center", marginBottom: "1.1rem" }}>
                Los 4 Pilares que recorre «Primero Ámate»:
              </h4>
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: "1rem"
              }}>
                <div className="libro-pillar-chip" style={{ justifyContent: "center" }}>
                  <span className="chip-num">01</span>
                  <span>Abrazar tu Autoestima</span>
                </div>
                <div className="libro-pillar-chip" style={{ justifyContent: "center" }}>
                  <span className="chip-num">02</span>
                  <span>Alcanzar tu Paz Mental</span>
                </div>
                <div className="libro-pillar-chip" style={{ justifyContent: "center" }}>
                  <span className="chip-num">03</span>
                  <span>Equilibrar tus Emociones</span>
                </div>
                <div className="libro-pillar-chip" style={{ justifyContent: "center" }}>
                  <span className="chip-num">04</span>
                  <span>Crear Abundancia</span>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Vidriera de Librerías y Plataformas Internacionales */}
        <div className="libro-stores-box" id="comprar-libro" style={{ marginBottom: "3.5rem" }}>
          <div className="libro-stores-header">
            <span className="libro-stores-tag">DISPONIBILIDAD INTERNACIONAL • E-BOOKS DIGITALES (EPUB) Y PAPEL</span>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.65rem, 3.2vw, 2.3rem)",
                fontWeight: 900,
                color: "#0F172A",
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                margin: "0.35rem 0 0.65rem 0",
              }}
            >
              ¿DÓNDE COMPRAR?
            </h2>
            <h3>¿Dónde adquirir tu E-book Digital (formato ePub) o ejemplar de «Primero Ámate»?</h3>
            <p>
              Acá podés comprar y descargar el <strong>libro digital (E-book en formato ePub</strong> para leer en celular, tablet, computadora o eReader) desde Argentina, España y toda Latinoamérica, o pedir tu ejemplar en papel:
            </p>
          </div>

          <div className="libro-stores-grid" style={{ marginBottom: 0 }}>
            {bookstores.map((store, idx) => (
              <a
                key={idx}
                href={store.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`libro-store-card ${store.primary ? "libro-store-primary" : ""}`}
              >
                <div className="store-card-top">
                  <span className="store-country">{store.country}</span>
                  {store.primary && <span className="store-badge-destacado">Destacado</span>}
                </div>
                <h4 className="store-name">{store.name}</h4>
                <p className="store-format">{store.format}</p>
                <span className="store-cta">
                  {store.cta} →
                </span>
              </a>
            ))}
          </div>

          <div className="cta-libro-firmado-box" id="libro-firmado" style={{ marginTop: "2.2rem" }}>
            <div className="cta-libro-visual-center">
              <img
                src="/libro_primero_amate_transparent.png"
                alt="Libro Primero Ámate - Edición Especial Firmada"
                className="cta-libro-img"
                style={{ maxWidth: "270px", background: "transparent" }}
              />
            </div>

            <div className="cta-libro-content">
              <span
                className="section-tag"
                style={{ color: "#ECC369", letterSpacing: "2px", display: "inline-block", marginBottom: "0.8rem" }}
              >
                EDICIÓN EXCLUSIVA • FIRMA Y DEDICATORIA
              </span>

              <h2 className="cta-libro-title">
                ¿Querés tu libro firmado y dedicado por mí?
              </h2>

              <p className="cta-libro-desc">
                Adquirí tu ejemplar físico de <strong>«Primero Ámate»</strong> con dedicatoria exclusiva y autógrafo personalizado para vos o para regalar. Envíos directos a todo el país y atención personalizada.
              </p>

              <div style={{ display: "flex", justifyContent: "center", width: "100%" }}>
                <a
                  href="https://wa.me/543794322272?text=Hola%20Romi!%20Quiero%20pedir%20mi%20ejemplar%20firmado%20y%20dedicado%20de%20tu%20libro%20Primero%20%C3%81mate"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold cta-libro-btn"
                >
                  <span>Pedir Mi Libro Firmado por WhatsApp</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Galería de Presentaciones Oficiales en Ferias del Libro */}
        <div className="libro-events-showcase" style={{ marginBottom: 0 }}>
          <div className="libro-events-header">
            <span className="libro-stores-tag">RECORRIDO LITERARIO Y CULTURAL • 2025 / 2026</span>
            <h3>Presentaciones en Escenario y Firma de Ejemplares</h3>
            <p>
              «Primero Ámate» recorriendo los escenarios culturales más importantes junto a lectores e instituciones literarias:
            </p>
          </div>

          <div className="libro-events-grid">
            {/* Foto 1: Escenario Principal Feria del Libro Goya */}
            <div className="libro-event-card">
              <div className="libro-event-img-wrap">
                <img
                  src="/feria_libro_goya_2025.jpg"
                  alt="Romina Lorena Montiel presentando Primero Ámate en el Escenario Principal de la 7.° Feria del Libro de Goya 2025"
                  className="libro-event-img"
                />
                <span className="libro-event-badge">Escenario Principal • Goya 2025</span>
              </div>
              <div className="libro-event-body">
                <h4>7.° Feria del Libro de Goya</h4>
                <p>
                  Presentación oficial del libro <strong>«Primero Ámate»</strong> en el escenario principal de Goya, compartiendo herramientas de neurociencia, psicología y autoliderazgo emocional.
                </p>
              </div>
            </div>

            {/* Foto 2: Firma de Ejemplares junto a SADE Corrientes */}
            <div className="libro-event-card">
              <div className="libro-event-img-wrap">
                <img
                  src="/feria_libro_corrientes_sade_2025.jpg"
                  alt="Romina Lorena Montiel en la firma de ejemplares de Primero Ámate junto a SADE Corrientes en la Feria del Libro de Corrientes Capital"
                  className="libro-event-img"
                />
                <span className="libro-event-badge">Firma junto a SADE • Corrientes Capital 2025</span>
              </div>
              <div className="libro-event-body">
                <h4>Feria del Libro de Corrientes Capital • SADE Corrientes</h4>
                <p>
                  Encuentro con lectores y firma de ejemplares de <strong>«Primero Ámate»</strong> junto a la <strong>Sociedad Argentina de Escritores (SADE Filial Corrientes)</strong>.
                </p>
              </div>
            </div>
          </div>

          {/* Botón Directo a Historias Destacadas de la Feria del Libro en Instagram */}
          <div className="libro-ig-highlights-bar">
            <div className="libro-ig-highlights-info">
              <span className="libro-ig-icon"></span>
              <div>
                <strong>Reviví las presentaciones en vivo en la Feria del Libro</strong>
                <p>Mirá todos los videos, entrevistas y firmas de ejemplares en mis Historias Destacadas de Instagram (@rominalorenamontiel).</p>
              </div>
            </div>
            <a
              href="https://www.instagram.com/stories/highlights/18059316080266921/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold libro-ig-btn"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              <span>Ver Historias Destacadas (Feria del Libro)</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
