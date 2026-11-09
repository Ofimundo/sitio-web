import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { ConfidentialClientApplication } from "@azure/msal-node";

export const runtime = "nodejs";

const SMTP_HOST = process.env.PUNTOETICO_SMTP_HOST || "smtp.office365.com";
const SMTP_PORT = parseInt(process.env.PUNTOETICO_SMTP_PORT || "587", 10);
const SMTP_USER = process.env.PUNTOETICO_SMTP_USER || "puntoetico@ofimundo.cl";
const SMTP_PASS = process.env.PUNTOETICO_SMTP_PASS || "p*etico_2021";

const RECAPTCHA_SECRET =
  process.env.PUNTOETICO_RECAPTCHA_SECRET ||
  "6LeGCG8aAAAAAC4PQGdcy3K8VC1owNOK1vr6FCXG";

// Microsoft Graph Fallback
const CLIENT_ID = process.env.MICROSOFT_CLIENT_ID;
const CLIENT_SECRET = process.env.MICROSOFT_CLIENT_SECRET;
const TENANT_ID = process.env.MICROSOFT_TENANT_ID;
const EMAIL_FROM_GRAPH =
  process.env.MICROSOFT_SENDER_EMAIL || "sistemasdigitales@ofimundo.cl";
const GRAPH_BASE_URL = "https://graph.microsoft.com/v1.0";

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function generateHtmlEmail(data: {
  nombre: string;
  apellidos: string;
  rut: string;
  telefono: string;
  email: string;
  motivo: string;
  denunciado: string;
  fecha: string;
  reclamo: string;
}): string {
  const nombre = escapeHtml(data.nombre);
  const apellidos = escapeHtml(data.apellidos);
  const rut = escapeHtml(data.rut);
  const telefono = escapeHtml(data.telefono);
  const email = escapeHtml(data.email);
  const motivo = escapeHtml(data.motivo);
  const denunciado = escapeHtml(data.denunciado);
  const fecha = escapeHtml(data.fecha);
  const reclamo = escapeHtml(data.reclamo).replace(/\n/g, "<br>");

  return `<table style="width: 600px; padding: 2px; margin: auto; overflow: hidden; border: 5px solid #bababa;">
    <tbody>
    <tr>
    <td style="padding: 0px; width: 600px;">
    <p style="font-size: 12px; text-align: right; font-family: Arial; color: #aaaaaa;">${fecha} &nbsp;</p>
    <img style="padding: 0; display: block;" src="https://i.postimg.cc/fLqK2PfJ/Ofimundo-Header2.jpg" width="100%" /> <img style="padding: 0; display: block;" width="100%" />
    <p style="font-family: Arial; text-decoration: none; border-radius: 0.0em; margin: 0px 0px 0px 0px; padding: 10px 10px; color: #0e0c3c; background-color: white; font-size: 30px; text-align: center;">Ofimundo Informa</p>
    </td>
    </tr>
    <tr>
    <td style="background-color: white; width: 581px;">
    <div style="color: #34495e; margin: 4% 10% 2%; font-family: Arial; font-size: 14px; text-align: justify;"><strong>Hola ${nombre}</strong></div>
    <div style="color: #34495e; margin: 4% 10% 2%; font-family: Arial; font-size: 14px; text-align: justify;">Hemos recibido tu Denuncia de Actividades Sospechosas con &eacute;xito, esta denuncia tiene una fecha de respuesta m&aacute;xima de 48 hors h&aacute;biles.</div>
    <div style="color: #34495e; margin: 4% 10% 2%; font-family: Arial; font-size: 14px; text-align: justify;">Te solicitamos por favor, guardar el/los archivo/s adjunto/s por motivos de ser requeridos en otras instancias si corresponde.</div>
    <div style="color: #34495e; margin: 4% 10% 2%; font-family: Arial; font-size: 14px; text-align: justify;">Te recordamos que este formulario de denuncia de actividades sospechosas, re&ntilde;idas con la &eacute;tica o que oncumplen nuestra "Pol&iacute;tica de cumplimiento contra el soborno y la corrupci&oacute;n", ser&aacute; tratado con la m&aacute;s absoluta confidencialidad.</div>
    <table style="padding: 10px 0px 0px 0px; width: 100%; border-width: 9px; text-align: left; border: 1px solid #BBBBBB; border-collapse: collapse; border-color: black;">
    <tbody>
    <tr style="padding: 10px 0px 0px 0px; height: 50px; width: 100%; border-width: 9px; text-align: center; border: 1px solid #BBBBBB; border-collapse: collapse; font-size: 20px; font-family: Arial;">
    <td style="width: 596.4px; border-color: black; font-family: Arial;" colspan="3"><span style="color: #000000;"><strong>Detalle de denuncia</strong></span></td>
    </tr>
    <tr style="padding: 10px 0px 0px 0px; height: 30px; width: 100%; border-width: 9px; text-align: left; border: 1px solid #BBBBBB; border-collapse: collapse; background-color: #f0f0f0;">
    <th style="width: 186px; background-color: white; border-color: black; text-align: left; font-family: Arial;"><span style="color: #0e0c3c;"><span style="caret-color: #0e0c3c;">Nombre</span></span></th>
    <th style="width: 218px; background-color: white; border-color: black; font-family: Arial; text-align: left;"><span style="color: #0e0c3c;"><span style="caret-color: #0e0c3c;">${nombre} ${apellidos}</span></span></th>
    </tr>
    <tr style="padding: 10px 0px 0px 0px; height: 30px; width: 100%; border-width: 9px; text-align: left; border: 1px solid #BBBBBB; border-collapse: collapse; background-color: #f0f0f0;">
    <th style="width: 186px; border-color: black; background-color: white; text-align: left; font-family: Arial;">&nbsp;Rut</th>
    <th style="width: 218px; border-color: black; background-color: white; font-family: Arial; text-align: left;">&nbsp;${rut}</th>
    </tr>
    <tr style="padding: 10px 0px 0px 0px; height: 30px; width: 100%; border-width: 9px; text-align: left; border: 1px solid #BBBBBB; border-collapse: collapse; background-color: #f0f0f0;">
    <th style="width: 186px; border-color: black; background-color: white; text-align: left; font-family: Arial;">Tel&eacute;fono&nbsp;</th>
    <th style="width: 218px; border-color: black; background-color: white; font-family: Arial; text-align: left;">&nbsp;${telefono}</th>
    </tr>
    <tr style="padding: 10px 0px 0px 0px; height: 30px; width: 100%; border-width: 9px; text-align: left; border: 1px solid #BBBBBB; border-collapse: collapse; background-color: #f0f0f0;">
    <th style="width: 186px; border-color: black; background-color: white; text-align: left; font-family: Arial;">Email&nbsp;</th>
    <th style="width: 218px; border-color: black; background-color: white; font-family: Arial; text-align: left;">&nbsp;${email}</th>
    </tr>
    <tr style="padding: 10px 0px 0px 0px; height: 30px; width: 100%; border-width: 9px; text-align: left; border: 1px solid #BBBBBB; border-collapse: collapse; background-color: #f0f0f0;">
    <th style="width: 186px; border-color: black; background-color: white; text-align: left; font-family: Arial;">Motivo</th>
    <th style="width: 218px; border-color: black; background-color: white; font-family: Arial; text-align: left;">${motivo}</th>
    </tr>
    <tr style="padding: 10px 0px 0px 0px; height: 30px; width: 100%; border-width: 9px; text-align: left; border: 1px solid #BBBBBB; border-collapse: collapse; background-color: #f0f0f0;">
    <th style="width: 186px; border-color: black; background-color: white; text-align: left; font-family: Arial;">&iquest;A qui&eacute;n denuncias?&nbsp;</th>
    <th style="width: 218px; border-color: black; background-color: white; font-family: Arial; text-align: left;">${denunciado}</th>
    </tr>
    <tr style="padding: 10px 0px 0px 0px; height: 30px; width: 100%; border-width: 9px; text-align: left; border: 1px solid #BBBBBB; border-collapse: collapse; background-color: #f0f0f0;">
    <th style="width: 186px; border-color: black; background-color: white; text-align: left; font-family: Arial;">Fecha</th>
    <th style="width: 218px; border-color: black; background-color: white; font-family: Arial; text-align: left;">${fecha}</th>
    </tr>
    <tr style="padding: 10px 0px 0px 0px; height: 30px; width: 100%; border-width: 9px; text-align: left; border: 1px solid #BBBBBB; border-collapse: collapse; background-color: #f0f0f0;">
    <th style="width: 186px; border-color: black; background-color: white; text-align: left; font-family: Arial;">Exposici&oacute;n y fundamento del reclamo</th>
    <th style="width: 218px; border-color: black; background-color: white; font-family: Arial; text-align: left;">${reclamo}</th>
    </tr>
    </tbody>
    </table>
    <div><span style="color: #000000;">&nbsp;</span></div>
    <h4 style="padding-left: 15px;"><span style="font-size: 15px; color: #0e0c3c;"><strong><span style="font-family: Arial;">Atentamente<br />Marcelo Caceres Rojas<br />Gerente General</span></strong></span></h4>
    <h4 style="padding-left: 15px;">&nbsp;</h4>
    <img style="padding: 0px; display: block; margin-left: auto; margin-right: auto;" src="https://i.imgur.com/M3EcDSR.gif" width="25%" />
    <p style="font-family: Arial; font-size: 12px; color: #7c7c7c; text-align: center;">Este correo ha sido enviado a <a href="${email}">${email}</a></p>
    <div id="column_1608505576373_1" class="hse-column hse-size-6">
    <table style="border-collapse: collapse; height: 89px; width: 601px; border-spacing: 0px !important;" role="presentation" border="" cellspacing="0" cellpadding="0" bgcolor="#0e0c3c">
    <tbody>
    <tr>
    <td class="hs_padded" style="border-collapse: collapse; font-family: Arial, sans-serif; font-size: 16px; color: #23496d; word-break: break-word; padding: 10px 20px; width: 551px;">
    <table class="hs_cos_wrapper_type_social_module" style="border-collapse: collapse; width: auto; text-align: right; border-spacing: 0px !important;" role="presentation" width="auto" align="right">
    <tbody>
    <tr align="right">
    <td style="border-collapse: collapse; mso-line-height-rule: exactly; font-family: Arial, sans-serif; font-size: 16px; color: #23496d; word-break: break-word;">
    <table class="hs_cos_wrapper_type_social_module_single" style="border-spacing: 0 !important; border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt; width: auto; text-align: right;" role="presentation" width="auto" align="left">
    <tbody>
    <tr align="right">
    <td class="display_block_on_small_screens" style="border-collapse: collapse; mso-line-height-rule: exactly; font-family: Arial, sans-serif; font-size: 16px; color: #23496d; word-break: break-word; padding: 8px 8px; line-height: 1; vertical-align: middle;" valign="middle"><a style="color: #00a4bd; mso-line-height-rule: exactly; text-decoration: none !important;" href="https://www.linkedin.com/in/ofimundo/?utm_source=hs_email&amp;utm_medium=email&amp;_hsenc=p2ANqtz-_l-x476YgqLPvg-rV4n8FP5NOpp4th9WWvwhC6vJl0rfgKgY2LEikbyvZuEeQCDTUfK7FU" target="_blank" rel="noopener" data-hs-link-id="0"> &nbsp;</a>
    <div id="hs_cos_wrapper_module_16085056048514" class="hs_cos_wrapper hs_cos_wrapper_widget hs_cos_wrapper_type_module" style="color: inherit; font-size: inherit; line-height: inherit; text-align: left;" data-hs-cos-general-type="widget" data-hs-cos-type="module"><span style="color: #ffffff;"> <strong>Tu transformaci&oacute;n, nuestra pasi&oacute;n &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</strong></span></div>
    </td>
    </tr>
    </tbody>
    </table>
    </td>
    <td style="border-collapse: collapse; mso-line-height-rule: exactly; font-family: Arial, sans-serif; font-size: 16px; color: #23496d; word-break: break-word;">
    <table class="hs_cos_wrapper_type_social_module_single" style="border-spacing: 0 !important; border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt; width: auto; text-align: right;" role="presentation" width="auto" align="right">
    <tbody>
    <tr align="right">
    <td class="display_block_on_small_screens" style="border-collapse: collapse; mso-line-height-rule: exactly; font-family: Arial, sans-serif; font-size: 16px; color: #23496d; word-break: break-word; padding: 8px 8px; line-height: 1; vertical-align: middle;" valign="middle"><a style="color: #00a4bd; mso-line-height-rule: exactly; text-decoration: none !important;" href="https://www.linkedin.com/company/ofimundo" target="_blank" rel="noopener" data-hs-link-id="0"> <img style="outline: none; text-decoration: none; -ms-interpolation-mode: bicubic; border: none; width: auto!important; height: 30px!important; vertical-align: middle;" src="https://hs-8894307.f.hubspotstarter.net/hub/8894307/hubfs/icon_linkedin.png?upscale=true&amp;height=60&amp;upscale=true&amp;name=icon_linkedin.png" height="30" /> </a></td>
    </tr>
    </tbody>
    </table>
    </td>
    <td style="border-collapse: collapse; mso-line-height-rule: exactly; font-family: Arial, sans-serif; font-size: 16px; color: #23496d; word-break: break-word;">
    <table class="hs_cos_wrapper_type_social_module_single" style="border-spacing: 0 !important; border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt; width: auto; text-align: right;" role="presentation" width="auto" align="right">
    <tbody>
    <tr align="right">
    <td class="display_block_on_small_screens" style="border-collapse: collapse; mso-line-height-rule: exactly; font-family: Arial, sans-serif; font-size: 16px; color: #23496d; word-break: break-word; padding: 8px 8px; line-height: 1; vertical-align: middle;" valign="middle"><a style="color: #00a4bd; mso-line-height-rule: exactly; text-decoration: none !important;" href="https://www.youtube.com/channel/UCWGwi_MXenYw1frO_wXAoDg/featured?utm_source=hs_email&amp;utm_medium=email&amp;_hsenc=p2ANqtz-_l-x476YgqLPvg-rV4n8FP5NOpp4th9WWvwhC6vJl0rfgKgY2LEikbyvZuEeQCDTUfK7FU" target="_blank" rel="noopener" data-hs-link-id="0"> <img style="outline: none; text-decoration: none; -ms-interpolation-mode: bicubic; border: none; width: auto!important; height: 30px!important; vertical-align: middle;" src="https://hs-8894307.f.hubspotstarter.net/hub/8894307/hubfs/icon_youtube.png?upscale=true&amp;height=60&amp;upscale=true&amp;name=icon_youtube.png" height="30" /> </a></td>
    </tr>
    </tbody>
    </table>
    </td>
    <td style="border-collapse: collapse; mso-line-height-rule: exactly; font-family: Arial, sans-serif; font-size: 16px; color: #23496d; word-break: break-word;">
    <table class="hs_cos_wrapper_type_social_module_single" style="border-spacing: 0 !important; border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt; width: auto; text-align: right;" role="presentation" width="auto" align="right">
    <tbody>
    <tr align="right">
    <td class="display_block_on_small_screens" style="border-collapse: collapse; mso-line-height-rule: exactly; font-family: Arial, sans-serif; font-size: 16px; color: #23496d; word-break: break-word; padding: 8px 8px; line-height: 1; vertical-align: middle;" valign="middle"><a style="color: #00a4bd; mso-line-height-rule: exactly; text-decoration: none !important;" href="http://ofimundo.cl/?utm_source=hs_email&amp;utm_medium=email&amp;_hsenc=p2ANqtz-_l-x476YgqLPvg-rV4n8FP5NOpp4th9WWvwhC6vJl0rfgKgY2LEikbyvZuEeQCDTUfK7FU" target="_blank" rel="noopener" data-hs-link-id="0"> <img style="outline: none; text-decoration: none; -ms-interpolation-mode: bicubic; border: none; width: auto!important; height: 30px!important; vertical-align: middle;" src="https://hs-8894307.f.hubspotstarter.net/hub/8894307/hubfs/icon_web.png?upscale=true&amp;height=60&amp;upscale=true&amp;name=icon_web.png" height="30" /> </a></td>
    </tr>
    </tbody>
    </table>
    </td>
    <td style="border-collapse: collapse; mso-line-height-rule: exactly; font-family: Arial, sans-serif; font-size: 16px; color: #23496d; word-break: break-word;">
    <table class="hs_cos_wrapper_type_social_module_single" style="border-spacing: 0 !important; border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt; width: auto; text-align: right;" role="presentation" width="auto" align="right">
    <tbody>
    <tr align="right">
    <td class="display_block_on_small_screens" style="border-collapse: collapse; mso-line-height-rule: exactly; font-family: Arial, sans-serif; font-size: 16px; color: #23496d; word-break: break-word; padding: 8px 8px; line-height: 1; vertical-align: middle;" valign="middle"><a style="color: #00a4bd; mso-line-height-rule: exactly; text-decoration: none !important;" href="mailto:cliente@ofimundo.cl" target="_blank" rel="noopener" data-hs-link-id="0"> <img style="outline: none; text-decoration: none; -ms-interpolation-mode: bicubic; border: none; width: auto!important; height: 30px!important; vertical-align: middle;" src="https://hs-8894307.f.hubspotstarter.net/hub/8894307/hubfs/icon_correo.png?upscale=true&amp;height=60&amp;upscale=true&amp;name=icon_correo.png" height="30" /> </a></td>
    </tr>
    </tbody>
    </table>
    </td>
    <td style="border-collapse: collapse; mso-line-height-rule: exactly; font-family: Arial, sans-serif; font-size: 16px; color: #23496d; word-break: break-word;">
    <table class="hs_cos_wrapper_type_social_module_single" style="border-spacing: 0 !important; border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt; width: auto; text-align: right;" role="presentation" width="auto" align="right">
    <tbody>
    <tr align="right">
    <td class="display_block_on_small_screens" style="border-collapse: collapse; mso-line-height-rule: exactly; font-family: Arial, sans-serif; font-size: 16px; color: #23496d; word-break: break-word; padding: 8px 8px; line-height: 1; vertical-align: middle;" valign="middle"><a style="color: #00a4bd; mso-line-height-rule: exactly; text-decoration: none !important;" href="tel:+56228104700" target="_blank" rel="noopener" data-hs-link-id="0"> <img style="outline: none; text-decoration: none; -ms-interpolation-mode: bicubic; border: none; width: auto!important; height: 30px!important; vertical-align: middle;" src="https://hs-8894307.f.hubspotstarter.net/hub/8894307/hubfs/icon_telefono.png?upscale=true&amp;height=60&amp;upscale=true&amp;name=icon_telefono.png" height="30" /> </a></td>
    </tr>
    </tbody>
    </table>
    </td>
    </tr>
    </tbody>
    </table>
    </td>
    </tr>
    </tbody>
    </table>
    </div>
    <p style="font-family: Arial; font-size: 10px; color: #7c7c7c; text-align: center; padding-top: 3px;">Este correo ha sido generado de forma autom&aacute;tica por nuestros sistemas. <br /><strong>Por favor no lo respondas. </strong></p>
    </td>
    </tr>
    </tbody>
    </table>`;
}

