import { NextRequest, NextResponse } from "next/server";
import { injectSolicitaTuPrueba } from "@/lib/db";
import { ConfidentialClientApplication } from "@azure/msal-node";

export const dynamic = "force-dynamic";

const GRAPH_BASE_URL = "https://graph.microsoft.com/v1.0";
const CLIENT_ID = process.env.MICROSOFT_CLIENT_ID;
const CLIENT_SECRET = process.env.MICROSOFT_CLIENT_SECRET;
const TENANT_ID = process.env.MICROSOFT_TENANT_ID;
const EMAIL_FROM = process.env.MICROSOFT_SENDER_EMAIL || "sistemasdigitales@ofimundo.cl";
const EMAIL_DESTINO = process.env.SOLICITA_PRUEBA_DESTINO_EMAIL || "hola@ofimundo.cl";

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

async function getGraphToken(): Promise<string | null> {
  if (!CLIENT_ID || !CLIENT_SECRET || !TENANT_ID) {
    return null;
  }
  try {
    const cca = new ConfidentialClientApplication({
      auth: {
        clientId: CLIENT_ID,
        clientSecret: CLIENT_SECRET,
        authority: `https://login.microsoftonline.com/${TENANT_ID}`,
      },
    });
    const result = await cca.acquireTokenByClientCredential({
      scopes: ["https://graph.microsoft.com/.default"],
    });
    return result?.accessToken ?? null;
  } catch (err) {
    console.warn("[Solicita tu Prueba] Error obteniendo token de Microsoft Graph:", err);
    return null;
  }
}

async function sendMailGraph(payload: {
  subject: string;
  from: string;
  to: string;
  replyTo: string;
  htmlBody: string;
}): Promise<boolean> {
  const token = await getGraphToken();
  if (!token) return false;

  const body = {
    message: {
      subject: payload.subject,
      from: {
        emailAddress: { address: payload.from, name: "Comunicado Sistemas Ofimundo" },
      },
      toRecipients: [
        {
          emailAddress: { address: payload.to, name: payload.to },
        },
      ],
      replyTo: [
        {
          emailAddress: { address: payload.replyTo, name: payload.replyTo },
        },
      ],
      body: {
        contentType: "html",
        content: payload.htmlBody,
      },
    },
    saveToSentItems: true,
  };

  const res = await fetch(
    `${GRAPH_BASE_URL}/users/${encodeURIComponent(payload.from)}/sendMail`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    }
  );

  return res.ok;
}

/**
 * Valida un RUT chileno usando el algoritmo Módulo 11.
 * Acepta formatos con o sin puntos y guión (ej: 76.123.456-7, 76123456-7).
 */
function validarRutChileno(rutRaw: string): boolean {
  if (!rutRaw || typeof rutRaw !== "string") return false;
  const limpio = rutRaw.replace(/[^0-9kK]/g, "").toUpperCase();
  if (limpio.length < 8 || limpio.length > 9) return false;

  const cuerpo = limpio.slice(0, -1);
  const dv = limpio.slice(-1);

  let suma = 0;
  let multiplo = 2;

  for (let i = cuerpo.length - 1; i >= 0; i--) {
    suma += parseInt(cuerpo[i], 10) * multiplo;
    multiplo = multiplo < 7 ? multiplo + 1 : 2;
  }

  const resto = suma % 11;
  const dvEsperado = 11 - resto === 11 ? "0" : 11 - resto === 10 ? "K" : String(11 - resto);

  return dv === dvEsperado;
}

function formatearRut(rutRaw: string): string {
  const limpio = rutRaw.replace(/[^0-9kK]/g, "").toUpperCase();
  if (limpio.length < 2) return limpio;
  const cuerpo = limpio.slice(0, -1);
  const dv = limpio.slice(-1);
  let formateado = "";
  let count = 0;
  for (let i = cuerpo.length - 1; i >= 0; i--) {
    formateado = cuerpo[i] + formateado;
    count++;
    if (count === 3 && i > 0) {
      formateado = "." + formateado;
      count = 0;
    }
  }
  return `${formateado}-${dv}`;
}

export async function GET() {
  return NextResponse.json(
    {
      error: "Método no permitido. Este endpoint solo admite solicitudes POST.",
      status: 405,
    },
    { status: 405, headers: { Allow: "POST" } }
  );
}

