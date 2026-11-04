import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    let payload: Record<string, string> = {
      nombre: "",
      rut: "",
      empresa: "",
      telefono: "",
      email: "",
      busqueda: "",
      interes: "",
    };

    const contentType = request.headers.get("content-type") || "";

    if (contentType.includes("application/json")) {
      const json = await request.json();
      payload = {
        nombre: json.nombre ?? "",
        rut: json.rut ?? "",
        empresa: json.empresa ?? "",
        telefono: json.telefono ?? "",
        email: json.email ?? "",
        busqueda: json.busqueda ?? "",
        interes: json.interes ?? "",
      };
    } else {
      const formData = await request.formData();
      payload = {
        nombre: (formData.get("nombre") as string) ?? "",
        rut: (formData.get("rut") as string) ?? "",
        empresa: (formData.get("empresa") as string) ?? "",
        telefono: (formData.get("telefono") as string) ?? "",
        email: (formData.get("email") as string) ?? "",
        busqueda: (formData.get("busqueda") as string) ?? "",
        interes: (formData.get("interes") as string) ?? "",
      };
    }

    const upstreamRes = await fetch("https://stuedemann.cl/api/v1/landing/epson", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    let upstreamData: unknown = null;
    try {
      upstreamData = await upstreamRes.json();
    } catch {
      upstreamData = await upstreamRes.text();
    }

    return NextResponse.json({
      status: upstreamRes.status,
      response: upstreamData,
    });
  } catch (error) {
    console.error("Error al procesar formulario landing epson:", error);
    return NextResponse.json(
      {
        status: 500,
        response: { error: "Error interno del servidor" },
      },
      { status: 500 }
    );
  }
}

