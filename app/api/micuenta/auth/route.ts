import { NextRequest, NextResponse } from "next/server";
import { getConnection } from "@/lib/db";
import sql from "mssql";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const email = String(body.email ?? "").trim();
    const password = String(body.password ?? "").trim();

    if (!email || !password) {
      return NextResponse.json(
        {
          success: false,
          error: "Debe ingresar su correo electrónico y contraseña.",
        },
        { status: 400 }
      );
    }

    const pool = await getConnection();
    const req = pool.request();
    req.input("email", sql.VarChar(100), email);
    req.input("pws", sql.VarChar(100), password);

    const result = await req.execute("[MI_CUENTA].[dbo].[PA_SEL_VALIDA_USUARIO]");

    if (!result.recordset || result.recordset.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: "Credenciales incorrectas. Verifique su correo electrónico y contraseña.",
        },
        { status: 401 }
      );
    }

    const user = result.recordset[0];

    // Verificar si el usuario está bloqueado o inactivo (0: Inactivo, 4: Bloqueado)
    if (user.CDG_ESTADO_USUARIO === 0 || user.CDG_ESTADO_USUARIO === "0" || user.CDG_ESTADO_USUARIO === 4 || user.CDG_ESTADO_USUARIO === "4") {
      return NextResponse.json(
        {
          success: false,
          error: "Su cuenta de usuario se encuentra inactiva o bloqueada en el portal Mi Cuenta.",
        },
        { status: 403 }
      );
    }

    const nombreCompleto = [user.NMBR, user.APLL]
      .filter(Boolean)
      .map((s) => String(s).trim())
      .join(" ") || email.split("@")[0];

    // Buscar empresa y RUT asociados
    let nombreEmpresa = "OFIMUNDO S.A.";
    let rutEmpresa = "96.502.540-5";

    try {
      const empReq = pool.request();
      empReq.input("idUsuario", sql.BigInt, user.CDG_USUARIO);
      const empRes = await empReq.query(`
        SELECT TOP 1 e.CodAux AS CODIGO_EMPRESA, e.NomAux AS NOMBRE_EMPRESA, e.RutAux AS RUT_EMPRESA
        FROM [MI_CUENTA].[dbo].[EUSEM] u
        LEFT JOIN [MI_CUENTA].[dbo].[ECWTX] e 
          ON (e.CodAux = u.CDG_CLIENTE collate SQL_Latin1_General_CP1_CI_AI)
        WHERE u.CDG_USUARIO = @idUsuario
      `);

      if (empRes.recordset && empRes.recordset.length > 0 && empRes.recordset[0].NOMBRE_EMPRESA) {
        nombreEmpresa = String(empRes.recordset[0].NOMBRE_EMPRESA).trim();
        rutEmpresa = String(empRes.recordset[0].RUT_EMPRESA || empRes.recordset[0].CODIGO_EMPRESA).trim();
      } else if (!email.toLowerCase().endsWith("@ofimundo.cl")) {
        nombreEmpresa = "Cliente Registrado";
        rutEmpresa = user.CDG_CLIENTE && user.CDG_CLIENTE !== "1-9" ? user.CDG_CLIENTE : "76.123.456-7";
      }
    } catch (empErr) {
      console.warn("[Mi Cuenta Auth] Aviso al obtener empresa:", empErr);
    }

    // Teléfono
    let telefono = user.TLFN ? String(user.TLFN).trim() : "";
    if (telefono.startsWith("569") && telefono.length === 11) {
      telefono = telefono.slice(2); // Dejar en formato 9XXXXXXXX
    }

    return NextResponse.json({
      success: true,
      usuario: {
        id: user.CDG_USUARIO,
        nombre: nombreCompleto,
        empresa: nombreEmpresa,
        rutCliente: rutEmpresa,
        email: user.CRR || email,
        telefono: telefono || "912345678",
        token: `mco_${user.CDG_USUARIO}_${Date.now()}`,
      },
    });
  } catch (error) {
    console.error("[Mi Cuenta Auth] Error inesperado en autenticación:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Error interno del servidor al procesar la autenticación.",
      },
      { status: 500 }
    );
  }
}
