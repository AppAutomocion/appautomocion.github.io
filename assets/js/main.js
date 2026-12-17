/**
 * App Automoción · IES San José (Badajoz)
 * Script común de navegación, accesibilidad, manejo seguro de logotipos e indicadores.
 */
(function () {
  "use strict";

  // 1. Menú móvil accesible
  const navToggle = document.querySelector("[data-nav-toggle]");
  const siteNav = document.querySelector("[data-site-nav]");

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      const isOpen = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute(
        "aria-label",
        isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"
      );
    });
  }

  // 2. Fallback elegante si los archivos originales de logotipo aún no están copiados en assets/img/
  document.querySelectorAll("[data-logo-img]").forEach(function (img) {
    const wrapper = img.closest("[data-logo-wrap]");
    if (!wrapper) return;

    const activateFallback = function () {
      wrapper.classList.add("is-fallback");
    };

    img.addEventListener("error", activateFallback);
    if (img.complete && img.naturalWidth === 0) {
      activateFallback();
    }
  });

  // 3. Cálculo dinámico del progreso del proyecto a partir de data/sesiones.js
  if (Array.isArray(window.PROYECTO_SESIONES)) {
    const sesiones = window.PROYECTO_SESIONES;
    const total = sesiones.length || 15;
    const realizadas = sesiones.filter(function (s) { return s.estado === "realizada"; }).length;
    const enProceso = sesiones.filter(function (s) { return s.estado === "en-proceso"; }).length;
    const previstas = sesiones.filter(function (s) { return s.estado === "prevista"; }).length;

    const pctDone = Math.round((realizadas / total) * 100);
    const pctActive = Math.round((enProceso / total) * 100);

    const fillDone = document.querySelector("[data-progress-done]");
    const fillActive = document.querySelector("[data-progress-active]");
    const progressLabel = document.querySelector("[data-progress-label]");
    const countDoneEl = document.querySelector("[data-count-realizadas]");
    const countActiveEl = document.querySelector("[data-count-proceso]");
    const countPlannedEl = document.querySelector("[data-count-previstas]");

    if (fillDone) fillDone.style.width = pctDone + "%";
    if (fillActive) fillActive.style.width = pctActive + "%";
    if (progressLabel) {
      progressLabel.textContent = realizadas + " de " + total + " sesiones completadas";
    }
    if (countDoneEl) countDoneEl.textContent = realizadas;
    if (countActiveEl) countActiveEl.textContent = enProceso;
    if (countPlannedEl) countPlannedEl.textContent = previstas;
  }

  // 4. Relleno de tabla de temporalización en proyecto.html si existe
  const tbodyTemp = document.querySelector("[data-temporalizacion-body]");
  if (tbodyTemp && Array.isArray(window.PROYECTO_SESIONES)) {
    const estadoLabels = {
      "realizada": { text: "Realizada", cls: "badge--realizada" },
      "en-proceso": { text: "En proceso", cls: "badge--en-proceso" },
      "prevista": { text: "Prevista", cls: "badge--prevista" }
    };

    tbodyTemp.innerHTML = window.PROYECTO_SESIONES.map(function (s) {
      const st = estadoLabels[s.estado] || estadoLabels.prevista;
      return (
        "<tr>" +
          "<td><strong>Sesión " + s.numero + "</strong></td>" +
          "<td>" + s.fecha + "</td>" +
          "<td>" + s.titulo + (s.alumnado ? " <span class='badge badge--prevista' title='Experimentación educativa prevista con alumnado de CFGS'>Con alumnado (prevista)</span>" : "") + "</td>" +
          "<td>" + s.horas + " h</td>" +
          "<td><span class='badge " + st.cls + "'>" + st.text + "</span></td>" +
        "</tr>"
      );
    }).join("");
  }
})();
