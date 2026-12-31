/**
 * La Casa del Buen Sazón — Lógica de interfaz, carta interactiva y reservaciones.
 * Código estructurado sin dependencias externas para máxima velocidad de carga.
 */

(() => {
  "use strict";

  /** @type {Array<{id: string, name: string, category: string, price: number, desc: string, tags: string[]}>} */
  const MENU_ITEMS = [
    {
      id: "ent-1",
      name: "Sopa de tortilla a la leña",
      category: "entradas",
      price: 135,
      desc: "Caldo de jitomate rostizado con chile pasilla, tiras de maíz crujientes, aguacate, queso panela y crema ácida.",
      tags: ["casa", "vegetariano"],
    },
    {
      id: "ent-2",
      name: "Tostadas de tinga de res deshebrada",
      category: "entradas",
      price: 165,
      desc: "Tres tostadas de maíz criollo con frijoles refritos, carne braseada al chipotle, lechuga y queso fresco.",
      tags: ["compartir"],
    },
    {
      id: "ent-3",
      name: "Guacamole tatemado en molcajete",
      category: "entradas",
      price: 155,
      desc: "Aguacate machacado al momento con chile serrano asado, cilantro, cebolla morada y totopos artesanales.",
      tags: ["compartir", "vegetariano"],
    },
    {
      id: "ent-4",
      name: "Tacos dorados de pollo de rancho",
      category: "entradas",
      price: 145,
      desc: "Cuatro flautas crujientes bañadas en salsa verde cruda, crema de rancho y rábano en láminas.",
      tags: ["casa"],
    },
    {
      id: "fuerte-1",
      name: "Costilla braseada en mole de la casa",
      category: "fuertes",
      price: 345,
      desc: "Cocción lenta de 12 horas en mole artesanal de chiles mulato, ancho y cacao, con ajonjolí y tortillas al comal.",
      tags: ["casa"],
    },
    {
      id: "fuerte-2",
      name: "Pechuga a las brasas con adobo de achiote",
      category: "fuertes",
      price: 255,
      desc: "Pechuga marinada en cítricos y achiote, acompañada de arroz rojo casero y ensalada de nopales asados.",
      tags: [],
    },
    {
      id: "fuerte-3",
      name: "Arrachera norteña al carbón",
      category: "fuertes",
      price: 365,
      desc: "Corte marinado a la parrilla con cebollitas cambray, guacamole, frijoles charros y salsa martajada.",
      tags: ["compartir"],
    },
    {
      id: "fuerte-4",
      name: "Chile ancho relleno de hongos y requesón",
      category: "fuertes",
      price: 235,
      desc: "Horneado sobre espejo de caldillo de jitomate rostizado con epazote y nuez tostada.",
      tags: ["vegetariano", "casa"],
    },
    {
      id: "fuerte-5",
      name: "Asado de puerco en salsa de tres chiles",
      category: "fuertes",
      price: 265,
      desc: "Receta tradicional de guiso pausado con naranja agria, comino y puré rústico de papa.",
      tags: ["casa"],
    },
    {
      id: "guar-1",
      name: "Frijoles negros de la olla con epazote",
      category: "guarniciones",
      price: 75,
      desc: "Cocidos lentamente en barro, servidos con queso fresco desmoronado.",
      tags: ["vegetariano", "compartir"],
    },
    {
      id: "guar-2",
      name: "Arroz rojo tradicional con chícharos",
      category: "guarniciones",
      price: 70,
      desc: "Preparado diariamente con fondo de vegetales y jitomate natural.",
      tags: ["vegetariano"],
    },
    {
      id: "guar-3",
      name: "Esquites asados al sartén de hierro",
      category: "guarniciones",
      price: 95,
      desc: "Granos de elote dulce salteados con mantequilla de epazote, limón y queso añejo.",
      tags: ["vegetariano", "compartir"],
    },
    {
      id: "pos-1",
      name: "Flan casero de cajeta y vainilla",
      category: "postres",
      price: 115,
      desc: "Textura cremosa horneada a baño María con caramelo ligero y nuez caramelizada.",
      tags: ["casa", "vegetariano"],
    },
    {
      id: "pos-2",
      name: "Arroz con leche y canela en rama",
      category: "postres",
      price: 95,
      desc: "Receta clásica aromatizada con cáscara de naranja y pasas rubias.",
      tags: ["vegetariano"],
    },
    {
      id: "beb-1",
      name: "Agua fresca de horchata tostada",
      category: "bebidas",
      price: 65,
      desc: "Arroz dorado, almendra molida, canela y un toque de vainilla natural.",
      tags: ["casa", "vegetariano"],
    },
    {
      id: "beb-2",
      name: "Jamaica con romero y limón amarillo",
      category: "bebidas",
      price: 65,
      desc: "Infusión fría de flor de jamaica reducida en casa, ligeramente endulzada.",
      tags: ["vegetariano"],
    },
    {
      id: "beb-3",
      name: "Café de olla con piloncillo",
      category: "bebidas",
      price: 60,
      desc: "Tueste medio molido al día, hervido con canela y clavo.",
      tags: ["casa", "vegetariano"],
    },
  ];

  const TAG_LABELS = {
    casa: "De la Casa",
    compartir: "Para Compartir",
    vegetariano: "Vegetariano",
  };

  /** Número de WhatsApp del restaurante (actualizar con la línea oficial) */
  const RESTAURANT_WHATSAPP = "525500000000";

  const state = {
    activeCategory: "todos",
    activeTags: new Set(),
    searchQuery: "",
    pickedDishes: new Set(),
    lastReservation: null,
  };

  const dom = {};

  /** Inicializa referencias DOM y eventos al cargar el documento. */
  function init() {
    cacheDom();
    setInitialDate();
    updateLiveStatus();
    renderMenu();
    bindEvents();

    if (dom.currentYear) {
      dom.currentYear.textContent = String(new Date().getFullYear());
    }
  }

  function cacheDom() {
    dom.menuToggle = document.getElementById("menu-toggle");
    dom.mobileDrawer = document.getElementById("mobile-drawer");
    dom.liveStatus = document.getElementById("live-status");
    dom.menuGrid = document.getElementById("menu-grid");
    dom.menuEmpty = document.getElementById("menu-empty");
    dom.menuSearch = document.getElementById("menu-search");
    dom.categoryTabs = document.querySelectorAll(".tab-btn");
    dom.tagChips = document.querySelectorAll(".filter-chip");
    dom.resetFiltersBtn = document.getElementById("reset-filters-btn");
    dom.selectionCount = document.getElementById("selection-count");
    dom.attachSelectionBtn = document.getElementById("attach-selection-btn");
    dom.eventInquiryBtn = document.getElementById("event-inquiry-btn");
    dom.reservationForm = document.getElementById("reservation-form");
    dom.resDate = document.getElementById("res-date");
    dom.resTime = document.getElementById("res-time");
    dom.resGuests = document.getElementById("res-guests");
    dom.resOccasion = document.getElementById("res-occasion");
    dom.resNotes = document.getElementById("res-notes");
    dom.timeSlots = document.querySelectorAll(".slot-btn");
    dom.modal = document.getElementById("confirmation-modal");
    dom.modalClose = document.getElementById("modal-close");
    dom.folioCode = document.getElementById("folio-code");
    dom.modalSummary = document.getElementById("modal-summary");
    dom.whatsappLink = document.getElementById("whatsapp-confirm-link");
    dom.downloadIcsBtn = document.getElementById("download-ics-btn");
    dom.copySummaryBtn = document.getElementById("copy-summary-btn");
    dom.toast = document.getElementById("toast");
    dom.currentYear = document.getElementById("current-year");
  }

  function bindEvents() {
    // Menú móvil
    if (dom.menuToggle && dom.mobileDrawer) {
      dom.menuToggle.addEventListener("click", toggleMobileMenu);
      dom.mobileDrawer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMobileMenu);
      });
    }

    // Pestañas de categoría
    dom.categoryTabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeCategory = btn.dataset.category || "todos";
        dom.categoryTabs.forEach((tab) => {
          const active = tab === btn;
          tab.classList.toggle("is-active", active);
          tab.setAttribute("aria-selected", String(active));
        });
        renderMenu();
      });
    });

    // Filtros de etiquetas
    dom.tagChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const tag = chip.dataset.tag;
        if (!tag) return;
        if (state.activeTags.has(tag)) {
          state.activeTags.delete(tag);
          chip.classList.remove("is-active");
        } else {
          state.activeTags.add(tag);
          chip.classList.add("is-active");
        }
        renderMenu();
      });
    });

    // Búsqueda en carta
    if (dom.menuSearch) {
      dom.menuSearch.addEventListener("input", (event) => {
        state.searchQuery = event.target.value.trim().toLowerCase();
        renderMenu();
      });
    }

    if (dom.resetFiltersBtn) {
      dom.resetFiltersBtn.addEventListener("click", resetMenuFilters);
    }

    // Delegación para agregar/quitar platillos a la pre-selección
    if (dom.menuGrid) {
      dom.menuGrid.addEventListener("click", (event) => {
        const btn = event.target.closest(".pick-btn");
        if (!btn) return;
        const dishId = btn.dataset.id;
        if (!dishId) return;

        if (state.pickedDishes.has(dishId)) {
          state.pickedDishes.delete(dishId);
        } else {
          state.pickedDishes.add(dishId);
        }
        updateSelectionWidget();
        renderMenu();
      });
    }

    if (dom.attachSelectionBtn) {
      dom.attachSelectionBtn.addEventListener("click", attachSelectionToReservation);
    }

    if (dom.eventInquiryBtn) {
      dom.eventInquiryBtn.addEventListener("click", prepareEventReservation);
    }

    // Selector de horarios
    dom.timeSlots.forEach((slot) => {
      slot.addEventListener("click", () => {
        dom.timeSlots.forEach((item) => item.classList.remove("is-selected"));
        slot.classList.add("is-selected");
        if (dom.resTime) {
          dom.resTime.value = slot.dataset.time || "16:00";
        }
      });
    });

    // Envío del formulario de reservación
    if (dom.reservationForm) {
      dom.reservationForm.addEventListener("submit", handleReservationSubmit);
    }

    // Modal de confirmación
    if (dom.modalClose) {
      dom.modalClose.addEventListener("click", closeModal);
    }
    if (dom.modal) {
      dom.modal.addEventListener("click", (event) => {
        if (event.target === dom.modal) closeModal();
      });
    }
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && dom.modal && !dom.modal.hidden) {
        closeModal();
      }
    });

    if (dom.downloadIcsBtn) {
      dom.downloadIcsBtn.addEventListener("click", downloadCalendarFile);
    }
    if (dom.copySummaryBtn) {
      dom.copySummaryBtn.addEventListener("click", copyReservationSummary);
    }
  }

  function toggleMobileMenu() {
    const isHidden = dom.mobileDrawer.hidden;
    dom.mobileDrawer.hidden = !isHidden;
    dom.menuToggle.setAttribute("aria-expanded", String(isHidden));
  }

  function closeMobileMenu() {
    if (!dom.mobileDrawer) return;
    dom.mobileDrawer.hidden = true;
    dom.menuToggle.setAttribute("aria-expanded", "false");
  }

  /** Calcula si el restaurante está abierto según día y hora local. */
  function updateLiveStatus() {
    if (!dom.liveStatus) return;
    const now = new Date();
    const day = now.getDay(); // 0 = Domingo, 1 = Lunes ... 6 = Sábado
    const hour = now.getHours() + now.getMinutes() / 60;

    let isOpen = false;
    if (day >= 2 && day <= 5) {
      isOpen = hour >= 13 && hour < 22.5;
    } else if (day === 6 || day === 0) {
      isOpen = hour >= 13 && hour < 23;
    }

    const labelEl = dom.liveStatus.querySelector(".status-label");
    dom.liveStatus.classList.toggle("is-open", isOpen);
    if (labelEl) {
      labelEl.textContent = isOpen ? "Abierto ahora" : "Cerrado ahora";
    }
  }

  function setInitialDate() {
    if (!dom.resDate) return;
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    const formatted = `${yyyy}-${mm}-${dd}`;
    dom.resDate.min = formatted;
    dom.resDate.value = formatted;
  }

  function getFilteredMenu() {
    return MENU_ITEMS.filter((item) => {
      const matchCategory =
        state.activeCategory === "todos" || item.category === state.activeCategory;
      const matchTags =
        state.activeTags.size === 0 ||
        Array.from(state.activeTags).every((tag) => item.tags.includes(tag));
      const matchSearch =
        !state.searchQuery ||
        item.name.toLowerCase().includes(state.searchQuery) ||
        item.desc.toLowerCase().includes(state.searchQuery);

      return matchCategory && matchTags && matchSearch;
    });
  }

  function renderMenu() {
    if (!dom.menuGrid || !dom.menuEmpty) return;
    const items = getFilteredMenu();

    if (items.length === 0) {
      dom.menuGrid.innerHTML = "";
      dom.menuEmpty.hidden = false;
      return;
    }

    dom.menuEmpty.hidden = true;
    dom.menuGrid.innerHTML = items
      .map((item) => {
        const isPicked = state.pickedDishes.has(item.id);
        const tagsHtml = item.tags
          .map((tag) => `<span class="dish-tag tag-${tag}">${TAG_LABELS[tag] || tag}</span>`)
          .join("");

        return `
          <article class="dish-card ${isPicked ? "is-picked" : ""}">
            <div>
              <div class="dish-top">
                <h3 class="dish-name">${escapeHtml(item.name)}</h3>
                <span class="dish-price">$${item.price} MXN</span>
              </div>
              <p class="dish-desc">${escapeHtml(item.desc)}</p>
            </div>
            <div class="dish-footer">
              <div class="dish-tags">${tagsHtml}</div>
              <button
                type="button"
                class="pick-btn ${isPicked ? "is-picked" : ""}"
                data-id="${item.id}"
                aria-pressed="${isPicked}"
              >
                ${isPicked ? "En tu lista" : "Agregar a mi lista"}
              </button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function resetMenuFilters() {
    state.activeCategory = "todos";
    state.activeTags.clear();
    state.searchQuery = "";

    if (dom.menuSearch) dom.menuSearch.value = "";
    dom.categoryTabs.forEach((tab) => {
      const isAll = tab.dataset.category === "todos";
      tab.classList.toggle("is-active", isAll);
      tab.setAttribute("aria-selected", String(isAll));
    });
    dom.tagChips.forEach((chip) => chip.classList.remove("is-active"));
    renderMenu();
  }

  function updateSelectionWidget() {
    const count = state.pickedDishes.size;
    if (dom.selectionCount) {
      dom.selectionCount.textContent =
        count === 1 ? "1 platillo" : `${count} platillos`;
    }
    if (dom.attachSelectionBtn) {
      dom.attachSelectionBtn.disabled = count === 0;
    }
  }

  function attachSelectionToReservation() {
    if (state.pickedDishes.size === 0 || !dom.resNotes) return;
    const names = MENU_ITEMS.filter((item) => state.pickedDishes.has(item.id)).map(
      (item) => item.name
    );

    const prefix = "Platillos de interés: ";
    const existing = dom.resNotes.value
      .split("\n")
      .filter((line) => !line.startsWith(prefix))
      .join("\n")
      .trim();

    const listLine = `${prefix}${names.join(", ")}.`;
    dom.resNotes.value = existing ? `${existing}\n${listLine}` : listLine;

    document.getElementById("reservaciones")?.scrollIntoView({ behavior: "smooth" });
    showToast("Pre-selección agregada a tus notas de reservación.");
  }

  function prepareEventReservation() {
    if (dom.resGuests) dom.resGuests.value = "10+";
    if (dom.resOccasion) dom.resOccasion.value = "Evento privado";
    if (dom.resNotes && !dom.resNotes.value.trim()) {
      dom.resNotes.value = "Solicitud de cotización y disponibilidad para menú de grupo.";
    }
    document.getElementById("reservaciones")?.scrollIntoView({ behavior: "smooth" });
    document.getElementById("res-name")?.focus();
  }

  function handleReservationSubmit(event) {
    event.preventDefault();
    clearFormErrors();

    const formData = new FormData(dom.reservationForm);
    const data = {
      name: String(formData.get("name") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      date: String(formData.get("date") || "").trim(),
      time: String(formData.get("time") || "16:00").trim(),
      guests: String(formData.get("guests") || "2").trim(),
      zone: String(formData.get("zone") || "Salón Principal").trim(),
      occasion: String(formData.get("occasion") || "Comida o cena casual").trim(),
      notes: String(formData.get("notes") || "").trim(),
    };

    const errors = validateReservation(data);
    if (Object.keys(errors).length > 0) {
      displayFormErrors(errors);
      return;
    }

    const folio = generateFolio();
    state.lastReservation = { ...data, folio };
    openConfirmationModal(state.lastReservation);
  }

  function validateReservation(data) {
    const errors = {};
    if (data.name.length < 3) {
      errors.name = "Ingresa tu nombre completo.";
    }
    if (!/^[+\d\s()-]{8,18}$/.test(data.phone)) {
      errors.phone = "Ingresa un número telefónico válido.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      errors.email = "Ingresa un correo electrónico válido.";
    }
    if (!data.date) {
      errors.date = "Selecciona la fecha de tu visita.";
    }
    return errors;
  }

  function clearFormErrors() {
    document.querySelectorAll(".field-error").forEach((el) => {
      el.textContent = "";
    });
    document.querySelectorAll(".is-invalid").forEach((el) => {
      el.classList.remove("is-invalid");
    });
  }

  function displayFormErrors(errors) {
    const fieldMap = {
      name: { input: "res-name", error: "err-name" },
      phone: { input: "res-phone", error: "err-phone" },
      email: { input: "res-email", error: "err-email" },
      date: { input: "res-date", error: "err-date" },
    };

    let firstInvalid = null;
    Object.entries(errors).forEach(([key, message]) => {
      const target = fieldMap[key];
      if (!target) return;
      const inputEl = document.getElementById(target.input);
      const errEl = document.getElementById(target.error);
      if (inputEl) {
        inputEl.classList.add("is-invalid");
        if (!firstInvalid) firstInvalid = inputEl;
      }
      if (errEl) errEl.textContent = message;
    });

    if (firstInvalid) firstInvalid.focus();
  }

  function generateFolio() {
    const random = Math.floor(1000 + Math.random() * 9000);
    return `LCBS-${random}`;
  }

  function openConfirmationModal(res) {
    if (!dom.modal || !dom.folioCode || !dom.modalSummary) return;

    dom.folioCode.textContent = res.folio;
    const rows = [
      ["Titular", res.name],
      ["Fecha", formatDateEs(res.date)],
      ["Horario", `${res.time} h`],
      ["Comensales", res.guests === "1" ? "1 persona" : `${res.guests} personas`],
      ["Zona", res.zone],
      ["Ocasión", res.occasion],
    ];
    if (res.notes) rows.push(["Notas", res.notes]);

    dom.modalSummary.innerHTML = rows
      .map(
        ([label, value]) =>
          `<div class="summary-line"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></div>`
      )
      .join("");

    if (dom.whatsappLink) {
      const message = buildTextSummary(res);
      dom.whatsappLink.href = `https://wa.me/${RESTAURANT_WHATSAPP}?text=${encodeURIComponent(
        message
      )}`;
    }

    dom.modal.hidden = false;
  }

  function closeModal() {
    if (dom.modal) dom.modal.hidden = true;
  }

  function buildTextSummary(res) {
    const lines = [
      `Hola, solicito confirmar mi reservación en La Casa del Buen Sazón:`,
      `Folio: ${res.folio}`,
      `Nombre: ${res.name}`,
      `Fecha: ${formatDateEs(res.date)} a las ${res.time} h`,
      `Comensales: ${res.guests}`,
      `Zona: ${res.zone}`,
      `Ocasión: ${res.occasion}`,
      `Teléfono: ${res.phone}`,
    ];
    if (res.notes) lines.push(`Notas: ${res.notes}`);
    return lines.join("\n");
  }

  function copyReservationSummary() {
    if (!state.lastReservation || !navigator.clipboard) return;
    navigator.clipboard
      .writeText(buildTextSummary(state.lastReservation))
      .then(() => showToast("Resumen copiado al portapapeles."))
      .catch(() => showToast("No se pudo copiar automáticamente."));
  }

  /** Genera y descarga un archivo .ics estándar para agregar la cita al calendario. */
  function downloadCalendarFile() {
    const res = state.lastReservation;
    if (!res) return;

    const [year, month, day] = res.date.split("-");
    const [hour, minute] = res.time.split(":");
    const start = `${year}${month}${day}T${hour}${minute}00`;
    const endHour = String(Number(hour) + 2).padStart(2, "0");
    const end = `${year}${month}${day}T${endHour}${minute}00`;

    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//La Casa del Buen Sazon//Reservaciones//ES",
      "BEGIN:VEVENT",
      `UID:${res.folio}@lacasadelbuensazon`,
      `DTSTART:${start}`,
      `DTEND:${end}`,
      "SUMMARY:Reservación — La Casa del Buen Sazón",
      `DESCRIPTION:Folio ${res.folio} para ${res.guests} comensales en ${res.zone}.`,
      "LOCATION:Calle Mier y Pesado 138, Col. Del Valle Norte, CDMX",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `reservacion-${res.folio}.ics`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  }

  function formatDateEs(isoDate) {
    const parts = isoDate.split("-");
    if (parts.length !== 3) return isoDate;
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  }

  function showToast(message) {
    if (!dom.toast) return;
    dom.toast.textContent = message;
    dom.toast.hidden = false;
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => {
      dom.toast.hidden = true;
    }, 3200);
  }

  function escapeHtml(text) {
    const map = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return String(text).replace(/[&<>"']/g, (char) => map[char]);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
