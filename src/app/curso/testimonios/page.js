"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const testimonios = [
  {
    quote:
      "Antes que termine el año me tomo unos minutos para agradecerte, Romi. Gracias a Modo Líder pude volver a conectar con el propósito de mi negocio y conectar con el propósito de mi vida, que soy yo. Antes del curso sabía que algo me frenaba para seguir avanzando; pude reconocer todo lo que había logrado, sin embargo algo estaba estacionado y no podía identificarlo. ¡Se me revolucionó todo! Volví a conectar con aquello que no estaba viendo o estaba negando hacer. Hoy, con el taller terminado, las ideas están más claras. Estoy más segura para tomar acción y, aunque el miedo sigue ahí, nos encontramos más fuertes que nunca para seguir expandiéndonos. Gracias por tu tiempo y dedicación.",
    author: "Melany (Lunática)",
    meta: "Alumna • Curso Emprender de Cero a Impacto y Ventas",
  },
  {
    quote:
      "Felicidades y muchas felicitaciones, Romi. Muy bueno lo que estás construyendo. Coincido con tu mirada: lo esencial está más allá de aprender técnicas. Primero el equilibrio interno, el autoconocimiento. ¡Felicidades!",
    author: "Verónica",
    meta: "Alumna • Curso Emprender de Cero a Impacto y Ventas",
  },
  {
    quote:
      "Felicidades y muchas felicitaciones, Romi. Muy bueno lo que estás construyendo. Coincido con tu mirada: lo esencial está más allá de aprender técnicas. Primero el equilibrio interno, el autoconocimiento. ¡Felicidades!",
    author: "Verónica",
    meta: "Alumna • Curso Emprender de Cero a Impacto y Ventas",
  },
  {
    quote:
      "Antes que termine el año me tomo unos minutos para agradecerte, Romi. Gracias a Modo Líder pude volver a conectar con el propósito de mi negocio y conectar con el propósito de mi vida, que soy yo. Antes del curso sabía que algo me frenaba para seguir avanzando; pude reconocer todo lo que había logrado, sin embargo algo estaba estacionado y no podía identificarlo. ¡Se me revolucionó todo! Volví a conectar con aquello que no estaba viendo o estaba negando hacer. Hoy, con el taller terminado, las ideas están más claras. Estoy más segura para tomar acción y, aunque el miedo sigue ahí, nos encontramos más fuertes que nunca para seguir expandiéndonos. Gracias por tu tiempo y dedicación.",
    author: "Melany (Lunática)",
    meta: "Alumna • Curso Emprender de Cero a Impacto y Ventas",
  },
  {
    quote:
      "Soy Ceci, y en relación a mi experiencia «Emprender desde 0» agradezco profundamente la organización que transmite en principio el curso: la posibilidad de preguntarnos qué esperamos y cómo pretendemos materializar ese sueño, ese deseo que llevamos en nuestro interior. La importancia de escribir, de darnos un tiempo para cada etapa de nuestro negocio. El volver a nosotras mismas, permitiendo saber que lo que surja de aquí depende de dedicar con sinceridad tiempo adecuado para creer y crear, no desde la fantasía, sino desde la confianza en nuestras posibilidades. Por otro lado, resalto la importancia de la comunidad, de saber que hay una red que fortalece, que acompaña el proceso y que muchas veces nos impulsa a dar ese primer paso. En cuanto a la experiencia 1 a 1, creo que marcó la posibilidad de dejar de estar estancada para animarme a ser la cara y la voz de un negocio que le dé oportunidad a eso que sueño y que pueda integrar los diferentes aspectos de mi ser, ya que ahí encontré la clave del éxito. Eso fue posible gracias a este espacio para introspección, para ser sincera conmigo misma y saber que muchas veces hay una fuerza oculta en el interior que espera para salir y expandirse si así lo permitimos. Muchas gracias.",
    author: "Ceci",
    meta: "Alumna • Curso Emprender de Cero a Impacto y Ventas & 1 a 1",
  },
  {
    quote:
      "Solo tengo palabras de agradecimiento y gratitud. Realmente fue un cambio muy importante todo lo que significó tu taller, tu acompañamiento, tus coachings, tus llamadas, el preguntar cómo estoy, estar atenta a cada una de las cosas y también a mis publicaciones. Realmente me sentí muy acompañada. Fue de gran valor cada tema que compartiste, porque me abrió muchísimo la mente y me permitió desbloquear un montón de cosas y situaciones que, cuando estamos atravesándolas, muchas veces no logramos ver. Quiero destacar tu profesionalismo, tu compromiso y, más allá de tu profesionalismo, tu humanidad. Aprendí muchísimo y te agradezco de todo corazón.",
    author: "Marisol",
    meta: "Alumna • Curso Emprender de Cero a Impacto y Ventas",
  },
  {
    quote:
      "Romi, qué decirte: en primer lugar, GRACIAS. Hubo tantas mañanas que tenía un caos en la mente y fuiste capaz de escucharme y compartir conmigo maneras de desbloquear y mirar más adentro. Este curso no solo me enseñó a verme como una emprendedora en camino a ser una empresaria, sino que también me dio la oportunidad de compartir mis experiencias con vos y con otras emprendedoras. El impacto que tuvo en mí fue muy positivo, dándome herramientas concretas para responder a bloqueos mentales, entender cómo piensa mi cliente, cómo hablarle y cómo resolver sus problemas mediante lo que comunico. Y sobre la Comunidad de Emprendedoras Conscientes, totalmente agradecida porque hayas creado este espacio de tanto aprendizaje y retroalimentación, donde siempre nos motivamos unas a otras. Sos una persona y profesional excelente.",
    author: "Luján",
    meta: "Alumna • Curso Emprender de Cero a Impacto y Ventas & Comunidad",
  },
  {
    quote:
      "La verdad que fue un antes y un después del curso; en cada clase de las que pude participar me llevé un aprendizaje. Esas preguntas disparadoras que me descolocaban y me hacían dar cuenta de lo desorganizada que estaba, sin plan, sin rumbo, sabiendo lo que me gustaba y lo que sabía hacer, pero sin poder desarrollar un plan. Los workbooks me resultaron geniales: me ayudaron a sincerarme y saber hacia dónde quiero ir. Sé que es un camino largo el que me falta, pero realmente me abrió la cabeza. Agradezco, Romi, tu predisposición y tu honestidad; sin dudas es un impacto en mi vida. Gracias, gracias, gracias.",
    author: "Natalia",
    meta: "Alumna • Curso Emprender de Cero a Impacto y Ventas",
  },
  {
    quote:
      "Hola Romi, fue, es y será para mí de nuevas experiencias en todo sentido. Entendí que los momentos son de uno y estar en movimiento es la mejor manera de emprender; uno va captando maravillosas personas que pasaron y seguirán pasando por esta hermosa vida. Los aprendizajes te llevan a eso, a construir personas buenas de corazón. Es acogedor encontrarme con vos, llena de enseñanza y fortaleza, que me enseñó a estar en acción. Gracias Romi por haberte conocido en este camino, que amo mi trabajo aprendiendo a ser cada día una mujer emprendedora. Gracias.",
    author: "Susana (Lotus)",
    meta: "Alumna • Curso Emprender de Cero a Impacto y Ventas",
  },
  {
    quote:
      "¡Hermosas las clases, chicas! Gracias Romina. Me llevo principalmente flexibilizar mente, flexibilizando el cuerpo; dejando creencias limitantes y superando juicios. Dejándonos acompañar por una mentora como Romina, creciendo en nuestro autoliderazgo y abrazando a la mujer con mentalidad de empresaria. ¡Gracias!",
    author: "Elsa Elena",
    meta: "Alumna • Curso Emprender de Cero a Impacto y Ventas & Comunidad",
  },
  {
    quote:
      "Romi, amé tu campus, me encanta, y cuánta generosidad de brindar el espacio para compartir nuestros productos y servicios. Gracias infinitamente por el acompañamiento y por tan valiosa contribución para el enfoque, crecimiento y desarrollo de mi proyecto.",
    author: "Jesica",
    meta: "Alumna • Curso y Campus Modo Líder",
  },
  {
    quote:
      "Liderarme a mí misma fue la clave para ordenar mis procesos y liderar mi negocio hacia un crecimiento real sin quemarme. Completamente agradecida: es valioso todo el talento puesto al servicio. Hermoso ver crecer a cada una y seguir construyendo el modelo de trabajo anhelado.",
    author: "Stefania",
    meta: "Alumna • Curso y Comunidad Modo Líder",
  },
  {
    quote:
      "Aprendí a valorar mi trabajo, empaquetar mis servicios y superar el miedo a cobrar lo que realmente vale mi experiencia.",
    author: "Rosalía",
    meta: "Alumna • Consultoría & Servicios Profesionales",
  },
  {
    quote:
      "Tenía un inmueble y muchas ideas dispersas. Con Romina armamos la propuesta integral, la calculadora de rentabilidad y las normas operativas.",
    author: "Elena",
    meta: "Alumna • Proyecto Cultural & Alquiler Turístico",
  },
  {
    quote:
      "Muy buena la charla, edificante y poder considerar esos puntos que son importantes y los descuidamos por hacer todo en nuestro emprendimiento. Gracias por este espacio y por tu tiempo, Romi: a agarrar lápiz y cuaderno y plasmar todo lo aprendido.",
    author: "María Luján",
    meta: "Alumna • Curso Emprender de Cero",
  },
  {
    quote:
      "El acompañamiento de Romina te da esa certeza y seguridad que necesitás para dar pasos firmes en el mercado.",
    author: "Sandra",
    meta: "Alumna • Emprendedora de Servicios",
  },
  {
    quote:
      "Gracias a vos por abrir tu espacio con corazón y compromiso. Gracias por abrirnos a expandirnos en red, juntas es mejor y ya activando la conciencia.",
    author: "Viviana",
    meta: "Alumna • Comunidad Emprendedoras Conscientes",
  },
  {
    quote:
      "Una experiencia que me permitió reconocer qué tengo para ofrecer y animarme a mostrarlo. Destaco lo heterogéneo del grupo: entre todas y con tu orientación vamos encontrando un camino que brinda seguridad sobre lo que queremos ofrecer. Pude darme cuenta de cómo construir mi negocio rentable, identificar mis miedos y descubrir mi propuesta de yoga terapéutico y mi nicho: mujeres mayores de 40 años atravesando distintas etapas como la premenopausia o la posmenopausia. El curso me ayudó a perder el miedo a exponerme, a imaginar clases tanto presenciales como online y a tener más claridad sobre qué ofrecer y cómo hacerlo. Agradezco profundamente, Romina, porque me diste el impulso para crear mi visibilidad sin barreras y prepararme para salir en marzo 2027 con mis propuestas de yoga terapéutico.",
    author: "Alejandra",
    meta: "Alumna • Curso Emprender de Cero a Impacto y Ventas",
  },
  {
    quote:
      "Asistir a las clases del curso es un acompañamiento extra para mí: te da la mirada de estar con otras mujeres que, como una, están creando su propio negocio y te espejás en todo. Mejorás el entendimiento de lo tuyo y vas sumando no solo conocimiento, sino reforzando conceptos y experiencias. Compartir el proceso de crear un negocio con otras mejora tu forma de entender cómo piensa el otro. Las clases de Romi son excelentes.",
    author: "Claudia",
    meta: "Alumna • Curso Emprender de Cero a Impacto y Ventas",
  },
];

