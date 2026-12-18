"use client";

import { useState } from "react";
import Link from "next/link";

const categorias = [
  {
    id: "curso",
    label: "Testimonios Curso Emprender desde Cero",
    eyebrow: "ALUMNAS DEL CURSO • EMPRENDER DE CERO A IMPACTO Y VENTAS",
    subtitle:
      "Emprendedoras que pasaron del caos mental y la improvisación a tener claridad de negocio, propuesta de valor y plan de acción.",
    items: [
      {
        quote:
          "Antes que termine el año me tomo unos minutos para agradecerte, Romi. Gracias a Modo Líder pude volver a conectar con el propósito de mi negocio y conectar con el propósito de mi vida, que soy yo. Antes del curso sabía que algo me frenaba para seguir avanzando; pude reconocer todo lo que había logrado, sin embargo algo estaba estacionado y no podía identificarlo. ¡Se me revolucionó todo! Volví a conectar con aquello que no estaba viendo o estaba negando hacer. Hoy, con el taller terminado, las ideas están más claras. Estoy más segura para tomar acción y, aunque el miedo sigue ahí, nos encontramos más fuertes que nunca para seguir expandiéndonos. Gracias por tu tiempo y dedicación.",
        author: "Melany (Lunática)",
        meta: "Alumna • Curso Emprender de Cero a Impacto y Ventas",
        image: null,
      },
      {
        quote:
          "Soy Ceci, y en relación a mi experiencia «Emprender desde 0» agradezco profundamente la organización que transmite en principio el curso: la posibilidad de preguntarnos qué esperamos y cómo pretendemos materializar ese sueño, ese deseo que llevamos en nuestro interior. La importancia de escribir, de darnos un tiempo para cada etapa de nuestro negocio. El volver a nosotras mismas, permitiendo saber que lo que surja de aquí depende de dedicar con sinceridad tiempo adecuado para creer y crear, no desde la fantasía, sino desde la confianza en nuestras posibilidades. Por otro lado, resalto la importancia de la comunidad, de saber que hay una red que fortalece, que acompaña el proceso y que muchas veces nos impulsa a dar ese primer paso. En cuanto a la experiencia 1 a 1, creo que marcó la posibilidad de dejar de estar estancada para animarme a ser la cara y la voz de un negocio que le dé oportunidad a eso que sueño y que pueda integrar los diferentes aspectos de mi ser, ya que ahí encontré la clave del éxito. Eso fue posible gracias a este espacio para introspección, para ser sincera conmigo misma y saber que muchas veces hay una fuerza oculta en el interior que espera para salir y expandirse si así lo permitimos. Muchas gracias.",
        author: "Ceci",
        meta: "Alumna • Curso Emprender de Cero a Impacto y Ventas & 1 a 1",
        image: null,
      },
      {
        quote:
          "Romi, qué decirte: en primer lugar, GRACIAS. Hubo tantas mañanas que tenía un caos en la mente y fuiste capaz de escucharme y compartir conmigo maneras de desbloquear y mirar más adentro. Este curso no solo me enseñó a verme como una emprendedora en camino a ser una empresaria, sino que también me dio la oportunidad de compartir mis experiencias con vos y con otras emprendedoras. El impacto que tuvo en mí fue muy positivo, dándome herramientas concretas para responder a bloqueos mentales, entender cómo piensa mi cliente, cómo hablarle y cómo resolver sus problemas mediante lo que comunico. Y sobre la Comunidad de Emprendedoras Conscientes, totalmente agradecida porque hayas creado este espacio de tanto aprendizaje y retroalimentación, donde siempre nos motivamos unas a otras. Sos una persona y profesional excelente.",
        author: "Luján",
        meta: "Alumna • Curso Emprender de Cero a Impacto y Ventas & Comunidad",
        image: null,
      },
      {
        quote:
          "La verdad que fue un antes y un después del curso; en cada clase de las que pude participar me llevé un aprendizaje. Esas preguntas disparadoras que me descolocaban y me hacían dar cuenta de lo desorganizada que estaba, sin plan, sin rumbo, sabiendo lo que me gustaba y lo que sabía hacer, pero sin poder desarrollar un plan. Los workbooks me resultaron geniales: me ayudaron a sincerarme y saber hacia dónde quiero ir. Sé que es un camino largo el que me falta, pero realmente me abrió la cabeza. Agradezco, Romi, tu predisposición y tu honestidad; sin dudas es un impacto en mi vida. Gracias, gracias, gracias.",
        author: "Natalia",
        meta: "Alumna • Curso Emprender de Cero a Impacto y Ventas",
        image: null,
      },
      {
        quote:
          "Hola Romi, fue, es y será para mí de nuevas experiencias en todo sentido. Entendí que los momentos son de uno y estar en movimiento es la mejor manera de emprender; uno va captando maravillosas personas que pasaron y seguirán pasando por esta hermosa vida. Los aprendizajes te llevan a eso, a construir personas buenas de corazón. Es acogedor encontrarme con vos, llena de enseñanza y fortaleza, que me enseñó a estar en acción. Gracias Romi por haberte conocido en este camino, que amo mi trabajo aprendiendo a ser cada día una mujer emprendedora. Gracias.",
        author: "Susana (Lotus)",
        meta: "Alumna • Curso Emprender de Cero a Impacto y Ventas",
        image: null,
      },
      {
        quote:
          "¡Hermosas las clases, chicas! Gracias Romina. Me llevo principalmente flexibilizar mente, dejando creencias limitantes y superando juicios. Dejándonos acompañar por una mentora como Romina, creciendo en nuestro autoliderazgo y abrazando a la mujer con mentalidad de empresaria. ¡Gracias!",
        author: "Elsa Elena",
        meta: "Alumna • Curso Emprender de Cero a Impacto y Ventas & Comunidad",
        image: null,
      },
      {
        quote:
          "Romi, amé tu campus, me encanta, y cuánta generosidad de brindar el espacio para compartir nuestros productos y servicios. Gracias infinitamente por el acompañamiento y por tan valiosa contribución para el enfoque, crecimiento y desarrollo de mi proyecto.",
        author: "Jesica",
        meta: "Alumna • Curso y Campus Modo Líder",
        image: null,
      },
      {
        quote:
          "Liderarme a mí misma fue la clave para ordenar mis procesos y liderar mi negocio hacia un crecimiento real sin quemarme. Completamente agradecida: es valioso todo el talento puesto al servicio. Hermoso ver crecer a cada una y seguir construyendo el modelo de trabajo anhelado.",
        author: "Stefania",
        meta: "Alumna • Curso y Comunidad Modo Líder",
        image: null,
      },
      {
        quote:
          "Gracias infinitas por esta oportunidad y todo tu trabajo y esfuerzo para este Campus; ¡es tan fuerte ver nuestros nombres y qué hacemos! Terminé de ver, escuchar y escribir las clases e incorporé conceptos nuevos como el giro copernicano y el momento trigger. Hoy pienso ese clic psicológico imaginando lo que necesita la otra persona para su bienestar pleno, planifico mis futuros videos a partir de eso y provoco también mi propia transformación. Gracias, Romina y grupo.",
        author: "Alejandra",
        meta: "Alumna • Campus y Clases del Curso Emprender",
        image: null,
      },
      {
        quote:
          "Muy buena la charla, edificante y poder considerar esos puntos que son importantes y los descuidamos por hacer todo en nuestro emprendimiento. Gracias por este espacio y por tu tiempo, Romi: a agarrar lápiz y cuaderno y plasmar todo lo aprendido.",
        author: "María Luján",
        meta: "Alumna • Curso Emprender de Cero",
        image: null,
      },
      {
        quote:
          "El acompañamiento de Romina te da esa certeza y seguridad que necesitás para dar pasos firmes en el mercado.",
        author: "Sandra",
        meta: "Alumna • Emprendedora de Servicios",
        image: null,
      },
      {
        quote:
          "Gracias a vos por abrir tu espacio con corazón y compromiso. Gracias por abrirnos a expandirnos en red, juntas es mejor y ya activando la conciencia.",
        author: "Viviana",
        meta: "Alumna • Comunidad Emprendedoras Conscientes",
        image: null,
      },
      {
        quote:
          "Solo tengo palabras de agradecimiento y gratitud. Realmente fue un cambio muy importante todo lo que significó tu taller, tu acompañamiento, tus coachings, tus llamadas, el preguntar cómo estoy, estar atenta a cada una de las cosas y también a mis publicaciones. Realmente me sentí muy acompañada. Fue de gran valor cada tema que compartiste, porque me abrió muchísimo la mente y me permitió desbloquear un montón de cosas y situaciones que, cuando estamos atravesándolas, muchas veces no logramos ver. Quiero destacar tu profesionalismo, tu compromiso y, más allá de tu profesionalismo, tu humanidad. Aprendí muchísimo y te agradezco de todo corazón.",
        author: "Marisol",
        meta: "Alumna • Curso Emprender de Cero a Impacto y Ventas",
        image: null,
      },
      {
        quote:
          "Una experiencia que me permitió reconocer qué tengo para ofrecer y animarme a mostrarlo. Destaco lo heterogéneo del grupo: entre todas y con tu orientación vamos encontrando un camino que brinda seguridad sobre lo que queremos ofrecer. Pude darme cuenta de cómo construir mi negocio rentable, identificar mis miedos y descubrir mi propuesta de yoga terapéutico y mi nicho: mujeres mayores de 40 años atravesando distintas etapas como la premenopausia o la posmenopausia. El curso me ayudó a perder el miedo a exponerme, a imaginar clases tanto presenciales como online y a tener más claridad sobre qué ofrecer y cómo hacerlo. Agradezco profundamente, Romina, porque me diste el impulso para crear mi visibilidad sin barreras y prepararme para salir en marzo 2027 con mis propuestas de yoga terapéutico.",
        author: "Alejandra",
        meta: "Alumna • Curso Emprender de Cero a Impacto y Ventas",
        image: null,
      },
      {
        quote:
          "Asistir a las clases del curso es un acompañamiento extra para mí: te da la mirada de estar con otras mujeres que, como una, están creando su propio negocio y te espejás en todo. Mejorás el entendimiento de lo tuyo y vas sumando no solo conocimiento, sino reforzando conceptos y experiencias. Compartir el proceso de crear un negocio con otras mejora tu forma de entender cómo piensa el otro. Las clases de Romi son excelentes.",
        author: "Claudia",
        meta: "Alumna • Curso Emprender de Cero a Impacto y Ventas",
        image: null,
      },
      {
        quote:
          "¡Qué hermoso! ¡Muchas gracias! Qué valioso todo lo que hacés.",
        author: "Guada",
        meta: "Alumna • Clase Mentalidad de Abundancia en tu Negocio",
        image: null,
      },
      {
        quote:
          "Amé estas primeras clases: en la tercera clase ya estamos hablando de dinero, de dónde está nuestro nicho vendedor y de qué me compra mi cliente cuando me compra.",
        author: "Lore",
        meta: "Alumna • Curso Emprender de Cero a Impacto y Ventas",
        image: null,
      },
      {
        quote:
          "Espero poder tomar ejemplo de todas y avanzar también. Sé que es una decisión y a veces cuesta darle el tiempo, pero debo agradecer a Romi por dar su tiempo y conocimiento y mostrarnos que no hay techo cuando se trata de crecer.",
        author: "Natalia B.",
        meta: "Alumna • Clase: Dejar de mirar mi producto para entender tu mercado",
        image: null,
      },
      {
        quote:
          "Felicidades y muchas felicitaciones, Romi. Muy bueno lo que estás construyendo. Coincido con tu mirada: lo esencial está más allá de aprender técnicas. Primero el equilibrio interno, el autoconocimiento. ¡Felicidades!",
        author: "Verónica",
        meta: "Colega • Reconocimiento profesional",
        image: null,
      },
    ],
  },
  {
    id: "sesiones",
    label: "Testimonios Consultorio & Sesiones 1 a 1",
    eyebrow: "ACOMPAÑAMIENTO PERSONALIZADO • CONSULTORIO, HIT MENTAL Y COACHING 1 A 1",
    subtitle:
      "Procesos privados y confidenciales para destrabar bloqueos profundos, transformar hábitos y recuperar claridad personal y profesional.",
    items: [
      {
        quote:
          "Este es mi tercer año con Romi. Pasé de armar mi proyecto de vida a crear el producto-mercado de mi yo profesional como Biodecodificadora integral, a lo que le sumé coaching ontológico, y hoy también sumo otro emprendimiento más. Romi me enseñó que poder emprender es una cuestión de querer lograr tu sueño de independencia financiera. Seguimos trabajando y creando mis negocios, ¡y uno ya está vendiendo! ¡Gracias!",
        author: "Jesi",
        meta: "Sesiones 1 a 1 • 3.° año de acompañamiento",
        image: "/testimonios_servicios/jesi_sesiones_1a1.jpg",
      },
      {
        quote:
          "En las sesiones 1 a 1 con Romi construimos mis productos y servicios vinculados a mi mercado; yo hago arteterapia y coaching ontológico. Resumo su acompañamiento en algo que para mí es importantísimo: este proceso me focaliza, me ayuda y me guía paso a paso. Tiene material construido para ayudarte a pensar, pero además te ayuda a construir y a edificar desde tu identidad, te brinda solidez y te guía a ser vos misma en cada parte de lo que necesita tu negocio: desde la base de contar con un catálogo de productos claros, te apoya estando presente en las clases nuevas que das y te ayuda a crear tu comunicación clara en redes como Instagram, que comenzamos a recrear reorganizando el perfil.",
        author: "Claudia",
        meta: "Sesiones 1 a 1 • Arteterapia & Coaching Ontológico",
        image: null,
      },
      {
        quote:
          "Tengo una inmobiliaria y muchas ideas dispersas sobre cómo gestionarla sin mi presencia. Con Romina armamos el manual de gestión para poder integrar a otras personas al equipo; además sumamos la calculadora de rentabilidad y las normas operativas de cómo tienen que trabajar las personas cuando no estoy.",
        author: "Elsa Elena",
        meta: "Sesiones 1 a 1 • Inmobiliaria & Gestión de Equipos",
        image: null,
      },
      {
        quote:
          "Soy Micropigmentadora y Romina me ayudó a ordenar primero mi mente y desbloquearme en todo sentido. Construimos juntas una mentalidad de emprendedora y abordé el espacio de comunicar mi negocio sin miedo. Dejé de pensar en un montón de cosas de manera desorganizada y logré abordar una estrategia clara que conecta con mis clientes ideales. Continúo mis sesiones con Ro.",
        author: "Maira",
        meta: "Sesiones 1 a 1 • Mentalidad y Estrategia de Negocios",
        image: null,
      },
      {
        quote:
          "Soy ingeniera agrónoma y con Romi, además de confiar en mi poder de construir mi negocio, aprendí lo que es crear productos que no solo el mercado comprenda, sino que se puedan vender. Gracias, porque de lo que estoy más contenta es de haber llegado a vos y, sobre todo, de saber que tengo a alguien que me va a ayudar en el proceso de continuar. Te tengo como referente: sé que siempre voy a acudir a vos cuando necesite algo puntual, para que me enseñes y me capacites. En ese sentido estoy tranquila y contenta, porque no es fácil llegar a profesionales como vos y saber que, si necesitás capacitación, te tengo a vos. ¡Eso para mí es buenísimo, gracias!",
        author: "Ivana",
        meta: "Sesiones 1 a 1 • Ingeniería Agrónoma & Negocio",
        image: null,
      },
      {
        quote:
          "Aprendí a valorar mi trabajo, empaquetar mis servicios y superar el miedo a cobrar lo que realmente vale mi experiencia.",
        author: "Rosalía Casco",
        meta: "Sesiones 1 a 1 • Consultoría & Servicios Profesionales",
        image: null,
      },
      {
        quote:
          "Ayer tuve la sesión 1 a 1 con Romi. Fue una experiencia enriquecedora porque tratamos puntos importantes a tener en cuenta para mi emprendimiento y no solo eso, sino que también para mi crecimiento personal. Gracias por la dedicación y generosidad, Romi querida.",
        author: "Ceci",
        meta: "Sesión 1 a 1 • Crecimiento Personal y Negocio",
        image: null,
      },
      {
        quote:
          "Quiero agradecer de corazón a Romina por la oportunidad de la sesión 1 a 1. Gracias por la generosidad, empatía y cada palabra desde tus conocimientos que me permitieron repensar mi camino emprendedor, poniendo valor a cada acción en este propósito vital.",
        author: "Ceci",
        meta: "Sesión 1 a 1 • Propósito y Emprendimiento",
        image: null,
      },
      {
        quote:
          "Ayer tuve la sesión con Romi ¡súper valiosa y productiva! Gracias por brindarme tu tiempo y conocimientos, sos muy generosa y gracias por tan valiosa contribución para el enfoque, crecimiento y desarrollo de mi proyecto.",
        author: "Jesica",
        meta: "Sesión 1 a 1 • Enfoque y Negocio",
        image: null,
      },
      {
        quote:
          "¡Sos una genia! ¡La mejor coach del mundo!",
        author: "Cristina",
        meta: "Coaching & Acompañamiento 1 a 1",
        image: null,
      },
      {
        quote:
          "Luego de 2 encuentros iniciales con Romina en el programa Hit Mental, logré tener claridad en mis metas y enfocarme en mis objetivos personales, también identificar y reflexionar sobre mis emociones y su impacto en mi cuerpo y vida cotidiana. Sumado a meditaciones y ejercicios de relajación que ayudan a calmar mi mente.",
        author: "Jesi",
        meta: "Programa Hit Mental • Sesiones 1 a 1",
        image: null,
      },
      {
        quote:
          "Califico con 10 la sesión porque pudimos ahondar en la posible raíz de mis enojos y frustraciones. Me siento bien, ya bajé 4 kilos y medio… Lo más importante es que me siento bien desde septiembre a la fecha: animada y liviana.",
        author: "Alumna del Programa 1 a 1 Hit Mental",
        meta: "Terapia y Cambio de Hábitos • Sesiones 1 a 1",
        image: null,
      },
      {
        quote:
          "Las pequeñas acciones diarias son las que construyen grandes cambios. Nunca subestimes el poder de una buena decisión hoy: tomá decisiones, enfrentá desafíos con valentía, creá el futuro que deseás y hacete protagonista de tu vida. ¡Solo vos tenés el poder de escribir tu propia historia!",
        author: "Alumna del Programa 1 a 1 Hit Mental",
        meta: "Tras 3 meses en Programa Hit Mental",
        image: null,
      },
      {
        quote:
          "El abordar nuestras sombras para mí fue una actividad muy movilizante pero muy liberadora. Removió muchos recuerdos que son necesarios reconocer y sacar a la superficie para sanarlos. Ahora comprendo un montón de sentimientos, actitudes y enojos; los acepto y perdono porque forman parte de mi historia.",
        author: "Alumna del Programa 1 a 1 Hit Mental",
        meta: "Programa Hit Mental • Sesiones 1 a 1",
        image: null,
      },
      {
        quote:
          "Califico con 10 la sesión porque con tu guía podemos transitar la búsqueda de mi voz interior, para saber realmente qué quiero y trabajar en ello, fijándonos objetivos con pequeñas metas diarias posibles.",
        author: "Jesi",
        meta: "Programa Hit Mental • Sesiones 1 a 1",
        image: null,
      },
      {
        quote:
          "No conocía de Mindfulness más que el nombre y solo tenía una leve idea de meditación antes de empezar con Romi. Con ella logré conocer acerca de ambos y comprender la importancia de incorporarlos en nuestra vida. Gracias a su apoyo y acompañamiento obtuve las herramientas iniciales para introducirme en este lindo camino para toda la vida.",
        author: "Griselda",
        meta: "Consultorio de Terapia y Neuroeducación • Sesiones 1 a 1",
        image: null,
      },
      {
        quote:
          "Cuando el velo del ego se rompe, el conocimiento puro se revela en grandes ideas y el poder del yo se fortalece. Tengo 36 años, hace 9 meses que estoy trabajando de forma personalizada con Romina y además integro el Programa Mujeres Empoderadas. Fue diseñado para quienes necesitan un cambio personal y laboral. El camino es el del autoconocimiento y las invito a comprometerse con ustedes mismas.",
        author: "Silvana",
        meta: "Consultorio de Terapia y Neuroeducación • Sesiones 1 a 1",
        image: null,
      },
      {
        quote:
          "Tuve la apertura de una muy generosa persona que con calidez y conocimientos me ayudó a avanzar día a día… Romina Montiel, una persona que no solo muestra su profesionalismo sino que acompaña desde su dar incondicional. Gracias Romina, me iniciaste en el camino de la búsqueda de mi propio ser, y no es poco.",
        author: "Marisa",
        meta: "Consultorio de Terapia y Neuroeducación • Sesiones 1 a 1",
        image: null,
      },
    ],
  },,
  {
    id: "talleres",
    label: "Testimonios Talleres Neuroeducativos & Mindfulness",
    eyebrow: "TALLERES NEUROEDUCATIVOS • EDUCACIÓN EMOCIONAL Y MINDFULNESS",
    subtitle:
      "Más de 6 años de talleres vivenciales y programas grupales combinando neurociencia, gestión emocional, respiración consciente y meditación.",
    items: [
      {
        quote:
          "A través de la Educación Emocional encontré muchas explicaciones en mi vida. Descubrí cómo transitar mis emociones con calma, intentando descubrir qué aprendizaje traen aparejado. Me siento más consciente de mi vida. ¡No es magia, es ciencia!",
        author: "Inés",
        meta: "Alumna • Talleres Neuroeducativos",
        image: null,
      },
      {
        quote:
          "Comencé este camino en 2019 con unos talleres de educación emocional con Romina, sintiendo que necesitaba indagar en mis emociones y reacciones. Luego seguí en 2020 y profundicé aún más. Cuando participamos del Programa Mujeres Empoderadas fue una experiencia enriquecedora desde lo individual y grupal, en cuanto a entenderme, conocerme y gestionar esas emociones.",
        author: "Belquis",
        meta: "Alumna • Educación Emocional & Mujeres Empoderadas",
        image: null,
      },
      {
        quote:
          "Encantada con las clases presenciales y no presenciales. El material lo estoy armando en una carpeta para hacer las actividades y luego de un tiempo volver a leerlos. Compartí algunas ideas sobre el miedo porque me parecieron muy oportunas. Agradecida por tu compromiso de acompañarme, en cada consulta estás ahí. Gracias.",
        author: "Isabel",
        meta: "Alumna • Talleres Neuroeducativos",
        image: null,
      },
      {
        quote:
          "Hoy volví a hacer la meditación desde las grabaciones que Romina nos manda; me sentía cansada, pero al meditar se siente una sensación de paz y tranquilidad, llena de emoción, y luego regreso transformada. Se siente tan sanador poder conectarme conmigo misma y sentir la libertad de respirar.",
        author: "Miriam",
        meta: "Alumna • Talleres Neuroeducativos & Mindfulness",
        image: null,
      },
      {
        quote:
          "Mi experiencia en este curso que inicié durante el 2020 me permitió abrirme posibilidades, observarme desde cómo estaba siendo. Quería identificar mis miedos y obtener el conocimiento de lo que la neurociencia aporta a nuestro cuerpo… Descubrir cómo gestionar mis emociones y empoderarme en esta realidad actual para encontrar mi realidad deseada.",
        author: "Marisa",
        meta: "Alumna • Talleres Neuroeducativos",
        image: null,
      },
      {
        quote:
          "En el curso Educación Emocional & Mindfulness aprendí que nada es sencillo. Menos tomar conciencia del cambio y de la necesidad de ese cambio. Descubrí que todo depende de uno mismo y de su experiencia de vida lograr las metas propuestas. Aprendí y aprendo día a día que nada es imposible.",
        author: "Alejandra",
        meta: "Alumna • Curso Educación Emocional & Mindfulness",
        image: null,
      },
      {
        quote:
          "Mil gracias a ti por vivenciar mis experiencias y por ayudar a cada persona a conocerse a sí misma. Aprendí a valorarme y quererme mucho más para recuperar mi salud. Escuchar las experiencias de cada persona nos enseña a no repetir y ser cada vez mejores en la sociedad.",
        author: "Clara",
        meta: "Alumna • Talleres Neuroeducativos",
        image: null,
      },
      {
        quote:
          "¡Me encantó Romi este encuentro desde la neurociencia de gestionar emociones, empezando por el Ego que nos conduce al miedo! Es un aprendizaje enorme para nuestro conocimiento neuronal… ¡Crecer con el SABER es crecer también con el SER!",
        author: "Marisa",
        meta: "Alumna • Talleres Neuroeducativos & Abundancia",
        image: null,
      },
      {
        quote:
          "Aceptar todo lo que nos tocó y nos toca vivir como parte del crecimiento y generar neuronas positivas a través de pensamientos positivos es una práctica muy eficiente. Ver que en las situaciones en las que fuimos empáticos y transmitimos nuestros enojos de manera tranquila llegamos a mejores resultados… Lleva tiempo y práctica, pero los resultados llegan.",
        author: "Itatí",
        meta: "Alumna • Taller Educación Emocional & Mindfulness",
        image: null,
      },
    ],
  }
];