async function verifyRecaptcha(token: string): Promise<boolean> {
  if (!token) {
    return process.env.NODE_ENV !== "production";
  }
  try {
    const res = await fetch(
      `https://www.google.com/recaptcha/api/siteverify?secret=${encodeURIComponent(
        RECAPTCHA_SECRET
      )}&response=${encodeURIComponent(token)}`,
      { method: "POST" }
    );
    const data = await res.json();
    if (!data.success && process.env.NODE_ENV !== "production") {
      console.warn("Aviso reCAPTCHA en entorno no productivo:", data);
      return true;
    }
    return !!data.success;
  } catch (err) {
    console.error("Error al validar captcha:", err);
    return false;
  }
}

async function sendEmailViaSmtp(
  recipients: string[],
  subject: string,
  html: string,
  attachment?: { filename: string; content: Buffer }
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
    });

    const attachments = attachment ? [attachment] : [];

    await transporter.sendMail({
      from: `"Punto etico" <${SMTP_USER}>`,
      to: recipients.join(", "),
      subject,
      html,
      text: "Hemos recibido tu mensaje, gracias por tu información.",
      attachments,
    });

    console.log("Correo de Punto Ético enviado exitosamente vía SMTP.");
    return true;
  } catch (err) {
    console.warn("Falló el envío por SMTP en Punto Ético:", err);
    return false;
  }
}

