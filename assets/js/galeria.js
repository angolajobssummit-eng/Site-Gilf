/* Galeria de fotografias — Gala Prémios Líderes Angola 2026 */
(function () {
  var B = "assets/img/gala-2026/";
  var F = window.GILF_GALERIA = [
    { f: "certificados", t: "Entrega de certificados de reconhecimento", s: "Dra. Lídia Amões, Dra. Victorina Cuanga, Dra. Beatriz Silva, Dra. Lígia Fraga e outras distinguidas" },
    { f: "ariclenes-de-matos", t: "Ariclenes de Matos", s: "Líderes Empresários" },
    { f: "cef-tanzy-2", t: "Cef Tanzy", s: "Líderes da Cultura, Artes e Património" },
    { f: "matias-damasio", t: "Matias Damásio", s: "Líderes da Cultura, Artes e Património" },
    { f: "c4-pedro", t: "C4 Pedro", s: "Líderes da Cultura, Artes e Património" },
    { f: "franco-mufinda", t: "Franco Mufinda", s: "Líderes da Saúde e Bem-Estar" },
    { f: "reinaldo-viriato", t: "Reinaldo de Sousa Viriato", s: "Líderes da Tecnologia, Inovação e Economia Digital" },
    { f: "mzee-fula-ngenge", t: "M'zée Fula-Ngenge", s: "Líderes da Diplomacia e Cooperação Internacional" },
    { f: "deep-ocean", t: "Deep Ocean", s: "Distinguida na Gala", o: 1 },
    { f: "grupo-opaia", t: "Grupo Opaia", s: "Empresa Privada do Ano" },
    { f: "grupo-omatapalo", t: "Grupo Omatapalo", s: "Empresa Privada do Ano" },
    { f: "nadia-evora", t: "Nádia Évora", s: "Distinguida na Gala" },
    { f: "francisca-wanga-garcia", t: "Francisca Wanga Garcia", s: "Distinguida na Gala" },
    { f: "mariano-da-fonseca", t: "Mariano da Fonseca", s: "Distinguido na Gala" },
    { f: "cef-tanzy-1", t: "Cef Tanzy", s: "Líderes da Cultura, Artes e Património" },
    { f: "entrega-premio", t: "Entrega de prémio", s: "Gala Prémios Líderes Angola 2026" },
    { f: "momento-musical", t: "Momento musical", s: "Gala Prémios Líderes Angola 2026" }
  ];
  F.forEach(function (x) { x.g = "premios"; });
  for (var k = 1; k <= 9; k++) F.push({ f: "passadeira-" + k, t: "Passadeira vermelha", s: "Convidados da Gala · Hotel EPIC SANA", g: "passadeira", o: k === 2 ? 0 : 1 });
  var VIS = F;
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  window.GILF_GAL_RENDER = function (el, n, grupo) {
    var L = F.filter(function (x) { return !grupo || x.g === grupo; }); if (n) L = L.slice(0, n);
    el._L = L;
    el.innerHTML = L.map(function (x, i) {
      return '<button type="button" class="gal__i rv in' + (x.o ? " gal__i--v" : "") + '" data-i="' + i + '"><img src="' + B + x.f + '-p.jpg" alt="' + esc(x.t + " — " + x.s) + '" loading="lazy" width="640" height="427"><span><b>' + esc(x.t) + "</b><small>" + esc(x.s) + "</small></span></button>";
    }).join("");
    if (!el._ok) { el._ok = 1; el.addEventListener("click", function (e) { var b = e.target.closest(".gal__i"); if (b) { VIS = el._L; abrir(+b.getAttribute("data-i")); } }); }
  };
  var lb, cur = 0;
  function abrir(i) {
    if (!lb) {
      lb = document.createElement("div"); lb.className = "lb"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", "Fotografia ampliada");
      lb.innerHTML = '<button class="lb__x" aria-label="Fechar">×</button><button class="lb__n lb__p" aria-label="Anterior">‹</button><figure><img alt=""><figcaption></figcaption></figure><button class="lb__n lb__s" aria-label="Seguinte">›</button>';
      document.body.appendChild(lb);
      lb.addEventListener("click", function (e) { if (e.target === lb || e.target.closest(".lb__x")) fechar(); else if (e.target.closest(".lb__p")) mostrar(cur - 1); else if (e.target.closest(".lb__s")) mostrar(cur + 1); });
      document.addEventListener("keydown", function (e) { if (!lb.classList.contains("on")) return; if (e.key === "Escape") fechar(); if (e.key === "ArrowLeft") mostrar(cur - 1); if (e.key === "ArrowRight") mostrar(cur + 1); });
    }
    mostrar(i); lb.classList.add("on"); document.body.style.overflow = "hidden"; lb.querySelector(".lb__x").focus();
  }
  function mostrar(i) { cur = (i + VIS.length) % VIS.length; var x = VIS[cur]; var im = lb.querySelector("img"); im.src = B + x.f + ".jpg"; im.alt = x.t + " — " + x.s; lb.querySelector("figcaption").innerHTML = "<b>" + esc(x.t) + "</b> · " + esc(x.s) + ' <span>' + (cur + 1) + " / " + VIS.length + "</span>"; }
  function fechar() { lb.classList.remove("on"); document.body.style.overflow = ""; }
})();