export default function TestimoniosServicios() {
  const [tabActiva, setTabActiva] = useState("curso");
  const [imagenAmpliada, setImagenAmpliada] = useState(null);

  const categoriaActual =
    categorias.find((c) => c.id === tabActiva) || categorias[0];

  return (
    <section
      id="testimonios-servicios"
      style={{
        width: "100%",
        background: "#FAF6F0",
        padding: "4.5rem 1.25rem 5rem 1.25rem",
        borderTop: "1.5px solid #E5D9C3",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
      {/* Header */}
      <div style={{ textAlign: "center", maxWidth: "820px", margin: "0 auto 2.2rem auto" }}>
        <span
          style={{
            color: "#8A6405",
            fontSize: "0.78rem",
            fontWeight: 900,
            letterSpacing: "2.5px",
            textTransform: "uppercase",
            display: "block",
            marginBottom: "0.4rem",
          }}
        >
          RESULTADOS Y EXPERIENCIAS 100% REALES
        </span>
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1.8rem, 3.4vw, 2.55rem)",
            color: "#0F172A",
            fontWeight: 800,
            margin: "0 0 0.7rem 0",
            lineHeight: 1.2,
          }}
        >
          Lo que opinan mis clientes &ldquo;Testimonios&rdquo;
        </h2>
        <p style={{ color: "#4A3B32", fontSize: "1.02rem", lineHeight: 1.65, margin: 0 }}>
          Elegí una categoría para leer devoluciones reales de quienes pasaron por mis cursos de negocios, talleres de neuropsicoeducación y sesiones 1 a 1.
        </p>
      </div>

      {/* Tabs selector */}
      <div className="srv-tabs-bar" role="tablist" aria-label="Categorías de testimonios">
        {categorias.map((cat) => {
          const activa = cat.id === tabActiva;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activa}
              onClick={() => setTabActiva(cat.id)}
              className={`srv-tab-btn ${activa ? "srv-tab-active" : ""}`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Subheader de la pestaña activa */}
      <div style={{ textAlign: "center", maxWidth: "740px", margin: "0 auto 2rem auto" }}>
        <span
          style={{
            display: "inline-block",
            fontSize: "0.74rem",
            fontWeight: 800,
            letterSpacing: "1.6px",
            color: "#8A6405",
            marginBottom: "0.35rem",
          }}
        >
          {categoriaActual.eyebrow}
        </span>
        <p style={{ color: "#475569", fontSize: "0.96rem", margin: 0, lineHeight: 1.6 }}>
          {categoriaActual.subtitle}
        </p>
      </div>

      {/* Grilla de tarjetas */}
      <div className="libro-testimonios-grid" style={{ marginBottom: "2.4rem" }}>
        {categoriaActual.items.map((item, idx) => (
          <article key={`${categoriaActual.id}-${idx}`} className="libro-testimonio-card">
            <div className="libro-testimonio-top" style={{ justifyContent: "flex-start" }}>
              <span className="libro-testimonio-stars" aria-label="Valoración positiva">
                ★★★★★
              </span>
            </div>

            <blockquote className="libro-testimonio-quote">“{item.quote}”</blockquote>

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

      {/* Barra inferior: acceso a testimonios del libro + enviar testimonio */}
      <div className="libro-convocatoria-bar" style={{ background: "#FFFFFF" }}>
        <div className="libro-convocatoria-info">
          <span className="libro-ig-icon"></span>
          <div>
            <strong>¿Querés ver también los testimonios del libro «Primero Ámate»?</strong>
            <p>
              Conocé devoluciones reales de lectoras, fotos de Ferias del Libro y 15 fragmentos subrayados de la obra.
            </p>
          </div>
        </div>
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          <Link href="/libroprimeroamate#testimonios-primero-amate" className="btn-gold libro-ig-btn">
            Ver testimonios de Primero Ámate →
          </Link>
        </div>
      </div>
      </div>

      {/* Lightbox para capturas reales */}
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
        .srv-tabs-bar {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 0.75rem;
          margin-bottom: 1.8rem;
        }
        .srv-tab-btn {
          background: #ffffff;
          color: #4a3b32;
          border: 1.5px solid #e5d9c3;
          border-radius: 999px;
          padding: 0.72rem 1.35rem;
          font-family: var(--font-heading);
          font-size: 0.9rem;
          font-weight: 800;
          cursor: pointer;
          transition: all 0.22s ease;
          box-shadow: 0 4px 12px rgba(60, 40, 20, 0.04);
        }
        .srv-tab-btn:hover {
          border-color: #d4af37;
          color: #8a6405;
          transform: translateY(-2px);
        }
        .srv-tab-active {
          background: linear-gradient(135deg, #f9d976 0%, #e9b642 50%, #c38b1e 100%);
          color: #0e121b;
          border-color: #c38b1e;
          box-shadow: 0 8px 20px rgba(212, 175, 55, 0.3);
        }
        .srv-tab-active:hover {
          color: #0e121b;
        }
        @media (max-width: 680px) {
          .srv-tab-btn {
            width: 100%;
            text-align: center;
          }
        }
      `}</style>
    </section>
  );
}