async function getGraphToken(): Promise<string | null> {
  if (!CLIENT_ID || !CLIENT_SECRET || !TENANT_ID) return null;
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
    return result?.accessToken || null;
  } catch (err) {
    console.warn("No se pudo obtener token de Graph para Punto Ético:", err);
    return null;
  }
}

async function sendEmailViaGraph(
  recipients: string[],
  subject: string,
  html: string,
  attachment?: { filename: string; content: Buffer }
): Promise<boolean> {
  try {
    const token = await getGraphToken();
    if (!token) return false;

    const attachments = attachment
      ? [
          {
            "@odata.type": "#microsoft.graph.fileAttachment",
            name: attachment.filename,
            contentType: "application/octet-stream",
            contentBytes: attachment.content.toString("base64"),
          },
        ]
      : [];

    const body = {
      message: {
        subject,
        from: {
          emailAddress: {
            address: EMAIL_FROM_GRAPH,
            name: "Punto etico",
          },
        },
        toRecipients: recipients.map((email) => ({
          emailAddress: { address: email, name: email },
        })),
        body: {
          contentType: "html",
          content: html,
        },
        attachments,
      },
      saveToSentItems: false,
    };

    const res = await fetch(
      `${GRAPH_BASE_URL}/users/${encodeURIComponent(
        EMAIL_FROM_GRAPH
      )}/sendMail`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      }
    );

    return res.status === 202 || res.status === 200;
  } catch (err) {
    console.warn("Falló el envío por Microsoft Graph:", err);
    return false;
  }
}

