import Navbar from "@/components/Navbar";
import Libro from "@/components/Libro";
import TestimoniosLibro from "@/components/TestimoniosLibro";
import CtaLibroFirmado from "@/components/CtaLibroFirmado";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Libro Primero Ámate | Lic. Romina Lorena Montiel • Reseñas, Fragmentos y Dónde Comprarlo",
  description:
    "Sitio oficial del libro «Primero Ámate» de la Lic. Romina Lorena Montiel (Tinta Libre Ediciones). Leé testimonios reales de lectores, fragmentos para subrayar y conseguí tu ejemplar firmado en papel o e-book en Yenny, Casa del Libro y Amazon.",
  keywords: [
    "Primero Ámate",
    "Libro Primero Ámate",
    "Primero Amate Romina Lorena Montiel",
    "Romina Lorena Montiel libro",
    "Primero Ámate Tinta Libre Ediciones",
    "Primero Ámate reseñas",
    "Primero Ámate opiniones",
    "libro de amor propio neurociencia",
  ],
  alternates: {
    canonical: "https://rominalorenamontielmodolider.vercel.app/libroprimeroamate",
  },
  openGraph: {
    title: "Libro «Primero Ámate» | Lic. Romina Lorena Montiel",
    description:
      "Neurociencia, psicología y coaching aplicados al amor propio. Conocé testimonios reales, fragmentos del libro y dónde adquirir tu ejemplar en papel o e-book.",
    url: "https://rominalorenamontielmodolider.vercel.app/libroprimeroamate",
    siteName: "Método MODO LÍDER • Romina Lorena Montiel",
    locale: "es_AR",
    type: "book",
    images: [
      {
        url: "/banner_primero_amate.jpg",
        width: 1200,
        height: 630,
        alt: "Libro Primero Ámate — Lic. Romina Lorena Montiel (Tinta Libre Ediciones)",
      },
    ],
  },
};

export default function LibroPrimeroAmatePage() {
  return (
    <>
      <Navbar />
      <main style={{ minHeight: "100vh", background: "#FAF6F0", paddingTop: "1.5rem" }}>
        <Libro headingAs="h1" />
        <TestimoniosLibro />
        <CtaLibroFirmado />
      </main>
      <Footer />
    </>
  );
}
