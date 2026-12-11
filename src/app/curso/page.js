"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const semanas = [
  {
    num: "Semana 1",
    titulo: "Propósito y mentalidad",
    detalle: "Definís tu propósito con claridad y trabajás los patrones mentales que hoy te frenan para avanzar con dirección.",
  },
  {
    num: "Semana 2",
    titulo: "Tu nicho y tu cliente",
    detalle: "Identificás a quién le hablás, qué necesita exactamente y cómo diferenciarte con tu propuesta de valor.",
  },
  {
    num: "Semana 3",
    titulo: "Tu paquete de productos y el dinero",
    detalle: "Armás tu oferta de productos o servicios valiosos, ordenás tus precios y sanás tu relación con el dinero.",
  },
  {
    num: "Semana 4",
    titulo: "Comunicación y ventas",
    detalle: "Aprendés a comunicar tu valor en el idioma de tu cliente ideal para atraer atención y cerrar ventas con seguridad.",
  },
];

const testimoniosCurso = [
  {
    quote:
      "Realmente fue un cambio muy importante todo lo que fue tu taller y tu acompañamiento. Me abrió muchísimo la mente y me permitió desbloquear un montón de situaciones que cuando estamos ahí no las vemos.",
    author: "Marisol",
    meta: "Alumna • Emprender de Cero a Impacto y Ventas",
  },
  {
    quote:
      "Pasé del caos mental y la improvisación a tener claridad de negocio, propuesta de valor y un plan de acción concreto para avanzar cada semana.",
    author: "Luján",
    meta: "Alumna • Emprender de Cero a Impacto y Ventas",
  },
  {
    quote:
      "Con tu guía logré ordenar mis prioridades, fijarme metas reales y animarme a ofrecer mis servicios con seguridad y sin culpa.",
    author: "Natalia",
    meta: "Alumna • Emprender de Cero a Impacto y Ventas",
  },
];

const faqs = [
  {
    q: "¿Las clases quedan grabadas?",
    a: "Sí. Las 8 clases en video son pregrabadas y están disponibles en tu aula virtual para que las veas cuando quieras y a tu ritmo, cada una con su workbook interactivo e imprimible.",
  },
  {
    q: "¿Qué pasa si no puedo conectarme a un coaching?",
    a: "Los 4 coachings grupales en vivo son exclusivos para quienes participan y no se graban para cuidar la confidencialidad del grupo. Si un martes no podés sumarte, igual continuás con las clases grabadas y tus workbooks.",
  },
  {
    q: "¿Necesito tener un negocio?",
    a: "No es obligatorio. El programa es ideal tanto si querés empezar un negocio desde cero y no sabés por dónde arrancar, como si ya emprendés pero sentís que no vendés lo que podrías.",
  },
  {
    q: "¿Hay certificado?",
    a: "Sí. Al completar el recorrido recibís tu Certificado de participación de Método Modo Líder®.",
  },
  {
    q: "¿Cómo me inscribo?",
    a: "La Cohorte 1 (2026) finalizó el 10 de diciembre de 2026. La próxima cohorte se cursa del 12 de abril al 9 de mayo de 2027. Completá el formulario de reserva para asegurar tu lugar en la lista de espera y recibir prioridad antes de la apertura general.",
  },
];

