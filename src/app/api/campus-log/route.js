import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    const alumno = String(body.alumno || "Melany de Lunática Make Up").slice(0, 120);
    const claveId = String(body.claveId || "abundancia1818").slice(0, 60);
    const evento = String(body.evento || "ACTIVIDAD").slice(0, 80);
    const recurso = String(body.recurso || "").slice(0, 260);
    const detalle = String(body.detalle || "").slice(0, 260);

    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "desconocida";
    const userAgent = (request.headers.get("user-agent") || "").slice(0, 180);

    const fechaAR = new Intl.DateTimeFormat("es-AR", {
      timeZone: "America/Argentina/Buenos_Aires",
      dateStyle: "short",
      timeStyle: "medium",
    }).format(new Date());

    const esAlerta = evento.startsWith("ALERTA_");
    const prefix = esAlerta ? "[ALERTA-CAMPUS]" : "[CAMPUS-AUDIT]";

    const logEntry = {
      fechaAR,
      alumno,
      claveId,
      evento,
      recurso,
      detalle,
      ip,
      userAgent,
    };

    if (esAlerta) {
      console.warn(`${prefix} ${JSON.stringify(logEntry)}`);
    } else {
      console.log(`${prefix} ${JSON.stringify(logEntry)}`);
    }

    // Opcional: reenvío a webhook externo (ej. Google Apps Script / Google Sheets) si se configura la variable de entorno
    const webhookUrl = process.env.CAMPUS_AUDIT_WEBHOOK_URL;
    if (webhookUrl) {
      fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(logEntry),
      }).catch(() => {});
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
