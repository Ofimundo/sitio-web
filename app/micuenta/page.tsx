"use client";

import React, { useState, useEffect, Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

interface UserProfile {
  nombre: string;
  empresa: string;
  rutCliente: string;
  email: string;
  telefono: string;
  token?: string;
  timestamp?: number;
}

function MiCuentaLoginForm() {
  const searchParams = useSearchParams();
  const redirectParam = searchParams.get("redirect") || searchParams.get("returnUrl") || "";
  const errorParam = searchParams.get("error") || "";

  const [activeSession, setActiveSession] = useState<UserProfile | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nombre, setNombre] = useState("");
  const [empresa, setEmpresa] = useState("");
  const [rut, setRut] = useState("");
  const [telefono, setTelefono] = useState("");
  const [showConfig, setShowConfig] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    // Si viene con error de sesión expirada, limpiamos todo
    if (errorParam === "sesion_expirada") {
      try {
        localStorage.removeItem("sesionUsuario");
        sessionStorage.removeItem("sesionUsuario");
        document.cookie = "sesionUsuario=; Max-Age=0; path=/;";
        if (typeof window !== "undefined" && window.location.hostname.endsWith("ofimundo.cl")) {
          document.cookie = "sesionUsuario=; Max-Age=0; path=/; domain=.ofimundo.cl;";
        }
      } catch (_) {}
      setActiveSession(null);
      return;
    }

    // Verificar si ya existe una sesión activa
    try {
      const stored = localStorage.getItem("sesionUsuario") || sessionStorage.getItem("sesionUsuario");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed.email) setEmail(parsed.email);
        if (parsed.nombre) setNombre(parsed.nombre);
        if (parsed.empresa) setEmpresa(parsed.empresa);
        if (parsed.rutCliente) setRut(parsed.rutCliente);
        if (parsed.telefono) setTelefono(parsed.telefono);
        setActiveSession(parsed);
      }
    } catch (_) {}
  }, [errorParam]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const defaultName = email.includes("@") 
      ? email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, c => c.toUpperCase())
      : "Usuario";
    const defaultCompany = email.includes("@") 
      ? (email.split("@")[1].split(".")[0].toUpperCase() + " S.A.") 
      : "Cliente Registrado";

    const sessionData: UserProfile = {
      nombre: nombre.trim() || defaultName,
      empresa: empresa.trim() || defaultCompany,
      rutCliente: rut.trim() || "76.123.456-7",
      email: email.trim(),
      telefono: telefono.trim() || "987654321",
      token: "ofm_session_" + Date.now(),
      timestamp: Date.now(),
    };

    const serialized = JSON.stringify(sessionData);

    // 1. Guardar en storages locales
    localStorage.setItem("sesionUsuario", serialized);
    sessionStorage.setItem("sesionUsuario", serialized);

    // 2. Guardar en cookies (compatible con localhost y con .ofimundo.cl en producción)
    let cookieStr = `sesionUsuario=${encodeURIComponent(serialized)}; path=/; max-age=86400; SameSite=Lax`;
    if (typeof window !== "undefined" && window.location.hostname.endsWith("ofimundo.cl")) {
      cookieStr += "; domain=.ofimundo.cl";
    }
    document.cookie = cookieStr;

    setActiveSession(sessionData);
    setSuccess(true);

    // 3. Redirigir al formulario de Corre la Voz
    setTimeout(() => {
      const target = redirectParam || "/micuenta/application/correlavoz.php";
      window.location.href = target;
    }, 600);
  };

  const handleLogout = () => {
    localStorage.removeItem("sesionUsuario");
    sessionStorage.removeItem("sesionUsuario");
    document.cookie = "sesionUsuario=; Max-Age=0; path=/;";
    if (typeof window !== "undefined" && window.location.hostname.endsWith("ofimundo.cl")) {
      document.cookie = "sesionUsuario=; Max-Age=0; path=/; domain=.ofimundo.cl;";
    }
    setActiveSession(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#120a2e] via-[#1a0f3d] to-[#251052] flex flex-col justify-center items-center px-4 py-12 text-white relative overflow-hidden">
      {/* Círculos decorativos de fondo */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-pink-600/20 rounded-full blur-3xl pointer-events-none" />

      {/* Tarjeta de Login */}
      <div className="w-full max-w-md bg-[#1f1545]/90 backdrop-blur-xl border border-purple-500/30 rounded-3xl p-8 sm:p-10 shadow-2xl relative z-10">
        {/* Logo */}
        <div className="flex flex-col items-center mb-6">
          <Link href="/" className="mb-4 transition-transform hover:scale-105">
            <Image
              src="/img/logo_ofimundo.svg"
              alt="Ofimundo Logo"
              width={180}
              height={45}
              className="h-10 w-auto"
              priority
            />
          </Link>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-900/60 border border-purple-400/30 text-xs font-semibold text-purple-200 uppercase tracking-wider mb-2">
            Portal Mi Cuenta
          </div>
          <h1 className="text-2xl font-extrabold text-white text-center">
            {activeSession ? "Sesión Activa" : "Iniciar Sesión"}
          </h1>
          <p className="text-sm text-purple-200/70 text-center mt-1">
            {activeSession
              ? "Ya estás autenticado en tu cuenta de Ofimundo"
              : "Ingresa a tus servicios y programas exclusivos de cliente"}
          </p>
        </div>

        {/* Notificaciones de estado */}
        {errorParam === "sesion_expirada" && (
          <div className="mb-6 p-3.5 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-200 text-xs flex items-center gap-2.5">
            <span className="text-lg">⚠️</span>
            <span>Tu sesión ha expirado o se ha cerrado correctamente. Inicia sesión nuevamente.</span>
          </div>
        )}

        {redirectParam && errorParam !== "sesion_expirada" && !activeSession && (
          <div className="mb-6 p-3.5 rounded-xl bg-purple-500/20 border border-purple-400/40 text-purple-200 text-xs flex items-center gap-2.5">
            <span className="text-lg">🔒</span>
            <span>Inicia sesión para acceder a <strong>Corre la Voz</strong> con tus datos autocompletados.</span>
          </div>
        )}

        {success && (
          <div className="mb-6 p-3.5 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs flex items-center gap-2.5">
            <span className="text-lg">✅</span>
            <span>Sesión iniciada con éxito. Redirigiendo al formulario...</span>
          </div>
        )}

        {/* Si ya hay sesión activa */}
        {activeSession && !success ? (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-purple-950/60 border border-purple-400/30 text-sm">
              <div className="flex items-center gap-2 text-emerald-400 font-semibold mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Sesión iniciada como:</span>
              </div>
              <div className="text-white font-bold text-base">{activeSession.nombre}</div>
              <div className="text-purple-200 text-xs mt-0.5">{activeSession.empresa}</div>
              <div className="text-purple-300/80 text-xs mt-1">RUT: {activeSession.rutCliente}</div>
              <div className="text-purple-300/80 text-xs">Email: {activeSession.email}</div>
            </div>

            <Link
              href={redirectParam || "/micuenta/application/correlavoz.php"}
              className="w-full py-3.5 px-6 rounded-xl font-bold text-white bg-gradient-to-r from-purple-600 via-purple-500 to-pink-500 hover:opacity-95 shadow-lg shadow-purple-900/40 transition-all transform active:scale-[0.98] flex items-center justify-center gap-2 text-center"
            >
              <span>Ir a Corre la Voz (Datos Rellenos) →</span>
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="w-full py-2.5 px-4 rounded-xl text-xs text-purple-300 hover:text-white hover:bg-white/5 transition border border-purple-400/20"
            >
              Cerrar sesión / Iniciar con otra cuenta
            </button>
          </div>
        ) : (
          /* Formulario de Login */
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-purple-200 mb-1.5 uppercase tracking-wide">
                Correo Electrónico
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu.correo@ofimundo.cl"
                className="w-full px-4 py-3 rounded-xl bg-purple-950/60 border border-purple-400/30 text-white placeholder-purple-300/40 focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 transition-all text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-purple-200 mb-1.5 uppercase tracking-wide">
                Contraseña
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-4 py-3 rounded-xl bg-purple-950/60 border border-purple-400/30 text-white placeholder-purple-300/40 focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 transition-all text-sm"
              />
            </div>

            {/* Acordeón para personalizar datos de autocompletado en pruebas */}
            <div className="pt-1">
              <button
                type="button"
                onClick={() => setShowConfig(!showConfig)}
                className="text-xs text-pink-400 hover:text-pink-300 transition-colors flex items-center gap-1 font-medium"
              >
                <span>{showConfig ? "▲ Ocultar datos del cliente" : "▼ Modificar datos del cliente para el formulario"}</span>
              </button>

              {showConfig && (
                <div className="mt-3 p-3.5 rounded-xl bg-purple-950/40 border border-purple-500/20 space-y-3 text-xs">
                  <div>
                    <label className="block text-purple-300 mb-1">Nombre Completo:</label>
                    <input
                      type="text"
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-purple-900/50 border border-purple-400/20 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-purple-300 mb-1">Empresa:</label>
                    <input
                      type="text"
                      value={empresa}
                      onChange={(e) => setEmpresa(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-purple-900/50 border border-purple-400/20 text-white"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-purple-300 mb-1">RUT Empresa:</label>
                      <input
                        type="text"
                        value={rut}
                        onChange={(e) => setRut(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg bg-purple-900/50 border border-purple-400/20 text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-purple-300 mb-1">Teléfono:</label>
                    <input
                      type="text"
                      value={telefono}
                      onChange={(e) => setTelefono(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-purple-900/50 border border-purple-400/20 text-white"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={loading || success}
            className="w-full py-3.5 px-6 rounded-xl font-bold text-white bg-gradient-to-r from-purple-600 via-purple-500 to-pink-500 hover:opacity-95 shadow-lg shadow-purple-900/40 transition-all transform active:scale-[0.98] disabled:opacity-50 mt-4 flex items-center justify-center gap-2 cursor-pointer"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Iniciando sesión...</span>
              </>
            ) : (
              <span>Iniciar Sesión</span>
            )}
          </button>
        </form>
        )}

        {/* Enlaces de pie de tarjeta */}
        <div className="mt-6 pt-6 border-t border-purple-500/20 text-center text-xs text-purple-300/60 flex items-center justify-between">
          <Link href="/" className="hover:text-purple-200 transition-colors">
            ← Volver al Inicio
          </Link>
          <a
            href="https://micuenta.ofimundo.cl"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-purple-200 transition-colors"
          >
            Portal Externo ↗
          </a>
        </div>
      </div>
    </div>
  );
}

export default function MiCuentaPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#120a2e] flex items-center justify-center text-white">
        Cargando portal Mi Cuenta...
      </div>
    }>
      <MiCuentaLoginForm />
    </Suspense>
  );
}
