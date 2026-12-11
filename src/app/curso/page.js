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
    a: "Sí. Al completar el recorrido recibís tu Certificado Oficial de Método Modo Líder®.",
  },
  {
    q: "¿Cómo me inscribo?",
    a: "La Cohorte 1 (2026) finalizó el 10 de diciembre de 2026. La próxima cohorte comienza el 15 de marzo de 2027. Anotate ahora en la lista de espera más abajo para recibir prioridad de cupo, horarios y valor antes de la apertura general.",
  },
];

export default function CursoPage() {
  const [faqAbierta, setFaqAbierta] = useState(0);
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [etapa, setEtapa] = useState("Quiero empezar desde cero");
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nombre.trim() || !email.trim()) return;
    setEnviado(true);
    const msg = `Hola Romina! Quiero anotarme en la LISTA DE ESPERA para la próxima cohorte del Curso «Emprender de Cero a Impacto y Ventas» (inicio 15 de marzo de 2027).\n\nNombre: ${nombre.trim()}\nEmail: ${email.trim()}\nWhatsApp: ${whatsapp.trim() || "No indicado"}\nEtapa actual: ${etapa}`;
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
        {/* Aviso Cohorte 1 Finalizada */}
        <section className="curso-cohorte-bar">
          <div className="curso-cohorte-inner">
            <span className="curso-cohorte-tag">COHORTE 1 · 2026 FINALIZADA EL 10 DE DICIEMBRE DE 2026</span>
            <Link href="/#testimonios-servicios" className="curso-cohorte-link">
              Ver testimonios del curso →
            </Link>
          </div>
        </section>

        {/* Hero Principal - Próxima Cohorte 15 de Marzo */}
        <section className="curso-hero">
          <div className="curso-hero-inner">
            <span className="curso-hero-kicker">COHORTE 2 · EDICIÓN 2027 · INICIA 15 DE MARZO · UNITE A LA LISTA DE ESPERA</span>
            <h1 className="curso-h1">Emprender de Cero a Impacto y Ventas</h1>
            <p className="curso-hero-lead">
              Construí tu negocio desde cero: que nazca de tu propósito, que te represente y que además genere ingresos que sostengan tu vida. No vamos a romantizar el emprender: tu negocio tiene que nutrir el alma, pero también tiene que pagar las cuentas.
            </p>

            <div className="curso-pills">
              <span>4 semanas</span>
              <span>8 clases en video</span>
              <span>4 coachings en vivo</span>
            </div>

            <div className="curso-hero-cta">
              <a href="#lista-de-espera" className="curso-btn-primary">
                Unite a la lista de espera
              </a>
              <p className="curso-hero-meta">
                Inicio: <strong>15 de marzo de 2027</strong> · Cupos limitados
              </p>
            </div>
          </div>
        </section>

        {/* En 4 semanas te llevás */}
        <section className="curso-section">
          <div className="curso-container">
            <h2 className="curso-h2">En 4 semanas te llevás</h2>
            <ul className="curso-benefits">
              <li>
                <span className="curso-dot" aria-hidden="true"></span>
                <div>
                  <strong>Tu propósito definido</strong>
                  <p>Puesto en palabras claras, para que todas tus decisiones tengan dirección.</p>
                </div>
              </li>
              <li>
                <span className="curso-dot" aria-hidden="true"></span>
                <div>
                  <strong>Tu nicho elegido</strong>
                  <p>Sabés a quién le hablás y por qué.</p>
                </div>
              </li>
              <li>
                <span className="curso-dot" aria-hidden="true"></span>
                <div>
                  <strong>Tu paquete de productos valiosos</strong>
                  <p>Armado y listo para ofrecer.</p>
                </div>
              </li>
              <li>
                <span className="curso-dot" aria-hidden="true"></span>
                <div>
                  <strong>Comunicación y ventas</strong>
                  <p>Cómo hablarle a tu nicho en el idioma que necesita para que te preste atención y después te compre.</p>
                </div>
              </li>
              <li>
                <span className="curso-dot" aria-hidden="true"></span>
                <div>
                  <strong>Mentalidad y autoliderazgo</strong>
                  <p>Soltás los patrones que te frenan y decidís con conciencia sobre tu dinero y tu crecimiento.</p>
                </div>
              </li>
            </ul>

            <p className="curso-es-para-vos">
              <strong>¿Es para vos?</strong> Sí, si querés empezar un negocio y no sabés por dónde, o si ya emprendés pero sentís que no vendés lo que podrías.
            </p>
          </div>
        </section>

        {/* Cuatro semanas, paso a paso */}
        <section className="curso-section curso-section-alt">
          <div className="curso-container">
            <h2 className="curso-h2">Cuatro semanas, paso a paso</h2>
            <div className="curso-timeline">
              {semanas.map((sem, idx) => (
                <div key={idx} className="curso-week-card">
                  <h3>{sem.num}: {sem.titulo}</h3>
                  <p>{sem.detalle}</p>
                  <div className="curso-week-tags">
                    <span className="tag-light">2 clases en video</span>
                    <span className="tag-dark">Coaching grupal en vivo</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Cómo funciona + Incluido sin cargo */}
        <section className="curso-section">
          <div className="curso-container">
            <h2 className="curso-h2">Cómo funciona</h2>
            <div className="curso-grid-2">
              <div className="curso-card">
                <h3>8 clases en video</h3>
                <p>
                  Dos por semana, pregrabadas. Las ves cuando quieras desde tu aula virtual, a tu ritmo. Cada clase trae su workbook interactivo e imprimible para llevarla a la acción en tu negocio.
                </p>
              </div>
              <div className="curso-card">
                <h3>4 coachings grupales en vivo</h3>
                <p>
                  Una hora por semana en vivo por Zoom. Es tu espacio para hacer preguntas sobre tu negocio. Son exclusivos para quienes participan y no se graban.
                </p>
              </div>
            </div>

            <h2 className="curso-h2" style={{ marginTop: "3rem" }}>Incluido sin cargo</h2>
            <div className="curso-grid-3">
              <div className="curso-card">
                <h3>Podcasts de mentalidad</h3>
                <p>Audios para reprogramar tu mente y superar bloqueos.</p>
              </div>
              <div className="curso-card">
                <h3>Profesionales invitadas</h3>
                <p>Masterclasses con otras miradas y herramientas.</p>
              </div>
              <div className="curso-card">
                <h3>Certificado oficial</h3>
                <p>De Método Modo Líder®, al completar el recorrido.</p>
              </div>
            </div>
          </div>
        </section>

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

        {/* Formulario Lista de Espera */}
        <section className="curso-section" id="lista-de-espera">
          <div className="curso-container">
            <div className="curso-waitlist-box">
              <span className="curso-waitlist-kicker">COHORTE 2 · EDICIÓN 2027 · INICIA 15 DE MARZO · UNITE A LA LISTA DE ESPERA</span>
              <h2 className="curso-waitlist-title">
                Son 4 semanas. Tu negocio puede empezar a tener forma desde ya.
              </h2>
              <p className="curso-waitlist-desc">
                Dejanos tus datos para sumarte a la lista de espera de la próxima edición (inicio 15 de marzo de 2027) y recibir prioridad de inscripción antes de la apertura general.
              </p>

              <form onSubmit={handleSubmit} className="curso-form">
                <div className="curso-form-row">
                  <label>
                    <span>Nombre y apellido *</span>
                    <input
                      type="text"
                      required
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
                      placeholder="Tu nombre completo"
                    />
                  </label>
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
                </div>

                <div className="curso-form-row">
                  <label>
                    <span>WhatsApp</span>
                    <input
                      type="tel"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="Ej: +54 9 ..."
                    />
                  </label>
                  <label>
                    <span>¿En qué etapa estás hoy?</span>
                    <select value={etapa} onChange={(e) => setEtapa(e.target.value)}>
                      <option value="Quiero empezar desde cero">Quiero empezar desde cero</option>
                      <option value="Ya emprendo y quiero ordenar mis ventas">Ya emprendo y quiero ordenar mis ventas</option>
                      <option value="Quiero potenciar mi marca personal">Quiero potenciar mi marca personal</option>
                    </select>
                  </label>
                </div>

                <button type="submit" className="curso-btn-primary curso-btn-submit">
                  Sumarme a la lista de espera
                </button>

                {enviado && (
                  <p className="curso-form-ok">
                    ¡Listo, {nombre}! Se abrió WhatsApp con tus datos precargados para confirmar tu lugar en la lista de espera del 15 de marzo de 2027.
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      <style jsx>{`
        .curso-main { background: #faf6f0; color: #0f172a; min-height: 100vh; }
        .curso-cohorte-bar { background: #111111; border-bottom: 1.5px solid #d4af37; padding: 0.8rem 1.25rem; }
        .curso-cohorte-inner { max-width: 1060px; margin: 0 auto; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 0.75rem 1.5rem; text-align: center; }
        .curso-cohorte-tag { font-size: 0.78rem; font-weight: 800; letter-spacing: 1.6px; color: #f7e7ce; }
        .curso-cohorte-bar :global(.curso-cohorte-link) { font-size: 0.84rem; font-weight: 800; color: #d4af37; text-decoration: none; }
        .curso-cohorte-bar :global(.curso-cohorte-link:hover) { text-decoration: underline; }

        .curso-hero { background: linear-gradient(135deg, #161a25 0%, #0e121b 100%); color: #ffffff; padding: clamp(3.2rem, 6vw, 5rem) 1.5rem; border-bottom: 3px solid #d4af37; }
        .curso-hero-inner { max-width: 900px; margin: 0 auto; }
        .curso-hero-kicker { display: inline-block; font-size: 0.78rem; font-weight: 800; letter-spacing: 2.5px; color: #f9d976; margin-bottom: 0.85rem; }
        .curso-h1 { font-family: var(--font-display); font-size: clamp(2.2rem, 5vw, 3.6rem); font-weight: 900; line-height: 1.1; margin: 0 0 1.2rem; color: #ffffff !important; }
        .curso-hero-lead { font-size: 1.08rem; line-height: 1.72; color: #e2e8f0; max-width: 720px; margin: 0 0 1.6rem; }
        .curso-pills { display: flex; flex-wrap: wrap; gap: 0.7rem; margin-bottom: 2rem; }
        .curso-pills span { padding: 0.45rem 1.05rem; border-radius: 999px; border: 1px solid rgba(212, 175, 55, 0.65); color: #f7e7ce; font-size: 0.86rem; font-weight: 700; }
        .curso-hero-cta { display: flex; flex-direction: column; align-items: flex-start; gap: 0.8rem; }
        .curso-btn-primary { display: inline-block; padding: 0.95rem 2.2rem; border-radius: 999px; background: #111111; border: 1.5px solid #d4af37; color: #f7e7ce; font-weight: 800; font-size: 0.98rem; text-decoration: none; cursor: pointer; box-shadow: 0 12px 26px rgba(0, 0, 0, 0.35); transition: transform 0.2s ease, background 0.2s ease; }
        .curso-btn-primary:hover { background: #1e2433; transform: translateY(-2px); }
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
      `}</style>
      <Footer />
    </>
  );
}
