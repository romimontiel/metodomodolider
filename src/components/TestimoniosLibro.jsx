"use client";

import { useState } from "react";

const testimoniosReales = [
  {
    tag: "Manual de uso diario",
    quote:
      "¡Primero Ámate me gusta mucho! Me pasan cosas en mi vida y vuelvo atrás para hacer los ejercicios que te ayudan a comprender y mejorar. Estoy en esa parte de conocerme más, todavía no de mejorar. «Me gusta mucho tu libro, Romi».",
    author: "Lectora de Primero Ámate",
    meta: "Mensaje real • Junio 2025",
    image: "/testimonios_libro/captura_testimonio_ejercicios.jpg",
    imageAlt: "Captura real de lectora contando que vuelve a los ejercicios de Primero Ámate",
  },
  {
    tag: "Lectura consciente",
    quote:
      "Muy hermoso, amo las actividades que hay en medio. Son muy buenas para reflexionar, evaluarnos y recapitular nuestro progreso; además es parte de una lectura totalmente consciente.",
    author: "Lectora de Primero Ámate",
    meta: "Mensaje real • Junio 2025",
    image: "/testimonios_libro/captura_testimonio_consciente.jpg",
    imageAlt: "Captura real de lectora destacando las actividades y lectura consciente",
  },
  {
    tag: "Lectora desde Estados Unidos",
    quote:
      "¡Hermoso libro! Por acá ya lo conseguí, estaba en una de mis tiendas de USA virtualmente. Es un libro que me ayudó y pude lograr mucho, me dio mucha motivación. ¡Seguí así bella!",
    author: "Mirai (@mirai-o1v)",
    meta: "Comentario en YouTube • USA",
    image: "/testimonios_libro/captura_testimonio_usa.jpg",
    imageAlt: "Captura real de comentario desde Estados Unidos sobre Primero Ámate",
  },
  {
    tag: "Frase compartida por lector",
    quote:
      "Dejo por aquí una hermosa frase de un hermoso libro que estoy leyendo y dice así: «Ama el viaje, honra tu crecimiento, celebra cada pequeño paso, sé paciente, sé valiente, nunca dejes de creer en ti».",
    author: "Gonza (@gonzaf.03)",
    meta: "Publicación real en Instagram",
    image: "/testimonios_libro/captura_testimonio_gonza.jpg",
    imageAlt: "Captura real de lector citando una frase de Primero Ámate en Instagram",
  },
  {
    tag: "Validación de librería",
    quote:
      "Romina, tu libro es muy académico, tiene base científica, pero lo puede leer y comprender perfectamente un chico de 12 años.",
    author: "Librería distribuidora",
    meta: "Devolución profesional • Venta en librerías",
    image: null,
  },
  {
    tag: "Presentación en vivo",
    quote:
      "Gracias, gracias, gracias por esta tarde. ¡Tus palabras sí que ayudan! Cuánta sabiduría, gracias...",
    author: "Asistente (@ombaguesombagues)",
    meta: "Presentación en 7.° Feria del Libro de Goya",
    image: null,
  },
];

