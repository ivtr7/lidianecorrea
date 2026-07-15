/* =========================================================
   SCRIPTS — Landing Page Studio Lidiane Corrêa (clone HTML)
   Interações: menu mobile, FAQ acordeão, CTA fixo ao rolar
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  // ---------- Menu mobile: abrir e fechar ----------
  const menuMobile = document.getElementById("menu-mobile");
  const abrirMenu = document.getElementById("abrir-menu");
  const fecharMenu = document.getElementById("fechar-menu");
  const linksMenu = menuMobile ? menuMobile.querySelectorAll("a") : [];

  const alternarMenu = (mostrar) => {
    if (!menuMobile) return;
    menuMobile.hidden = !mostrar;
    document.body.style.overflow = mostrar ? "hidden" : "";
  };

  abrirMenu && abrirMenu.addEventListener("click", () => alternarMenu(true));
  fecharMenu && fecharMenu.addEventListener("click", () => alternarMenu(false));
  linksMenu.forEach((link) => link.addEventListener("click", () => alternarMenu(false)));

  // ---------- FAQ: acordeão (apenas 1 item aberto por vez) ----------
  const itensFaq = document.querySelectorAll(".faq-item");
  itensFaq.forEach((item) => {
    const botao = item.querySelector(".faq-item__botao");
    botao.addEventListener("click", () => {
      const jaAberto = item.classList.contains("aberto");
      itensFaq.forEach((outro) => outro.classList.remove("aberto"));
      if (!jaAberto) {
        item.classList.add("aberto");
        botao.setAttribute("aria-expanded", "true");
      } else {
        botao.setAttribute("aria-expanded", "false");
      }
    });
  });

  // ---------- CTA fixo mobile: aparece ao rolar, some perto da oferta ----------
  const ctaFixo = document.getElementById("cta-fixo-mobile");
  const secaoOferta = document.getElementById("oferta");

  const atualizarCtaFixo = () => {
    if (!ctaFixo) return;
    const y = window.scrollY;
    const topoOferta = secaoOferta
      ? secaoOferta.getBoundingClientRect().top
      : Infinity;
    const deveMostrar = y > 500 && topoOferta > 100;
    ctaFixo.classList.toggle("visivel", deveMostrar);
  };

  atualizarCtaFixo();
  window.addEventListener("scroll", atualizarCtaFixo, { passive: true });
});
