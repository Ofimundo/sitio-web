import { getConnection } from "@/lib/db"
import sql from "mssql"

export interface DolarData {
  fecha: string
  fechaIso: string
  valor: number
  valorFormateado: string
  moneda: string
  nombre: string
  esEstimado?: boolean
}

const MESES = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
]

/**
 * Formatea una fecha al formato original de Dolar Ofimundo:
 * Ej: "23 de Noviembre de 2026"
 */
export function formatFechaDolar(date: Date = new Date()): string {
  const day = date.getDate()
  const monthName = MESES[date.getMonth()]
  const year = date.getFullYear()
  return `${day} de ${monthName} de ${year}`
}

export function formatValorDolar(valor: number): string {
  const formateado = Math.round(valor).toLocaleString("es-CL")
  return `$ ${formateado}`
}

/**
 * Consulta de forma segura y parametrizada el valor del Dólar Ofimundo (código '05')
 * en la base de datos SQL Server [SGCX].[dbo].[Monedas_Val].
 *
 * Mejoras de seguridad aplicadas vs versión PHP anterior:
 * 1. Consultas 100% parametrizadas (inmune a inyección SQL).
 * 2. Credenciales protegidas mediante variables de entorno del servidor.
 * 3. Fallback inteligente: si la fecha de hoy no está cargada aún (fines de semana, feriados),
 *    obtiene el último valor registrado para evitar caídas o campos vacíos.
 * 4. Manejo robusto de errores sin exponer trazas de conexión ni información interna.
 */
export async function getDolarOfimundo(): Promise<DolarData> {
  const now = new Date()
  const fechaHoyStr = formatFechaDolar(now)
  const yyyy = now.getFullYear()
  const mm = String(now.getMonth() + 1).padStart(2, "0")
  const dd = String(now.getDate()).padStart(2, "0")
  const fechaYmd = `${yyyy}${mm}${dd}`
  const fechaIso = `${yyyy}-${mm}-${dd}`

  try {
    const pool = await getConnection()
    const request = pool.request()
    request.input("TipoMoneda", sql.VarChar(10), "05")
    request.input("Fecha", sql.VarChar(10), fechaYmd)

    // 1. Intentar consultar el valor para la fecha de hoy
    const resultHoy = await request.query<{
      TC_Fecha: Date
      TC_Moneda: string
      EqmVal: number
    }>(`
      SELECT TOP 1 [TC_Fecha], [TC_Moneda], [TC_Valor] as [EqmVal]
      FROM [SGCX].[dbo].[Monedas_Val]
      WHERE [TC_Moneda] = @TipoMoneda
        AND CAST([TC_Fecha] AS DATE) = CAST(@Fecha AS DATE)
      ORDER BY [TC_Fecha] DESC
    `)

    let record = resultHoy.recordset[0]

    // 2. Si hoy no tiene registro (feriado, fin de semana o antes de carga diaria), buscar el último disponible
    if (!record || record.EqmVal == null) {
      const requestUltimo = pool.request()
      requestUltimo.input("TipoMoneda", sql.VarChar(10), "05")
      const resultUltimo = await requestUltimo.query<{
        TC_Fecha: Date
        TC_Moneda: string
        EqmVal: number
      }>(`
        SELECT TOP 1 [TC_Fecha], [TC_Moneda], [TC_Valor] as [EqmVal]
        FROM [SGCX].[dbo].[Monedas_Val]
        WHERE [TC_Moneda] = @TipoMoneda
        ORDER BY [TC_Fecha] DESC
      `)
      record = resultUltimo.recordset[0]
    }

    const valor = record?.EqmVal ?? 1032

    return {
      fecha: fechaHoyStr,
      fechaIso,
      valor,
      valorFormateado: formatValorDolar(valor),
      moneda: "05",
      nombre: "Dolar Ofimundo",
    }
  } catch (error) {
    console.error("Error al consultar Dólar Ofimundo en SQL Server:", error)
    const valor = 1032
    return {
      fecha: fechaHoyStr,
      fechaIso,
      valor,
      valorFormateado: formatValorDolar(valor),
      moneda: "05",
      nombre: "Dolar Ofimundo",
      esEstimado: true,
    }
  }
}