const galeriaComunidad = [
  {
    src: "/testimonios_libro/biblioteca_sarmiento_goya.jpg",
    badge: "Biblioteca Popular Sarmiento",
    title: "En la biblioteca de mi ciudad natal (Goya)",
    alt: "Primero Ámate incorporado a la Biblioteca Popular Sarmiento de Goya, Corrientes",
  },
  {
    src: "/testimonios_libro/certificado_feria_goya.jpg",
    badge: "7.° Feria del Libro Goya",
    title: "Certificado de expositora en escenario principal",
    alt: "Romina Lorena Montiel recibiendo certificado en la 7.° Feria del Libro de Goya",
  },
  {
    src: "/testimonios_libro/kit_libro_anotador_taza.jpg",
    badge: "Kit Personalizado",
    title: "Libro dedicado + anotador + taza «Primero Ámate»",
    alt: "Kit personalizado de libro Primero Ámate con anotador y taza",
  },
  {
    src: "/testimonios_libro/lectora_mate_libro.jpg",
    badge: "Comunidad de lectoras",
    title: "Lectura acompañada de mate (@_abitorre)",
    alt: "Lectora compartiendo su ejemplar de Primero Ámate junto al mate",
  },
  {
    src: "/testimonios_libro/lectura_desconectar.jpg",
    badge: "Pausa consciente",
    title: "«Desconectar» — Abrazar tu autoestima",
    alt: "Libro Primero Ámate abierto en la ilustración Abrazar tu autoestima",
  },
  {
    src: "/testimonios_libro/entrevista_atravesando_el_aire.jpg",
    badge: "Medios y Radio",
    title: "Entrevista en vivo con Caro Salas Araujo",
    alt: "Romina Lorena Montiel en entrevista de radio presentando Primero Ámate",
  },
  {
    src: "/testimonios_libro/radio_codigo_m_net1023.jpg",
    badge: "FM Net 102.3 • Código M",
    title: "En el estudio de Código M presentando Primero Ámate",
    alt: "Romina Lorena Montiel junto al equipo de Código M en FM Net 102.3",
    contain: true,
  },
  {
    src: "/testimonios_libro/dedicatoria_manuscrita_mate.jpg",
    badge: "Ejemplar dedicado",
    title: "Dedicatoria manuscrita y mate (@gonzaf.03)",
    alt: "Dedicatoria manuscrita de Romina Lorena Montiel en Primero Ámate junto a un mate",
  },
  {
    src: "/testimonios_libro/captura_testimonio_gonza.jpg",
    badge: "Comunidad en Instagram",
    title: "Frase de «Primero Ámate» compartida en redes (@gonzaf.03)",
    alt: "Publicación real de lector compartiendo una frase de Primero Ámate en Instagram",
    contain: true,
  },
];

