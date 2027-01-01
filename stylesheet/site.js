class SiteHeader extends HTMLElement {
  connectedCallback() {
    const page = window.location.pathname.split("/").pop().toLowerCase() || "index.html";
    const links = [
      ["Overview", "index.html"],
      ["Projects", "projects.html"],
      ["About", "about.html"],
      ["Contact", "contact.html"],
    ];
    const navigation = links.map(([label, href]) => {
      const current = page === href ? ' aria-current="page"' : "";
      return `<a href="${href}"${current}>${label}</a>`;
    }).join("");

    this.innerHTML = `
      <header class="site-header">
        <div class="container header-inner">
          <a class="wordmark" href="index.html" aria-label="Sahil Bodke, home">Sahil Bodke<span class="wordmark-period">.</span></a>
          <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-navigation" aria-label="Open navigation"><span></span><span></span></button>
          <nav class="primary-nav" id="primary-navigation" aria-label="Primary navigation">${navigation}</nav>
        </div>
      </header>`;
  }
}

class SiteFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <footer class="site-footer">
        <div class="container footer-inner">
          <p>Building dependable systems for complex work.</p>
          <div class="footer-links">
            <a href="mailto:sahil2000bodke@gmail.com">Email</a>
            <a href="https://github.com/SahilBodke" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/sahil-bodke2000/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="./public/Sahil_Bodke_Resume.pdf" target="_blank" rel="noopener noreferrer">Resume</a>
          </div>
          <small>© <span data-year></span> Sahil Bodke</small>
        </div>
      </footer>`;
  }
}

customElements.define("site-header", SiteHeader);
customElements.define("site-footer", SiteFooter);

(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-nav");

  if (menuButton && navigation) {
    const closeMenu = () => {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      navigation.classList.remove("is-open");
    };

    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      navigation.classList.toggle("is-open", !isOpen);
    });

    navigation.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        closeMenu();
        menuButton.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (!navigation.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });
  }

  const year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());

  const specialty = document.querySelector("[data-rotating-specialty]");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (specialty && !prefersReducedMotion) {
    const phrases = [
      "production AI systems",
      "backend engineering",
      "cloud workflows",
      "applied machine learning",
    ];
    let phraseIndex = 0;
    let characterIndex = phrases[phraseIndex].length;
    let deleting = true;

    const typeNextCharacter = () => {
      if (document.hidden) {
        window.setTimeout(typeNextCharacter, 500);
        return;
      }

      const phrase = phrases[phraseIndex];
      characterIndex += deleting ? -1 : 1;
      specialty.textContent = phrase.slice(0, characterIndex);

      if (deleting && characterIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        window.setTimeout(typeNextCharacter, 250);
        return;
      }

      if (!deleting && characterIndex === phrases[phraseIndex].length) {
        deleting = true;
        window.setTimeout(typeNextCharacter, 1800);
        return;
      }

      window.setTimeout(typeNextCharacter, deleting ? 38 : 58);
    };

    window.setTimeout(typeNextCharacter, 1800);
  }

  const form = document.querySelector("[data-google-form]");
  const status = document.querySelector("#form-status");
  const responseFrame = document.querySelector(".form-response-frame");
  if (form && status && responseFrame) {
    let waitingForResponse = false;
    let confirmationTimer;

    form.addEventListener("submit", () => {
      waitingForResponse = true;
      status.textContent = "Sending your message…";
      window.clearTimeout(confirmationTimer);
      confirmationTimer = window.setTimeout(() => {
        if (waitingForResponse) {
          waitingForResponse = false;
          status.textContent = "I couldn’t confirm the form response. Please email me directly instead.";
        }
      }, 12000);
    });

    responseFrame.addEventListener("load", () => {
      if (!waitingForResponse) return;
      waitingForResponse = false;
      window.clearTimeout(confirmationTimer);
      form.reset();
      status.textContent = "Your message was submitted to Google Forms.";
    });
  }
})();
