import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  async rewrites() {
    return [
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
    ];
  },
};

export default nextConfig;
