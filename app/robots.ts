import type { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.ofimundo.cl"

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/cotizar-",
        "/que-se-note",
        "/especial-arriendo-impresoras/formulario-enviado*",
      ],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}