export default function TestimoniosCursoPage() {
  return (
    <>
      <Navbar />
      <main className="tc-main">
        <section className="tc-header">
          <div className="tc-header-inner">
            <Link href="/curso" className="tc-back">
              ← Volver a la información del curso
            </Link>
            <span className="tc-kicker">ALUMNAS DEL CURSO · COHORTE 2026</span>
            <h1 className="tc-h1">Testimonios · Emprender de Cero a Impacto y Ventas</h1>
            <p className="tc-lead">
              Experiencias reales de emprendedoras y profesionales que pasaron del caos mental y la improvisación a tener claridad de negocio, propuesta de valor y plan de acción.
            </p>
          </div>
        </section>

        <section className="tc-section">
          <div className="tc-container">
            <div className="tc-grid">
              {testimonios.map((t, i) => (
                <article key={i} className="tc-card">
                  <div className="tc-stars" aria-label="5 estrellas">★★★★★</div>
                  <blockquote className="tc-quote">“{t.quote}”</blockquote>
                  <div className="tc-footer">
                    <strong>{t.author}</strong>
                    <span>{t.meta}</span>
                  </div>
                </article>
              ))}
            </div>

            <div className="tc-bottom-cta">
              <Link href="/curso" className="tc-btn-white">
                ← Volver a la información del curso
              </Link>
              <Link href="/curso#reservar-lugar" className="tc-btn-black">
                Reservá tu lugar · Cohorte 12 de abril 2027
              </Link>
            </div>
          </div>
        </section>
      </main>

      <style jsx>{`
        .tc-main { min-height: 100vh; background: #faf6f0; color: #0f172a; padding-bottom: 4.5rem; }
        .tc-header { background: linear-gradient(135deg, #161a25 0%, #0e121b 100%); color: #ffffff; padding: clamp(2.5rem, 5vw, 4rem) 1.5rem; text-align: center; border-bottom: 3px solid #d4af37; }
        .tc-header-inner { max-width: 860px; margin: 0 auto; }
        .tc-header :global(.tc-back) { display: inline-block; color: #111827; text-decoration: none; font-size: 0.85rem; font-weight: 700; background: #ffffff; padding: 0.45rem 1.15rem; border-radius: 999px; border: 1.5px solid #d4af37; margin-bottom: 1.1rem; }
        .tc-kicker { display: block; font-size: 0.78rem; font-weight: 800; letter-spacing: 2.5px; color: #f9d976; margin-bottom: 0.6rem; }
        .tc-h1 { font-family: var(--font-display); font-size: clamp(1.9rem, 4vw, 2.9rem); font-weight: 900; color: #ffffff !important; margin: 0 0 0.9rem; line-height: 1.15; }
        .tc-lead { max-width: 680px; margin: 0 auto; color: #e2e8f0; line-height: 1.68; font-size: 1.02rem; }

        .tc-section { padding: clamp(2.5rem, 5vw, 3.8rem) 1.5rem 0; }
        .tc-container { max-width: 1160px; margin: 0 auto; }
        .tc-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.4rem; }
        .tc-card { background: #ffffff; border: 1px solid #e5d9c3; border-top: 3.5px solid #d4af37; border-radius: 18px; padding: 1.5rem; display: flex; flex-direction: column; gap: 0.85rem; box-shadow: 0 10px 26px rgba(60, 40, 20, 0.06); }
        .tc-stars { color: #d4af37; font-size: 0.95rem; letter-spacing: 2px; }
        .tc-quote { margin: 0; color: #1e293b; font-size: 0.96rem; line-height: 1.65; flex: 1; }
        .tc-footer { border-top: 1px solid #f1e9da; padding-top: 0.75rem; display: flex; flex-direction: column; gap: 0.15rem; }
        .tc-footer strong { color: #111827; font-size: 0.96rem; }
        .tc-footer span { color: #8a6405; font-size: 0.8rem; font-weight: 700; }

        .tc-bottom-cta { display: flex; flex-wrap: wrap; justify-content: center; gap: 1rem; margin-top: 3rem; }
        .tc-bottom-cta :global(.tc-btn-white) { display: inline-block; padding: 0.9rem 1.8rem; border-radius: 999px; background: #ffffff; border: 1.5px solid #d4af37; color: #111111; font-weight: 800; font-size: 0.94rem; text-decoration: none; }
        .tc-bottom-cta :global(.tc-btn-black) { display: inline-block; padding: 0.9rem 2rem; border-radius: 999px; background: #111111; border: 1.5px solid #d4af37; color: #f7e7ce; font-weight: 800; font-size: 0.94rem; text-decoration: none; box-shadow: 0 10px 24px rgba(17, 17, 17, 0.22); }
      `}</style>
      <Footer />
    </>
  );
}
