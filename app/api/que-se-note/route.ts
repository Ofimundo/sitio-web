import { NextResponse } from "next/server"
import nodemailer from "nodemailer"
import { ConfidentialClientApplication } from "@azure/msal-node"

export const runtime = "nodejs"

// Configuración SMTP de Office 365 (Igual que en formulario-reconocimiento.php)
const SMTP_HOST = process.env.QUE_SE_NOTE_SMTP_HOST || "smtp.office365.com"
const SMTP_PORT = parseInt(process.env.QUE_SE_NOTE_SMTP_PORT || "587", 10)
const SMTP_USER = process.env.QUE_SE_NOTE_SMTP_USER || "micuenta@ofimundo.cl"
const SMTP_PASS = process.env.QUE_SE_NOTE_SMTP_PASS || "mc*9174"

// Configuración Microsoft Graph (Fallback)
const CLIENT_ID = process.env.MICROSOFT_CLIENT_ID
const CLIENT_SECRET = process.env.MICROSOFT_CLIENT_SECRET
const TENANT_ID = process.env.MICROSOFT_TENANT_ID
const EMAIL_FROM_GRAPH = process.env.MICROSOFT_SENDER_EMAIL || "sistemasdigitales@ofimundo.cl"
const GRAPH_BASE_URL = "https://graph.microsoft.com/v1.0"

const NOTIFICATION_EMAILS = ["ahernandez@ofimundo.cl", "mdiaz@ofimundo.cl"]

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;")
}

function parsePersonField(field: string): { nombre: string; detalle: string } {
  const match = field.match(/^(.*?)\s*\((.*)\)$/)
  if (match) {
    return {
      nombre: match[1].trim(),
      detalle: match[2].trim(),
    }
  }
  return { nombre: field.trim(), detalle: "" }
}

function parseCompetencia(competencia: string): {
  tipo: string
  categoria: string
  nombre: string
} {
  const match = competencia.match(/^\[(.*?)\]\s*(.*?):\s*(.*)$/)
  if (match) {
    return {
      tipo: match[1].trim(),
      categoria: match[2].trim(),
      nombre: match[3].trim(),
    }
  }
  return { tipo: "", categoria: "", nombre: competencia.trim() }
}

