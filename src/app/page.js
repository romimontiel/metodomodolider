import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Historia from "@/components/Historia";
import Metodo from "@/components/Metodo";
import TestimoniosServicios from "@/components/TestimoniosServicios";
import Libro from "@/components/Libro";
import TestimoniosLibro from "@/components/TestimoniosLibro";
import CtaFinal from "@/components/CtaFinal";
import CtaLibroFirmado from "@/components/CtaLibroFirmado";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Historia />
      <Metodo />
      <TestimoniosServicios />
      <CtaFinal />
      <Libro />
      <TestimoniosLibro />
      <CtaLibroFirmado />
      <Footer />
    </>
  );
}

