import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Limpiar punto accidental al final generado por copiar desde tablas de QA (ej: correlavoz.php.)
  if (pathname.endsWith(".")) {
    const cleanPath = pathname.replace(/\.+$/, "");
    return NextResponse.redirect(new URL(cleanPath + request.nextUrl.search, request.url));
  }

  // 2. Rutas de Mi Cuenta Correlavoz
  if (pathname.startsWith("/micuenta/application/correlavoz")) {
    return NextResponse.rewrite(new URL("/correlavoz/index.html", request.url));
  }

  // 3. Rutas de Solicita tu Prueba - Endpoint de formulario (GET y POST)
  if (pathname === "/solicita-tu-prueba/formulario.php" || pathname === "/solicita-tu-prueba/formulario") {
    return NextResponse.rewrite(new URL("/api/solicita-tu-prueba/formulario", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/micuenta/application/:path*",
    "/solicita-tu-prueba/:path*",
  ],
};