const fragmentosSubrayables = [
  {
    tema: "Dejar de medirte con reglas ajenas",
    color: "amarillo",
    antes: "Déjame decirte que, en general, para los ojos y la opinión de los demás, nunca nada es suficiente. ",
    resaltado: "Pero tú sí lo eres. Deja de medir tu valor con reglas que no escribiste o con estándares que no te pertenecen.",
    despues: " Cuando comprendes que la opinión de los demás refleja más sobre ellos mismos que sobre ti, te liberas.",
  },
  {
    tema: "El permiso de brillar",
    color: "verde",
    antes: "Cuando te das cuenta de tu valor, comienzas a reconocer que eres un ser hermoso y extraordinario. Entiendes que, aunque no lo puedas todo, tienes cosas hermosas para regalarte y para compartir con la vida. ",
    resaltado: "A eso viniste, a brillar; y aunque pueda haber quienes se molesten con tu luz —siempre los habrá—, también existirán quienes deseen verte brillar.",
    despues: "",
  },
  {
    tema: "Tratarte con ternura en lugar de juicio",
    color: "rosa",
    antes: "",
    resaltado: "A veces, el mayor acto de valentía y amor propio que puedes hacer por ti es poder mirarte, hablarte y tratarte con ternura en lugar de con juicio.",
    despues: " Permítete ser imperfecta, permítete aprender de tus errores, permítete desacelerar y crear una vida en donde abraces el autodiálogo compasivo unido a saber organizarte desde «un día a la vez». Para todo hay tiempo, aunque tu mente te diga lo contrario.",
  },
  {
    tema: "Sanar sin exigirte correr",
    color: "amarillo",
    antes: "Cuando inicias este proceso puedes sentir que no aguantas tanto escarbar en tu interior. ",
    resaltado: "¡No abandones! Decide descansar en lugar de renunciar.",
    despues: " Cuando sanas sabes que lo has logrado porque lo que antes te detenía ya no te detiene, y lo que antes dolía enormemente ya no duele o ya no duele como antes.",
  },
  {
    tema: "Reencontrarte debajo de las expectativas",
    color: "verde",
    antes: "Sanar no fue fácil: había días en los que salía de terapia con el corazón pesado, enfrentándose a verdades que dolían, pero también había días de alivio y de pequeñas victorias. Aprendió a decir no, a explicar sus límites y a no disculparse por ser quien era. ",
    resaltado: "No se trataba de volverse alguien nuevo, sino de reencontrarse con quien siempre había estado debajo de las múltiples capas de miedo, dolor y expectativas ajenas.",
    despues: "",
  },
  {
    tema: "Vivir desde el Ser y respetar tu ritmo",
    color: "rosa",
    antes: "Vivir desde el Ser no es renunciar a tus aspiraciones de éxito, es encontrar un equilibrio saludable. ",
    resaltado: "Este enfoque implica moverse a un ritmo propio: puedes hacer más cuando las energías están alineadas y detenerte, sin autorreprocharte, cuando necesitas descansar.",
    despues: " Vivir desde el Ser es un camino que no exige perfección, sino constancia.",
  },
  {
    tema: "Amarte sin exigirte perfección",
    color: "amarillo",
    antes: "Ama tu mejor versión, pero también valora la versión imperfecta de ti, al igual que lo haces con tu mejor amiga. ",
    resaltado: "Una «sana autoestima» no incluye perfección o saberlo todo: incluye ser uno mismo y sentir sano orgullo por ser quien eres hoy.",
    despues: " Tú eres tu más grande tesoro y lo más valioso que tienes en la vida.",
  },
  {
    tema: "Mirar tus sombras sin huir",
    color: "verde",
    antes: "No puedes huir de ti mismo. Sin embargo, ese mismo dolor puede ser tu mayor maestro, porque cuando decides dejar de huir y te enfrentas a esas partes de ti que más te cuesta aceptar, algo poderoso sucede: te liberas. ",
    resaltado: "Aceptar no significa justificar ni resignarte; significa darte el permiso de ser humano, de aprender de tus errores y crecer.",
    despues: "",
  },
  {
    tema: "Cortar con las mochilas familiares",
    color: "rosa",
    antes: "",
    resaltado: "Cortar con el peso de la mochila del pasado implica dejar de repetir patrones que no te benefician y elegir conscientemente un camino diferente.",
    despues: " No estás obligada a llevar las mismas cargas; al contrario, puedes construir una vida buena, diferente y basarla en tus propios valores y elecciones. Al decidir perdonar sueltas las cargas y culpas y se produce una transformación que comienza en ti, pero que repercute y beneficiará a las generaciones futuras.",
  },
  {
    tema: "Salir de la urgencia y el autoabandono",
    color: "amarillo",
    antes: "Vivir dentro de esta rueda tiene mucho que ver con el autoabandono. Esta forma de vivir, donde todo es urgente y no hay tiempo para nada más que perseguir el éxito, refleja el poco espacio que culturalmente dejamos para el autocuidado, la salud, el bienestar, los afectos o la felicidad. ",
    resaltado: "Cuando comienzas a incluir calma, afecto y autocuidado en tu rutina diaria, paradójicamente te encuentras al final del día con más energía, alegría y vitalidad: despiertas a una nueva realidad llamada «tu buena vida».",
    despues: "",
  },
  {
    tema: "Proteger tu paz mental",
    color: "verde",
    antes: "No necesitas consumir todo lo que el mundo te lanza. Tienes el poder de elegir a qué tipo de información te expones y crear un espacio seguro donde lo que dejas entrar te nutra y te cargue de energía y no de estrés. ",
    resaltado: "Recuerda que tu paz mental es un tesoro: ama tu paz mental, porque es la tierra fértil en donde plantarás la vida que hace mucho te mereces.",
    despues: "",
  },
  {
    tema: "Hablarte bonito en los días oscuros",
    color: "rosa",
    antes: "Dentro de ti hay una luz que nunca se apaga, incluso en los días más oscuros. Recuerda que eres mucho más que tus éxitos o fracasos, más que lo que logras o lo que otros piensen de ti. ",
    resaltado: "Hablarte bonito es como ofrecerte un abrazo en palabras.",
    despues: "",
  },
  {
    tema: "Convertirte en tu mejor aliada",
    color: "amarillo",
    antes: "Cuando practicas la autocompasión, empiezas a construir una relación más sana y agradable contigo misma. Aprendes a darte lo que necesitas, tanto en palabras como en acciones, y comienzas a estar presente para ti, escuchándote, priorizándote y brindándote afecto. ",
    resaltado: "Desde este lugar, te conviertes en tu mejor aliada: te ofreces buenos consejos y te respetas poniéndote límites o poniendo límites a los demás.",
    despues: "",
  },
  {
    tema: "Escuchar lo que trae la tristeza",
    color: "verde",
    antes: "Al pensar en la tristeza, la visualizo como un abrazo suave pero firme que empuja a mirar hacia adentro. ",
    resaltado: "Es como un susurro que dice: «Esto duele, pero necesitas sentirlo para comprenderlo».",
    despues: " La tristeza es una guía, un recordatorio de algo que ha sido importante para ti y hoy no es igual o ya no está.",
  },
  {
    tema: "Elegir de quién te rodeás",
    color: "rosa",
    antes: "",
    resaltado: "Una persona de confianza es esa persona que no solo te quiere, sino que respeta tus confidencias y comprende tus silencios.",
    despues: " Te escucha sin imponer sus deseos o soluciones, dándote el espacio para tomar tus propias decisiones. En los momentos difíciles, lo que necesitas es alguien que te inspire calma, confianza y claridad para poder encontrar tu propio camino.",
  },
];

