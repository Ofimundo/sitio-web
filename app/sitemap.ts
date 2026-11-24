import type { MetadataRoute } from "next"
import { getEquipos } from "@/lib/data"
import { getSalas } from "@/lib/salas"
import { getAutomatizaciones } from "@/lib/automatizaciones"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.ofimundo.cl"
  const now = new Date()

  // 1. Páginas estáticas principales
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/catalogo`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/especial-arriendo-impresoras`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/soluciones`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/somos-ofimundo`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contacto`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/conoce-tu-factura`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/politica-de-privacidad`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/puntoetico`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/correlavoz`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/solicita-tu-prueba`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ]

  // 2. Equipos MPS dinámicos (/equipo/[id])
  let equipoRoutes: MetadataRoute.Sitemap = []
  try {
    const { equipos } = await getEquipos({ limit: 500 })
    equipoRoutes = (equipos || []).map((e) => ({
      url: `${baseUrl}/equipo/${e.ID_Producto}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    }))
  } catch (err) {
    console.error("[sitemap] Error cargando equipos:", err)
  }

  // 3. Salas colaborativas dinámicas (/salas/[slug])
  let salaRoutes: MetadataRoute.Sitemap = []
  try {
    const salas = await getSalas()
    salaRoutes = (salas || []).map((s) => ({
      url: `${baseUrl}/salas/${s.Slug || s.Slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    }))
  } catch (err) {
    console.error("[sitemap] Error cargando salas:", err)
  }

  // 4. Automatizaciones dinámicas (/automatizaciones/[slug])
  let autoRoutes: MetadataRoute.Sitemap = []
  try {
    const autos = await getAutomatizaciones()
    autoRoutes = (autos || []).map((a) => ({
      url: `${baseUrl}/automatizaciones/${a.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    }))
  } catch (err) {
    console.error("[sitemap] Error cargando automatizaciones:", err)
  }

  return [...staticRoutes, ...equipoRoutes, ...salaRoutes, ...autoRoutes]
}