export async function POST(request: NextRequest) {
  try {
    let payload = {
      nombre: "",
      rut: "",
      empresa: "",
      telefono: "",
      email: "",
    };

    const contentType = request.headers.get("content-type") || "";

    if (contentType.includes("application/json")) {
      const json = await request.json();
      payload = {
        nombre: String(json.nombre ?? "").trim(),
        rut: String(json.rut ?? "").trim(),
        empresa: String(json.empresa ?? "").trim(),
        telefono: String(json.telefono ?? "").trim(),
        email: String(json.email ?? "").trim(),
      };
    } else {
      const formData = await request.formData();
      payload = {
        nombre: String(formData.get("nombre") ?? "").trim(),
        rut: String(formData.get("rut") ?? "").trim(),
        empresa: String(formData.get("empresa") ?? "").trim(),
        telefono: String(formData.get("telefono") ?? "").trim(),
        email: String(formData.get("email") ?? "").trim(),
      };
    }

    // 1. Validar campos requeridos
    const camposFaltantes: string[] = [];
    if (!payload.nombre) camposFaltantes.push("nombre");
    if (!payload.rut) camposFaltantes.push("rut");
    if (!payload.empresa) camposFaltantes.push("empresa");
    if (!payload.telefono) camposFaltantes.push("telefono");
    if (!payload.email) camposFaltantes.push("email");

    if (camposFaltantes.length > 0) {
      return NextResponse.json(
        {
          status: 400,
          error: `Faltan campos obligatorios: ${camposFaltantes.join(", ")}`,
          camposFaltantes,
        },
        { status: 400 }
      );
    }

    // 2. Validar formato de RUT
    if (!validarRutChileno(payload.rut)) {
      return NextResponse.json(
        {
          status: 400,
          error: "El RUT ingresado no es válido.",
        },
        { status: 400 }
      );
    }

    // 3. Validar teléfono (solo números, entre 8 y 15 dígitos)
    const telDigits = payload.telefono.replace(/[^0-9]/g, "");
    if (!telDigits || telDigits.length < 8 || telDigits.length > 15 || /[a-zA-Z]/.test(payload.telefono)) {
      return NextResponse.json(
        {
          status: 400,
          error: "El número de teléfono ingresado no es válido. Debe contener solo números (8 a 15 dígitos).",
        },
        { status: 400 }
      );
    }

    // 4. Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(payload.email)) {
      return NextResponse.json(
        {
          status: 400,
          error: "El correo electrónico ingresado no tiene un formato válido.",
        },
        { status: 400 }
      );
    }

    // Normalizar RUT
    const rutNormalizado = formatearRut(payload.rut);
    const dataToSend = {
      nombre: payload.nombre,
      rut: rutNormalizado,
      empresa: payload.empresa,
      telefono: telDigits,
      email: payload.email,
    };

    // 5. Inyectar en Softland CRM mediante nuevo Stored Procedure de Landing Solicita tu Prueba
    let softlandResult = { success: false, message: "" };
    try {
      softlandResult = await injectSolicitaTuPrueba({
        empresa: payload.empresa,
        rut: rutNormalizado,
        nombre: payload.nombre,
        telefono: telDigits,
        email: payload.email,
      });
      console.log("[Solicita tu Prueba] Inyección CRM (PA_INS_LANDING_SOLICITA_TU_PRUEBA_FORMULARIO):", softlandResult);
    } catch (crmError) {
      console.error("[Solicita tu Prueba] Error inyectando en CRM:", crmError);
    }

    // 6. Enviar correo de notificación a hola@ofimundo.cl vía Microsoft Graph
    let emailEnviado = false;
    try {
      const emailHtml = `<html>
<body>
<p>Has recibido una nueva solicitud desde el sitio web de Ofimundo - Solicita Tu Prueba.</p>
<p><strong>Detalles del contacto:</strong></p>
<p>
<strong>Nombre y apellido:</strong> ${escapeHtml(payload.nombre)}<br>
<strong>RUT:</strong> ${escapeHtml(rutNormalizado)}<br>
<strong>Empresa:</strong> ${escapeHtml(payload.empresa)}<br>
<strong>Teléfono:</strong> ${escapeHtml(telDigits)}<br>
<strong>Email corporativo:</strong> ${escapeHtml(payload.email)}
</p>
<p>Saludos</p>
</body>
</html>`;

      emailEnviado = await sendMailGraph({
        subject: "Nueva solicitud web - Landing Solicita Tu Prueba",
        from: EMAIL_FROM,
        to: EMAIL_DESTINO,
        replyTo: payload.email,
        htmlBody: emailHtml,
      });
      console.log("[Solicita tu Prueba] Correo enviado a " + EMAIL_DESTINO + ":", emailEnviado);
    } catch (mailError) {
      console.warn("[Solicita tu Prueba] Aviso: Error enviando correo:", mailError);
    }

    // 6. Reenviar al nuevo endpoint externo de captación (HTTPS)
    const upstreamUrl = process.env.SOLICITA_PRUEBA_ENDPOINT || "https://stuedemann.cl/api/v1/landing/solicita-tu-prueba";
    let upstreamData: unknown = null;
    let upstreamStatus = 200;

    try {
      const upstreamRes = await fetch(upstreamUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(dataToSend),
      });

      upstreamStatus = upstreamRes.status;
      try {
        const rawText = await upstreamRes.text();
        try {
          upstreamData = JSON.parse(rawText);
        } catch {
          upstreamData = rawText;
        }
      } catch (readErr) {
        console.warn("[Solicita tu Prueba] Error leyendo respuesta externa:", readErr);
        upstreamData = null;
      }
    } catch (upstreamErr) {
      console.warn("[Solicita tu Prueba] Aviso: Falló reenvío a endpoint externo:", upstreamErr);
      upstreamData = { warning: "Reenvío externo no completado, pero solicitud registrada en CRM." };
    }

    return NextResponse.json({
      status: upstreamStatus >= 200 && upstreamStatus < 300 ? 200 : upstreamStatus,
      success: true,
      crm: softlandResult,
      email: emailEnviado,
      response: upstreamData,
    });
  } catch (error) {
    console.error("Error al procesar formulario landing solicita-tu-prueba:", error);
    return NextResponse.json(
      {
        status: 500,
        response: { error: "Error de conexión con el servidor. Intente más tarde." },
        error: "Error interno del servidor",
      },
      { status: 500 }
    );
  }
}