function generateHtmlEmail(data: {
  remitente_nombre: string
  remitente_detalle: string
  destinatario_nombre: string
  destinatario_detalle: string
  comp_tipo: string
  comp_categoria: string
  comp_nombre: string
  accion_excepcional: string
  relacion_competencia: string
  impacto_generado: string
}): string {
  const nl2br = (str: string) => escapeHtml(str).replace(/\n/g, "<br>")

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: Arial, sans-serif; background-color: #f4f4f4; color: #111111; margin: 0; padding: 20px; }
    .container { max-width: 650px; margin: 0 auto; background: #ffffff; border-radius: 10px; overflow: hidden; border: 1px solid #e0e0e0; }
    .header { background-color: #0a0a0a; color: #f0efea; padding: 25px 30px; border-bottom: 4px solid #C8F000; }
    .header h1 { margin: 0; font-size: 24px; letter-spacing: 1px; text-transform: uppercase; }
    .header h1 span { color: #C8F000; }
    .header p { margin: 5px 0 0; font-size: 12px; color: #aaaaaa; text-transform: uppercase; letter-spacing: 1px; }
    .content { padding: 30px; }
    .meta-grid { width: 100%; border-collapse: collapse; margin-bottom: 25px; }
    .meta-grid td { padding: 14px 15px; background: #f9f9f9; border: 1px solid #eeeeee; font-size: 14px; vertical-align: top; }
    .meta-label { font-weight: bold; color: #555555; text-transform: uppercase; font-size: 11px; display: block; margin-bottom: 5px; }
    .person-name { font-size: 16px; font-weight: bold; color: #0a0a0a; display: block; }
    .person-role { font-size: 12px; color: #666666; margin-top: 3px; display: block; }
    .badge-type { display: inline-block; background: #eeeeee; color: #333333; padding: 4px 8px; border-radius: 4px; font-weight: bold; font-size: 11px; text-transform: uppercase; margin-right: 6px; }
    .badge-cat { display: inline-block; background: #0a0a0a; color: #C8F000; padding: 4px 10px; border-radius: 4px; font-weight: bold; font-size: 12px; text-transform: uppercase; }
    .comp-title { font-size: 15px; font-weight: bold; color: #111111; margin-top: 8px; display: block; }
    .block { margin-bottom: 22px; }
    .block-title { font-size: 13px; font-weight: bold; text-transform: uppercase; color: #0a0a0a; border-left: 4px solid #C8F000; padding-left: 10px; margin-bottom: 8px; }
    .block-text { background: #fafafa; border: 1px solid #eeeeee; padding: 15px; border-radius: 6px; font-size: 14px; line-height: 1.6; color: #333333; white-space: pre-wrap; }
    .footer { background: #0a0a0a; color: #888888; text-align: center; padding: 15px; font-size: 11px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>QUE <span>SE NOTE.</span></h1>
      <p>Nueva nominación recibida — Plan de Reconocimiento</p>
    </div>
    <div class="content">
      <table class="meta-grid">
        <tr>
          <td width="50%">
            <span class="meta-label">01. Reconocido por (Me llamo)</span>
            <span class="person-name">${escapeHtml(data.remitente_nombre)}</span>
            ${
              data.remitente_detalle
                ? `<span class="person-role">${escapeHtml(data.remitente_detalle)}</span>`
                : ""
            }
          </td>
          <td width="50%">
            <span class="meta-label">02. Colaborador Reconocido</span>
            <span class="person-name">${escapeHtml(data.destinatario_nombre)}</span>
            ${
              data.destinatario_detalle
                ? `<span class="person-role">${escapeHtml(data.destinatario_detalle)}</span>`
                : ""
            }
          </td>
        </tr>
        <tr>
          <td colspan="2">
            <span class="meta-label">03. Competencia Demostrada</span>
            ${
              data.comp_tipo
                ? `<span class="badge-type">${escapeHtml(data.comp_tipo)}</span>`
                : ""
            }
            ${
              data.comp_categoria
                ? `<span class="badge-cat">Sello: ${escapeHtml(data.comp_categoria)}</span>`
                : ""
            }
            <span class="comp-title">${escapeHtml(data.comp_nombre)}</span>
          </td>
        </tr>
      </table>

      <div class="block">
        <div class="block-title">04. Acción Excepcional</div>
        <div class="block-text">${nl2br(data.accion_excepcional)}</div>
      </div>

      <div class="block">
        <div class="block-title">05. Relación con la Competencia</div>
        <div class="block-text">${nl2br(data.relacion_competencia)}</div>
      </div>

      <div class="block">
        <div class="block-title">06. Impacto Generado</div>
        <div class="block-text">${nl2br(data.impacto_generado)}</div>
      </div>
    </div>
    <div class="footer">
      Correo generado automáticamente desde el micrositio del Plan de Reconocimiento — Grupo Empresarial Ofimundo
    </div>
  </div>
</body>
</html>`
}

async function sendEmailViaSmtp(
  subject: string,
  html: string,
  text: string
): Promise<boolean> {
  try {
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: SMTP_PORT,
      secure: false, // TLS con STARTTLS
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS,
      },
      tls: {
        ciphers: "SSLv3",
      },
    })

    await transporter.sendMail({
      from: `"Plan de Reconocimiento" <${SMTP_USER}>`,
      to: NOTIFICATION_EMAILS.join(", "),
      subject,
      html,
      text,
    })

    console.log("Correo enviado exitosamente vía SMTP (Office 365).")
    return true
  } catch (err) {
    console.warn("Fallo el envío por SMTP:", err)
    return false
  }
}

async function getGraphToken(): Promise<string | null> {
  if (!CLIENT_ID || !CLIENT_SECRET || !TENANT_ID) return null
  try {
    const cca = new ConfidentialClientApplication({
      auth: {
        clientId: CLIENT_ID,
        clientSecret: CLIENT_SECRET,
        authority: `https://login.microsoftonline.com/${TENANT_ID}`,
      },
    })
    const result = await cca.acquireTokenByClientCredential({
      scopes: ["https://graph.microsoft.com/.default"],
    })
    return result?.accessToken || null
  } catch (err) {
    console.warn("No se pudo obtener token de Graph para Que Se Note:", err)
    return null
  }
}

async function sendEmailViaGraph(
  subject: string,
  html: string
): Promise<boolean> {
  try {
    const token = await getGraphToken()
    if (!token) return false

    const body = {
      message: {
        subject,
        from: {
          emailAddress: {
            address: EMAIL_FROM_GRAPH,
            name: "Plan de Reconocimiento",
          },
        },
        toRecipients: NOTIFICATION_EMAILS.map((email) => ({
          emailAddress: { address: email, name: email },
        })),
        body: {
          contentType: "html",
          content: html,
        },
      },
      saveToSentItems: false,
    }

    const res = await fetch(
      `${GRAPH_BASE_URL}/users/${encodeURIComponent(EMAIL_FROM_GRAPH)}/sendMail`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      }
    )

    return res.status === 202 || res.status === 200
  } catch (err) {
    console.warn("Fallo el envío por Microsoft Graph:", err)
    return false
  }
}

export async function POST(request: Request) {
  try {
    let remitente = ""
    let destinatario = ""
    let competencia = ""
    let accion_excepcional = ""
    let relacion_competencia = ""
    let impacto_generado = ""

    const contentType = request.headers.get("content-type") || ""

    if (contentType.includes("application/json")) {
      const json = await request.json()
      remitente = String(json.remitente || "").trim()
      destinatario = String(json.destinatario || "").trim()
      competencia = String(json.competencia || "").trim()
      accion_excepcional = String(json.accion_excepcional || "").trim()
      relacion_competencia = String(json.relacion_competencia || "").trim()
      impacto_generado = String(json.impacto_generado || "").trim()
    } else {
      const formData = await request.formData()
      remitente = String(formData.get("remitente") || "").trim()
      destinatario = String(formData.get("destinatario") || "").trim()
      competencia = String(formData.get("competencia") || "").trim()
      accion_excepcional = String(formData.get("accion_excepcional") || "").trim()
      relacion_competencia = String(formData.get("relacion_competencia") || "").trim()
      impacto_generado = String(formData.get("impacto_generado") || "").trim()
    }

    if (
      !remitente ||
      !destinatario ||
      !competencia ||
      !accion_excepcional ||
      !relacion_competencia ||
      !impacto_generado
    ) {
      return NextResponse.json(
        {
          status: "error",
          message: "Por favor, completa todos los campos obligatorios del formulario.",
        },
        { status: 400 }
      )
    }

    if (remitente === destinatario) {
      return NextResponse.json(
        {
          status: "error",
          message:
            "No puedes enviarte un reconocimiento a ti mismo. Selecciona a otro colaborador.",
        },
        { status: 400 }
      )
    }

    // 1. Desglosar remitente, destinatario y competencia igual que PHP
    const rem = parsePersonField(remitente)
    const dest = parsePersonField(destinatario)
    const comp = parseCompetencia(competencia)

    // 2. Asunto exacto
    const asunto = `Nuevo Reconocimiento [QUE SE NOTE]: ${dest.nombre} — ${comp.categoria || comp.nombre}`

    // 3. Generar cuerpo HTML idéntico al de formulario-reconocimiento.php
    const htmlBody = generateHtmlEmail({
      remitente_nombre: rem.nombre,
      remitente_detalle: rem.detalle,
      destinatario_nombre: dest.nombre,
      destinatario_detalle: dest.detalle,
      comp_tipo: comp.tipo,
      comp_categoria: comp.categoria,
      comp_nombre: comp.nombre,
      accion_excepcional,
      relacion_competencia,
      impacto_generado,
    })

    const textBody = `Nuevo reconocimiento de ${rem.nombre} para ${dest.nombre}.\nAccion: ${accion_excepcional}`

    // 4. Intentar enviar vía SMTP de Office 365 (método original exacto)
    let sent = await sendEmailViaSmtp(asunto, htmlBody, textBody)

    // Si SMTP falla, fallback a Microsoft Graph
    if (!sent) {
      sent = await sendEmailViaGraph(asunto, htmlBody)
    }

    if (!sent) {
      return NextResponse.json(
        {
          status: "error",
          message:
            "No se pudo enviar el correo de notificación. Por favor contacta a soporte.",
        },
        { status: 500 }
      )
    }

    return NextResponse.json({
      status: "success",
      message: `¡El reconocimiento para ${dest.nombre} ha sido enviado con éxito!`,
    })
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Error inesperado"
    console.error("Error procesando reconocimiento:", err)
    return NextResponse.json(
      {
        status: "error",
        message: "Error en el servidor al enviar el reconocimiento: " + errorMsg,
      },
      { status: 500 }
    )
  }
}
