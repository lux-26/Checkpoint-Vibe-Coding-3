const navToggle = document.querySelector(".nav-toggle");
const mainNav = document.getElementById("main-nav");

navToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
});

mainNav.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    mainNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Ouvrir le menu");
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && mainNav.classList.contains("is-open")) {
    mainNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Ouvrir le menu");
    navToggle.focus();
  }
});

class PricingCard extends HTMLElement {
  static get observedAttributes() {
    return ["title", "price", "currency", "period", "features", "cta", "accent", "featured"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    if (this.shadowRoot.innerHTML) this.render();
  }

  parseFeatures(raw) {
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    } catch (e) {
      /* pas du JSON, on retombe sur la liste virgule */
    }
    return raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }

  render() {
    const title = this.getAttribute("title") || "Forfait";
    const price = this.getAttribute("price") || "0";
    const currency = this.getAttribute("currency") || "$";
    const period = this.getAttribute("period") || "/mois";
    const cta = this.getAttribute("cta") || "Démarrer l'essai";
    const accent = this.getAttribute("accent") || "#FF6B4A";
    const featured = this.hasAttribute("featured");
    const features = this.parseFeatures(this.getAttribute("features"));

    this.shadowRoot.innerHTML = `
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600;700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@600&display=swap');

        :host {
          --accent: ${accent};
          --accent-soft: ${accent}1A;
          display: block;
          width: 100%;
          max-width: 320px;
          font-family: 'Inter', system-ui, sans-serif;
        }

        .card {
          position: relative;
          background: #FFFFFF;
          border: 1px solid #DCE3DE;
          border-radius: 14px;
          padding: 28px 24px 24px;
          box-shadow: 0 1px 2px rgba(18,32,25,0.04), 0 8px 24px rgba(18,32,25,0.06);
          overflow: hidden;
        }

        .card.featured {
          border-color: var(--accent);
          box-shadow: 0 1px 2px rgba(18,32,25,0.04), 0 14px 32px rgba(18,32,25,0.12);
        }

        .tab {
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 6px;
          background: var(--accent);
        }

        .ribbon {
          position: absolute;
          top: 16px; right: -2px;
          background: var(--accent-soft);
          color: var(--accent);
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          padding: 4px 10px 4px 12px;
          border-radius: 999px 0 0 999px;
        }

        .eyebrow {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--accent);
          margin: 6px 0 6px;
        }

        h2.title {
          font-family: 'Space Grotesk', system-ui, sans-serif;
          font-size: 22px;
          font-weight: 700;
          margin: 0 0 14px;
          color: #122019;
          letter-spacing: -0.01em;
        }

        .price-row {
          display: flex;
          align-items: baseline;
          gap: 6px;
          margin-bottom: 18px;
        }

        .price-amount {
          font-family: 'IBM Plex Mono', monospace;
          font-weight: 600;
          font-size: 32px;
          color: #122019;
        }

        .price-suffix {
          font-size: 14px;
          color: #4B5A53;
        }

        .divider {
          position: relative;
          border-top: 2px dashed #DCE3DE;
          margin: 0 -24px 16px;
        }

        .divider::before,
        .divider::after {
          content: "";
          position: absolute;
          top: -6px;
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: var(--accent);
        }
        .divider::before { left: -5px; }
        .divider::after { right: -5px; }

        ul.features {
          list-style: none;
          padding: 0;
          margin: 0 0 22px;
        }

        ul.features li {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          padding: 8px 0;
          border-bottom: 1px solid #EFF2EF;
          font-size: 14px;
          color: #2C3A33;
        }

        ul.features li:last-child { border-bottom: none; }

        ul.features li::before {
          content: "✓";
          color: var(--accent);
          font-weight: 700;
          flex-shrink: 0;
        }

        button.btn {
          width: 100%;
          background: var(--accent);
          color: #FFFFFF;
          font-family: inherit;
          font-size: 15px;
          font-weight: 600;
          border: none;
          border-radius: 8px;
          padding: 12px 20px;
          cursor: pointer;
          transition: transform 0.15s ease, filter 0.15s ease;
        }

        button.btn:hover { filter: brightness(0.9); }
        button.btn:active { transform: translateY(1px); }

        button.btn:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 3px;
        }

        button.btn:disabled {
          cursor: default;
          filter: brightness(0.95);
        }

        @media (prefers-reduced-motion: reduce) {
          button.btn { transition: none; }
        }

        .sr-only {
          position: absolute;
          width: 1px; height: 1px;
          overflow: hidden;
          clip: rect(0,0,0,0);
        }
      </style>

      <div class="card ${featured ? "featured" : ""}">
        <div class="tab"></div>
        ${featured ? '<span class="ribbon">Recommandé</span>' : ""}
        <p class="eyebrow">Forfait</p>
        <h2 class="title">${title}</h2>

        <div class="price-row">
          <span class="price-amount">${price}</span>
          <span class="price-suffix">${currency}${period}</span>
        </div>

        <div class="divider"></div>

        <ul class="features">
          ${features.map((f) => `<li>${f}</li>`).join("")}
        </ul>

        <button class="btn" type="button">${cta}</button>
        <span class="sr-only" role="status" aria-live="polite"></span>
      </div>
    `;

    const button = this.shadowRoot.querySelector("button.btn");
    const status = this.shadowRoot.querySelector(".sr-only");
    const originalLabel = cta;

    button.addEventListener("click", () => {
      this.dispatchEvent(
        new CustomEvent("plan-select", {
          detail: { title, price: `${price}${currency}${period}` },
          bubbles: true,
          composed: true,
        }),
      );

      button.disabled = true;
      button.textContent = "Essai démarré ✓";
      status.textContent = `Essai démarré pour le forfait ${title}.`;

      setTimeout(() => {
        button.disabled = false;
        button.textContent = originalLabel;
      }, 1800);
    });
  }
}

customElements.define("pricing-card", PricingCard);

// Écoute de l'événement émis par les cartes pour afficher un retour
const log = document.getElementById("log");
document.addEventListener("plan-select", (e) => {
  log.textContent = `Vous avez choisi : ${e.detail.title} (${e.detail.price})`;
});
