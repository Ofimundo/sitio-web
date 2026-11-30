import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

/**
 * Valida un RUT chileno usando el algoritmo Módulo 11.
 * Acepta formatos con o sin puntos y guión (ej: 76.123.456-0, 76123456-0).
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

    // Normalizar RUT y preparar datos para el endpoint de captación
    const rutNormalizado = formatearRut(payload.rut);
    const dataToSend = {
      nombre: payload.nombre,
      rut: rutNormalizado,
      empresa: payload.empresa,
      telefono: telDigits,
      email: payload.email,
    };

    // 5. Reenviar al endpoint externo de captación (Stuedemann S.A.)
    // El backend de Stuedemann se encarga de inyectar en el CRM de Softland y despachar el correo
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
      console.warn("[Solicita tu Prueba] Error conectando con endpoint de captación:", upstreamErr);
      return NextResponse.json(
        {
          status: 500,
          error: "El servicio de captación no se encuentra disponible temporalmente.",
          response: { error: "Servicio externo no disponible" },
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      status: upstreamStatus >= 200 && upstreamStatus < 300 ? 200 : upstreamStatus,
      success: upstreamStatus >= 200 && upstreamStatus < 300,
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
