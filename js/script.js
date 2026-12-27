/* Gestão Tech — navegação e contato comercial (sem backend ou armazenamento). */
(function () {
  "use strict";
  document.documentElement.classList.add("js");
  const whatsapp = "5561998361296";
  const year = document.getElementById("ano-atual");
  if (year) year.textContent = new Date().getFullYear();
  const header = document.querySelector(".site-header");
  function updateHeader() { if (header) header.classList.toggle("is-scrolled", window.scrollY > 8); }
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  // Oferece controle explícito da animação decorativa e respeita movimento reduzido.
  const visual = document.querySelector(".hero-visual");
  const motionControl = document.querySelector(".visual-motion-control");
  if (visual && motionControl && typeof window.matchMedia === "function") {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let pausedByUser = false;
    function syncMotion() {
      visual.classList.toggle("visual-motion-enabled", !motionPreference.matches);
      visual.classList.toggle("is-motion-paused", pausedByUser);
      motionControl.hidden = motionPreference.matches;
      motionControl.textContent = pausedByUser ? "Retomar animação" : "Pausar animação";
      motionControl.setAttribute("aria-label", pausedByUser ? "Retomar animação do painel" : "Pausar animação do painel");
    }
    motionControl.addEventListener("click", () => { pausedByUser = !pausedByUser; syncMotion(); });
    if (typeof motionPreference.addEventListener === "function") motionPreference.addEventListener("change", syncMotion);
    else if (typeof motionPreference.addListener === "function") motionPreference.addListener(syncMotion);
    syncMotion();
  }

  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  function setMenu(open, focus) {
    if (!toggle || !nav) return;
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    if (focus) toggle.focus();
  }
  if (nav && toggle) {
    toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", e => { if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") setMenu(false, true); });
    window.addEventListener("resize", () => { if (window.matchMedia("(min-width: 901px)").matches) setMenu(false); });
  }

  const form = document.getElementById("contact-form");
  if (!form) return;
  const fields = Object.fromEntries(["nome", "empresa", "telefone", "email", "servico", "mensagem"].map(id => [id, document.getElementById(id)]));
  const fallback = document.getElementById("whatsapp-fallback");
  const fallbackLink = document.getElementById("whatsapp-fallback-link");
  const digits = value => String(value || "").replace(/\D/g, "");
  const trim = id => fields[id].value.trim();
  function formatPhone(value) {
    const d = digits(value).slice(0, 11);
    if (d.length <= 2) return d ? "(" + d : "";
    if (d.length <= 6) return "(" + d.slice(0,2) + ") " + d.slice(2);
    const split = d.length <= 10 ? 6 : 7;
    return "(" + d.slice(0, 2) + ") " + d.slice(2, split) + "-" + d.slice(split);
  }
  function error(id, message) {
    const target = document.getElementById("erro-" + id);
    if (target) target.textContent = message || "";
    if (message) fields[id].setAttribute("aria-invalid", "true");
    else fields[id].removeAttribute("aria-invalid");
  }
  function hideFallback() { if (fallback) fallback.hidden = true; }
  fields.telefone.addEventListener("input", () => { fields.telefone.value = formatPhone(fields.telefone.value); });
  Object.keys(fields).forEach(id => {
    fields[id].addEventListener("input", () => { error(id, ""); hideFallback(); });
    fields[id].addEventListener("change", () => { error(id, ""); hideFallback(); });
  });
  document.querySelectorAll("[data-interest]").forEach(link => {
    link.addEventListener("click", () => {
      const value = link.dataset.interest;
      if (Array.from(fields.servico.options).some(option => option.value === value)) {
        fields.servico.value = value;
        error("servico", "");
        hideFallback();
      }
    });
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    const tel = digits(fields.telefone.value);
    const errors = {
      nome: trim("nome").length < 2 ? "Informe seu nome." : "",
      empresa: trim("empresa").length < 2 ? "Informe o nome da empresa." : "",
      telefone: tel.length < 10 || tel.length > 11 ? "Informe um telefone válido com DDD." : "",
      email: trim("email") && !fields.email.validity.valid ? "Informe um e-mail válido." : "",
      servico: !trim("servico") ? "Selecione a solução ou o serviço de interesse." : "",
      mensagem: trim("mensagem").length < 10 ? "Descreva sua necessidade com pelo menos 10 caracteres." : ""
    };
    Object.entries(errors).forEach(([id, message]) => error(id, message));
    const firstError = Object.keys(errors).find(id => errors[id]);
    if (firstError) { fields[firstError].focus(); hideFallback(); return; }
    const lines = [
      "Olá, Gestão Tech! Gostaria de conversar sobre uma solução para minha empresa.",
      "",
      "Nome: " + trim("nome"),
      "Empresa: " + trim("empresa"),
      "Telefone: " + trim("telefone")
    ];
    if (trim("email")) lines.push("E-mail: " + trim("email"));
    lines.push("Solução de interesse: " + trim("servico"), "", "Necessidade:", trim("mensagem"));
    const url = "https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(lines.join("\n"));
    if (fallbackLink) fallbackLink.href = url;
    if (fallback) fallback.hidden = false;
    window.open(url, "_blank", "noopener,noreferrer");
  });
}());
