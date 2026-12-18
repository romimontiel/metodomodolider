import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Biblioteca Modo Líder | Próximamente Disponible",
  description:
    "La tienda de la Biblioteca Modo Líder se encuentra temporalmente en actualización. Muy pronto volverá a estar disponible.",
};

export default function BibliotecaPage() {
  return (
    <>
      <Navbar />
      <main
        style={{
          minHeight: "78vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "4rem 1.25rem",
          background: "#FAF6F0",
          color: "#0F172A",
        }}
      >
        <div
          style={{
            maxWidth: "640px",
            width: "100%",
            background: "#FFFFFF",
            border: "1.5px solid #D4AF37",
            borderTop: "4px solid #D4AF37",
            borderRadius: "22px",
            padding: "3rem 2rem",
            textAlign: "center",
            boxShadow: "0 16px 36px rgba(60, 40, 20, 0.08)",
          }}
        >
          <span
            style={{
              display: "inline-block",
              fontSize: "0.78rem",
              fontWeight: 900,
              letterSpacing: "2.5px",
              textTransform: "uppercase",
              color: "#8A6405",
              marginBottom: "0.75rem",
            }}
          >
            BIBLIOTECA MODO LÍDER
          </span>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.7rem, 3.6vw, 2.35rem)",
              fontWeight: 900,
              color: "#0F172A",
              margin: "0 0 0.85rem 0",
              lineHeight: 1.2,
            }}
          >
            Tienda temporalmente cerrada
          </h1>
          <p
            style={{
              fontSize: "1.02rem",
              color: "#4A3B32",
              lineHeight: 1.65,
              margin: "0 0 1.8rem 0",
            }}
          >
            Estamos actualizando los recursos digitales y materiales de la Biblioteca Modo Líder. Muy pronto volverá a estar habilitada.
          </p>
          <div style={{ display: "flex", gap: "0.85rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link
              href="/"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "0.75rem 1.6rem",
                borderRadius: "999px",
                background: "#0F172A",
                color: "#FFFFFF",
                border: "1.5px solid #D4AF37",
                fontWeight: 800,
                fontSize: "0.92rem",
                textDecoration: "none",
              }}
            >
              Volver al Inicio
            </Link>
            <a
              href="https://wa.me/543794322272?text=Hola%20Romina%2C%20quiero%20consultar%20por%20los%20materiales%20de%20la%20Biblioteca%20Modo%20L%C3%ADder."
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "0.75rem 1.6rem",
                borderRadius: "999px",
                background: "#FAF6F0",
                color: "#8A6405",
                border: "1.5px solid #D4AF37",
                fontWeight: 800,
                fontSize: "0.92rem",
                textDecoration: "none",
              }}
            >
              Consultar por WhatsApp
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
