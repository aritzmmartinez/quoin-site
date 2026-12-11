export const es = {
  langName: "Español",
  numberLocale: "es-ES",
  meta: {
    title: "Quoin · Entiende tu cartera sin entregar tus datos",
    description:
      "Quoin importa los movimientos de tu broker y calcula en tu móvil o tu ordenador lo que tienes, lo que ganas y lo que pagarás a Hacienda. Sin cuenta y sin nube.",
    ogAlt: "Quoin: entiende tu cartera sin entregar tus datos.",
    ogLines: ["Entiende tu cartera.", "Sin entregar tus datos."],
  },
  a11y: {
    skip: "Saltar al contenido",
    mainNav: "Principal",
    footerNav: "Enlaces",
    github: "Quoin en GitHub",
    home: "Quoin, inicio",
  },
  theme: {
    toLight: "Cambiar a modo claro",
    toDark: "Cambiar a modo oscuro",
  },
  language: {
    label: "Idioma",
  },
  footer: {
    madeBy: "Código abierto bajo AGPL‑3.0.",
    repo: "GitHub",
    changelog: "Novedades",
    privacy: "Privacidad",
    contact: "Contacto",
    notAdvice:
      "Quoin ofrece información, no asesoramiento financiero. Tipos de cambio: estadísticas del BCE.",
    notAffiliated:
      "Quoin es un proyecto independiente. Trade Republic, Kraken y los demás brokers se nombran solo para indicar con qué ficheros es compatible. Quoin no está afiliado a ninguno ni cuenta con su respaldo.",
    trademarks: "Android y Google Play son marcas de Google LLC.",
    short: "Quoin · Código abierto bajo AGPL‑3.0",
    home: "Inicio",
  },
  landing: {
    title: "Quoin: cartera e IRPF para inversores en España",
    description:
      "Quoin lee el CSV de Trade Republic o Kraken y calcula en tu móvil qué tienes, qué has ganado y tu IRPF. Sin cuenta, sin nube y con código abierto (AGPL‑3.0).",
    nav: {
      links: [
        { href: "#app", label: "Cartera" },
        { href: "#import", label: "Importar" },
        { href: "#tax", label: "IRPF" },
        { href: "#privacy", label: "Privacidad" },
        { href: "#faq", label: "Preguntas" },
      ],
      cta: "Descargar Quoin",
      menu: "Menú",
    },
    hero: {
      title: "Tu cartera y tu IRPF, sin cuenta ni nube",
      lead: "Importa el CSV de Trade Republic o Kraken y Quoin calcula qué tienes, qué has ganado y tu IRPF de 2026, en el móvil y en tu ordenador. Nada sale de tus dispositivos.",
      code: "Ver el código",
      webAlt:
        "El resumen de Quoin en el navegador con una cartera de demostración: 9.535,53 € de valor total, su coste, la rentabilidad anual y la evolución desde enero.",
      phoneAlt:
        "La pantalla de inicio de Quoin en Android con una cartera de demostración.",
    },
    app: {
      title: "Tu cartera, agrupada por categoría",
      body: "Cada posición con su cantidad, su precio medio, lo que vale hoy y lo que ganas o pierdes. Filtra por renta variable, renta fija, cripto o materias primas.",
      link: "Ver cómo se importa",
      label:
        "La página Cartera de Quoin con una cartera de demostración: 9.535,53 € de valor, 10.216,56 € de coste y las posiciones agrupadas en renta variable, renta fija y cripto.",
    },
    import: {
      title: "Importar el CSV de tu broker",
      steps: [
        {
          title: "Exporta el CSV desde la app del broker",
          body: "Quoin te enseña dónde está el botón. Nunca pide la contraseña de Trade Republic ni de Kraken.",
        },
        {
          title: "Ábrelo en Quoin",
          body: "248 movimientos nuevos, 0 repetidos: puedes importar el mismo archivo cada mes sin duplicar nada.",
        },
        {
          title: "Revisa lo que ha entrado",
          body: "Los swaps de cripto y las recompensas de Kraken entran a valor de mercado. Lo que compraste en dólares se convierte al cambio del BCE de ese día.",
        },
      ],
    },
    tax: {
      title: "El IRPF de 2026, con las sumas hechas",
      body: "Ganancias y pérdidas por lotes FIFO, la pérdida que se difiere si recompras en dos meses, los swaps entre criptos y lo que arrastras de años anteriores. Toca una cifra y ves de qué movimientos sale.",
      facts: [
        "Régimen común, Canarias incluida, y forales de Bizkaia, Gipuzkoa, Álava y Navarra",
        "Intereses, dividendos y el Saveback en la base del ahorro",
        "Una estimación para preparar la renta, no asesoramiento fiscal",
      ],
      link: "Leer qué regímenes calcula",
      label:
        "La vista Fiscal de Quoin para Bizkaia en 2026: 96,16 € de base liquidable del ahorro, 18,27 € de cuota, la escala del ahorro y las ganancias y pérdidas del año.",
    },
    privacy: {
      title: "Tu cartera no sale de tu móvil",
      items: [
        "No pide cuenta, email ni contraseña.",
        "No sube tu cartera a ningún servidor. No hay servidor.",
        "No entra en tu cuenta del broker.",
        "No lleva anuncios, analítica ni informes de errores.",
        "No te dice qué comprar.",
      ],
      does: [
        {
          title: "Sincroniza por el Wi‑Fi de casa",
          body: "Escaneas un QR una vez y, a partir de ahí, el móvil y el ordenador se hablan cifrados, sin pasar por internet.",
        },
        {
          title: "Bloquea la app al abrirla",
          body: "Con huella, cara o bloqueo de pantalla. Desde Android 13, Recientes muestra una tarjeta en blanco.",
        },
        {
          title: "Trae precios solo si quieres",
          body: "Sin ordenador, la cripto usa los precios públicos de Kraken si los activas. Lo demás se muestra a coste.",
        },
        {
          title: "Publica todo su código",
          body: "AGPL‑3.0 en GitHub: puedes leer qué hace con tus datos antes de instalarla.",
        },
      ],
      link: "Leer la política de privacidad",
    },
    desktop: {
      title: "Rentabilidad real en el ordenador",
      body: "La versión de escritorio descuenta la inflación con el IPC oficial del INE y mira dentro de tus fondos: si una empresa pesa más de lo que crees, te avisa.",
      facts: [
        "Corre en tu máquina con Docker Compose",
        "El móvil se sincroniza con ella por el puerto 3443",
      ],
      link: "Leer la guía de instalación",
      label:
        "La página Asignación de Quoin: la exposición real por valor, sumando lo que tienes directamente y lo que llevan dentro tus ETF, y cuánto de la cartera está desglosado.",
    },
    download: {
      title: "Descarga Quoin",
      body: "Gratis y sin anuncios, en el ordenador y en Android.",
      changelog: "Leer las novedades",
      desktop: {
        name: "Ordenador",
        who: "Windows, macOS o Linux con Docker",
        price: "Gratis",
        button: "Descargar compose.yaml",
        start:
          "Guárdalo en una carpeta vacía y arráncalo con estos dos comandos:",
        more: "Cómo arrancarlo",
        after: ["Luego abre ", { code: "localhost:3000" }, " en el navegador."],
        hub: "Ver en Docker Hub",
      },
      android: {
        name: "Android",
        who: "Beta cerrada en Google Play",
        price: "Gratis",
        soon: "La beta cerrada abre pronto. El enlace para unirte estará aquí.",
        steps: [
          {
            href: "group" as const,
            text: "Únete al grupo de testers con tu cuenta de Google.",
            cta: "Unirme al grupo de testers",
          },
          {
            href: "optIn" as const,
            text: "Activa la beta en Google Play con la misma cuenta.",
            cta: "Activar la beta en Google Play",
          },
        ],
        more: "Cómo funciona la beta",
        install:
          "Instala Quoin desde Google Play y mantenla 14 días: Google pide 12 testers antes de publicarla.",
        notes: [
          "Usa la misma cuenta de Google en los dos pasos y en el móvil.",
        ],
      },
    },
    faq: {
      title: "Preguntas",
      body: "Lo que más se pregunta sobre Quoin.",
      link: "Preguntar en GitHub",
      items: [
        {
          q: "¿De dónde salen los precios?",
          a: [
            "En el ordenador vienen de Kraken para la cripto y de fuentes públicas para acciones y ETF, y llegan al móvil al sincronizar. Sin ordenador, el móvil solo usa los de Kraken, si los activas.",
          ],
        },
        {
          q: "¿Qué brokers admite?",
          a: [
            "Trade Republic y Kraken. Si falta el tuyo, ",
            { link: "pídelo en GitHub" },
            ".",
          ],
        },
        {
          q: "¿Sirve si no vivo en Bizkaia?",
          a: [
            "Sí: también calcula el régimen común, Canarias incluida, y los forales de Gipuzkoa, Álava y Navarra. La deducción de Ceuta y Melilla no se calcula.",
          ],
        },
        {
          q: "¿Cuándo sale la app?",
          a: [
            "Cuando 12 personas la hayan probado 14 días en la beta cerrada, como pide Google. El enlace para unirte estará en esta página.",
          ],
          aOpen: [
            "Cuando 12 personas la hayan probado 14 días en la beta cerrada, como pide Google. Ya está abierta: ",
            { link: "así te unes" },
            ".",
          ],
        },
        {
          q: "¿Cuánto cuesta?",
          a: [
            "Nada. La versión de ordenador y la app son gratuitas y no llevan anuncios.",
          ],
        },
      ],
    },
    footer: {
      lede: "Cartera e IRPF sin cuenta ni nube.",
      cols: [
        {
          head: "Producto",
          links: [
            { href: "#app", label: "Cartera" },
            { href: "#import", label: "Importar" },
            { href: "#tax", label: "IRPF" },
            { href: "#desktop", label: "Escritorio" },
          ],
        },
        {
          head: "Privacidad",
          links: [
            { href: "#privacy", label: "En tu móvil" },
            { href: "/privacy", label: "Política de privacidad" },
          ],
        },
        {
          head: "Descarga",
          links: [
            { href: "#download", label: "Descargar" },
            { href: "changelog", label: "Novedades" },
            { href: "dockerHub", label: "Docker Hub" },
          ],
        },
        {
          head: "Ayuda",
          links: [
            { href: "#faq", label: "Preguntas" },
            { href: "repo", label: "GitHub" },
            { href: "contact", label: "Contacto" },
          ],
        },
      ],
      madeUp: "Todas las cifras de esta página son de una cartera inventada.",
    },
  },
  notFound: {
    title: "Esta página no existe.",
    body: "Puede que el enlace esté mal o que la página se haya movido.",
    cta: "Ir a Quoin",
  },
  privacyPage: {
    title: "Política de privacidad · Quoin",
    description:
      "Qué datos salen del móvil con Quoin, a dónde y por qué: el BCE, Kraken si lo activas y tu propio ordenador. Sin cuenta, sin analítica y sin nube.",
    heading: "Privacidad",
    updated: "Actualizada el",
    toc: "Secciones",
    back: "Volver a Quoin",
  },
};
