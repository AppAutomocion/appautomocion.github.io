/**
 * App Automoción · IES San José (Badajoz)
 * Renderizado dinámico y filtrado del Diario de trabajo desde data/sesiones.js
 */
(function () {
  "use strict";

  const container = document.querySelector("[data-diario-list]");
  if (!container || !Array.isArray(window.PROYECTO_SESIONES)) return;

  const sesiones = window.PROYECTO_SESIONES;
  const filterBtns = document.querySelectorAll("[data-filter]");
  const counterEl = document.querySelector("[data-diario-count]");

  const estadoMap = {
    "realizada": { label: "Realizada", cls: "badge--realizada" },
    "en-proceso": { label: "En proceso", cls: "badge--en-proceso" },
    "prevista": { label: "Prevista", cls: "badge--prevista" }
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderGallery(imagenes) {
    if (!Array.isArray(imagenes) || imagenes.length === 0) return "";
    const items = imagenes.map(function (img) {
      const tag = img.ilustrativa
        ? "<span class='badge badge--ilustrativa' style='margin-bottom:0.35rem;'>Imagen ilustrativa</span><br>"
        : "";
      return (
        "<figure class='gallery-item'>" +
          "<img src='" + escapeHtml(img.src) + "' alt='" + escapeHtml(img.alt || "") + "' loading='lazy'>" +
          "<figcaption>" + tag + escapeHtml(img.pie || "") + "</figcaption>" +
        "</figure>"
      );
    }).join("");
    return "<div class='session-gallery'>" + items + "</div>";
  }

  function renderAgreements(acuerdos) {
    if (!Array.isArray(acuerdos) || acuerdos.length === 0) return "";
    const listItems = acuerdos.map(function (a) {
      return "<li>" + escapeHtml(a) + "</li>";
    }).join("");
    return (
      "<div class='session-agreements'>" +
        "<h4>Avances y acuerdos destacados</h4>" +
        "<ul class='check-list'>" + listItems + "</ul>" +
      "</div>"
    );
  }

  function renderAlumnado(texto) {
    if (!texto) return "";
    return (
      "<div class='session-agreements'>" +
        "<h4><span class='badge badge--prevista'>Prevista</span> Experimentación con alumnado de CFGS</h4>" +
        "<p class='session-summary'>" + escapeHtml(texto) + " El alumnado no forma parte del grupo de trabajo.</p>" +
      "</div>"
    );
  }

  function render(filter) {
    const filtered = filter === "todas"
      ? sesiones
      : sesiones.filter(function (s) { return s.estado === filter; });

    if (counterEl) {
      counterEl.textContent = "Mostrando " + filtered.length + " de " + sesiones.length + " sesiones";
    }

    if (filtered.length === 0) {
      container.innerHTML =
        "<div class='notice-box'><p>No hay sesiones registradas en esta categoría en este momento.</p></div>";
      return;
    }

    container.innerHTML = filtered.map(function (s) {
      const st = estadoMap[s.estado] || estadoMap.prevista;
      return (
        "<article class='session-card' data-estado='" + escapeHtml(s.estado) + "'>" +
          "<div class='session-header'>" +
            "<div class='session-meta'>" +
              "<span class='session-number'>Sesión " + String(s.numero).padStart(2, "0") + "</span>" +
              "<span>" + (s.fechaCierre ? (s.estado === "realizada" ? "Fecha de cierre: " : "Fecha de cierre prevista: ") : "Fecha: ") + escapeHtml(s.fechaCierre || s.fecha) + "</span>" +
              "<span>· " + escapeHtml(s.horas) + " h</span>" +
            "</div>" +
            "<span class='badge " + st.cls + "'>" + st.label + "</span>" +
          "</div>" +
          "<h3 class='session-title'>" + escapeHtml(s.titulo) + "</h3>" +
          "<p class='session-summary'>" + escapeHtml(s.resumen) + "</p>" +
          renderAgreements(s.acuerdos) +
          renderAlumnado(s.alumnado) +
          renderGallery(s.imagenes) +
        "</article>"
      );
    }).join("");
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const value = btn.getAttribute("data-filter");
      filterBtns.forEach(function (b) {
        b.classList.remove("is-active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-pressed", "true");
      render(value);
    });
  });

  render("todas");
})();