export async function POST(request: NextRequest) {
  const referer = request.headers.get("referer") || "";
  const acceptsJson = (request.headers.get("accept") || "").includes(
    "application/json"
  );

  const makeRedirect = (enviado: string, mensaje?: string) => {
    let url = "/puntoetico?enviado=" + encodeURIComponent(enviado);
    if (mensaje) {
      url += "&mensaje=" + encodeURIComponent(mensaje);
    }
    return NextResponse.redirect(new URL(url, request.url), 303);
  };

  try {
    let nombre = "";
    let apellidos = "";
    let rut = "";
    let telefono = "";
    let email = "";
    let motivo = "";
    let denunciado = "";
    let fecha = "";
    let reclamo = "";
    let recaptchaToken = "";
    let attachment: { filename: string; content: Buffer } | undefined =
      undefined;

    const contentType = request.headers.get("content-type") || "";

    if (contentType.includes("application/json")) {
      const json = await request.json();
      nombre = json.nombre || "";
      apellidos = json.apellidos || "";
      rut = json.rut || "";
      telefono = json.telefono || "";
      email = json.email || "";
      motivo = json.motivo || "";
      denunciado = json.denunciado || "";
      fecha = json.fecha || "";
      reclamo = json.reclamo || "";
      recaptchaToken = json["g-recaptcha-response"] || "";
    } else {
      const formData = await request.formData();
      nombre = (formData.get("nombre") as string) || "";
      apellidos = (formData.get("apellidos") as string) || "";
      rut = (formData.get("rut") as string) || "";
      telefono = (formData.get("telefono") as string) || "";
      email = (formData.get("email") as string) || "";
      motivo = (formData.get("motivo") as string) || "";
      denunciado = (formData.get("denunciado") as string) || "";
      fecha = (formData.get("fecha") as string) || "";
      reclamo = (formData.get("reclamo") as string) || "";
      recaptchaToken =
        (formData.get("g-recaptcha-response") as string) || "";

      const file = formData.get("adjunto");
      if (file && typeof file === "object" && "arrayBuffer" in file) {
        const uploadedFile = file as File;
        if (uploadedFile.size > 0) {
          if (uploadedFile.size > 1024 * 1024) {
            const err = "Lo sentimos, el archivo adjunto es mayor a 1 MB";
            if (!acceptsJson) return makeRedirect("no", err);
            return NextResponse.json(
              { success: false, message: err },
              { status: 400 }
            );
          }
          const bytes = await uploadedFile.arrayBuffer();
          attachment = {
            filename: uploadedFile.name,
            content: Buffer.from(bytes),
          };
        }
      }
    }

    const isValidCaptcha = await verifyRecaptcha(recaptchaToken);
    if (!isValidCaptcha) {
      const err = "CAPTCHA NO VÁLIDO";
      if (!acceptsJson) return makeRedirect("no", err);
      return NextResponse.json(
        { success: false, message: err },
        { status: 400 }
      );
    }

    if (!email) {
      if (!acceptsJson) return makeRedirect("no", "El correo es obligatorio");
      return NextResponse.json(
        { success: false, message: "El correo es obligatorio" },
        { status: 400 }
      );
    }

    const htmlBody = generateHtmlEmail({
      nombre,
      apellidos,
      rut,
      telefono,
      email,
      motivo,
      denunciado,
      fecha,
      reclamo,
    });

    const subject = "Denuncia recibida - Ofimundo";
    const recipients = ["puntoetico@ofimundo.cl", email];

    let sent = await sendEmailViaSmtp(
      recipients,
      subject,
      htmlBody,
      attachment
    );

    if (!sent) {
      console.warn(
        "Intentando fallback con Microsoft Graph para Punto Ético..."
      );
      sent = await sendEmailViaGraph(
        recipients,
        subject,
        htmlBody,
        attachment
      );
    }

    if (!sent) {
      const err = "No fue posible enviar el correo en este momento";
      if (!acceptsJson) return makeRedirect("no", err);
      return NextResponse.json(
        { success: false, message: err },
        { status: 500 }
      );
    }

    if (!acceptsJson) {
      return makeRedirect("OK");
    }

    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    const errorMsg =
      err instanceof Error ? err.message : "Error inesperado al enviar";
    console.error("Error en /api/puntoetico:", err);
    if (!acceptsJson) {
      return makeRedirect("no", errorMsg);
    }
    return NextResponse.json(
      { success: false, message: errorMsg },
      { status: 500 }
    );
  }
}

