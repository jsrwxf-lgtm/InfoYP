/**
 * InfoYP Ingeniería Informática — Interacciones y transiciones
 */
document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
  const WHATSAPP_NUMBER = "56972525539";
  const header = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");
  const waFloat = document.getElementById("waFloat");
  const copyPhoneBtn = document.getElementById("copyPhoneBtn");
  const quickForm = document.getElementById("quickWhatsappForm");
  const toast = document.getElementById("toast");
  const faqItems = document.querySelectorAll(".faq-item");

  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2800);
  }

  // Sombra sutil en el header y visibilidad del botón flotante de WhatsApp
  function handleScroll() {
    const y = window.scrollY;
    if (header) {
      header.classList.toggle("scrolled", y > 24);
    }
    if (waFloat) {
      waFloat.classList.toggle("visible", y > 420);
    }
  }
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // Menú móvil
  if (menuToggle && navMenu) {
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

    document.addEventListener("click", (event) => {
      if (
        navMenu.classList.contains("open") &&
        !navMenu.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navMenu.classList.contains("open")) {
        closeMenu();
        menuToggle.focus();
      }
    });
  }

  // Resaltar sección activa en la barra de navegación
  const sections = document.querySelectorAll("section[id]");
  if ("IntersectionObserver" in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              const href = link.getAttribute("href");
              const isActive = href === `#${id}`;
              link.classList.toggle("active", isActive);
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

  // Transiciones suaves de aparición al hacer scroll
  const revealItems = document.querySelectorAll(".reveal");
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
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }

  // Acordeón de preguntas frecuentes
  faqItems.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    if (!trigger) return;
    trigger.addEventListener("click", () => {
      const wasOpen = item.classList.contains("open");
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

  // Copiar número de WhatsApp
  if (copyPhoneBtn) {
    copyPhoneBtn.addEventListener("click", async () => {
      const phoneText = "+56 9 7252 5539";
      try {
        await navigator.clipboard.writeText(phoneText);
        showToast("Número copiado: " + phoneText);
      } catch (err) {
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
          showToast("Número: " + phoneText);
        }
        document.body.removeChild(temp);
      }
    });
  }

  // Formulario rápido que prepara el mensaje de WhatsApp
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

      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
      window.open(url, "_blank", "noopener,noreferrer");
      showToast("Abriendo conversación en WhatsApp...");
    });
  }
});