export default function CursoPage() {
  const [mostrarInfo, setMostrarInfo] = useState(false);
  const [mostrarTestimonios, setMostrarTestimonios] = useState(false);
  const [faqAbierta, setFaqAbierta] = useState(0);
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [email, setEmail] = useState("");
  const [profesionMarca, setProfesionMarca] = useState("");
  const [tipoNegocio, setTipoNegocio] = useState("");
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nombre.trim() || !apellido.trim() || !email.trim()) return;
    setEnviado(true);
    const msg = `Hola Romina! Quiero RESERVAR MI LUGAR en el Primer cohorte 2027 (del 12 de abril al 9 de mayo) del Curso «Emprender de Cero a Impacto y Ventas».\n\nNombre: ${nombre.trim()}\nApellido: ${apellido.trim()}\nEmail: ${email.trim()}\nProfesión / Actividad o Marca: ${profesionMarca.trim() || "No indicado"}\nTipo de negocio: ${tipoNegocio.trim() || "No indicado"}`;
    window.open(
      `https://wa.me/543794322272?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <>
      <Navbar />
      <main className="curso-main">
        {/* Encabezado Principal Claro: Nombre -> Cohorte 2026 finalizado -> Próximamente 12 de abril 2027 */}
        <section className="curso-hero">
          <div className="curso-hero-inner">
            <h1 className="curso-h1" style={{ marginBottom: "1.2rem" }}>
              Emprender de Cero a Impacto y Ventas
            </h1>

            {/* Cohorte 2026 finalizado + botón testimonios */}
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.75rem 1.1rem", paddingBottom: "1.2rem", marginBottom: "1.2rem", borderBottom: "1px solid rgba(212, 175, 55, 0.3)" }}>
              <p style={{ margin: 0, fontSize: "0.98rem", color: "#E2E8F0" }}>
                <strong style={{ color: "#F7E7CE" }}>Cohorte 2026:</strong> finalizado el 10 de diciembre de 2026.
              </p>
              <a
                href="/curso/testimonios"
                className="curso-btn-primary"
                style={{ padding: "0.55rem 1.35rem", fontSize: "0.86rem" }}
              >
                Ver testimonios
              </a>
            </div>

            {/* Próximamente: nueva edición 2027 */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "0.65rem" }}>
              <span className="curso-hero-kicker" style={{ marginBottom: 0 }}>
                PRÓXIMAMENTE · NUEVA EDICIÓN 2027
              </span>
              <p style={{ margin: 0, fontSize: "1.05rem", lineHeight: 1.6, color: "#FFFFFF", maxWidth: "780px" }}>
                El <strong style={{ color: "#F9D976" }}>12 de abril</strong> comienza una nueva edición de Emprender de Cero a Impacto y Ventas.
              </p>
              <p style={{ margin: 0, fontSize: "1.02rem", lineHeight: 1.6, color: "#E2E8F0", maxWidth: "780px" }}>
                Del <strong style={{ color: "#F9D976" }}>12 de abril al 9 de mayo</strong> vas a poder vivir esta experiencia de aprendizaje y crecimiento.
              </p>
              <p style={{ margin: 0, fontSize: "1.02rem", lineHeight: 1.6, color: "#F7E7CE", fontWeight: 700, maxWidth: "780px" }}>
                Ya está abierta la lista de espera. ¡Reservá tu lugar!
              </p>
              <a href="#reservar-lugar" className="curso-btn-primary" style={{ marginTop: "0.35rem" }}>
                Reservá tu lugar
              </a>
            </div>
          </div>
        </section>

        {/* Presentación sobre fondo crema */}
        <section className="curso-section" style={{ paddingBottom: "1rem" }}>
          <div className="curso-container">
            <div className="curso-hero-lead" style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
              <p style={{ margin: 0, fontWeight: 800, fontSize: "1.18rem", color: "#0F172A" }}>
                Tu talento merece convertirse en un negocio que genere resultados.
              </p>
              <p style={{ margin: 0 }}>
                No alcanza con tener una buena idea, amar lo que hacés o tener un propósito. Necesitás saber qué ofrecer, a quién venderle y cómo posicionarte para crecer.
              </p>
              <p style={{ margin: 0 }}>
                <strong>Emprender de Cero a Impacto y Ventas</strong> es un entrenamiento estratégico para aprender a construir las bases de un negocio: desarrollar una propuesta de valor, comprender tu mercado, diseñar productos y servicios atractivos y aplicar estrategias para comunicar, vender y generar ingresos.
              </p>
              <p style={{ margin: 0 }}>
                Durante el proceso vas a desarrollar una mirada empresarial, fortalecer tu mentalidad y adquirir herramientas para gestionar tu negocio con mayor claridad, autonomía y dirección.
              </p>
              <p style={{ margin: 0, fontWeight: 700, color: "#0F172A" }}>
                Porque tu talento tiene valor. Y ese valor necesita convertirse en una propuesta que el mercado comprenda, elija y esté dispuesto a pagar.
              </p>
            </div>

            <div className="curso-pills">
              <span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8A6405" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
                4 coachings grupales en vivo
              </span>
              <span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8A6405" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                </svg>
                8 workbooks para pensar en tu negocio
              </span>
              <span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8A6405" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polygon points="23 7 16 12 23 17 23 7"></polygon>
                  <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
                </svg>
                8 horas de videos pregrabados para entenderlo todo
              </span>
              <span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8A6405" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                </svg>
                1 bonus a elección
              </span>
              <span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8A6405" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="9" y1="15" x2="15" y2="15"></line>
                </svg>
                Y además podés pedir tu Certificado de participación en este entrenamiento Método Modo Líder®
              </span>
            </div>

            <div className="curso-hero-summary">
              <p className="curso-hero-summary-title">¿Al final del curso qué te llevás?</p>
              <ul className="curso-hero-benefits">
                <li><span style={{ color: "#8A6405", fontWeight: 900, marginRight: "0.45rem" }}>✓</span><strong>Tu propósito definido</strong></li>
                <li><span style={{ color: "#8A6405", fontWeight: 900, marginRight: "0.45rem" }}>✓</span><strong>Tu nicho elegido</strong></li>
                <li><span style={{ color: "#8A6405", fontWeight: 900, marginRight: "0.45rem" }}>✓</span><strong>Tu paquete de productos valiosos</strong> armado y listo para ofrecer.</li>
                <li><span style={{ color: "#8A6405", fontWeight: 900, marginRight: "0.45rem" }}>✓</span><strong>Tu comunicación que conecta y vende</strong>, cómo hablarle a tu nicho en el idioma que necesita para que te preste atención y después te compre.</li>
                <li><span style={{ color: "#8A6405", fontWeight: 900, marginRight: "0.45rem" }}>✓</span><strong>Mentalidad y autoliderazgo:</strong> soltás los patrones que te frenan y decidís con conciencia sobre tu dinero y tu crecimiento.</li>
                <li><span style={{ color: "#8A6405", fontWeight: 900, marginRight: "0.45rem" }}>✓</span><strong>1 bonus a elección</strong> incluido con tu inscripción.</li>
              </ul>
              <p className="curso-hero-esparavos">
                <strong>¿Es para vos?</strong> Sí, si querés empezar un negocio y no sabés por dónde, o si ya emprendés pero sentís que no vendés o no vendés lo que podrías.
              </p>
            </div>

            <div className="curso-hero-incluido">
              <div className="curso-card">
                <h3>¿A quién va dirigido?</h3>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.35rem", fontSize: "0.9rem", color: "#334155" }}>
                  <li><span style={{ color: "#8A6405", fontWeight: 900, marginRight: "0.4rem" }}>✓</span>Emprendedores</li>
                  <li><span style={{ color: "#8A6405", fontWeight: 900, marginRight: "0.4rem" }}>✓</span>Empresarios que no logran crecer</li>
                  <li><span style={{ color: "#8A6405", fontWeight: 900, marginRight: "0.4rem" }}>✓</span>Profesionales que desean crear su Marca</li>
                  <li><span style={{ color: "#8A6405", fontWeight: 900, marginRight: "0.4rem" }}>✓</span>Negocios en general</li>
                </ul>
              </div>

              <div className="curso-close-merged" id="reservar-lugar">
                <div className="curso-close-top">
                  <div className="curso-close-copy">
                    <h2 className="curso-close-title">
                      ASEGURÁ TU LUGAR EN EL <span>PRIMER COHORTE 2027</span>
                    </h2>
                    <div className="curso-close-pill">
                      Del 12 de abril al 9 de mayo · Cupos limitados
                    </div>
                    <p className="curso-close-line">
                      <strong>BENEFICIO LISTA DE ESPERA:</strong> Acceso prioritario y valor preferencial antes del 15 de marzo
                    </p>
                    <p className="curso-close-line">
                      <strong>INCLUYE:</strong> 4 coachings grupales en vivo · 8 workbooks para pensar en tu negocio · 8 horas de videos pregrabados para entenderlo todo · 1 bonus a elección · Y además podés pedir tu Certificado de participación en este entrenamiento Método Modo Líder®
                    </p>
                  </div>
                  <div className="curso-close-icon" aria-hidden="true">
                    <svg width="116" height="116" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect x="18" y="28" width="76" height="68" rx="12" stroke="#F6D87A" strokeWidth="5" />
                      <line x1="18" y1="48" x2="94" y2="48" stroke="#F6D87A" strokeWidth="4.5" />
                      <line x1="38" y1="18" x2="38" y2="34" stroke="#F6D87A" strokeWidth="5" strokeLinecap="round" />
                      <line x1="74" y1="18" x2="74" y2="34" stroke="#F6D87A" strokeWidth="5" strokeLinecap="round" />
                      <circle cx="88" cy="84" r="19" fill="#18120C" stroke="#F6D87A" strokeWidth="4.5" />
                      <path d="M80 84.5L85.5 90L97 78.5" stroke="#F6D87A" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="curso-form curso-form-dark">
                  <div className="curso-form-row">
                    <label>
                      <span>Nombre *</span>
                      <input
                        type="text"
                        required
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        placeholder="Tu nombre"
                      />
                    </label>
                    <label>
                      <span>Apellido *</span>
                      <input
                        type="text"
                        required
                        value={apellido}
                        onChange={(e) => setApellido(e.target.value)}
                        placeholder="Tu apellido"
                      />
                    </label>
                  </div>

                  <div className="curso-form-row">
                    <label>
                      <span>Email *</span>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="tu@email.com"
                      />
                    </label>
                    <label>
                      <span>Profesión, actividad o marca</span>
                      <input
                        type="text"
                        value={profesionMarca}
                        onChange={(e) => setProfesionMarca(e.target.value)}
                        placeholder="Ej: Psicóloga, Coach, Estética, Marca personal..."
                      />
                    </label>
                  </div>

                  <label>
                    <span>Tipo de negocio</span>
                    <input
                      type="text"
                      value={tipoNegocio}
                      onChange={(e) => setTipoNegocio(e.target.value)}
                      placeholder="Ej: Servicios 1 a 1, tienda online, emprendimiento desde cero..."
                    />
                  </label>

                  <button type="submit" className="curso-btn-primary curso-btn-submit">
                    Reservar mi lugar ahora
                  </button>

                  {enviado && (
                    <p className="curso-form-ok">
                      ¡Listo, {nombre}! Se abrió WhatsApp con tus datos precargados para confirmar tu reserva en el Primer cohorte 2027 del 12 de abril al 9 de mayo.
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonios Cohorte 2026 desplegables SIN salir de la página */}
        {mostrarTestimonios && (
          <section className="curso-section curso-section-alt" id="testimonios-cohorte-2026">
            <div className="curso-container">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem", marginBottom: "1.4rem" }}>
                <h2 className="curso-h2" style={{ margin: 0 }}>Testimonios · Cohorte 2026</h2>
                <button
                  type="button"
                  className="curso-btn-secondary"
                  style={{ padding: "0.55rem 1.2rem", fontSize: "0.85rem" }}
                  onClick={() => setMostrarTestimonios(false)}
                >
                  Cerrar testimonios
                </button>
              </div>
              <div className="curso-grid-3">
                {testimoniosCurso.map((t, i) => (
                  <article key={i} className="curso-testimonio">
                    <p className="curso-testimonio-quote">“{t.quote}”</p>
                    <strong>{t.author}</strong>
                    <span>{t.meta}</span>
                  </article>
                ))}
              </div>
              <div style={{ textAlign: "center", marginTop: "1.8rem" }}>
                <a href="#reservar-lugar" className="curso-btn-primary">
                  Reservar mi lugar en el Primer cohorte 2027
                </a>
              </div>
            </div>
          </section>
        )}

        {/* Toda la descripción del curso detrás del botón Saber más */}
        {mostrarInfo && (
          <>
            {/* Bloque Método Modo Líder */}
        <section className="curso-metodo-band">
          <div className="curso-container" style={{ textAlign: "center" }}>
            <h2 className="curso-metodo-title">Método Modo Líder®</h2>
            <p className="curso-metodo-formula">
              Propósito + Dirección + Mentalidad + Estrategia = Impacto + Dinero
            </p>
            <p className="curso-metodo-desc">
              Este no es solo un curso para aprender a emprender. Es un entrenamiento para liderar el negocio que querés construir y convertirte en la mujer que necesitás ser para lograrlo. Liderar tu negocio también significa aprender a liderarte a vos misma.
            </p>
          </div>
        </section>

        {/* Voces reales */}
        <section className="curso-section">
          <div className="curso-container">
            <h2 className="curso-h2">Voces reales: alumnas del curso</h2>
            <div className="curso-grid-3">
              {testimoniosCurso.map((t, i) => (
                <article key={i} className="curso-testimonio">
                  <p className="curso-testimonio-quote">“{t.quote}”</p>
                  <strong>{t.author}</strong>
                  <span>{t.meta}</span>
                </article>
              ))}
            </div>
            <div style={{ textAlign: "center", marginTop: "1.6rem" }}>
              <Link href="/#testimonios-servicios" className="curso-link-secondary">
                Ver todos los testimonios →
              </Link>
            </div>
          </div>
        </section>

        {/* Preguntas frecuentes */}
        <section className="curso-section curso-section-alt">
          <div className="curso-container">
            <h2 className="curso-h2">Preguntas frecuentes</h2>
            <div className="curso-faqs">
              {faqs.map((item, idx) => {
                const open = faqAbierta === idx;
                return (
                  <div key={idx} className="curso-faq-item">
                    <button
                      type="button"
                      className="curso-faq-q"
                      aria-expanded={open}
                      onClick={() => setFaqAbierta(open ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      <span className="curso-faq-arrow">{open ? "−" : "+"}</span>
                    </button>
                    {open && <p className="curso-faq-a">{item.a}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
          </>
        )}
      </main>

      <style jsx>{`
        .curso-main { background: #faf6f0; color: #0f172a; min-height: 100vh; }
        .curso-cohorte-bar { background: #111111; border-bottom: 1.5px solid #d4af37; padding: 0.8rem 1.25rem; }
        .curso-cohorte-inner { max-width: 1060px; margin: 0 auto; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 0.75rem 1.5rem; text-align: center; }
        .curso-cohorte-tag { font-size: 0.78rem; font-weight: 800; letter-spacing: 1.6px; color: #f7e7ce; }
        .curso-cohorte-bar :global(.curso-cohorte-link) { font-size: 0.84rem; font-weight: 800; color: #d4af37; text-decoration: none; }
        .curso-cohorte-bar :global(.curso-cohorte-link:hover) { text-decoration: underline; }
        .curso-cohorte-link-btn { background: transparent; border: none; padding: 0; font-family: inherit; font-size: 0.84rem; font-weight: 800; color: #d4af37; cursor: pointer; }
        .curso-cohorte-link-btn:hover { text-decoration: underline; }

        .curso-hero { background: linear-gradient(135deg, #161a25 0%, #0e121b 100%); color: #ffffff; padding: clamp(2.4rem, 4.5vw, 3.6rem) 1.5rem; border-bottom: 3px solid #d4af37; }
        .curso-hero-inner { max-width: 960px; margin: 0 auto; }
        .curso-hero-kicker { display: inline-block; font-size: 0.78rem; font-weight: 800; letter-spacing: 2.5px; color: #f9d976; margin-bottom: 0.85rem; }
        .curso-h1 { font-family: var(--font-display); font-size: clamp(2.2rem, 5vw, 3.4rem); font-weight: 900; line-height: 1.1; margin: 0 0 1.2rem; color: #ffffff !important; }
        .curso-hero-lead { font-size: 1.06rem; line-height: 1.72; color: #1e293b; max-width: 780px; margin: 0 0 1.5rem; }
        .curso-pills { display: flex; flex-wrap: wrap; gap: 0.7rem; margin-bottom: 1.5rem; }
        .curso-pills span { display: inline-flex; align-items: center; gap: 0.45rem; padding: 0.5rem 1.05rem; border-radius: 999px; background: #ffffff; border: 1.5px solid #d4af37; color: #111827; font-size: 0.85rem; font-weight: 700; box-shadow: 0 4px 12px rgba(60, 40, 20, 0.08); }
        .curso-hero-summary { background: transparent; border: none; border-radius: 0; padding: 0; margin-bottom: 1.8rem; max-width: 780px; }
        .curso-hero-summary-title { font-size: 0.9rem; font-weight: 900; letter-spacing: 1px; text-transform: uppercase; color: #8a6405; margin: 0 0 0.65rem; }
        .curso-hero-benefits { list-style: none; padding: 0; margin: 0 0 0.85rem; display: flex; flex-direction: column; gap: 0.45rem; font-size: 0.92rem; line-height: 1.55; color: #334155; }
        .curso-hero-benefits li strong { color: #0f172a; }
        .curso-hero-esparavos { font-size: 0.9rem; line-height: 1.55; color: #1e293b; margin: 0; padding-top: 0.7rem; border-top: 1px solid #d8ccb8; }
        .curso-hero-cta { display: flex; flex-direction: column; align-items: flex-start; gap: 0.8rem; }
        .curso-btn-primary { display: inline-block; padding: 0.95rem 2.2rem; border-radius: 999px; background: #111111; border: 1.5px solid #d4af37; color: #f7e7ce; font-weight: 800; font-size: 0.98rem; text-decoration: none; cursor: pointer; font-family: inherit; box-shadow: 0 12px 26px rgba(0, 0, 0, 0.35); transition: transform 0.2s ease, background 0.2s ease; }
        .curso-btn-primary:hover { background: #1e2433; transform: translateY(-2px); }
        .curso-btn-secondary { display: inline-block; padding: 0.95rem 2rem; border-radius: 999px; background: #ffffff; border: 1.5px solid #d4af37; color: #111111; font-weight: 800; font-size: 0.96rem; cursor: pointer; font-family: inherit; transition: transform 0.2s ease, background 0.2s ease; }
        .curso-btn-secondary:hover { background: #faf6f0; transform: translateY(-2px); }
        .curso-hero-meta { font-size: 0.92rem; color: #cbd5e1; margin: 0; }
        .curso-hero-meta strong { color: #f9d976; }

        .curso-section { padding: clamp(2.8rem, 5vw, 4.2rem) 1.5rem; }
        .curso-section-alt { background: #f3ece0; border-top: 1px solid #e5d9c3; border-bottom: 1px solid #e5d9c3; }
        .curso-container { max-width: 960px; margin: 0 auto; }
        .curso-h2 { font-family: var(--font-display); font-size: clamp(1.65rem, 3.2vw, 2.3rem); font-weight: 900; color: #111827 !important; margin: 0 0 1.6rem; }

        .curso-benefits { list-style: none; padding: 0; margin: 0 0 1.8rem; display: flex; flex-direction: column; }
        .curso-benefits li { display: flex; align-items: flex-start; gap: 0.9rem; padding: 1rem 0; border-bottom: 1px solid #e5d9c3; }
        .curso-dot { width: 10px; height: 10px; border-radius: 50%; background: #d4af37; margin-top: 0.45rem; flex-shrink: 0; }
        .curso-benefits strong { display: block; font-size: 1.05rem; color: #111827; margin-bottom: 0.25rem; }
        .curso-benefits p { margin: 0; color: #475569; line-height: 1.6; }
        .curso-es-para-vos { font-size: 1.02rem; color: #1e293b; line-height: 1.65; margin: 0; }

        .curso-timeline { display: flex; flex-direction: column; gap: 1.1rem; }
        .curso-week-card { background: #ffffff; border: 1px solid #e5d9c3; border-left: 4px solid #d4af37; border-radius: 16px; padding: 1.35rem 1.5rem; }
        .curso-week-card h3 { font-family: var(--font-display); font-size: 1.2rem; color: #111827 !important; margin: 0 0 0.5rem; }
        .curso-week-card p { color: #475569; margin: 0 0 0.9rem; line-height: 1.6; }
        .curso-week-tags { display: flex; flex-wrap: wrap; gap: 0.55rem; }
        .tag-light { padding: 0.32rem 0.85rem; border-radius: 8px; background: #faf6f0; border: 1px solid #d4af37; font-size: 0.8rem; font-weight: 700; color: #111827; }
        .tag-dark { padding: 0.32rem 0.85rem; border-radius: 8px; background: #111111; color: #f7e7ce; font-size: 0.8rem; font-weight: 700; }

        .curso-grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.25rem; }
        .curso-grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.25rem; }
        .curso-card { background: #ffffff; border: 1px solid #e5d9c3; border-radius: 16px; padding: 1.4rem 1.5rem; }
        .curso-card h3 { font-family: var(--font-display); font-size: 1.18rem; color: #111827 !important; margin: 0 0 0.6rem; }
        .curso-card p { margin: 0; color: #475569; line-height: 1.65; }

        .curso-metodo-band { background: #111111; color: #ffffff; padding: clamp(2.8rem, 5vw, 4rem) 1.5rem; border-top: 2px solid #d4af37; border-bottom: 2px solid #d4af37; }
        .curso-metodo-title { font-family: var(--font-display); font-size: clamp(1.7rem, 3.2vw, 2.3rem); color: #f9d976 !important; margin: 0 0 0.8rem; }
        .curso-metodo-formula { font-size: 1.15rem; font-weight: 700; color: #ffffff; margin: 0 0 1rem; }
        .curso-metodo-desc { max-width: 720px; margin: 0 auto; color: #cbd5e1; line-height: 1.7; }

        .curso-testimonio { background: #ffffff; border: 1px solid #e5d9c3; border-top: 3px solid #d4af37; border-radius: 16px; padding: 1.4rem; display: flex; flex-direction: column; gap: 0.5rem; }
        .curso-testimonio-quote { margin: 0 0 0.5rem; color: #1e293b; line-height: 1.6; font-style: italic; flex: 1; }
        .curso-testimonio strong { color: #111827; font-size: 0.95rem; }
        .curso-testimonio span { color: #8a6405; font-size: 0.82rem; font-weight: 700; }
        .curso-container :global(.curso-link-secondary) { color: #8a6405; font-weight: 800; text-decoration: none; }
        .curso-container :global(.curso-link-secondary:hover) { text-decoration: underline; }

        .curso-faqs { display: flex; flex-direction: column; }
        .curso-faq-item { border-bottom: 1px solid #d8ccb8; }
        .curso-faq-q { width: 100%; background: transparent; border: none; padding: 1.1rem 0; display: flex; justify-content: space-between; align-items: center; text-align: left; font-family: inherit; font-size: 1.02rem; font-weight: 800; color: #111827; cursor: pointer; gap: 1rem; }
        .curso-faq-arrow { color: #8a6405; font-size: 1.3rem; flex-shrink: 0; }
        .curso-faq-a { margin: 0 0 1.1rem; color: #475569; line-height: 1.65; }

        .curso-waitlist-box { background: #ffffff; border: 1.5px solid #d4af37; border-top: 4px solid #d4af37; border-radius: 22px; padding: clamp(2rem, 4vw, 3rem); box-shadow: 0 18px 40px rgba(60, 40, 20, 0.08); }
        .curso-waitlist-kicker { display: block; font-size: 0.78rem; font-weight: 900; letter-spacing: 2px; color: #8a6405; margin-bottom: 0.6rem; text-align: center; }
        .curso-waitlist-title { font-family: var(--font-display); font-size: clamp(1.55rem, 3vw, 2.2rem); color: #111827 !important; text-align: center; margin: 0 0 0.8rem; line-height: 1.22; }
        .curso-waitlist-desc { text-align: center; max-width: 640px; margin: 0 auto 2rem; color: #475569; line-height: 1.65; }

        .curso-form { display: flex; flex-direction: column; gap: 1.1rem; }
        .curso-form-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1rem; }
        .curso-form label { display: flex; flex-direction: column; gap: 0.4rem; }
        .curso-form label span { font-size: 0.85rem; font-weight: 800; color: #111827; }
        .curso-form input, .curso-form select { padding: 0.82rem 1rem; border-radius: 12px; border: 1.5px solid #d8ccb8; background: #faf6f0; color: #111827; font-family: inherit; font-size: 0.95rem; }
        .curso-form input:focus, .curso-form select:focus { outline: none; border-color: #d4af37; background: #ffffff; }
        .curso-btn-submit { align-self: center; margin-top: 0.5rem; font-family: inherit; }
        .curso-form-ok { text-align: center; color: #065f46; background: #ecfdf5; border: 1px solid #10b981; border-radius: 12px; padding: 0.85rem 1rem; font-weight: 700; margin: 0.4rem 0 0; }

        .curso-close-merged {
          margin-top: 1.6rem;
          background: radial-gradient(circle at 82% 24%, rgba(212, 175, 55, 0.16) 0%, rgba(27, 20, 14, 0) 48%), linear-gradient(135deg, #211810 0%, #14110e 60%, #1d160f 100%);
          border: 1.5px solid #d4af37;
          border-radius: 22px;
          padding: clamp(1.8rem, 4vw, 2.6rem);
          box-shadow: 0 20px 44px rgba(15, 10, 6, 0.28);
        }
        .curso-close-top {
          display: grid;
          grid-template-columns: 1.45fr 0.65fr;
          align-items: center;
          gap: 1.6rem;
          padding-bottom: 1.8rem;
          margin-bottom: 1.8rem;
          border-bottom: 1px solid rgba(212, 175, 55, 0.3);
        }
        .curso-form-dark label span { color: #f7e7ce; }
        .curso-form-dark input { background: rgba(255, 255, 255, 0.08); border: 1.5px solid rgba(212, 175, 55, 0.45); color: #ffffff; }
        .curso-form-dark input::placeholder { color: #b8afa0; }
        .curso-form-dark input:focus { background: rgba(255, 255, 255, 0.13); border-color: #f6d87a; }
        .curso-close-title {
          font-family: var(--font-heading);
          font-size: clamp(1.45rem, 3vw, 2.05rem);
          font-weight: 900;
          line-height: 1.15;
          color: #f7e7ce !important;
          margin: 0 0 1rem;
          text-transform: uppercase;
        }
        .curso-close-title span {
          display: block;
          color: #e5be53;
        }
        .curso-close-pill {
          display: inline-block;
          padding: 0.48rem 1.15rem;
          border-radius: 999px;
          background: #f7e7ce;
          border: 1.5px solid #d4af37;
          color: #14110e;
          font-weight: 900;
          font-size: 0.94rem;
          margin-bottom: 1.1rem;
        }
        .curso-close-line {
          color: #e7dfd2;
          font-size: 0.95rem;
          line-height: 1.55;
          margin: 0 0 0.4rem;
        }
        .curso-close-line strong {
          color: #ffffff;
        }
        .curso-close-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          filter: drop-shadow(0 0 18px rgba(246, 216, 122, 0.42));
        }
        @media (max-width: 720px) {
          .curso-close-top {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .curso-close-icon {
            order: -1;
          }
        }
      `}</style>
      <Footer />
    </>
  );
}
