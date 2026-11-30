<!doctype html>
<html lang="es">
  <head>
    <!-- Google Tag Manager -->
    <script>
      (function (w, d, s, l, i) {
        w[l] = w[l] || [];
        w[l].push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
        var f = d.getElementsByTagName(s)[0],
          j = d.createElement(s),
          dl = l != "dataLayer" ? "&l=" + l : "";
        j.async = true;
        j.src = "https://www.googletagmanager.com/gtm.js?id=" + i + dl;
        f.parentNode.insertBefore(j, f);
      })(window, document, "script", "dataLayer", "GTM-KSMSX4Z2");
    </script>
    <!-- End Google Tag Manager -->

    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Corre la Voz - Ofimundo</title>
    <meta name="description" content="Campaña Corre la Voz de Ofimundo. Refiere a una empresa y gana giftcards de hasta $100.000 por cada referido que contrate nuestros servicios." />
    <link rel="canonical" href="https://ofimundo.cl/correlavoz" />
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
      /* -----------------------------------------------------
        🔤 Fuentes y configuración global
        ----------------------------------------------------- */
      @import url("https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;800&display=swap");
      * {
        font-family: "Inter", sans-serif;
      }
      html {
        scroll-behavior: smooth;
      }

      /* -----------------------------------------------------
        🟣 Hero Section (Banner principal)
        ----------------------------------------------------- */
      /* 🟣 Banner principal sin degradado */
      .hero-banner {
        position: relative;
        border-radius: 3rem;
        overflow: hidden;
        box-shadow: 0 25px 50px -12px rgba(88, 28, 135, 0.4);
      }

      .hero-banner img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        image-rendering: auto;
      }

      /* 🟣 Contenedor de contenido con color sólido */
      .hero-content {
        background: linear-gradient(
          135deg,
          rgba(88, 28, 135, 0.35) 0%,
          rgba(219, 39, 119, 0.35) 100%
        );
        border-radius: 3rem;
        box-shadow: 0 25px 50px -12px rgba(88, 28, 135, 0.5);
        padding: 3rem;
      }

      .content-fade {
        animation: fadeInUp 1.2s ease-out 0.3s both;
      }

      /* -----------------------------------------------------
        🏆 Sección de premios / tarjetas / botones
        ----------------------------------------------------- */
      .premio-card {
        transition: all 0.3s ease;
        border: 2px solid transparent;
      }
      .premio-card:hover {
        transform: translateY(-8px);
        border-color: #db2777;
        box-shadow: 0 20px 40px rgba(219, 39, 119, 0.3);
      }

      .step-card {
        transition: all 0.3s ease;
      }
      .step-card:hover {
        transform: scale(1.05);
      }

      .btn-primary {
        border: 1px solid #581c87;
        background: linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%);
        transition: all 0.3s ease;
      }
      .btn-primary:hover {
        transform: translateY(-3px);
        box-shadow: 0 20px 40px rgba(236, 72, 153, 0.5);
      }
      .btn-secondary {
        border: 1px solid #581c87;
        transition: all 0.3s ease;
        background: rgba(255, 255, 255, 0.95);
      }

      .btn-secondary:hover {
        background: linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%);
        color: white;
        transform: translateY(-2px);
      }

      /* -----------------------------------------------------
        🧭 Wizard / pasos de formulario
        ----------------------------------------------------- */
      .wizard-step {
        display: none;
      }
      .wizard-step.active {
        display: block;
        animation: fadeIn 0.4s ease-in;
      }

      .progress-step {
        transition: all 0.3s ease;
      }
      .progress-step.active,
      .progress-step.completed {
        background: linear-gradient(135deg, #581c87 0%, #db2777 100%);
        color: white;
      }
      .progress-step.active {
        transform: scale(1.1);
      }

      .success-celebration {
        animation: celebrate 0.6s ease-out;
      }

      /* -----------------------------------------------------
        ✨ Animaciones
        ----------------------------------------------------- */
      @keyframes fadeIn {
        from {
          opacity: 0;
          transform: translateX(20px);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }

      @keyframes fadeInScale {
        from {
          opacity: 0;
          transform: scale(0.9) translateY(20px);
        }
        to {
          opacity: 1;
          transform: scale(1) translateY(0);
        }
      }

      @keyframes fadeInUp {
        from {
          opacity: 0;
          transform: translateY(30px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      @keyframes celebrate {
        0%,
        100% {
          transform: scale(1);
        }
        25% {
          transform: scale(1.1) rotate(-5deg);
        }
        75% {
          transform: scale(1.1) rotate(5deg);
        }
      }

      /* -----------------------------------------------------
        📱 Responsividad
        ----------------------------------------------------- */
      @media (max-width: 768px) {
        .hero-bg {
          background-attachment: scroll;
        }
      }

      /* -----------------------------------------------------
        Footer Card & Badges (Matching Main Site)
        ----------------------------------------------------- */
      .footer-card {
        background: linear-gradient(
          135deg,
          rgba(255, 255, 255, 0.95) 0%,
          rgba(250, 245, 255, 0.95) 100%
        ) !important;
        backdrop-filter: blur(12px) !important;
        -webkit-backdrop-filter: blur(12px) !important;
        border: 1px solid rgba(139, 92, 246, 0.2) !important;
        box-shadow: 0 10px 25px -5px rgba(88, 28, 135, 0.08) !important;
      }

      .footer-title-bar {
        display: inline-block !important;
        width: 4px !important;
        height: 24px !important;
        background: linear-gradient(
          180deg,
          #ec4899 0%,
          #8b5cf6 100%
        ) !important;
        border-radius: 9999px !important;
        flex-shrink: 0 !important;
      }

      .footer-social-icon {
        width: 44px !important;
        height: 44px !important;
        background: linear-gradient(
          135deg,
          #ec4899 0%,
          #8b5cf6 100%
        ) !important;
        border-radius: 0.75rem !important;
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        transition: all 0.3s ease !important;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.3) !important;
      }

      .footer-social-icon:hover {
        background: linear-gradient(
          135deg,
          #db2777 0%,
          #7c3aed 100%
        ) !important;
        transform: translateY(-2px) !important;
      }
    </style>
    <!-- Meta Pixel Code -->
    <script>
      !(function (f, b, e, v, n, t, s) {
        if (f.fbq) return;
        n = f.fbq = function () {
          n.callMethod
            ? n.callMethod.apply(n, arguments)
            : n.queue.push(arguments);
        };
        if (!f._fbq) f._fbq = n;
        n.push = n;
        n.loaded = !0;
        n.version = "2.0";
        n.queue = [];
        t = b.createElement(e);
        t.async = !0;
        t.src = v;
        s = b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t, s);
      })(
        window,
        document,
        "script",
        "https://connect.facebook.net/en_US/fbevents.js",
      );
      fbq("init", "938698789160493");
      fbq("track", "PageView");
    </script>
    <noscript>
      <img
        height="1"
        width="1"
        style="display: none"
        src="https://www.facebook.com/tr?id=938698789160493&ev=PageView&noscript=1"
      />
    </noscript>
    <!-- End Meta Pixel Code -->
  </head>

  <body class="bg-gray-50">
    <!-- Google Tag Manager (noscript) -->
    <noscript>
      <iframe
        src="https://www.googletagmanager.com/ns.html?id=GTM-KSMSX4Z2"
        height="0"
        width="0"
        style="display: none; visibility: hidden"
      ></iframe>
    </noscript>
    <!-- End Google Tag Manager (noscript) -->
    <div class="page-scale">
      <!-- Header -->
      <header class="bg-white shadow-sm fixed w-full top-0 z-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div class="flex justify-between items-center">
            <img
              src="/correlavoz/images/logo-oscuro.png"
              alt="Ofimundo"
              class="h-10 sm:h-12"
            />
            <nav class="hidden md:flex gap-6">
              <a
                href="#como-funciona"
                class="btn-secondary text-purple-900 px-4 sm:px-6 py-2 rounded-full font-semibold text-sm sm:text-base"
                >Cómo Funciona</a
              >
              <a
                href="#premios"
                class="btn-secondary text-purple-900 px-4 sm:px-6 py-2 rounded-full font-semibold text-sm sm:text-base"
                >Ver Premios</a
              >
              <a
                href="#participar"
                class="btn-primary text-white px-4 sm:px-6 py-2 rounded-full font-semibold text-sm sm:text-base"
                >Participar</a
              >
            </nav>
          </div>
        </div>
      </header>

      <!-- HERO BANNER -->
      <section
        class="relative flex items-center justify-center pt-24 px-4 sm:px-6 lg:px-8"
      >
        <div class="max-w-7xl w-full mx-auto">
          <div
            class="hero-banner overflow-hidden relative rounded-3xl shadow-lg h-[450px]"
          >
            <img
              src="/correlavoz/images/empresarios.jpg"
              alt="Profesionales"
              class="w-full h-full object-cover object-bottom"
            />
          </div>
        </div>
      </section>

      <!-- CONTENIDO ABAJO -->
      <section
        class="relative flex items-center justify-center -mt-44 px-4 sm:px-6 lg:px-12"
      >
        <div class="max-w-6xl w-full mx-auto">
          <div
            class="hero-content bg-white/50 text-gray-900 text-center rounded-2xl shadow-xl p-10"
          >
            <div class="logo-container mb-8 animate-[fadeInScale_1s_ease-out]">
              <img
                src="/correlavoz/images/corre la voz y gana.png"
                alt="Corre la Voz y Gana"
                class="h-24 sm:h-32 lg:h-40 mx-auto drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <!-- Cómo Funciona Section -->
      <section id="como-funciona" class="py-16 sm:py-20 bg-white">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            class="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900"
          >
            ¡Participar es muy fácil!
          </h2>
          <p
            class="text-center text-gray-600 mb-12 sm:mb-16 text-base sm:text-lg max-w-2xl mx-auto"
          >
            Solo en dos simples pasos para comenzar a ganar
          </p>

          <div class="grid md:grid-cols-2 gap-8 sm:gap-12">
            <!-- Step 1 -->
            <div
              class="step-card bg-gradient-to-br from-purple-50 to-pink-50 p-8 sm:p-10 rounded-3xl"
            >
              <div
                class="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-purple-900 to-pink-600 rounded-full flex items-center justify-center text-white text-3xl sm:text-4xl font-bold mb-6"
              >
                1
              </div>
              <h3 class="text-2xl sm:text-3xl font-bold mb-4 text-gray-900">
                Recomienda
              </h3>
              <p class="text-gray-700 text-base sm:text-lg leading-relaxed">
                Refiere a una empresa interesada en nuestros servicios y
                entrégale los datos de contacto a tu Client Success Manager.
              </p>
            </div>

            <!-- Step 2 -->
            <div
              class="step-card bg-gradient-to-br from-pink-50 to-purple-50 p-8 sm:p-10 rounded-3xl"
            >
              <div
                class="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-pink-600 to-purple-900 rounded-full flex items-center justify-center text-white text-3xl sm:text-4xl font-bold mb-6"
              >
                2
              </div>
              <h3 class="text-2xl sm:text-3xl font-bold mb-4 text-gray-900">
                Gana
              </h3>
              <p class="text-gray-700 text-base sm:text-lg leading-relaxed">
                Si la venta se concreta, podrás elegir tu premio entre las
                distintas opciones disponibles.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Premios Section -->
      <section id="premios" class="py-16 sm:py-20 bg-gray-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            class="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900"
          >
            Elige tu premio
          </h2>
          <p
            class="text-center text-gray-600 mb-12 sm:mb-16 text-base sm:text-lg max-w-2xl mx-auto"
          >
            Selecciona la recompensa que más te guste cuando tu referido
            concrete la venta
          </p>

          <div
            class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8"
          >
            <!-- Premio 1: Tecnología -->
            <div
              class="premio-card bg-white p-6 sm:p-8 rounded-2xl text-center"
            >
              <div
                class="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-6 bg-gradient-to-br from-purple-600 to-purple-800 rounded-full flex items-center justify-center"
              >
                <img
                  src="/correlavoz/images/tecnologia.png"
                  alt="Tecnología"
                  class="w-20 h-20 sm:w-24 sm:h-24 object-contain"
                />
              </div>
              <h3 class="text-lg sm:text-xl font-bold mb-3 text-purple-900">
                TECNOLOGÍA
              </h3>
              <p class="text-gray-600 text-sm sm:text-base leading-relaxed">
                6 meses GRATIS de uno de nuestros robots de automatización de
                procesos.
              </p>
            </div>

            <!-- Premio 2: Mención -->
            <div
              class="premio-card bg-white p-6 sm:p-8 rounded-2xl text-center"
            >
              <div
                class="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-6 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center"
              >
                <img
                  src="/correlavoz/images/mencion.png"
                  alt="Mención"
                  class="w-20 h-20 sm:w-24 sm:h-24 object-contain"
                />
              </div>
              <h3 class="text-lg sm:text-xl font-bold mb-3 text-purple-900">
                MENCIÓN
              </h3>
              <p class="text-gray-600 text-sm sm:text-base leading-relaxed">
                Tu empresa será destacada en nuestras plataformas: LinkedIn y
                Newsletter.
              </p>
            </div>

            <!-- Premio 3: Tu Huella -->
            <div
              class="premio-card bg-white p-6 sm:p-8 rounded-2xl text-center"
            >
              <div
                class="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-6 bg-gradient-to-br from-pink-600 to-purple-700 rounded-full flex items-center justify-center"
              >
                <img
                  src="/correlavoz/images/huella.png"
                  alt="Huella"
                  class="w-20 h-20 sm:w-24 sm:h-24 object-contain"
                />
              </div>
              <h3 class="text-lg sm:text-xl font-bold mb-3 text-purple-900">
                TU HUELLA
              </h3>
              <p class="text-gray-600 text-sm sm:text-base leading-relaxed">
                Aporta un árbol nativo en el sur del país junto a Reforestemos
                Chile y recibe tu certificado digital.
              </p>
            </div>

            <!-- Premio 4: Giftcard -->
            <div
              class="premio-card bg-white p-6 sm:p-8 rounded-2xl text-center"
            >
              <div
                class="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-6 bg-gradient-to-br from-pink-600 to-pink-800 rounded-full flex items-center justify-center"
              >
                <img
                  src="/correlavoz/images/giftcard.png"
                  alt="GiftCard"
                  class="w-20 h-20 sm:w-24 sm:h-24 object-contain"
                />
              </div>
              <h3 class="text-lg sm:text-xl font-bold mb-3 text-purple-900">
                GIFTCARD
              </h3>
              <p class="text-gray-600 text-sm sm:text-base leading-relaxed">
                Obtén una Giftcard Cencosud por $50.000 y canjéala en más de 330
                locales en Chile.
              </p>
            </div>

            <!-- Premio 5: Big Box -->
            <div
              class="premio-card bg-white p-6 sm:p-8 rounded-2xl text-center"
            >
              <div
                class="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-6 bg-gradient-to-br from-purple-700 to-pink-700 rounded-full flex items-center justify-center"
              >
                <img
                  src="/correlavoz/images/caja.png"
                  alt="Caja"
                  class="w-20 h-20 sm:w-24 sm:h-24 object-contain"
                />
              </div>
              <h3 class="text-lg sm:text-xl font-bold mb-3 text-purple-900">
                BIG BOX
              </h3>
              <p class="text-gray-600 text-sm sm:text-base leading-relaxed">
                Elige una experiencia por $50.000: gastronómica, relax o
                aventura.
              </p>
            </div>
          </div>
          <p
            class="text-center text-gray-600 text-base sm:text-[21px] max-w-2xl mx-auto mt-12"
          >
            Te invitamos a revisar las bases y condiciones
            <a
              href="/correlavoz/pdf/Bases legales Campaña Corre la Voz.pdf"
              download
              class="text-purple-600 font-semibold hover:underline"
              >aquí</a
            >.
          </p>
        </div>
      </section>

      <!-- Formulario tipo wizard con pasos progresivos -->
      <!-- Formulario Section -->
      <section id="participar" class="py-16 sm:py-20 bg-white">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-12">
            <h2
              class="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-gray-900"
            >
              ¿Listo para comenzar?
            </h2>
            <p class="text-lg sm:text-xl text-gray-600">
              Completa el formulario en 2 simples pasos
            </p>
          </div>

          <!-- Progress Indicator -->
          <div
            id="progressIndicator"
            class="flex justify-center items-center gap-4 mb-12"
          >
            <div
              class="progress-step active w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-600"
            >
              1
            </div>
            <div class="h-1 w-16 bg-gray-200"></div>
            <div
              class="progress-step w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-600"
            >
              2
            </div>
          </div>

          <!-- Success Message -->
          <div
            id="successMessage"
            class="hidden success-celebration bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-10 sm:p-16 text-center border-4 border-green-400"
          >
            <div
              class="w-28 h-28 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl"
            >
              <svg
                class="w-16 h-16 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="3"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h3 class="text-4xl sm:text-5xl font-bold text-green-700 mb-4">
              ¡Gracias Por Participar!
            </h3>
            <p class="text-xl text-green-600 mb-3">
              Tu recomendación fue enviada con éxito.
            </p>
            <p class="text-lg text-gray-600">¡Nos encanta contar contigo!</p>
          </div>

          <!-- Form -->
          <form id="wizardForm" class="bg-white">
            <!-- Step 1: Información del Referidor -->
            <div class="wizard-step active" data-step="1">
              <div
                class="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-8 sm:p-10 border-2 border-purple-200"
              >
                <div class="text-center mb-8">
                  <div
                    class="w-16 h-16 bg-gradient-to-br from-purple-900 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4"
                  >
                    <svg
                      class="w-8 h-8 text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"
                      />
                    </svg>
                  </div>
                  <h3
                    class="text-2xl sm:text-3xl font-bold text-purple-900 mb-2"
                  >
                    Paso 1: Tus Datos
                  </h3>
                  <p class="text-gray-600">Cuéntanos quién eres</p>
                </div>

                <div class="space-y-5">
                  <div>
                    <label
                      class="block text-sm font-semibold text-gray-700 mb-2"
                      >Nombre Completo *</label
                    >
                    <input
                      type="text"
                      id="referidor_nombre"
                      required
                      placeholder="Ej: Juan Pérez"
                      class="w-full px-5 py-3.5 rounded-xl border-2 border-purple-200 focus:border-purple-500 focus:outline-none transition-colors text-base"
                    />
                  </div>
                  <input
                    type="hidden"
                    id="referidor_rut_empresa"
                    value="96.502.540-5"
                  />
                  <div>
                    <label
                      class="block text-sm font-semibold text-gray-700 mb-2"
                      >Empresa del Referidor *</label
                    >
                    <input
                      type="text"
                      id="referidor_empresa"
                      required
                      placeholder="Ej: Mi Empresa S.A."
                      class="w-full px-5 py-3.5 rounded-xl border-2 border-purple-200 focus:border-purple-500 focus:outline-none transition-colors text-base"
                    />
                  </div>
                  <div>
                    <label
                      class="block text-sm font-semibold text-gray-700 mb-2"
                      >Correo Electrónico *</label
                    >
                    <input
                      type="email"
                      id="referidor_email"
                      required
                      placeholder="Ej: juan.perez@empresa.cl"
                      class="w-full px-5 py-3.5 rounded-xl border-2 border-purple-200 focus:border-purple-500 focus:outline-none transition-colors text-base"
                    />
                  </div>
                  <div>
                    <label
                      class="block text-sm font-semibold text-gray-700 mb-2"
                      >Teléfono de Contacto *</label
                    >
                    <input
                      type="tel"
                      id="referidor_telefono"
                      required
                      placeholder="Ej: 987654321"
                      class="w-full px-5 py-3.5 rounded-xl border-2 border-purple-200 focus:border-purple-500 focus:outline-none transition-colors text-base"
                    />
                  </div>
                </div>

                <div class="flex justify-end mt-8">
                  <button
                    type="button"
                    onclick="nextStep(2)"
                    class="btn-primary text-white px-10 py-4 rounded-full font-bold text-lg"
                  >
                    Siguiente →
                  </button>
                </div>
              </div>
            </div>

            <!-- Step 2: Información del Referido -->
            <div class="wizard-step" data-step="2">
              <div
                class="bg-gradient-to-br from-pink-50 to-purple-50 rounded-3xl p-8 sm:p-10 border-2 border-pink-200"
              >
                <div class="text-center mb-8">
                  <div
                    class="w-16 h-16 bg-gradient-to-br from-pink-600 to-purple-900 rounded-full flex items-center justify-center mx-auto mb-4"
                  >
                    <svg
                      class="w-8 h-8 text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"
                      />
                    </svg>
                  </div>
                  <h3 class="text-2xl sm:text-3xl font-bold text-pink-900 mb-2">
                    Paso 2: Datos del Referido
                  </h3>
                  <p class="text-gray-600">
                    Información de la empresa que recomiendas
                  </p>
                </div>

                <div class="space-y-5">
                  <div>
                    <label
                      class="block text-sm font-semibold text-gray-700 mb-2"
                      >Nombre Completo *</label
                    >
                    <input
                      type="text"
                      id="referido_nombre"
                      required
                      class="w-full px-5 py-3.5 rounded-xl border-2 border-pink-200 focus:border-pink-500 focus:outline-none transition-colors text-base"
                    />
                  </div>
                  <div>
                    <label
                      class="block text-sm font-semibold text-gray-700 mb-2"
                      >Empresa del Referido *</label
                    >
                    <input
                      type="text"
                      id="referido_empresa"
                      required
                      class="w-full px-5 py-3.5 rounded-xl border-2 border-pink-200 focus:border-pink-500 focus:outline-none transition-colors text-base"
                    />
                  </div>
                  <div>
                    <label
                      class="block text-sm font-semibold text-gray-700 mb-2"
                      >Teléfono *</label
                    >
                    <input
                      type="tel"
                      id="referido_telefono"
                      required
                      class="w-full px-5 py-3.5 rounded-xl border-2 border-pink-200 focus:border-pink-500 focus:outline-none transition-colors text-base"
                    />
                  </div>
                  <div>
                    <label
                      class="block text-sm font-semibold text-gray-700 mb-2"
                      >Correo Electrónico *</label
                    >
                    <input
                      type="email"
                      id="referido_email"
                      required
                      class="w-full px-5 py-3.5 rounded-xl border-2 border-pink-200 focus:border-pink-500 focus:outline-none transition-colors text-base"
                    />
                  </div>
                  <div>
                    <label
                      class="block text-sm font-semibold text-gray-700 mb-2"
                      >Cargo Actual *</label
                    >
                    <input
                      type="text"
                      id="referido_cargo"
                      required
                      class="w-full px-5 py-3.5 rounded-xl border-2 border-pink-200 focus:border-pink-500 focus:outline-none transition-colors text-base"
                    />
                  </div>
                  <div class="mb-4">
                    <label
                      for="referido_info"
                      class="block text-sm font-semibold text-gray-700 mb-2"
                      >Información adicional del referido</label
                    >
                    <textarea
                      id="referido_info"
                      name="referido_info"
                      class="w-full border rounded p-2"
                      rows="4"
                      placeholder="Detalles adicionales del referido (máx 400 caracteres)"
                    ></textarea>
                    <!-- Contador -->
                    <p
                      id="contador_info"
                      class="text-gray-500 text-sm text-right"
                    >
                      0/400
                    </p>
                  </div>
                </div>

                <div
                  class="flex flex-col sm:flex-row justify-between gap-4 mt-10"
                >
                  <button
                    type="button"
                    onclick="prevStep(1)"
                    class="btn-secondary text-purple-900 px-10 py-4 rounded-full font-bold text-lg"
                  >
                    ← Anterior
                  </button>
                  <div class="flex gap-3">
                    <button
                      type="button"
                      onclick="limpiarFormulario()"
                      class="px-8 py-4 rounded-full font-bold text-lg border-2 border-gray-300 text-gray-700 hover:bg-gray-100 transition-all"
                    >
                      Limpiar
                    </button>
                    <button
                      type="submit"
                      class="btn-primary text-white px-12 py-4 rounded-full font-bold text-lg"
                    >
                      Enviar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </section>

      <!-- Footer - Modo Claro Consistente -->
      <footer class="relative bg-slate-50 border-t border-purple-100 overflow-hidden">
        <!-- Wave decorativo suave -->
        <div class="absolute top-0 left-0 w-full overflow-hidden leading-none pointer-events-none">
          <svg
            class="relative block w-full h-16 sm:h-20"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
              fill="url(#gradient-light)"
              opacity="0.15"
            ></path>
            <defs>
              <linearGradient id="gradient-light" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop
                  offset="0%"
                  style="stop-color: #ec4899; stop-opacity: 1"
                />
                <stop
                  offset="100%"
                  style="stop-color: #8b5cf6; stop-opacity: 1"
                />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div
          class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12"
        >
          <!-- Grid principal con fondo de tarjeta claro -->
          <div
            class="footer-card rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-12 mb-8"
          >
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10">
              <!-- Logo -->
              <div>
                <a href="/" class="inline-block mb-4" aria-label="Ir al inicio">
                  <img
                    src="/correlavoz/images/logo-oscuro.png"
                    alt="Ofimundo"
                    class="h-9 sm:h-10 w-auto object-contain"
                  />
                </a>
                <p class="text-gray-600 text-sm sm:text-base mb-6 leading-relaxed">
                  Tu transformación,<br />nuestra pasión
                </p>
                <div class="flex gap-3">
                  <!-- YouTube -->
                  <a
                    href="https://www.youtube.com/@Ofimundo."
                    class="footer-social-icon"
                    aria-label="YouTube"
                  >
                    <svg
                      class="w-5 h-5 text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"
                      />
                    </svg>
                  </a>
                  <!-- LinkedIn -->
                  <a
                    href="https://www.linkedin.com/company/ofimundo/?originalSubdomain=cl"
                    class="footer-social-icon"
                    aria-label="LinkedIn"
                  >
                    <svg
                      class="w-5 h-5 text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
                      />
                    </svg>
                  </a>
                  <!-- Instagram -->
                  <a
                    href="https://www.instagram.com/ofimundo_empresas"
                    class="footer-social-icon"
                    aria-label="Instagram"
                  >
                    <svg
                      class="w-5 h-5 text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M7 2C4.243 2 2 4.243 2 7v10c0 2.757 2.243 5 5 5h10c2.757 0 5-2.243 5-5V7c0-2.757-2.243-5-5-5H7zm10 2c1.654 0 3 1.346 3 3v10c0 1.654-1.346 3-3 3H7c-1.654 0-3-1.346-3-3V7c0-1.654 1.346-3 3-3h10zm-5 3a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6zm4.5-.75a1.25 1.25 0 11-2.5 0 1.25 1.25 0 012.5 0z"
                      />
                    </svg>
                  </a>
                </div>
              </div>

              <!-- Empresa -->
              <div>
                <h4
                  class="text-gray-900 font-bold text-lg mb-5 flex items-center gap-2"
                >
                  <span class="footer-title-bar"></span>
                  Empresa
                </h4>
                <ul class="space-y-3">
                  <li>
                    <a
                      href="/"
                      class="text-gray-600 hover:text-purple-700 hover:translate-x-1 transition-all inline-block font-medium"
                      >Home</a
                    >
                  </li>
                  <li>
                    <a
                      href="/somos-ofimundo"
                      class="text-gray-600 hover:text-purple-700 hover:translate-x-1 transition-all inline-block font-medium"
                      >Somos Ofimundo</a
                    >
                  </li>
                  <li>
                    <a
                      href="/contacto"
                      class="text-gray-600 hover:text-purple-700 hover:translate-x-1 transition-all inline-block font-medium"
                      >Contacto</a
                    >
                  </li>
                </ul>
              </div>

              <!-- Servicios -->
              <div>
                <h4
                  class="text-gray-900 font-bold text-lg mb-5 flex items-center gap-2"
                >
                  <span class="footer-title-bar"></span>
                  Servicios
                </h4>
                <ul class="space-y-3">
                  <li>
                    <a
                      href="/soluciones#mps"
                      class="text-gray-600 hover:text-purple-700 hover:translate-x-1 transition-all inline-block font-medium"
                      >MPS</a
                    >
                  </li>
                  <li>
                    <a
                      href="/soluciones#salas"
                      class="text-gray-600 hover:text-purple-700 hover:translate-x-1 transition-all inline-block font-medium"
                      >Salas Colaborativas</a
                    >
                  </li>
                  <li>
                    <a
                      href="/soluciones#automatizaciones"
                      class="text-gray-600 hover:text-purple-700 hover:translate-x-1 transition-all inline-block font-medium"
                      >Automatización</a
                    >
                  </li>
                </ul>
              </div>

              <!-- Legal e Info -->
              <div>
                <h4
                  class="text-gray-900 font-bold text-lg mb-5 flex items-center gap-2"
                >
                  <span class="footer-title-bar"></span>
                  Legal
                </h4>
                <ul class="space-y-3 mb-6">
                  <li>
                    <a
                      href="/politica-de-privacidad"
                      class="text-gray-600 hover:text-purple-700 hover:translate-x-1 transition-all inline-block font-medium"
                      >Política de Privacidad</a
                    >
                  </li>
                  <li>
                    <a
                      href="https://micuenta.ofimundo.cl/"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="text-gray-600 hover:text-purple-700 hover:translate-x-1 transition-all inline-block font-medium"
                      >Mi Cuenta</a
                    >
                  </li>
                  <li>
                    <a
                      href="/conoce-tu-factura"
                      class="text-gray-600 hover:text-purple-700 hover:translate-x-1 transition-all inline-block font-medium"
                      >Conoce tu factura</a
                    >
                  </li>
                  <li>
                    <a
                      href="/puntoetico"
                      class="text-gray-600 hover:text-purple-700 hover:translate-x-1 transition-all inline-block font-medium"
                      >Punto Ético</a
                    >
                  </li>
                </ul>
              </div>

              <!-- Grupo Ofimundo -->
              <div>
                <h4
                  class="text-gray-900 font-bold text-lg mb-5 flex items-center gap-2"
                >
                  <span class="footer-title-bar"></span>
                  Grupo Ofimundo
                </h4>
                <ul class="space-y-3 mb-6">
                  <li>
                    <a
                      href="https://dreamtec.cl/"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="text-gray-600 hover:text-purple-700 hover:translate-x-1 transition-all inline-block font-medium"
                      >Dreamtec</a
                    >
                  </li>
                  <li>
                    <a
                      href="https://globalhorizonlatam.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="text-gray-600 hover:text-purple-700 hover:translate-x-1 transition-all inline-block font-medium"
                      >Global Horizon Latam</a
                    >
                  </li>
                  <li>
                    <a
                      href="https://cxhiway.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="text-gray-600 hover:text-purple-700 hover:translate-x-1 transition-all inline-block font-medium"
                      >Hiway</a
                    >
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Bottom bar: Copyright y Grupo Empresarial Ofimundo -->
          <div
            class="border-t border-purple-200/60 pt-6 flex flex-col md:flex-row items-center justify-between gap-4"
          >
            <p
              class="text-gray-500 text-xs sm:text-sm order-2 md:order-1 text-center md:text-left font-medium"
            >
              Copyright © 2026 | Ofimundo, todos los derechos reservados
            </p>

            <div
              class="flex flex-col items-center md:items-end gap-1.5 order-1 md:order-2"
            >
              <p class="text-gray-500 text-xs sm:text-sm font-medium">
                Un ecosistema de soluciones para cada desafío
              </p>
              <div
                class="flex flex-wrap items-center justify-center md:justify-end gap-3 sm:gap-4"
              >
                <span
                  class="text-gray-800 text-sm sm:text-base font-bold tracking-wider uppercase"
                >
                  GRUPO EMPRESARIAL OFIMUNDO
                </span>
                <div class="flex items-center gap-3">
                  <a
                    href="https://www.ofimundo.cl/"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center justify-start w-[28px] h-[28px] overflow-hidden opacity-90 hover:opacity-100 transition-opacity"
                    title="Ofimundo"
                    aria-label="Ofimundo"
                  >
                    <img
                      src="/ofimundo.png"
                      alt="Ofimundo"
                      class="h-[28px] w-auto max-w-none shrink-0"
                    />
                  </a>
                  <span class="text-gray-300 text-sm select-none">|</span>
                  <a
                    href="https://dreamtec.cl/"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center justify-start w-[21px] h-[28px] overflow-hidden opacity-90 hover:opacity-100 transition-opacity"
                    title="Dreamtec"
                    aria-label="Dreamtec"
                  >
                    <img
                      src="/dreamtec.png"
                      alt="Dreamtec"
                      class="h-[28px] w-auto max-w-none shrink-0"
                    />
                  </a>
                  <span class="text-gray-300 text-sm select-none">|</span>
                  <a
                    href="https://globalhorizonlatam.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center justify-start w-[27px] h-[28px] overflow-hidden opacity-90 hover:opacity-100 transition-opacity"
                    title="Global Horizon"
                    aria-label="Global Horizon"
                  >
                    <img
                      src="/global.png"
                      alt="Global Horizon"
                      class="h-[28px] w-auto max-w-none shrink-0"
                    />
                  </a>
                  <span class="text-gray-300 text-sm select-none">|</span>
                  <a
                    href="https://cxhiway.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center justify-center h-[28px] text-gray-800 opacity-90 hover:opacity-100 transition-opacity"
                    title="Hiway"
                    aria-label="Hiway"
                  >
                    <svg
                      class="h-[25px] w-auto"
                      viewBox="0 0 20 22"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2 1H13.5L19 11L13.5 21H2L7.5 11L2 1Z"
                        fill="currentColor"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
      <script
        type="module"
        src="/correlavoz/js/formulario_referidos.js"
      ></script>
      <script type="module" src="/correlavoz/js/token_referidos.js"></script>
      <script>
        function ajustarAltura() {
          const scaled = document.querySelector(".page-scale");
          if (scaled) {
            const scale = 0.9;
            scaled.style.minHeight = `${100 / scale}vh`;
          }
        }

        window.addEventListener("load", ajustarAltura);
        window.addEventListener("resize", ajustarAltura);
      </script>
    </div>
  </body>
</html>
