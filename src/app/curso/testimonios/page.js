"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const testimonios = [
  {
    quote:
      "Soy Ceci, y en relación a mi experiencia «Emprender desde 0» agradezco profundamente la organización que transmite el curso: la posibilidad de preguntarnos qué esperamos y cómo pretendemos materializar ese sueño que llevamos en nuestro interior. La importancia de escribir, de darnos un tiempo para cada etapa de nuestro negocio, y el volver a nosotras mismas para creer y crear no desde la fantasía, sino desde la confianza en nuestras posibilidades. Resalto la importancia de la comunidad, una red que fortalece y acompaña el proceso. En cuanto a la experiencia 1 a 1, marcó la posibilidad de dejar de estar estancada para animarme a ser la cara y la voz de mi negocio, integrando los diferentes aspectos de mi ser. Muchas gracias.",
    author: "Ceci",
    meta: "Alumna • Curso Emprender de Cero a Impacto y Ventas & 1 a 1",
  },
  {
    quote:
      "Realmente fue un cambio muy importante todo lo que fue tu taller, tu acompañamiento, tus coach, tus llamadas, el preguntar cómo estoy, el estar atenta a cada una de las cosas de mis publicaciones. Realmente me sentí muy acompañada. Fue de gran valor cada tema que diste porque me abrió muchísimo la mente y me permitió desbloquear un montón de situaciones que cuando estamos en eso no las vemos. Más allá de tu profesionalismo, tu humanidad.",
    author: "Marisol",
    meta: "Alumna • Curso Emprender de Cero a Impacto y Ventas",
  },
  {
    quote:
      "Hubo tantas mañanas que tenía un caos en la mente y fuiste capaz de escucharme y compartir maneras de desbloquear y mirar más adentro. Este curso no solo me enseñó a verme como una emprendedora en camino a ser una empresaria: me dio herramientas concretas para situaciones de bloqueo mental, de cómo piensa mi cliente, cómo hablarle y cómo resolver sus problemas a través de lo que comunico.",
    author: "Luján",
    meta: "Alumna • Curso Emprender de Cero a Impacto y Ventas",
  },
  {
    quote:
      "La verdad que fue un antes y un después del curso; en cada clase me llevé un aprendizaje. Esas preguntas disparadoras que me descolocaban y me hacían dar cuenta de lo desorganizada que estaba, sin plan, sin rumbo. Los workbooks me resultaron geniales, me ayudó a sincerarme y saber hacia dónde quiero ir. Agradezco a Romi por dar su tiempo y conocimiento y mostrarnos que no hay techo cuando se trata de crecer.",
    author: "Natalia",
    meta: "Alumna • Curso Emprender de Cero a Impacto y Ventas",
  },
  {
    quote:
      "Fue, es y será para mí de nuevas experiencias en todo sentido. Entendí que el momento es de uno y estar en movimiento es la mejor manera de emprender. Es acogedor encontrarme con vos, llena de enseñanza y fortaleza, que me enseñó a estar en acción. Gracias Romi por haberte conocido en este camino, aprendiendo a ser cada día una mujer emprendedora.",
    author: "Susana",
    meta: "Alumna • Curso Emprender de Cero a Impacto y Ventas",
  },
  {
    quote:
      "Flexibilizar mente, flexibilizando el cuerpo, dejando creencias limitantes y superando juicios. Dejándonos acompañar por una mentora como Romina, creciendo en nuestro autoliderazgo. Es súper importante para nuestro cerebro, que quiere quedarse en la cajita segura, esa energía que nos empodera y nos hace vernos como empresarias.",
    author: "Elsa",
    meta: "Alumna • Comunidad Emprendedoras Conscientes",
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
      "Romina me ayudó a ordenar mi comunicación y mi negocio. Dejé de postear sin rumbo y logré una estrategia que conecta con mis clientes ideales.",
    author: "Maira",
    meta: "Alumna • Estrategia de Contenidos & Marca Consciente",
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
      "Gracias infinitas por esta oportunidad y todo tu trabajo y esfuerzo para este Campus. Gracias por este espacio y la posibilidad de soltar y planificar no desde la improvisación, sino desde lo que siento.",
    author: "Alejandra",
    meta: "Alumna • Comunidad Emprendedoras Conscientes",
  },
  {
    quote:
      "Gracias Romi por compartir, hoy ha sido una mañana muy productiva. Gracias por el tiempo compartido… ¡Imparables las alumnas de Romi!",
    author: "Claudia",
    meta: "Alumna • Comunidad Emprendedoras Conscientes",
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
