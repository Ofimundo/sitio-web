/**
 * session_correlavoz.js
 * 
 * Validador de sesión y autocompletado para Mi Cuenta - Corre la Voz.
 * 
 * Comportamiento:
 * 1. El inicio de sesión es OPCIONAL: no bloquea la pantalla de inmediato.
 * 2. Muestra un botón/banner opcional en el Paso 1: "¿Eres cliente de Mi Cuenta? Iniciar Sesión".
 * 3. Si el usuario ya tiene sesión activa o decide iniciar sesión, autocompleta el formulario.
 * 4. El modal de inicio de sesión cuenta con botón de cerrar (✕) para continuar manualmente.
 */

(function () {
    const urlParams = new URLSearchParams(window.location.search);

    // Función auxiliar para leer cookies
    function getCookie(name) {
        const matches = document.cookie.match(new RegExp(
            '(?:^|; )' + name.replace(/([\.$?*|{}\(\)\[\]\\\/\+^])/g, '\\$1') + '=([^;]*)'
        ));
        return matches ? decodeURIComponent(matches[1]) : null;
    }

    // 1. Caso: Sesión expirada explícita (?session=expired o ?logout=1)
    if (urlParams.get('session') === 'expired' || urlParams.get('logout') === '1') {
        try {
            localStorage.removeItem('sesionUsuario');
            sessionStorage.removeItem('sesionUsuario');
            document.cookie = 'sesionUsuario=; Max-Age=0; path=/;';
            if (typeof window !== "undefined" && window.location.hostname.endsWith("ofimundo.cl")) {
                document.cookie = 'sesionUsuario=; Max-Age=0; path=/; domain=.ofimundo.cl;';
            }
        } catch (_) {}

        document.addEventListener("DOMContentLoaded", function () {
            const expBanner = document.createElement("div");
            expBanner.id = "session-expired-banner";
            expBanner.className = "bg-amber-600 text-white py-2.5 px-4 text-xs sm:text-sm font-semibold sticky top-0 z-[70] shadow-md flex items-center justify-between";
            expBanner.innerHTML = `
                <div class="flex items-center gap-2 max-w-7xl mx-auto w-full justify-between">
                    <div class="flex items-center gap-2">
                        <span class="text-base">⚠️</span>
                        <span>Has cerrado sesión o la sesión ha expirado. Puedes completar los datos manualmente o iniciar sesión cuando desees.</span>
                    </div>
                    <button onclick="document.getElementById('session-expired-banner').remove()" class="bg-black/20 hover:bg-black/30 text-white px-2 py-0.5 rounded text-xs transition cursor-pointer">
                        ✕
                    </button>
                </div>
            `;
            document.body.prepend(expBanner);
        });
    }

    // 2. Obtener sesión activa existente (si la hay)
    let sessionData = null;

    if (urlParams.get('email') && (urlParams.get('nombre') || urlParams.get('rut'))) {
        sessionData = {
            nombre: urlParams.get('nombre'),
            empresa: urlParams.get('empresa') || 'Cliente Registrado',
            rutCliente: urlParams.get('rut') || '76.123.456-7',
            email: urlParams.get('email'),
            telefono: urlParams.get('telefono') || '987654321'
        };
    }

    if (!sessionData) {
        const rawStorage = sessionStorage.getItem('sesionUsuario') || localStorage.getItem('sesionUsuario');
        if (rawStorage) {
            try { sessionData = JSON.parse(rawStorage); } catch (e) { sessionData = null; }
        }
    }

    if (!sessionData) {
        const rawCookie = getCookie('sesionUsuario') || getCookie('user') || getCookie('usuario');
        if (rawCookie) {
            try { sessionData = JSON.parse(rawCookie); } catch (e) { sessionData = null; }
        }
    }

    // 3. Función para autocompletar el formulario
    function applyAutofill(data) {
        if (!data) return;

        const elNombre = document.getElementById("referidor_nombre");
        const elEmpresa = document.getElementById("referidor_empresa");
        const elEmail = document.getElementById("referidor_email");
        const elTelefono = document.getElementById("referidor_telefono");
        const elRut = document.getElementById("referidor_rut_empresa");

        const fireEvents = (el) => {
            if (!el) return;
            el.dispatchEvent(new Event('input', { bubbles: true }));
            el.dispatchEvent(new Event('change', { bubbles: true }));
        };

        if (elNombre && data.nombre) {
            elNombre.value = data.nombre;
            fireEvents(elNombre);
        }
        if (elEmpresa && data.empresa) {
            elEmpresa.value = data.empresa;
            fireEvents(elEmpresa);
        }
        if (elEmail && (data.email || data.correo)) {
            elEmail.value = data.email || data.correo;
            fireEvents(elEmail);
        }
        if (elTelefono && data.telefono) {
            elTelefono.value = data.telefono;
            fireEvents(elTelefono);
        }
        if (elRut && (data.rutCliente || data.rut)) {
            elRut.value = data.rutCliente || data.rut;
            fireEvents(elRut);
        }

        // Remover el banner de invitación a login si existía
        const inviteBanner = document.getElementById("login-invite-banner");
        if (inviteBanner) inviteBanner.remove();

        // Mostrar barra superior de sesión activa
        let sessionBanner = document.getElementById("session-account-banner");
        if (!sessionBanner) {
            sessionBanner = document.createElement("div");
            sessionBanner.id = "session-account-banner";
            sessionBanner.className = "bg-gradient-to-r from-purple-900 to-indigo-900 text-white py-2.5 px-4 text-xs sm:text-sm font-medium sticky top-0 z-[60] shadow-md flex items-center justify-between";
            document.body.prepend(sessionBanner);
        }
        sessionBanner.innerHTML = `
            <div class="flex items-center gap-2 max-w-7xl mx-auto w-full justify-between">
                <div class="flex items-center gap-2 truncate">
                    <span class="inline-block w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span>Sesión Mi Cuenta: <strong class="text-pink-300 font-semibold">${data.nombre || data.email}</strong> (${data.empresa || 'Cliente Registrado'})</span>
                </div>
                <div class="flex items-center gap-3">
                    <span class="hidden sm:inline text-emerald-300 text-xs">✓ Datos autocompletados en Paso 1</span>
                    <a href="/micuenta/application/correlavoz.php?session=expired" class="bg-white/10 hover:bg-white/20 text-white px-2.5 py-1 rounded-md text-xs transition-colors">
                        Cerrar sesión
                    </a>
                </div>
            </div>
        `;
    }

    // 4. Modal de inicio de sesión opcional (cerrable con ✕ o haciendo clic fuera)
    function openLoginModal() {
        if (document.getElementById("correlavoz-auth-modal")) return;

        const modalDiv = document.createElement("div");
        modalDiv.id = "correlavoz-auth-modal";
        modalDiv.className = "fixed inset-0 bg-black/75 backdrop-blur-md z-[9999] flex items-center justify-center p-4";
        modalDiv.innerHTML = `
            <div class="bg-[#1a0f3d] border border-purple-500/40 text-white rounded-3xl p-7 sm:p-9 max-w-md w-full shadow-2xl relative animate-in fade-in zoom-in duration-150">
                <!-- Botón Cerrar (✕) -->
                <button type="button" id="close-auth-modal" class="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-purple-200 hover:text-white flex items-center justify-center text-sm font-bold transition cursor-pointer">
                    ✕
                </button>

                <div class="text-center mb-6">
                    <img src="/img/logo_ofimundo.svg" class="h-9 mx-auto mb-3" alt="Ofimundo" />
                    <div class="inline-block px-3 py-1 bg-purple-900/70 border border-purple-400/30 rounded-full text-xs font-semibold text-purple-200 uppercase tracking-wider mb-2">
                        Portal Mi Cuenta
                    </div>
                    <h2 class="text-2xl font-extrabold text-white">Iniciar Sesión</h2>
                    <p class="text-xs text-purple-200/70 mt-1.5 leading-relaxed">
                        Ingresa con tu cuenta de cliente para autocompletar automáticamente el formulario.
                    </p>
                </div>

                <form id="correlavoz-auth-form" class="space-y-4">
                    <div>
                        <label class="block text-xs font-semibold text-purple-200 mb-1.5 uppercase tracking-wide">
                            Correo Electrónico *
                        </label>
                        <input type="email" id="auth_email" required placeholder="tu.correo@ofimundo.cl" class="w-full px-4 py-3 rounded-xl bg-purple-950/80 border border-purple-400/40 text-white placeholder-purple-400/40 text-sm focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 transition" />
                    </div>

                    <div>
                        <label class="block text-xs font-semibold text-purple-200 mb-1.5 uppercase tracking-wide">
                            Contraseña *
                        </label>
                        <input type="password" id="auth_password" required placeholder="Tu contraseña" class="w-full px-4 py-3 rounded-xl bg-purple-950/80 border border-purple-400/40 text-white placeholder-purple-400/40 text-sm focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 transition" />
                    </div>

                    <!-- Datos adicionales opcionales -->
                    <div class="pt-1">
                        <button type="button" id="toggle_extra_fields" class="text-xs text-pink-400 hover:text-pink-300 font-medium transition-colors flex items-center gap-1 cursor-pointer">
                            <span id="extra_fields_arrow">▼</span> Modificar nombre y empresa (opcional)
                        </button>
                        <div id="extra_fields_container" class="hidden mt-3 space-y-3 p-3.5 bg-purple-950/60 rounded-xl border border-purple-500/30 text-xs">
                            <div>
                                <label class="block text-purple-300 mb-1">Nombre Completo:</label>
                                <input type="text" id="auth_nombre" placeholder="Ej: Juan Pérez" class="w-full px-3 py-2 rounded-lg bg-purple-900/50 border border-purple-400/20 text-white text-xs" />
                            </div>
                            <div>
                                <label class="block text-purple-300 mb-1">Empresa:</label>
                                <input type="text" id="auth_empresa" placeholder="Ej: Mi Empresa S.A." class="w-full px-3 py-2 rounded-lg bg-purple-900/50 border border-purple-400/20 text-white text-xs" />
                            </div>
                            <div class="grid grid-cols-2 gap-2">
                                <div>
                                    <label class="block text-purple-300 mb-1">RUT Empresa:</label>
                                    <input type="text" id="auth_rut" placeholder="76.123.456-7" class="w-full px-3 py-2 rounded-lg bg-purple-900/50 border border-purple-400/20 text-white text-xs" />
                                </div>
                                <div>
                                    <label class="block text-purple-300 mb-1">Teléfono:</label>
                                    <input type="tel" id="auth_telefono" placeholder="987654321" class="w-full px-3 py-2 rounded-lg bg-purple-900/50 border border-purple-400/20 text-white text-xs" />
                                </div>
                            </div>
                        </div>
                    </div>

                    <button type="submit" class="w-full py-3.5 px-6 rounded-xl font-bold text-white bg-gradient-to-r from-purple-600 via-purple-500 to-pink-500 hover:opacity-95 shadow-lg shadow-purple-900/40 transition-all text-sm mt-3 cursor-pointer flex items-center justify-center gap-2">
                        <span>Iniciar Sesión y Autocompletar</span>
                    </button>

                    <button type="button" id="cancel-auth-btn" class="w-full py-2 text-xs text-purple-300/80 hover:text-white transition-colors cursor-pointer text-center">
                        Continuar llenando el formulario manualmente
                    </button>
                </form>
            </div>
        `;

        document.body.appendChild(modalDiv);

        // Cerrar modal
        const closeModal = () => modalDiv.remove();
        document.getElementById("close-auth-modal")?.addEventListener("click", closeModal);
        document.getElementById("cancel-auth-btn")?.addEventListener("click", closeModal);
        modalDiv.addEventListener("click", function (e) {
            if (e.target === modalDiv) closeModal();
        });

        // Acordeón opcional
        const toggleBtn = document.getElementById("toggle_extra_fields");
        const extraContainer = document.getElementById("extra_fields_container");
        const arrow = document.getElementById("extra_fields_arrow");
        if (toggleBtn && extraContainer) {
            toggleBtn.addEventListener("click", function () {
                const isHidden = extraContainer.classList.contains("hidden");
                if (isHidden) {
                    extraContainer.classList.remove("hidden");
                    if (arrow) arrow.textContent = "▲";
                } else {
                    extraContainer.classList.add("hidden");
                    if (arrow) arrow.textContent = "▼";
                }
            });
        }

        // Envío del login
        const authForm = document.getElementById("correlavoz-auth-form");
        if (authForm) {
            authForm.addEventListener("submit", function (e) {
                e.preventDefault();
                const emailVal = document.getElementById("auth_email").value.trim();
                const nombreInput = document.getElementById("auth_nombre") ? document.getElementById("auth_nombre").value.trim() : "";
                const empresaInput = document.getElementById("auth_empresa") ? document.getElementById("auth_empresa").value.trim() : "";
                const rutInput = document.getElementById("auth_rut") ? document.getElementById("auth_rut").value.trim() : "";
                const telInput = document.getElementById("auth_telefono") ? document.getElementById("auth_telefono").value.trim() : "";

                const defaultName = emailVal.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, c => c.toUpperCase());
                const defaultCompany = emailVal.includes("@") ? (emailVal.split("@")[1].split(".")[0].toUpperCase() + " S.A.") : "Empresa Registrada";

                const newSession = {
                    email: emailVal,
                    nombre: nombreInput || defaultName,
                    empresa: empresaInput || defaultCompany,
                    rutCliente: rutInput || "76.123.456-7",
                    telefono: telInput || "987654321",
                    token: "ofm_session_" + Date.now()
                };

                try {
                    const serialized = JSON.stringify(newSession);
                    sessionStorage.setItem("sesionUsuario", serialized);
                    localStorage.setItem("sesionUsuario", serialized);
                    let cookieStr = `sesionUsuario=${encodeURIComponent(serialized)}; path=/; max-age=86400; SameSite=Lax`;
                    if (window.location.hostname.endsWith("ofimundo.cl")) {
                        cookieStr += "; domain=.ofimundo.cl";
                    }
                    document.cookie = cookieStr;
                } catch (_) {}

                closeModal();
                applyAutofill(newSession);
            });
        }
    }

    // 5. Inicialización al cargar la página
    function init() {
        if (sessionData) {
            // Si ya tenía sesión activa, autocompletar de inmediato
            applyAutofill(sessionData);
        } else {
            // Si NO tiene sesión: NO mostrar modal de inmediato.
            // Insertar un banner opcional y elegante arriba de Paso 1:
            const step1Header = document.querySelector('[data-step="1"] .mb-8');
            if (step1Header && !document.getElementById("login-invite-banner")) {
                const inviteBanner = document.createElement("div");
                inviteBanner.id = "login-invite-banner";
                inviteBanner.className = "mb-6 p-4 rounded-2xl bg-gradient-to-r from-purple-50 via-indigo-50 to-pink-50 border border-purple-200/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm shadow-sm";
                inviteBanner.innerHTML = `
                    <div class="flex items-center gap-3 text-gray-800">
                        <span class="text-2xl">🔐</span>
                        <div>
                            <span class="font-bold text-purple-950 block">¿Ya eres cliente de Mi Cuenta?</span>
                            <span class="text-xs text-gray-600">Inicia sesión de forma opcional para autocompletar tus datos registrados.</span>
                        </div>
                    </div>
                    <button type="button" id="trigger-login-btn" class="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-pink-500 hover:opacity-95 text-white text-xs font-bold rounded-xl shadow transition shrink-0 cursor-pointer text-center">
                        Iniciar Sesión
                    </button>
                `;
                step1Header.insertAdjacentElement("afterend", inviteBanner);

                document.getElementById("trigger-login-btn")?.addEventListener("click", openLoginModal);
            }
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
