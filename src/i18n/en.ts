import type { es } from "./es";

export const en: typeof es = {
  langName: "English",
  numberLocale: "en-IE",
  meta: {
    title: "Quoin · Understand your portfolio without handing over your data",
    description:
      "Quoin imports your broker's transactions and works out on your phone or computer what you own, what you earn and your Spanish tax bill. No account, no cloud.",
    ogAlt: "Quoin: understand your portfolio without handing over your data.",
    ogLines: ["Understand your portfolio.", "Without handing over your data."],
  },
  a11y: {
    skip: "Skip to content",
    mainNav: "Main",
    footerNav: "Links",
    github: "Quoin on GitHub",
    home: "Quoin, home",
  },
  theme: {
    toLight: "Switch to light mode",
    toDark: "Switch to dark mode",
  },
  language: {
    label: "Language",
  },
  footer: {
    madeBy: "Open source under AGPL‑3.0.",
    repo: "GitHub",
    changelog: "What's new",
    privacy: "Privacy",
    contact: "Contact",
    notAdvice:
      "Quoin provides information, not financial advice. Exchange rates: ECB statistics.",
    notAffiliated:
      "Quoin is an independent project. Trade Republic, Kraken and other brokers are named only to say which files it can read. Quoin is not affiliated with or endorsed by any of them.",
    trademarks: "Android and Google Play are trademarks of Google LLC.",
    short: "Quoin · Open source under AGPL‑3.0",
    home: "Home",
  },
  landing: {
    title: "Quoin: portfolio and tax tracker for investors in Spain",
    description:
      "Quoin reads the CSV from Trade Republic or Kraken and works out on your phone what you own, what you've earned and your Spanish tax. No account, no cloud, and open source under AGPL‑3.0.",
    nav: {
      links: [
        { href: "#app", label: "Portfolio" },
        { href: "#import", label: "Import" },
        { href: "#tax", label: "Tax" },
        { href: "#privacy", label: "Privacy" },
        { href: "#faq", label: "Questions" },
      ],
      cta: "Download Quoin",
      menu: "Menu",
    },
    hero: {
      title: "Your portfolio and Spanish tax, no cloud",
      lead: "Import the CSV from Trade Republic or Kraken and Quoin works out what you own, what you've earned and your 2026 Spanish tax, on your phone and your computer. Nothing leaves your devices.",
      code: "View the code",
      webAlt:
        "Quoin's summary in the browser with a demo portfolio: €9,535.53 of total value, its cost, the annual return and its history since January.",
      phoneAlt: "Quoin's home screen on Android with a demo portfolio.",
    },
    app: {
      title: "Your portfolio, grouped by category",
      body: "Every holding with its quantity, average price, what it's worth today and what you're up or down. Filter by equity, bonds, crypto or commodities.",
      link: "See how importing works",
      label:
        "Quoin's Portfolio page with a demo portfolio: €9,535.53 of value, €10,216.56 of cost and the holdings grouped into equity, bonds and crypto.",
    },
    import: {
      title: "Importing your broker's CSV",
      steps: [
        {
          title: "Export the CSV from your broker's app",
          body: "Quoin shows you where the button is. It never asks for your Trade Republic or Kraken password.",
        },
        {
          title: "Open it in Quoin",
          body: "248 new transactions, 0 repeated: you can import the same file every month and nothing is duplicated.",
        },
        {
          title: "Check what came in",
          body: "Crypto swaps and Kraken rewards come in at market value. Anything bought in dollars is converted at that day's ECB rate.",
        },
      ],
    },
    tax: {
      title: "Your 2026 Spanish tax, with the sums done",
      body: "Gains and losses by FIFO lots, the loss deferred when you buy back within two months, crypto-to-crypto swaps and what you carry over from earlier years. Tap a figure to see which transactions it comes from.",
      facts: [
        "Common regime, Canary Islands included, and the Bizkaia, Gipuzkoa, Álava and Navarre regimes",
        "Interest, dividends and Saveback in the savings base",
        "An estimate to prepare your return, not tax advice",
      ],
      link: "Read which regimes it covers",
      label:
        "Quoin's tax view for Bizkaia in 2026: a €96.16 savings base, €18.27 of tax due, the savings scale and the year's gains and losses.",
    },
    privacy: {
      title: "Your portfolio stays on your phone",
      items: [
        "It doesn't ask for an account, an email or a password.",
        "It doesn't upload your portfolio to any server. There is no server.",
        "It doesn't sign in to your broker account.",
        "It has no ads, no analytics and no crash reports.",
        "It doesn't tell you what to buy.",
      ],
      does: [
        {
          title: "Syncs over your home Wi‑Fi",
          body: "You scan a QR code once, and from then on phone and computer talk encrypted, without going through the internet.",
        },
        {
          title: "Locks the app when it opens",
          body: "With fingerprint, face or screen lock. From Android 13, Recents shows a blank card.",
        },
        {
          title: "Fetches prices only if you ask",
          body: "Without a computer, crypto uses Kraken's public prices if you turn them on. Everything else shows at cost.",
        },
        {
          title: "Publishes all its code",
          body: "AGPL‑3.0 on GitHub: you can read what it does with your data before you install it.",
        },
      ],
      link: "Read the privacy policy",
    },
    desktop: {
      title: "Real returns on the computer",
      body: "The desktop version adjusts for inflation with Spain's official CPI from the INE and looks inside your funds: if one company weighs more than you think, it warns you.",
      facts: [
        "Runs on your machine with Docker Compose",
        "The phone syncs with it through port 3443",
      ],
      link: "Read the installation guide",
      label:
        "Quoin's Allocation page: real exposure by value, adding what you hold directly to what sits inside your ETFs, and how much of the portfolio is broken down.",
    },
    download: {
      title: "Download Quoin",
      body: "Free and without ads, on the computer and on Android.",
      changelog: "Read what's new",
      desktop: {
        name: "Computer",
        who: "Windows, macOS or Linux with Docker",
        price: "Free",
        button: "Download compose.yaml",
        start:
          "Save it in an empty folder and start it with these two commands:",
        more: "How to start it",
        after: ["Then open ", { code: "localhost:3000" }, " in your browser."],
        hub: "See it on Docker Hub",
      },
      android: {
        name: "Android",
        who: "Closed beta on Google Play",
        price: "Free",
        soon: "The closed beta opens soon. The link to join will be here.",
        steps: [
          {
            href: "group" as const,
            text: "Join the testers group with your Google account.",
            cta: "Join the testers group",
          },
          {
            href: "optIn" as const,
            text: "Turn on the beta in Google Play with the same account.",
            cta: "Turn on the beta in Google Play",
          },
        ],
        more: "How the beta works",
        install:
          "Install Quoin from Google Play and keep it for 14 days: Google asks for 12 testers before it can be published.",
        notes: [
          "Use the same Google account for both steps and on your phone.",
        ],
      },
    },
    faq: {
      title: "Questions",
      body: "What people ask most about Quoin.",
      link: "Ask on GitHub",
      items: [
        {
          q: "Where do prices come from?",
          a: [
            "On the computer they come from Kraken for crypto and from public sources for shares and ETFs, and reach the phone when it syncs. Without a computer, the phone only uses Kraken's, if you turn them on.",
          ],
        },
        {
          q: "Which brokers does it support?",
          a: [
            "Trade Republic and Kraken. If yours is missing, ",
            { link: "ask for it on GitHub" },
            ".",
          ],
        },
        {
          q: "Is it any use if I don't live in Bizkaia?",
          a: [
            "Yes: it also works out Spain's common regime, Canary Islands included, and the Gipuzkoa, Álava and Navarre regimes. The Ceuta and Melilla deduction is not calculated.",
          ],
        },
        {
          q: "When is the app coming out?",
          a: [
            "Once 12 people have tested it for 14 days in the closed beta, as Google asks. The link to join will be on this page.",
          ],
          aOpen: [
            "Once 12 people have tested it for 14 days in the closed beta, as Google asks. It's open now: ",
            { link: "here's how to join" },
            ".",
          ],
        },
        {
          q: "How much does it cost?",
          a: [
            "Nothing. The computer version and the app are both free, with no ads.",
          ],
        },
      ],
    },
    footer: {
      lede: "Portfolio and tax, with no account and no cloud.",
      cols: [
        {
          head: "Product",
          links: [
            { href: "#app", label: "Portfolio" },
            { href: "#import", label: "Import" },
            { href: "#tax", label: "Tax" },
            { href: "#desktop", label: "Desktop" },
          ],
        },
        {
          head: "Privacy",
          links: [
            { href: "#privacy", label: "On your phone" },
            { href: "/privacy", label: "Privacy policy" },
          ],
        },
        {
          head: "Download",
          links: [
            { href: "#download", label: "Download" },
            { href: "changelog", label: "What's new" },
            { href: "dockerHub", label: "Docker Hub" },
          ],
        },
        {
          head: "Help",
          links: [
            { href: "#faq", label: "Questions" },
            { href: "repo", label: "GitHub" },
            { href: "contact", label: "Contact" },
          ],
        },
      ],
      madeUp: "Every figure on this page comes from a made-up portfolio.",
    },
  },
  notFound: {
    title: "This page doesn’t exist.",
    body: "The link may be wrong, or the page may have moved.",
    cta: "Go to Quoin",
  },
  privacyPage: {
    title: "Privacy policy · Quoin",
    description:
      "What data leaves your phone with Quoin, where it goes and why: the ECB, Kraken if you turn it on, and your own computer. No account, no analytics, no cloud.",
    heading: "Privacy",
    updated: "Updated on",
    toc: "Sections",
    back: "Back to Quoin",
  },
};
