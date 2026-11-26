import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["mssql", "tedious"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  async redirects() {
    return [];
  },
  async rewrites() {
    return [
      {
        source: "/puntoetico",
        destination: "/puntoetico/index.html",
      },
      {
        source: "/puntoetico/",
        destination: "/puntoetico/index.html",
      },
      {
        source: "/punto-etico",
        destination: "/puntoetico/index.html",
      },
      {
        source: "/punto-etico/",
        destination: "/puntoetico/index.html",
      },
      {
        source: "/puntoetico/index.php",
        destination: "/puntoetico/index.html",
      },
      {
        source: "/puntoetico/correo.php",
        destination: "/api/puntoetico",
      },
      {
        source: "/correo.php",
        destination: "/api/puntoetico",
      },
      {
        source: "/especial-arriendo-impresoras",
        destination: "/especial-arriendo-impresoras/index.html",
      },
      {
        source: "/especial-arriendo-impresoras/",
        destination: "/especial-arriendo-impresoras/index.html",
      },
      {
        source: "/especial-arriendo-impresoras/formulario.php",
        destination: "/api/especial-arriendo-impresoras/formulario",
      },
      {
        source: "/especial-arriendo-impresoras/formulario-enviado",
        destination: "/especial-arriendo-impresoras/formulario-enviado.html",
      },
      {
        source: "/formulario.php",
        destination: "/api/especial-arriendo-impresoras/formulario",
      },
      {
        source: "/correlavoz",
        destination: "/correlavoz/index.html",
      },
      {
        source: "/correlavoz/",
        destination: "/correlavoz/index.html",
      },
      {
        source: "/corre-la-voz",
        destination: "/correlavoz/index.html",
      },
      {
        source: "/corre-la-voz/",
        destination: "/correlavoz/index.html",
      },
      {
        source: "/solicita-tu-prueba",
        destination: "/solicita-tu-prueba/index.html",
      },
      {
        source: "/solicita-tu-prueba/",
        destination: "/solicita-tu-prueba/index.html",
      },
      {
        source: "/solicita-tu-prueba/formulario.php",
        destination: "/api/solicita-tu-prueba/formulario",
      },
      {
        source: "/solicita-tu-prueba/formulario-enviado",
        destination: "/solicita-tu-prueba/formulario-enviado.html",
      },
      {
        source: "/solicita-tu-prueba/formulario-enviado.html",
        destination: "/solicita-tu-prueba/formulario-enviado.html",
      },
      {
        source: "/micuenta/application/correlavoz.php",
        destination: "/correlavoz/index.html",
      },
      {
        source: "/micuenta/application/correlavoz.php/",
        destination: "/correlavoz/index.html",
      },
      {
        source: "/micuenta/application/correlavoz",
        destination: "/correlavoz/index.html",
      },
      {
        source: "/micuenta/application/correlavoz/",
        destination: "/correlavoz/index.html",
      },
    ];
  },
};

export default nextConfig;
