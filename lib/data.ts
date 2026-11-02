import { executeQuery } from "./db"
import { mapProducto, type ProductoRow, QUERY_PRODUCTOS_CON_DETALLE, VISTA_PRODUCTO_DETALLE, VISTA_PRODUCTOS } from "./productos"
import equiposFallback from "../data/equipos.json"
import type { Equipo, Marca, FiltrosEquipo } from "./types"

function normalize(value: string | undefined | null) {
  return (value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es-CL").trim()
}

// Obtener equipos con filtros opcionales consultando directamente la base de datos (con fallback local)
export async function getEquipos(filtros?: FiltrosEquipo): Promise<{ equipos: Equipo[]; total: number }> {
  try {
    let rows: ProductoRow[] = []
    try {
      rows = await executeQuery<ProductoRow>(QUERY_PRODUCTOS_CON_DETALLE)
    } catch {
      rows = await executeQuery<ProductoRow>(`SELECT * FROM ${VISTA_PRODUCTO_DETALLE}`)
    }

    let equipos: Equipo[] = []
    if (rows && rows.length > 0) {
      equipos = rows.map(mapProducto)
    } else if (equiposFallback && equiposFallback.length > 0) {
      equipos = equiposFallback as Equipo[]
    }

    const tipoFiltro = normalize(filtros?.tipo)
    const marcaFiltro = normalize(filtros?.marca)
    const tecnologiaFiltro = normalize(filtros?.tecnologia)
    const colorFiltro = normalize(filtros?.color)
    const searchFiltro = normalize(filtros?.search)
    const limit = filtros?.limit ?? 9999
    const offset = filtros?.offset ?? 0

    const filtrados = equipos.filter((equipo) => {
      const normTipo = normalize(equipo.Tipo_Equipo)
      const matchesTipo = !tipoFiltro || (tipoFiltro === "mps" ? (normTipo === "multifuncional" || normTipo === "impresora") : normTipo === tipoFiltro)
      const matchesMarca = !marcaFiltro || normalize(equipo.Nombre_Marca) === marcaFiltro
      const matchesTecnologia = !tecnologiaFiltro || normalize(equipo.Tecnologia_Equipo) === tecnologiaFiltro
      const matchesColor = !colorFiltro || normalize(equipo.Color_Equipo) === colorFiltro
      const haystack = normalize(`${equipo.Nombre_Equipo} ${equipo.Nombre_Marca} ${equipo.Descripcion_Equipo}`)
      const matchesSearch = !searchFiltro || haystack.includes(searchFiltro)
      return matchesTipo && matchesMarca && matchesTecnologia && matchesColor && matchesSearch
    })

    return {
      equipos: filtrados.slice(offset, offset + limit),
      total: filtrados.length,
    }
  } catch (error) {
    console.warn("[getEquipos] Error al consultar la BD, usando fallback estático:", error)
    const fallbackList = (equiposFallback as Equipo[]) || []
    return {
      equipos: fallbackList.slice(0, filtros?.limit ?? 6),
      total: fallbackList.length,
    }
  }
}

// Obtener un equipo por ID directamente de la BD (con fallback local)
export async function getEquipoById(id: string): Promise<Equipo | null> {
  try {
    let rows: ProductoRow[] = []
    try {
      rows = await executeQuery<ProductoRow>(
        `${QUERY_PRODUCTOS_CON_DETALLE} WHERE v.id_producto = @id`,
        { id }
      )
    } catch {
      rows = await executeQuery<ProductoRow>(
        `SELECT * FROM ${VISTA_PRODUCTO_DETALLE} WHERE id_producto = @id`,
        { id }
      )
    }

    if (rows && rows.length > 0) {
      return mapProducto(rows[0])
    }

    const fallbackList = (equiposFallback as Equipo[]) || []
    const fallbackFound = fallbackList.find((e) => String(e.ID_Producto).toLowerCase().trim() === id.toLowerCase().trim())
    return fallbackFound || null
  } catch (error) {
    console.warn("[getEquipoById] Error al consultar la BD, usando fallback estático:", error)
    const fallbackList = (equiposFallback as Equipo[]) || []
    return fallbackList.find((e) => String(e.ID_Producto).toLowerCase().trim() === id.toLowerCase().trim()) || null
  }
}

// Obtener todas las marcas directamente de la BD
export async function getMarcas(): Promise<Marca[]> {
  try {
    const rows = await executeQuery<ProductoRow>(`SELECT * FROM ${VISTA_PRODUCTOS}`)
    const nombres = [...new Set(rows.map((row) => row.marca?.trim()).filter((marca): marca is string => Boolean(marca)))].sort((a, b) => a.localeCompare(b, "es"))
    return nombres.map((Nombre_Marca, index) => ({ ID_Marca: index + 1, Nombre_Marca, Sitio_Web: null, Fecha_Registro: null, Activo: true }))
  } catch (error) {
    console.warn("[getMarcas] Error al consultar marcas en BD:", error)
    const fallbackList = (equiposFallback as Equipo[]) || []
    const nombres = [...new Set(fallbackList.map((e) => e.Nombre_Marca?.trim()).filter((marca): marca is string => Boolean(marca)))].sort((a, b) => a.localeCompare(b, "es"))
    return nombres.map((Nombre_Marca, index) => ({ ID_Marca: index + 1, Nombre_Marca, Sitio_Web: null, Fecha_Registro: null, Activo: true }))
  }
}

// Obtener filtros disponibles directamente
export async function getFiltrosDisponibles(): Promise<{
  tipos: string[]
  marcas: string[]
  tecnologias: string[]
  colores: string[]
}> {
  try {
    const rows = await executeQuery<ProductoRow>(`SELECT * FROM ${VISTA_PRODUCTO_DETALLE}`)
    const equipos = rows.map(mapProducto)
    const unicos = (values: Array<string | undefined>) => {
      const mapa = new Map<string, string>()
      values.filter(Boolean).forEach((value) => {
        const original = value!.trim()
        const clave = normalize(original)
        if (!mapa.has(clave)) mapa.set(clave, original)
      })
      return Array.from(mapa.values()).sort((a, b) => a.localeCompare(b, "es"))
    }
    return {
      tipos: unicos(equipos.map((e) => e.Tipo_Equipo)),
      marcas: unicos(equipos.map((e) => e.Nombre_Marca)),
      tecnologias: unicos(equipos.map((e) => e.Tecnologia_Equipo)),
      colores: unicos(equipos.map((e) => e.Color_Equipo)),
    }
  } catch (error) {
    return { tipos: [], marcas: [], tecnologias: [], colores: [] }
  }
}

// Obtener equipos destacados por categoría
export async function getEquiposDestacados(tipo: string, limit: number = 6): Promise<Equipo[]> {
  const { equipos } = await getEquipos({ tipo, limit })
  return equipos
}