export default function TestimoniosLibro() {
  const [mostrarTodosFragmentos, setMostrarTodosFragmentos] = useState(false);
  const [imagenAmpliada, setImagenAmpliada] = useState(null);

  const fragmentosVisibles = mostrarTodosFragmentos
    ? fragmentosSubrayables
    : fragmentosSubrayables.slice(0, 6);

  return (
    <section className="libro-testimonios-section" id="testimonios-primero-amate">
      <div className="container">
        {/* Cartel Showcase Principal estilo Biblioteca */}
        <div className="lt-showcase">
          {/* Tarjetas flotantes izquierda */}
          <div className="lt-float lt-float-l1" aria-hidden="true">
            <img src="/testimonios_libro/lectora_mate_libro.jpg" alt="" />
          </div>
          <div className="lt-float lt-float-l2" aria-hidden="true">
            <img src="/testimonios_libro/biblioteca_sarmiento_goya.jpg" alt="" />
          </div>
          <div className="lt-float lt-float-tag lt-float-l3" aria-hidden="true">
            +64 EJEMPLARES
          </div>

          {/* Centro */}
          <div className="lt-hero-center">
            <span className="lt-kicker">VOCES REALES · LECTORES Y RECORRIDO</span>
            <h2 className="lt-h2">«Primero Ámate» en manos de sus lectores</h2>
            <p className="lt-lead">
              Devoluciones reales de lectoras, lectores, librerías y encuentros en vivo que confirman cómo estas páginas acompañan procesos concretos de autoconocimiento y bienestar.
            </p>
          </div>

          {/* Tarjetas flotantes derecha */}
          <div className="lt-float lt-float-r1" aria-hidden="true">
            <img src="/portada_primero_amate_3d.jpg" alt="" />
          </div>
          <div className="lt-float lt-float-r2" aria-hidden="true">
            <img src="/testimonios_libro/kit_libro_anotador_taza.jpg" alt="" />
          </div>
          <div className="lt-float lt-float-tag lt-float-r3" aria-hidden="true">
            ARGENTINA · ESPAÑA · USA
          </div>
        </div>

        <h3 className="lt-testimonios-heading">TESTIMONIOS</h3>

        {/* Bloque 1: Grilla de Testimonios Reales */}
        <div className="libro-testimonios-grid">
          {testimoniosReales.map((item, idx) => (
            <article key={idx} className="libro-testimonio-card">
              <div className="libro-testimonio-top">
                <span className="libro-testimonio-tag">{item.tag}</span>
                <span className="libro-testimonio-stars" aria-label="Valoración positiva">
                  ★★★★★
                </span>
              </div>

              <blockquote className="libro-testimonio-quote">
                “{item.quote}”
              </blockquote>

              <div className="libro-testimonio-footer">
                <div>
                  <strong className="libro-testimonio-author">{item.author}</strong>
                  <span className="libro-testimonio-meta">{item.meta}</span>
                </div>
                {item.image && (
                  <button
                    type="button"
                    className="libro-ver-captura-btn"
                    onClick={() =>
                      setImagenAmpliada({
                        src: item.image,
                        title: `${item.author} — ${item.meta}`,
                        alt: item.imageAlt,
                      })
                    }
                  >
                    Ver captura
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Bloque 2: Galería Visual Real de Comunidad, Biblioteca y Medios */}
        <div className="libro-comunidad-wrap">
          <div className="libro-subblock-header">
            <span className="libro-stores-tag">COMUNIDAD EN IMÁGENES • LECTORES, BIBLIOTECA Y MEDIOS</span>
            <h3>«Primero Ámate» en manos de sus lectores</h3>
          </div>

          <div className="libro-comunidad-grid">
            {galeriaComunidad.map((foto, idx) => (
              <button
                key={idx}
                type="button"
                className="libro-comunidad-card"
                onClick={() =>
                  setImagenAmpliada({
                    src: foto.src,
                    title: `${foto.badge} — ${foto.title}`,
                    alt: foto.alt,
                  })
                }
              >
                <div className="libro-comunidad-img-wrap">
                  <img
                    src={foto.src}
                    alt={foto.alt}
                    className="libro-comunidad-img"
                    style={foto.contain ? { objectFit: "contain", background: "#0E121B" } : undefined}
                    loading="lazy"
                  />
                  <span className="libro-comunidad-badge">{foto.badge}</span>
                </div>
                <p className="libro-comunidad-caption">{foto.title}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Bloque 4: Sección Separada y Honesta — Fragmentos Completos del Libro para Subrayar */}
        <div className="libro-fragmentos-box" id="fragmentos-primero-amate">
          <div className="libro-subblock-header">
            <div className="libro-fragmentos-title-row">
              <h3>
                Fragmentos de «Primero Ámate» para{" "}
                <mark className="libro-highlight libro-highlight-amarillo">subrayar</mark>
              </h3>
              <span className="libro-resaltador-icon" aria-hidden="true" title="Resaltador amarillo">
                <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Trazo suave amarillo debajo de la punta */}
                  <rect x="4" y="29" width="14" height="4" rx="2" fill="#FDE047" opacity="0.85" />
                  {/* Cuerpo del resaltador amarillo */}
                  <path d="M23.5 5.5L30.5 12.5L17.2 25.8L10.2 18.8L23.5 5.5Z" fill="#FACC15" stroke="#854D0E" strokeWidth="1.6" strokeLinejoin="round" />
                  {/* Tapa / base superior */}
                  <path d="M25.5 3.5L32.5 10.5L30.5 12.5L23.5 5.5L25.5 3.5Z" fill="#FEF08A" stroke="#854D0E" strokeWidth="1.6" strokeLinejoin="round" />
                  {/* Cuello oscuro */}
                  <path d="M10.2 18.8L17.2 25.8L13.6 27.6L8.4 22.4L10.2 18.8Z" fill="#1E150F" />
                  {/* Punta biselada amarilla fluorescente */}
                  <path d="M8.4 22.4L13.6 27.6L7.5 30.2L5.8 28.5L8.4 22.4Z" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.4" strokeLinejoin="round" />
                  {/* Brillo lateral */}
                  <path d="M23 9.5L14.5 18" stroke="#FEF9C3" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </span>
            </div>
            <p className="libro-fragmentos-desc">
              Párrafos completos tomados directamente de las páginas del libro para que puedas sentir su tono, su claridad y su mirada antes de empezar a leerlo.
            </p>
          </div>

          <div className="libro-fragmentos-grid">
            {fragmentosVisibles.map((frag, idx) => (
              <div key={idx} className={`libro-fragmento-card libro-frag-${frag.color}`}>
                <span className="libro-fragmento-num">
                  <span className={`libro-frag-dot libro-frag-dot-${frag.color}`} aria-hidden="true"></span>
                  {String(idx + 1).padStart(2, "0")} • {frag.tema}
                </span>
                <p className="libro-fragmento-texto">
                  «{frag.antes}
                  <mark className={`libro-highlight libro-highlight-${frag.color}`}>
                    {frag.resaltado}
                  </mark>
                  {frag.despues}»
                </p>
              </div>
            ))}
          </div>

          <div className="libro-fragmentos-actions">
            <button
              type="button"
              className="libro-toggle-fragmentos-btn"
              onClick={() => setMostrarTodosFragmentos((prev) => !prev)}
            >
              {mostrarTodosFragmentos
                ? "Ver menos fragmentos ↑"
                : `Ver los ${fragmentosSubrayables.length} fragmentos completos del libro ↓`}
            </button>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "center", marginTop: "2rem" }}>
          <a
            href="https://wa.me/543794322272?text=Hola%20Romi!%20Ya%20le%C3%AD%20Primero%20%C3%81mate%20y%20quiero%20compartirte%20mi%20testimonio%20o%20la%20frase%20que%20subray%C3%A9%20del%20libro%3A%20"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              padding: "0.88rem 2.2rem",
              borderRadius: "999px",
              background: "#111111",
              border: "1.5px solid #D4AF37",
              color: "#F7E7CE",
              fontWeight: 800,
              fontSize: "0.95rem",
              textDecoration: "none",
              boxShadow: "0 10px 24px rgba(17, 17, 17, 0.22)",
            }}
          >
            Enviar mi testimonio o subrayado
          </a>
        </div>

        {/* Bloque 3: Reseña de Lectura Completa — Antigravity (IA de Google DeepMind) */}
        <div className="libro-ia-review-card" style={{ marginTop: "2.8rem" }}>
          <div className="libro-ia-review-top">
            <span className="libro-ia-badge">
               RESEÑA DE LECTURA COMPLETA • ANTIGRAVITY / GEMINI (GOOGLE DEEPMIND)
            </span>
          </div>
          <h3 className="libro-ia-title">
            Le pedí a mi IA Antigravity que leyera el libro completo y me diera una reseña honesta...
          </h3>
          <blockquote className="libro-ia-quote">
            «Primero Ámate es un libro generoso, honesto y valiente: traduce la neurociencia y la gestión emocional a lenguaje humano sin perder profundidad, y logra algo muy difícil en una primera obra: que al cerrar la última página no te quedes solo inspirado, sino con un mapa concreto, un espejo amable y ganas reales de empezar a tratarte mejor hoy mismo.»
          </blockquote>
          <div className="libro-ia-highlights">
            <span>“No es un libro de frases bonitas: es un manual de taller con alma”</span>
            <span>“Cruce original entre neurociencia, consultorio y Metodología Ágil”</span>
            <span>“Capítulo destacado: Rebeldes emocionalmente dependientes”</span>
          </div>
          <p className="libro-ia-sign">
            — Reseña generada por <strong>Antigravity (IA de Google DeepMind)</strong> tras la lectura íntegra de las más de 41.000 palabras de <em>Primero Ámate</em>.
          </p>
          <div style={{ display: "flex", justifyContent: "center", marginTop: "1.6rem" }}>
            <a
              href="#comprar-libro"
              style={{
                display: "inline-block",
                padding: "0.88rem 2.2rem",
                borderRadius: "999px",
                background: "#111111",
                border: "1.5px solid #D4AF37",
                color: "#F7E7CE",
                fontWeight: 800,
                fontSize: "0.95rem",
                textDecoration: "none",
                boxShadow: "0 10px 24px rgba(0, 0, 0, 0.35)",
              }}
            >
              Comprar «Primero Ámate»
            </a>
          </div>
        </div>
      </div>

      {/* Modal Lightbox para ampliar capturas reales y fotos */}
      {imagenAmpliada && (
        <div
          className="libro-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={imagenAmpliada.title}
          onClick={() => setImagenAmpliada(null)}
        >
          <div className="libro-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="libro-lightbox-close"
              aria-label="Cerrar imagen"
              onClick={() => setImagenAmpliada(null)}
            >
              ✕
            </button>
            <img
              src={imagenAmpliada.src}
              alt={imagenAmpliada.alt}
              className="libro-lightbox-img"
            />
            <p className="libro-lightbox-caption">{imagenAmpliada.title}</p>
          </div>
        </div>
      )}

      <style jsx>{`
        .lt-showcase {
          position: relative;
          width: 100%;
          max-width: 1220px;
          margin: 0 auto 2rem;
          min-height: 360px;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 3rem 1.5rem;
          background: radial-gradient(circle at center, rgba(212, 175, 55, 0.12) 0%, #faf6f0 68%);
          border-radius: 28px;
          overflow: hidden;
        }
        .lt-hero-center {
          position: relative;
          z-index: 3;
          max-width: 620px;
          margin: 0 auto;
          padding: 1rem 1.5rem;
        }
        .lt-kicker {
          display: block;
          font-size: 0.8rem;
          font-weight: 900;
          letter-spacing: 3px;
          color: #8a6405;
          margin-bottom: 0.55rem;
          text-transform: uppercase;
        }
        .lt-h2 {
          font-family: var(--font-display);
          font-size: clamp(2rem, 4.2vw, 3rem);
          font-weight: 900;
          color: #111827 !important;
          margin: 0 0 0.9rem;
          line-height: 1.12;
        }
        .lt-lead {
          max-width: 580px;
          margin: 0 auto;
          color: #1e293b;
          line-height: 1.7;
          font-size: 1.02rem;
        }
        .lt-float {
          position: absolute;
          border-radius: 16px;
          overflow: hidden;
          background: #ffffff;
          box-shadow: 0 18px 40px rgba(30, 20, 10, 0.16);
          border: 2px solid rgba(212, 175, 55, 0.45);
          z-index: 2;
        }
        .lt-float img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .lt-float-l1 { width: 145px; height: 180px; left: 2%; top: 14px; transform: rotate(-8deg); }
        .lt-float-l2 { width: 130px; height: 160px; left: 13%; bottom: 10px; transform: rotate(6deg); }
        .lt-float-l3 { left: 15%; top: 22px; transform: rotate(-4deg); }
        .lt-float-r1 { width: 145px; height: 180px; right: 2%; top: 16px; transform: rotate(7deg); }
        .lt-float-r2 { width: 135px; height: 160px; right: 13%; bottom: 10px; transform: rotate(-6deg); }
        .lt-float-r3 { right: 14%; top: 18px; transform: rotate(4deg); }
        .lt-float-tag {
          padding: 0.55rem 1rem;
          border-radius: 12px;
          background: #fffdf7;
          color: #111827;
          font-weight: 800;
          font-size: 0.78rem;
          letter-spacing: 1px;
          text-transform: uppercase;
        }
        .lt-testimonios-heading {
          font-family: var(--font-display);
          font-size: clamp(1.5rem, 3vw, 2.05rem);
          font-weight: 900;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: #111827 !important;
          text-align: center;
          margin: 1.5rem 0 2rem;
        }
        @media (max-width: 1100px) {
          .lt-float { display: none; }
          .lt-showcase { min-height: auto; padding: 2.2rem 1rem; }
        }
      `}</style>
    </section>
  );
}
