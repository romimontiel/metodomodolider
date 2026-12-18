"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function LibroNavidadPage() {
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [cantidad, setCantidad] = useState("1");
  const [paraQuien, setParaQuien] = useState("");
  const [dedicatoria, setDedicatoria] = useState("");
  const [ciudadEnvio, setCiudadEnvio] = useState("");
  const [formaEntrega, setFormaEntrega] = useState("Envío sin costo en Corrientes Capital");

  const precioUnitario = 35000;
  const total = precioUnitario * (parseInt(cantidad, 10) || 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    const lineas = [
      "Hola Romina! Quiero pedir tu libro *Primero Ámate* (Edición Navidad - $35.000 c/u):",
      "",
      `*Nombre y apellido:* ${nombre}`,
      `*WhatsApp de contacto:* ${telefono}`,
      `*Cantidad:* ${cantidad} ejemplar(es) — Total: $${total.toLocaleString("es-AR")}`,
      `*Para quién es el regalo:* ${paraQuien || "Para mí"}`,
      `*Dedicatoria personalizada:* ${dedicatoria || "A tu criterio, Romi"}`,
      `*Modalidad de entrega:* ${formaEntrega}`,
      `*Ciudad / Dirección de envío:* ${ciudadEnvio}`,
    ];
    const url = `https://wa.me/543794322272?text=${encodeURIComponent(lineas.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <Navbar />
      <main
        style={{
          minHeight: "100vh",
          background: "#FAF6F0",
          color: "#0F172A",
          padding: "2.5rem 1.25rem 5rem 1.25rem",
        }}
      >
        <div style={{ maxWidth: "1040px", margin: "0 auto" }}>
          <div style={{ marginBottom: "1.5rem" }}>
            <Link
              href="/libroprimeroamate"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                color: "#8A6405",
                textDecoration: "none",
                fontSize: "0.88rem",
                fontWeight: 700,
                background: "#FFFFFF",
                padding: "0.42rem 1rem",
                borderRadius: "999px",
                border: "1px solid #D4AF37",
              }}
            >
              ← Ver más sobre Primero Ámate
            </Link>
          </div>

          <section
            style={{
              background: "#FFFFFF",
              border: "1.5px solid #D4AF37",
              borderTop: "5px solid #B91C1C",
              borderRadius: "24px",
              overflow: "hidden",
              boxShadow: "0 20px 44px rgba(60, 40, 20, 0.1)",
            }}
          >
            {/* Header festivo */}
            <div
              style={{
                background: "linear-gradient(135deg, #18120C 0%, #2B1D12 100%)",
                color: "#FFFFFF",
                padding: "2.2rem 1.8rem",
                textAlign: "center",
                borderBottom: "2px solid #D4AF37",
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  background: "rgba(212, 175, 55, 0.18)",
                  color: "#F6D87A",
                  border: "1px solid rgba(246, 216, 122, 0.45)",
                  borderRadius: "999px",
                  padding: "0.3rem 1rem",
                  fontSize: "0.78rem",
                  fontWeight: 800,
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  marginBottom: "0.85rem",
                }}
              >
                EDICIÓN ESPECIAL NAVIDAD
              </span>
              <h1
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.75rem, 3.8vw, 2.6rem)",
                  fontWeight: 900,
                  margin: "0 0 0.75rem 0",
                  lineHeight: 1.18,
                }}
              >
                Mi libro &ldquo;Primero Ámate&rdquo; listo para el arbolito
              </h1>
              <p
                style={{
                  maxWidth: "700px",
                  margin: "0 auto",
                  fontSize: "1.05rem",
                  lineHeight: 1.6,
                  color: "#F3E8D2",
                }}
              >
                Disponible para regalar esta Navidad. Pedilo en este enlace y te lo envío con mi dedicatoria personalizada, presentado en bolsita de regalo listo para colocar en el arbolito.
              </p>
            </div>

            {/* Cuerpo: foto + formulario */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))",
                gap: "2.2rem",
                padding: "2.2rem 1.8rem",
                alignItems: "start",
              }}
            >
              {/* Columna izquierda: imagen y precio */}
              <div>
                <div
                  style={{
                    borderRadius: "18px",
                    overflow: "hidden",
                    border: "1.5px solid #E5D9C3",
                    background: "#FAF6F0",
                    boxShadow: "0 12px 28px rgba(15, 23, 42, 0.08)",
                  }}
                >
                  <img
                    src="/libro_primero_amate_navidad.jpg"
                    alt="Libro Primero Ámate con gorro de Papá Noel y bolsita amarilla con moño rojo"
                    style={{
                      width: "100%",
                      height: "auto",
                      display: "block",
                    }}
                  />
                </div>

                <div
                  style={{
                    marginTop: "1.25rem",
                    background: "#FAF6F0",
                    border: "1.5px solid #D4AF37",
                    borderRadius: "16px",
                    padding: "1.25rem 1.35rem",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "baseline",
                      justifyContent: "space-between",
                      gap: "1rem",
                      marginBottom: "0.75rem",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "0.82rem",
                        fontWeight: 800,
                        letterSpacing: "1.5px",
                        textTransform: "uppercase",
                        color: "#8A6405",
                      }}
                    >
                      Valor promocional Navidad
                    </span>
                    <span
                      style={{
                        fontSize: "1.85rem",
                        fontWeight: 900,
                        color: "#0F172A",
                      }}
                    >
                      $35.000
                    </span>
                  </div>
                  <ul
                    style={{
                      listStyle: "none",
                      padding: 0,
                      margin: 0,
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.45rem",
                      fontSize: "0.93rem",
                      color: "#334155",
                    }}
                  >
                    <li>
                      <strong style={{ color: "#8A6405" }}>✓</strong> Libro impreso <strong>Primero Ámate</strong> de Romina Lorena Montiel.
                    </li>
                    <li>
                      <strong style={{ color: "#8A6405" }}>✓</strong> Ideal para regalar: lo pueden leer desde <strong>adolescentes a partir de 12 años hasta adultos de 100</strong>.
                    </li>
                    <li>
                      <strong style={{ color: "#8A6405" }}>✓</strong> Dedicatoria escrita a mano personalizada por la autora.
                    </li>
                    <li>
                      <strong style={{ color: "#8A6405" }}>✓</strong> Presentación navideña en bolsita de regalo lista para el arbolito.
                    </li>
                    <li>
                      <strong style={{ color: "#8A6405" }}>✓</strong> <strong>Envío sin costo dentro de Corrientes Capital.</strong> Envíos al resto de Argentina con costo de envío por Mercado Libre.
                    </li>
                  </ul>
                </div>
              </div>

              {/* Columna derecha: formulario de pedido */}
              <div>
                <h2
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.45rem",
                    fontWeight: 800,
                    color: "#0F172A",
                    margin: "0 0 0.35rem 0",
                  }}
                >
                  Hacé tu pedido ahora
                </h2>
                <p
                  style={{
                    fontSize: "0.93rem",
                    color: "#475569",
                    margin: "0 0 1.35rem 0",
                    lineHeight: 1.5,
                  }}
                >
                  Completá tus datos y al enviar se abrirá WhatsApp con tu pedido listo para coordinar el pago y la entrega.
                </p>

                <form
                  onSubmit={handleSubmit}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "1rem",
                  }}
                >
                  <label style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                    <span style={{ fontSize: "0.86rem", fontWeight: 700, color: "#1E293B" }}>
                      Tu nombre y apellido *
                    </span>
                    <input
                      type="text"
                      required
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
                      placeholder="Ej: María Laura Gómez"
                      style={inputStyle}
                    />
                  </label>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 110px", gap: "0.85rem" }}>
                    <label style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                      <span style={{ fontSize: "0.86rem", fontWeight: 700, color: "#1E293B" }}>
                        Tu WhatsApp *
                      </span>
                      <input
                        type="tel"
                        required
                        value={telefono}
                        onChange={(e) => setTelefono(e.target.value)}
                        placeholder="Ej: 3794..."
                        style={inputStyle}
                      />
                    </label>

                    <label style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                      <span style={{ fontSize: "0.86rem", fontWeight: 700, color: "#1E293B" }}>
                        Cantidad *
                      </span>
                      <select
                        value={cantidad}
                        onChange={(e) => setCantidad(e.target.value)}
                        style={inputStyle}
                      >
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                      </select>
                    </label>
                  </div>

                  <label style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                    <span style={{ fontSize: "0.86rem", fontWeight: 700, color: "#1E293B" }}>
                      ¿Para quién es la dedicatoria? *
                    </span>
                    <input
                      type="text"
                      required
                      value={paraQuien}
                      onChange={(e) => setParaQuien(e.target.value)}
                      placeholder="Nombre de la persona que lo recibe (o 'Para mí')"
                      style={inputStyle}
                    />
                  </label>

                  <label style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                    <span style={{ fontSize: "0.86rem", fontWeight: 700, color: "#1E293B" }}>
                      Mensaje o detalle para la dedicatoria (opcional)
                    </span>
                    <textarea
                      rows={3}
                      value={dedicatoria}
                      onChange={(e) => setDedicatoria(e.target.value)}
                      placeholder="Contame si querés que incluya alguna frase especial o motivo del regalo..."
                      style={{ ...inputStyle, resize: "vertical" }}
                    />
                  </label>

                  <label style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                    <span style={{ fontSize: "0.86rem", fontWeight: 700, color: "#1E293B" }}>
                      Modalidad de entrega *
                    </span>
                    <select
                      value={formaEntrega}
                      onChange={(e) => setFormaEntrega(e.target.value)}
                      style={inputStyle}
                    >
                      <option value="Envío sin costo en Corrientes Capital">Envío sin costo en Corrientes Capital</option>
                      <option value="Envío al resto de Argentina (costo de envío Mercado Libre)">Envío al resto de Argentina (costo de envío Mercado Libre)</option>
                      <option value="Retiro coordinado en Corrientes Capital">Retiro coordinado en Corrientes Capital</option>
                    </select>
                  </label>

                  <label style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                    <span style={{ fontSize: "0.86rem", fontWeight: 700, color: "#1E293B" }}>
                      Ciudad / Dirección de envío *
                    </span>
                    <input
                      type="text"
                      required
                      value={ciudadEnvio}
                      onChange={(e) => setCiudadEnvio(e.target.value)}
                      placeholder="Ej: Corrientes Capital, Calle..."
                      style={inputStyle}
                    />
                  </label>

                  <button
                    type="submit"
                    style={{
                      marginTop: "0.4rem",
                      width: "100%",
                      padding: "0.95rem 1.4rem",
                      borderRadius: "999px",
                      border: "1.5px solid #D4AF37",
                      background: "linear-gradient(135deg, #18120C 0%, #2D2014 100%)",
                      color: "#F6D87A",
                      fontWeight: 800,
                      fontSize: "1rem",
                      cursor: "pointer",
                      boxShadow: "0 10px 24px rgba(24, 18, 12, 0.22)",
                    }}
                  >
                    Enviar pedido por WhatsApp · ${total.toLocaleString("es-AR")}
                  </button>
                </form>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

const inputStyle = {
  width: "100%",
  padding: "0.72rem 0.9rem",
  borderRadius: "10px",
  border: "1.5px solid #CBD5E1",
  background: "#FFFFFF",
  color: "#0F172A",
  fontSize: "0.95rem",
  outline: "none",
};
