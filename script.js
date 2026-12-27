
/**
 * InfoYP Ingeniería Informática — Interacciones y transiciones
 */
// @02c-dev-js-logic: Inicialización de la lógica de interacción.

document.addEventListener("DOMContentLoaded", () => {
  const WHATSAPP_NUMBER = "56972525539";

// Asegurar accesibilidad: ARIA para menú
const menuToggle = document.getElementById("menuToggle");
if (menuToggle) {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menú");
}

  // --- Element Acquisition ---
  // Obtener elementos de forma segura para evitar errores si el DOM no está completo.
  const header = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");
  const waFloat = document.getElementById("waFloat");
  const copyPhoneBtn = document.getElementById("copyPhoneBtn");
  const quickForm = document.getElementById("quickWhatsappForm");
  const toast = document.getElementById("toast");
  const faqItems = document.querySelectorAll(".faq-item");
  const sections = document.querySelectorAll("section[id]");
  const revealItems = document.querySelectorAll(".reveal");

  let toastTimer = null;
  let isDarkMode = localStorage.getItem('darkMode') === 'true' || false;  

  // Asegurar accesibilidad: ARIA para FAQ
  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    if (trigger) {
      trigger.setAttribute('aria-expanded', 'false');
    }
  });

// Asegurar accesibilidad: ARIA para FAQ
faqItems.forEach((item) => {
  const trigger = item.querySelector('.faq-trigger');
  if (trigger) {
    trigger.setAttribute('aria-expanded', 'false');
  }
});  

  // Asegurar accesibilidad: ARIA para FAQ
  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    if (trigger) {
      trigger.setAttribute('aria-expanded', 'false');
    }
  });

  if (isDarkMode) {
    document.body.classList.add('dark-mode');
  } else {
    document.body.classList.remove('dark-mode');
  }

  // --- Helpers ---
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2800);
  }

  // --- Feature Modules ---

  function setupScrollEffects() {
    if (!header || !waFloat) return;
    const handleScroll = () => {
      const y = window.scrollY;
      header.classList.toggle("scrolled", y > 24);
      waFloat.classList.toggle("visible", y > 420);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
  }

  function setupMenu() {
    if (!menuToggle || !navMenu || navLinks.length === 0) return;
    const closeMenu = () => {
      navMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menú");
    };

    menuToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    // Cerrar al hacer clic fuera
    document.addEventListener("click", (event) => {
      if (navMenu.classList.contains("open") &&
          !navMenu.contains(event.target) &&
          !menuToggle.contains(event.target)) {
        closeMenu();
      }
    });

    // Soporte de teclado (Escape)
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navMenu.classList.contains("open")) {
        closeMenu();
        menuToggle.focus();
      }
    });
  }

  function setupIntersectionObservers() {
    // 1. Resaltar sección activa en la barra de navegación
    if ("IntersectionObserver" in window && sections.length > 0 && navLinks.length > 0) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute("id");
              navLinks.forEach((link) => {
                const href = link.getAttribute("href");
                const isActive = href === `#${id}`;
                link.classList.toggle("active", isActive);
                // Asegurar accesibilidad ARIA
                if (isActive) {
                  link.setAttribute("aria-current", "location");
                } else {
                  link.removeAttribute("aria-current");
                }
              });
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
      );
      sections.forEach((sec) => navObserver.observe(sec));
    }

    // 2. Transiciones suaves de aparición al hacer scroll
    if ("IntersectionObserver" in window && revealItems.length > 0) {
      const revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -60px 0px", threshold: 0.08 }
      );
      revealItems.forEach((el) => revealObserver.observe(el));
    } else {
      // Fallback inmediato si IO no está disponible
      revealItems.forEach((el) => el.classList.add("is-visible"));
    }
  }

  function setupFAQ() {
    if (faqItems.length === 0) return;
    faqItems.forEach((item) => {
      const trigger = item.querySelector(".faq-trigger");
      if (!trigger) return;
      trigger.addEventListener("click", () => {
        const wasOpen = item.classList.contains("open");
        // Cerrar todos los demás (robustez: forzar un solo abierto)
        faqItems.forEach((other) => {
          other.classList.remove("open");
          const otherTrigger = other.querySelector(".faq-trigger");
          if (otherTrigger) otherTrigger.setAttribute("aria-expanded", "false");
          const otherPanel = other.querySelector(".faq-panel");
          if (otherPanel) otherPanel.setAttribute("aria-hidden", "true");
        });

        if (!wasOpen) {
          item.classList.add("open");
          trigger.setAttribute("aria-expanded", "true");
          const panel = item.querySelector(".faq-panel");
          if (panel) panel.setAttribute("aria-hidden", "false");
        }
      });
    });
  }

  function setupCommunications() {
    // Copiar número de WhatsApp
    if (copyPhoneBtn) {
      copyPhoneBtn.addEventListener("click", async () => {
        const phoneText = "+56 9 7252 5539";
        try {
          // 1. Preferir Clipboard API moderno (más seguro y eficiente)
          await navigator.clipboard.writeText(phoneText);
          showToast("Número copiado: " + phoneText);
        } catch (err) {
          // 2. Fallback seguro con execCommand (maneja la compatibilidad con navegadores antiguos)
          const temp = document.createElement("textarea");
          temp.value = phoneText;
          temp.setAttribute("readonly", "");
          temp.style.position = "absolute";
          temp.style.left = "-9999px";
          document.body.appendChild(temp);
          temp.select();
          try {
            document.execCommand("copy");
            showToast("Número copiado: " + phoneText);
          } catch (e) {
            // Fallback de feedback si la copia falla por completo
            showToast("Número: " + phoneText); 
          }
          document.body.removeChild(temp);
        }
      });
    }

    // Formulario rápido de WhatsApp
    if (quickForm) {
      quickForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const serviceSelect = document.getElementById("serviceSelect");
        const messageInput = document.getElementById("messageInput");
        const selectedService = serviceSelect ? serviceSelect.value : "Consulta general";
        const customNote = messageInput ? messageInput.value.trim() : "";

        let text = `Hola InfoYP, quisiera consultar por: ${selectedService}.`;
        if (customNote) {
          text += ` ${customNote}`;
        }

        // Construcción segura de la URL con encodeURIComponent
        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
        window.open(url, "_blank", "noopener,noreferrer");
        showToast("Abriendo conversación en WhatsApp...");
      });
    }
  }

  // --- Inicialización ---
  setupScrollEffects();
  setupMenu();
  setupIntersectionObservers();
  setupFAQ();
  setupCommunications();

  // Theme toggle logic
  document.getElementById('theme-toggle').addEventListener('click', () => {
  const toggle = document.getElementById('theme-toggle');
  if (toggle) {
    toggle.setAttribute('aria-checked', String(isDarkMode));
  }
    isDarkMode = !isDarkMode;
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
  });
});