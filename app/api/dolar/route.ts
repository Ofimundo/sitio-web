import { NextResponse } from "next/server"
import { getDolarOfimundo } from "@/lib/dolar"

export const dynamic = "force-dynamic"
export const revalidate = 60 // Revalidar cada 60 segundos

/**
 * GET /api/dolar
 * Retorna el valor actual del Dólar Ofimundo en formato JSON seguro.
 */
export async function GET() {
  try {
    const data = await getDolarOfimundo()
    return NextResponse.json(
      {
        success: true,
        ...data,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        },
      }
    )
  } catch (error) {
    console.error("API /api/dolar error:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Error interno al obtener el tipo de cambio",
      },
      { status: 500 }
    )
  }
}
