/* GiLF Angola 2026 — public site engine. Content: assets/dados.js (managed in /admin/) */
(function () {
  "use strict";

  /* ---------- preview mode (unpublished edits from /admin/, this browser only) ---------- */
  var PREVIEW = false;
  try {
    if (/[?&]preview=1/.test(location.search)) sessionStorage.setItem("gilf-preview", "1");
    if (/[?&]preview=0/.test(location.search)) sessionStorage.removeItem("gilf-preview");
    var draft = sessionStorage.getItem("gilf-preview") && localStorage.getItem("gilf-admin-draft");
    if (draft) {
      var dj = JSON.parse(draft);
      if (dj && dj.data) {
        window.GILF = dj.data; PREVIEW = true;
        var pend = JSON.parse(localStorage.getItem("gilf-admin-files") || "{}");
        var swap = function (o, k) { if (o && o[k] && pend[o[k]]) o[k] = pend[o[k]]; };
        (GILF.pessoas || []).forEach(function (p) { swap(p, "foto"); });
        (GILF.parceiros || []).forEach(function (g) { (g.itens || []).forEach(function (i) { swap(i, "logo"); }); });
        swap(GILF.organizacao, "foto");
      }
    }
  } catch (e) {}

  var D = window.GILF || {};
  var E = D.evento || {};
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var G = window.GILF_UI = { esc: esc, data: D };

  /* ---------- icons ---------- */
  var P = {
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    pin: '<path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z"/><circle cx="12" cy="10" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    chat: '<path d="M4 5h16v11H8l-4 4z"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    ticket: '<path d="M3 8a2 2 0 0 0 0 4v4h18v-4a2 2 0 0 1 0-4V4H3z"/><path d="M14 4v16" stroke-dasharray="2 2"/>',
    in: '<path d="M4 9h4v11H4zM6 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM10 9h4v1.6c.6-1 1.9-1.9 3.8-1.9 3.1 0 4.2 2 4.2 5.2V20h-4v-5.4c0-1.5-.3-2.8-2-2.8s-2 1.3-2 2.8V20h-4z" fill="currentColor" stroke="none"/>',
    fb: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v7h4v-7h3l1-4h-4V8Z" fill="currentColor" stroke="none"/>',
    ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>',
    yt: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z" fill="currentColor"/>',
    tt: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 2.5 2.2 4 5 4"/>'
  };
  var WA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3a.5.5 0 0 0 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3Z"/></svg>';
  var ic = G.ic = function (n) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[n] || "") + "</svg>"; };
  var WAVES = '<svg class="waves" viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden="true"><path d="M0 230 Q180 170 360 230 T720 230 T1080 230 T1440 230 T1800 230 T2160 230 T2520 230 T2880 230" fill="none" stroke="#d8b466" stroke-width="1.2" opacity="0.9"/><path d="M0 280 Q240 235 480 280 T960 280 T1440 280 T1920 280 T2400 280 T2880 280" fill="none" stroke="#d8b466" stroke-width="1.6" opacity="0.6"/><path d="M0 320 Q360 250 720 320 T1440 320 T2160 320 T2880 320" fill="none" stroke="#d8b466" stroke-width="1" opacity="0.45"/></svg>';
  $$("[data-waves]").forEach(function (el) { el.insertAdjacentHTML("afterbegin", WAVES); });
  $$("[data-ic]").forEach(function (el) { el.insertAdjacentHTML("afterbegin", ic(el.getAttribute("data-ic"))); });

  /* ---------- bindings: data-bind="evento.local" ---------- */
  $$("[data-bind]").forEach(function (el) {
    var v = el.getAttribute("data-bind").split(".").reduce(function (o, k) { return o ? o[k] : ""; }, D);
    if (v !== "" && v != null) el.textContent = v;
  });

  /* ---------- post-event mode: switches on by itself the day after the event ---------- */
  var INICIO = new Date(E.inicio || "2026-12-17T08:30:00+01:00");
  var DEPOIS = G.depois = !isNaN(INICIO) && Date.now() > INICIO.getTime() + 18 * 3600e3;
  var ANO = String((D.edicaoActual || {}).ano || INICIO.getFullYear() || 2026);
  G.ano = ANO; G.proximoAno = String(+ANO + 1);
  var CTA = DEPOIS ? ["pre-reserva.html", "Pré-reserva " + G.proximoAno] : ["bilhetes.html", "Comprar bilhete"];
  G.cta = CTA;
  G.edicoesHTML = function (link) {
    return '<div class="eds">' + G.EDICOES.map(function (x) {
      return '<article class="ed rv"><div class="ed__img" style="background-image:url(' + x.img + ')"></div><div class="ed__b"><span class="ed__n">Edição ' + x.n + " · " + esc(x.nome) + "</span><h3>" + esc(x.cidade) + '</h3><p class="ed__d">' + esc(x.data) + '</p><p class="ed__t">' + esc(x.tema) + "</p>" +
        (link ? '<a class="btn btn--gold btn--sm" href="pre-reserva.html?edicao=' + encodeURIComponent(x.nome + " — " + x.cidade) + '#reserva">Pré-reservar</a>' : "") + "</div></article>";
    }).join("") + "</div>";
  };
  G.LINKS = { clube: "https://clubgloballideres.org", eventos: "https://gilf-evento.com" };
  /* Próximas edições (cartaz oficial GiLF 2027: 3 edições, 3 países). Pode ser substituído por D.proximasEdicoes. */
  G.EDICOES = (D.proximasEdicoes && D.proximasEdicoes.length) ? D.proximasEdicoes : [
    { n: 1, nome: "GiLF Portugal", cidade: "Lisboa", pais: "Portugal", data: "28 de Maio de 2027", iso: "2027-05-28", tema: "Diáspora e cooperação", img: "assets/img/edicoes/lisboa.jpg" },
    { n: 2, nome: "GiLF Dubai", cidade: "Dubai", pais: "Emirados Árabes Unidos", data: "16 de Setembro de 2027", iso: "2027-09-16", tema: "Capital e investimento", img: "assets/img/edicoes/dubai.jpg" },
    { n: 3, nome: "GiLF Angola", cidade: "Luanda", pais: "Angola", data: "9 de Dezembro de 2027", iso: "2027-12-09", tema: "Desenvolvimento nacional", img: "assets/img/edicoes/luanda.jpg" }
  ];
  G.EDICOES = G.EDICOES.slice().sort(function (a, b) { return a.iso < b.iso ? -1 : 1; });
  G.proxEdicao = G.EDICOES.filter(function (e) { return new Date(e.iso + "T23:59:59") > new Date(); })[0] || null;
  G.HORARIO_PROX = "Fórum 10h00 · Gala 19h00";

  /* ---------- layout ---------- */
  var page = document.body.getAttribute("data-page") || "";
  var NAV = [["index.html", "Início", "inicio"], ["programa.html", "Programa", "programa"], ["oradores.html", "Oradores", "oradores"],
    ["premios.html", "Gala & Prémios", "premios"], ["edicoes.html", "Edições", "edicoes"], ["lideres.html", "Líderes", "lideres"], ["https://clubgloballideres.org", "Clube", "clube"],
    ["noticias.html", "Notícias", "noticias"], ["parceiros.html", "Parceiros", "parceiros"], ["contacto.html", "Contacto", "contacto"]];
  var NAV_FOOT = NAV.concat([["sobre.html", "Sobre", "sobre"], DEPOIS ? ["pre-reserva.html", "Pré-reserva " + G.proximoAno, "pre"] : ["bilhetes.html", "Bilhetes", "bilhetes"], ["galeria.html", "Galeria da Gala", "galeria"], ["indicacoes.html", "Indicações " + G.proximoAno, "indicacoes"], ["distinguidos.html", "Serviços para distinguidos", "distinguidos"]]);
  var tel = (E.telefone || "").replace(/\s/g, "");
  var waLink = G.wa = "https://wa.me/" + (E.whatsapp || "");
  var head = (PREVIEW ? '<div class="preview-bar">Pré-visualização de alterações ainda não publicadas · <a href="?preview=0">Sair</a></div>' : "") +
    '<a class="skip" href="#main">Saltar para o conteúdo</a>' +
    (E.aviso ? '<div class="notice">' + esc(E.aviso) + "</div>" : DEPOIS && page !== "pre" ? '<div class="notice notice--gold">GiLF ' + esc(G.proximoAno) + ": " + G.EDICOES.map(function (x) { return esc(x.cidade); }).join(" · ") + " — 3 edições, 3 países. <a href=\"pre-reserva.html\">Pré-reserva aberta →</a></div>" : "") +
    '<div class="topbar"><div class="wrap"><div class="topbar__g"><span>' + esc(E.dataTexto) + " · " + esc(E.local) + ", Luanda</span>" +
    '<span class="topbar__x">' + esc(E.tema) + '</span></div><div class="topbar__g"><a href="tel:' + esc(tel) + '">' + esc(E.telefone) + "</a>" +
    '<a class="topbar__x" href="mailto:' + esc(E.email) + '">' + esc(E.email) + "</a></div></div></div>" +
    '<header class="header" id="hdr"><div class="wrap header__in">' +
    '<a class="logo" href="index.html" aria-label="GiLF Angola — início"><img src="assets/img/logos/gilf-lockup.png" alt="GiLF Angola — Fórum Global de Investimento e Liderança Angola 2026" width="472" height="121"></a>' +
    '<nav class="menu" id="menu" aria-label="Principal">' + NAV.map(function (n) { return '<a href="' + n[0] + '"' + (/^https?:/.test(n[0]) ? ' target="_blank" rel="noopener"' : "") + (page === n[2] ? ' aria-current="page"' : "") + ">" + n[1] + "</a>"; }).join("") +
    '<a class="menu__entrar" href="/admin">Entrar</a><a class="btn btn--gold" href="' + CTA[0] + '">' + CTA[1] + "</a></nav>" +
    '<div class="header__cta"><a class="btn btn--line btn--sm header__entrar" href="/admin" title="Entrar na área de gestão" aria-label="Entrar">' + ic("user") + 'Entrar</a><a class="btn btn--gold btn--sm" href="' + CTA[0] + '">' + CTA[1] + "</a>" +
    '<button class="burger" id="burger" aria-label="Abrir menu" aria-expanded="false" aria-controls="menu"><span></span></button></div></div></header>';
  document.body.insertAdjacentHTML("afterbegin", head);

  var socials = Object.keys(E.redes || {}).filter(function (k) { return E.redes[k]; }).map(function (k) {
    return '<a href="' + esc(E.redes[k]) + '" target="_blank" rel="noopener" aria-label="' + k + '">' + ic({ facebook: "fb", instagram: "ig", linkedin: "in", youtube: "yt", tiktok: "tt" }[k]) + "</a>";
  }).join("");
  var foot = '<footer class="footer"><div class="wrap"><div class="footer__grid">' +
    '<div class="footer__brand"><img src="assets/img/logos/premios-lideres.png" alt="Prémios Líderes Angola 2026" width="699" height="383" loading="lazy">' +
    "<p>" + esc(E.nomeCompleto) + " e " + esc(E.gala) + ". " + esc(E.tema) + "</p>" + (socials ? '<div class="social">' + socials + "</div>" : "") + "</div>" +
    "<div><h4>Navegação</h4><ul>" + NAV_FOOT.map(function (n) { return '<li><a href="' + n[0] + '"' + (/^https?:/.test(n[0]) ? ' target="_blank" rel="noopener"' : "") + ">" + n[1] + "</a></li>"; }).join("") + '<li><a href="/admin">Entrar · Área reservada</a></li>' + "</ul></div>" +
    "<div><h4>O evento</h4><ul><li>" + esc(E.dataTexto) + "</li><li>Fórum · " + esc(E.horarioForum) + "</li><li>Gala · " + esc(E.horarioGala) + "</li><li>" + esc(E.local) + "</li><li>" + esc(E.cidade) + "</li></ul></div>" +
    '<div><h4>Contacto</h4><ul><li><a href="tel:' + esc(tel) + '">' + esc(E.telefone) + "</a></li>" +
    (E.telefone2 ? '<li><a href="tel:' + esc(E.telefone2.replace(/\s/g, "")) + '">' + esc(E.telefone2) + "</a></li>" : "") +
    '<li><a href="mailto:' + esc(E.email) + '">' + esc(E.email) + '</a></li><li><a href="' + waLink + '" target="_blank" rel="noopener">WhatsApp</a></li></ul>' +
    '<div class="footer__org"><span><img src="assets/img/logos/luadeira.png" alt="Lua-Deira Digital Angola" loading="lazy"></span><span><img src="assets/img/logos/jldi.png" alt="JLDI" loading="lazy"></span></div></div></div>' +
    '<div class="footer__eco"><span>Também da Luadeira Digital Angola</span><a href="' + G.LINKS.clube + '" target="_blank" rel="noopener"><b>Club Global de Líderes</b><small>Adesão de membros</small></a><a href="' + G.LINKS.eventos + '" target="_blank" rel="noopener"><b>GiLF Eventos</b><small>Encontros todo o ano</small></a><a href="distinguidos.html"><b>Serviços para distinguidos</b><small>Certificados, fotos e vídeo</small></a></div>' +
    '<div class="footer__bar"><span>© 2026 GiLF Angola · Organização: Luadeira Digital Angola &amp; JLDI · <a href="admin/" rel="nofollow" style="color:inherit;opacity:.6">Área reservada</a></span><span>' + esc(E.site) + "</span></div></div></footer>" +
    '<a class="wa-float" href="' + waLink + '" target="_blank" rel="noopener" aria-label="Falar connosco no WhatsApp">' + WA + "</a>" +
    '<div class="modal" id="modal" role="dialog" aria-modal="true" aria-labelledby="mName"><div class="modal__box"><button class="modal__close" aria-label="Fechar">×</button><div class="modal__ph" id="mPh"></div><div class="modal__body" id="mBody"></div></div></div>';
  document.body.insertAdjacentHTML("beforeend", foot);

  var hdr = $("#hdr"), burger = $("#burger"), menu = $("#menu");
  var onScroll = function () { hdr.classList.toggle("scrolled", window.scrollY > 8); };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  burger.addEventListener("click", function () {
    var o = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(o)); burger.setAttribute("aria-label", o ? "Fechar menu" : "Abrir menu");
  });

  /* ---------- countdown ---------- */
  $$("[data-countdown]").forEach(function (cd) {
    var PX = G.proxEdicao;
    if (DEPOIS && !PX) { cd.className = "thanks rv in"; cd.innerHTML = "<b>Obrigado, Luanda!</b><span>A edição " + esc(ANO) + " terminou. A pré-reserva para " + esc(G.proximoAno) + " já está aberta.</span>"; return; }
    var target = DEPOIS ? new Date(PX.iso + "T10:00:00") : new Date(E.inicio || "2026-12-17T08:30:00+01:00");
    if (DEPOIS) cd.setAttribute("data-label", "Próxima edição: " + PX.nome + " · " + PX.data);
    cd.innerHTML = ["dias", "horas", "min", "seg"].map(function (l) { return "<div><b>--</b><small>" + l + "</small></div>"; }).join("");
    var bs = $$("b", cd), pad = function (n) { return (n < 10 ? "0" : "") + n; };
    var t = function () {
      var s = Math.max(0, Math.floor((target - new Date()) / 1000));
      bs[0].textContent = Math.floor(s / 86400); bs[1].textContent = pad(Math.floor(s % 86400 / 3600));
      bs[2].textContent = pad(Math.floor(s % 3600 / 60)); bs[3].textContent = pad(s % 60);
    };
    t(); setInterval(t, 1000);
  });

  /* ---------- people helpers ---------- */
  var PEOPLE = (D.pessoas || []).filter(function (p) { return p && p.nome; });
  var byId = {}; PEOPLE.forEach(function (p) { byId[p.id] = p; });
  G.person = function (id) { return byId[id]; };
  var ROLE = G.ROLE = { keynote: "Keynote Speaker", guest: "Guest Speaker", moderador: "Moderador(a)", orador: "Orador(a)" };
  var initials = function (n) { return String(n).replace(/^(Dr|Dra|Eng|Prof|Sr|Sra|Sensei)\.?\s+/i, "").split(/\s+/).filter(Boolean).map(function (w) { return w[0]; }).slice(0, 2).join("").toUpperCase(); };
  var photo = G.photo = function (p, cls) { return p.foto ? '<img src="' + esc(p.foto) + '" alt="' + esc(p.nome) + '" loading="lazy">' : '<span class="mono ' + (cls || "") + '">' + esc(initials(p.nome)) + "</span>"; };
  var pos = G.pos = function (p) { return [p.cargo, p.organizacao].filter(Boolean).join(" · "); };
  var CATS = (D.premios && D.premios.categorias) || [];
  var norm = G.norm = function (s) { return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/^(S\.?E\.?|Dr\.?|Dra\.?|Eng\.?|Sensei)\s+/i, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(); };
  var byName = {};
  PEOPLE.forEach(function (p) { [p.nome, p.nomeCompleto].concat(p.aliases || []).forEach(function (n) { if (n) byName[norm(n)] = p; }); });
  G.personByName = function (n) { return byName[norm(n)]; };
  var nominationsOf = function (id) { return CATS.filter(function (c) { return (c.distinguidos || []).some(function (n) { var p = byName[norm(n)]; return p && p.id === id; }); }); };
  var sessionsOf = function (id) {
    var out = [];
    ["forum", "gala"].forEach(function (k) { ((D.programa || {})[k] || []).forEach(function (s) {
      if (s.moderador === id) out.push("Modera · " + s.titulo);
      else if ((s.oradores || []).indexOf(id) > -1) out.push(s.titulo);
    }); });
    return out;
  };
  var speakers = G.speakers = function () { return PEOPLE.filter(function (p) { return ROLE[p.papel]; }); };

  /* modal */
  var modal = $("#modal"), last = null;
  G.open = function (id) {
    var p = byId[id]; if (!p) return;
    last = document.activeElement;
    $("#mPh").innerHTML = photo(p);
    var noms = nominationsOf(id), ses = sessionsOf(id);
    $("#mBody").innerHTML =
      (ROLE[p.papel] ? '<span class="badge">' + esc(ROLE[p.papel]) + "</span> " : "") + (noms.length ? '<span class="badge" style="background:#15100a;color:#f2dfab">Distinguido 2026</span>' : "") +
      '<h3 id="mName">' + esc(p.nomeCompleto || p.nome) + '</h3><p class="pos">' + esc(pos(p)) + (p.pais && p.pais !== "Angola" ? " · " + esc(p.pais) : "") + "</p>" +
      (p.tema ? '<div class="topic"><small>Tema da intervenção</small>' + esc(p.tema) + "</div>" : "") +
      (p.bio ? "<p>" + esc(p.bio) + "</p>" : "") +
      (p.linkedin ? '<p><a class="link" href="' + esc(p.linkedin) + '" target="_blank" rel="noopener">Perfil LinkedIn →</a></p>' : "") +
      ((ses.length || noms.length) ? '<div class="tags">' + ses.map(function (s) { return "<span>" + esc(s) + "</span>"; }).join("") + noms.map(function (c) { return "<span>★ " + esc(c.titulo) + "</span>"; }).join("") + "</div>" : "");
    modal.classList.add("open"); document.body.style.overflow = "hidden";
    $(".modal__close", modal).focus();
  };
  var close = function () { modal.classList.remove("open"); document.body.style.overflow = ""; if (last) last.focus(); };
  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest("[data-p]") : null;
    if (t) { e.preventDefault(); G.open(t.getAttribute("data-p")); return; }
    if (e.target === modal || (e.target.closest && e.target.closest(".modal__close"))) close();
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && modal.classList.contains("open")) close(); });

  /* ---------- renderers ---------- */
  G.card = function (p) {
    return '<button class="card rv" type="button" data-p="' + esc(p.id) + '"><div class="card__ph">' + (ROLE[p.papel] ? '<span class="role role--' + esc(p.papel) + '">' + esc(ROLE[p.papel]) + "</span>" : "") + photo(p) +
      '</div><div class="card__b"><h3>' + esc(p.nome) + "</h3><p>" + esc(p.cargo) + (p.organizacao ? '<br><span class="org">' + esc(p.organizacao) + "</span>" : "") + "</p></div></button>";
  };
  G.keynote = function (p, i) {
    return '<button class="kn rv' + (i ? " d" + i : "") + '" type="button" data-p="' + esc(p.id) + '"><div class="kn__ph"><span class="badge">' + esc(ROLE[p.papel]) + "</span>" + photo(p) +
      '</div><div class="kn__b"><h3>' + esc(p.nome) + '</h3><span class="pos">' + esc(pos(p)) + "</span>" + (p.tema ? '<span class="topic">“' + esc(p.tema) + "”</span>" : "") + "</div></button>";
  };
  G.who = function (p, label) {
    return '<button class="who" type="button" data-p="' + esc(p.id) + '"><span class="av">' + photo(p) + "</span><span><b>" + esc(p.nome) + "</b><small>" + esc(label || pos(p)) + "</small></span></button>";
  };
  var TBA_FACE = '<div class="face face--tba"><span class="mono">?</span><b>A anunciar</b><small>Orador(a)</small></div>';
  G.panel = function (s, i) {
    var mod = byId[s.moderador];
    var spk = (s.oradores || []).map(function (id) { return byId[id]; }).filter(Boolean);
    var faces = spk.map(function (p) { return '<button class="face" type="button" data-p="' + esc(p.id) + '">' + photo(p) + "<b>" + esc(p.nome) + "</b><small>" + esc(p.cargo || p.organizacao) + "</small></button>"; }).join("");
    for (var v = spk.length; v < (s.vagas || 0); v++) faces += TBA_FACE;
    return '<article class="panel rv' + (!mod && !spk.length ? " panel--tba" : "") + '"><div><span class="panel__n">' + (s.numero ? "Painel " + esc(s.numero) : "Painel") + "</span><h3>" + esc(s.titulo) + "</h3>" + (s.subtitulo ? "<p>" + esc(s.subtitulo) + "</p>" : "") +
      '<div class="panel__mod">' + (mod ? G.who(mod, "Moderador(a)") : '<span class="who"><span class="av">?</span><span><b>A anunciar</b><small>Moderador(a)</small></span></span>') + "</div>" +
      '</div><div class="faces">' + faces + "</div></article>";
  };
  var TAG = { sessao: "Sessão", keynote: "Keynote Speaker", guest: "Guest Speaker", talk: "GiLF Talk", painel: "Painel", pausa: "Pausa", networking: "Networking", gala: "Gala", premios: "Prémios", musica: "Música", jantar: "Jantar", memoria: "Memória", honra: "Honra" };
  G.agenda = function (el, key) {
    var list = (D.programa || {})[key] || [];
    el.innerHTML = list.map(function (s, i) {
      var mod = byId[s.moderador], spk = (s.oradores || []).map(function (id) { return byId[id]; }).filter(Boolean);
      var tbaRole = s.tipo === "keynote" ? "Keynote Speaker" : s.tipo === "guest" ? "Guest Speaker" : "Orador(a)";
      var talks = (mod ? '<button class="talk talk--mod" type="button" data-p="' + esc(mod.id) + '"><span class="av">' + photo(mod) + "</span><span><b>" + esc(mod.nome) + "</b><small>Moderação" + (mod.cargo ? " · " + esc(mod.cargo) : "") + "</small></span></button>" :
          s.tipo === "painel" ? '<div class="talk talk--tba talk--mod"><span class="av">?</span><span><b>A anunciar</b><small>Moderação</small></span></div>' : "") +
        spk.map(function (p) { return '<button class="talk" type="button" data-p="' + esc(p.id) + '"><span class="av">' + photo(p) + "</span><span><b>" + esc(p.nome) + "</b><small>" + esc(pos(p)) + "</small>" + (p.tema && s.tipo === "painel" ? "<em>" + esc(p.tema) + "</em>" : "") + "</span></button>"; }).join("");
      for (var v = spk.length; v < (s.vagas || 0); v++) talks += '<div class="talk talk--tba"><span class="av">?</span><span><b>A anunciar</b><small>' + tbaRole + "</small></span></div>";
      var time = s.hora ? esc(s.hora) + (s.fim ? "<small>até " + esc(s.fim) + "</small>" : "") : '<span class="seq">' + (i + 1 < 10 ? "0" : "") + (i + 1) + "</span>";
      return '<li class="slot rv"><div class="slot__time">' + time + '</div><div><span class="tag tag--' + esc(s.tipo) + '">' + esc(s.tipo === "painel" && s.numero ? "Painel " + s.numero : TAG[s.tipo] || s.tipo) + "</span><h3>" + esc(s.titulo) + "</h3>" +
        (s.subtitulo ? '<p class="sub">' + esc(s.subtitulo) + "</p>" : "") + (s.descricao ? '<p class="sub">' + esc(s.descricao) + "</p>" : "") + (talks ? '<div class="talks">' + talks + "</div>" : "") + "</div></li>";
    }).join("");
    observe(el);
  };
  G.stats = function (el, list, cls) {
    list = list || [];
    el.style.gridTemplateColumns = "repeat(" + list.length + ", 1fr)";
    el.innerHTML = list.map(function (n) { return '<div class="stat' + (cls ? " " + cls : "") + '"><b>' + esc(n.valor) + "</b><span>" + esc(n.rotulo) + "</span></div>"; }).join("");
  };
  /* ---------- awards (by act) ---------- */
  var nameHtml = function (n) {
    var p = byName[norm(n)];
    return p ? '<li class="dn"><button class="dn--p" type="button" data-p="' + esc(p.id) + '"><span class="av">' + photo(p) + "</span><span>" + esc(n) + "</span></button></li>"
             : '<li class="dn">' + esc(n) + "</li>";
  };
  G.catCard = function (c) {
    var list = (c.distinguidos || []), rest = Math.max(0, (c.vagas || 0) - list.length);
    return '<div class="acat acat--' + esc(c.tipo || "") + '"><h4>' + esc(c.titulo) + "</h4><ul>" + list.map(nameHtml).join("") +
      (rest ? '<li class="dn dn--tba">' + rest + " por indicar</li>" : "") + "</ul></div>";
  };
  G.awards = function (el) {
    var actos = (D.premios && D.premios.actos) || [];
    el.innerHTML = actos.map(function (a) {
      var cs = CATS.filter(function (c) { return c.acto === a.id; });
      if (!cs.length) return "";
      var pers = cs.filter(function (c) { return c.tipo !== "instituicao"; }), inst = cs.filter(function (c) { return c.tipo === "instituicao"; });
      return '<section class="acto rv"><header class="acto__h"><span class="acto__t">' + esc(a.titulo) + "</span>" + (a.hora ? '<span class="acto__h1">' + esc(a.hora.replace(":", "h")) + "</span>" : "") +
        '<span class="acto__s">' + esc(a.tema) + "</span></header>" +
        (pers.length ? '<div class="acats">' + pers.map(G.catCard).join("") + "</div>" : "") +
        (inst.length ? '<div class="inst"><div class="inst__t">Instituições do ano · ' + esc(a.titulo) + '</div><div class="acats">' + inst.map(G.catCard).join("") + "</div></div>" : "") + "</section>";
    }).join("");
    observe(el);
  };
  G.categories = G.awards;
  G.honorees = function () {
    var seen = {}, out = [];
    CATS.forEach(function (c) { if (c.tipo === "instituicao") return; (c.distinguidos || []).forEach(function (n) { var p = byName[norm(n)]; if (p && p.foto && !seen[p.id]) { seen[p.id] = 1; out.push([p, c]); } }); });
    return out;
  };
  G.nominees = function (el, limit) {
    el.innerHTML = G.honorees().slice(0, limit || 99).map(function (x, i) {
      return '<button class="nomcard rv' + (i % 5 ? " d" + Math.min(3, i % 5) : "") + '" type="button" data-p="' + esc(x[0].id) + '">' + photo(x[0]) + "<div><b>" + esc(x[0].nome) + "</b><small>" + esc(x[1].titulo) + "</small></div></button>";
    }).join("");
    observe(el);
  };
  G.nomineeCount = function () { var n = 0; CATS.forEach(function (c) { n += (c.distinguidos || []).length; }); return n; };

  /* ---------- editions archive ---------- */
  G.currentEdition = function () {
    var cur = D.edicaoActual || {};
    return { id: "actual", ano: cur.ano || "", titulo: cur.titulo || "", tema: cur.tema || E.tema, data: E.dataTexto, local: E.local + ", " + (E.cidade || "").split(",")[0],
      resumo: (D.premios && D.premios.nota) || "", actual: true, iso: E.dataISO ? String(E.dataISO).slice(0, 10) : (cur.ano || "") + "-12-17", cidade: "Luanda",
      nome: "Prémios Líderes Angola " + (cur.ano || "") + " · GiLF Angola", imagem: "assets/img/gala-2026/passadeira-2.jpg", galeria: "galeria.html",
      capa: cur.capa || { chamada: "Conectando Angola ao Mundo", linhas: ["Fórum GiLF e Gala no EPIC SANA", "Os distinguidos de " + (cur.ano || ""), "Oradores, painéis e homenagens"] },
      numeros: (D.numeros && D.numeros.premios) || [],
      categorias: CATS.map(function (c) { return { titulo: (c.tipo === "orador" ? "Oradores · " : "") + c.titulo, tipo: c.tipo, distinguidos: c.distinguidos || [], vagas: c.vagas || 0 }; }),
      oradores: G.speakers().map(function (p) { return p.nome; }) };
  };
  G.editions = function () {
    var cur = G.currentEdition();
    return [cur].concat((D.edicoes || []).filter(function (e) { return e.serie || String(e.ano) !== String(cur.ano); }))
      .sort(function (a, b) { return String(b.iso || b.ano).localeCompare(String(a.iso || a.ano)); });
  };
  G.edNome = function (e) { return e.nome || "Prémios Líderes Angola " + e.ano; };
  G.edCount = function (e) { var n = 0; (e.categorias || []).forEach(function (c) { n += (c.distinguidos || []).length; }); return n; };
  /* Capa digital da Revista Líderes Angola, gerada a partir dos dados da edição */
  G.capa = function (e, small) {
    var c = e.capa || {}, rv = D.revista || {}, img = e.imagem || "";
    if (img && !/^(https?:)?\//.test(img)) img = new URL(img, location.href).href;
    return '<figure class="mag' + (small ? " mag--s" : "") + (img ? "" : " mag--plain") + '"' + (img ? ' style="--bg:url(\'' + esc(img) + '\')"' : "") + ">" +
      '<div class="mag__top"><span class="mag__brand">' + esc((rv.nome || "Revista Líderes Angola").replace(/^Revista\s*/, "")) + '</span><span class="mag__ed">' + esc(e.titulo || "") + " · " + esc(e.ano) + "</span></div>" +
      '<div class="mag__mid"><span class="mag__k">' + esc(e.cidade || "") + "</span><h3>" + esc(c.chamada || G.edNome(e)) + "</h3></div>" +
      '<ul class="mag__l">' + (c.linhas || []).map(function (l) { return "<li>" + esc(l) + "</li>"; }).join("") + "</ul>" +
      '<div class="mag__foot"><span>' + esc(e.data || "") + '</span><span class="mag__bc" aria-hidden="true"></span></div>' +
      "</figure>";
  };

  /* ---------- news ---------- */
  var fmtDate = G.fmtDate = function (d) { var t = new Date(d + "T12:00:00"); return isNaN(t) ? (d || "") : t.toLocaleDateString("pt-PT", { day: "numeric", month: "long", year: "numeric" }); };
  G.news = function () { return (D.noticias || []).slice().sort(function (a, b) { return String(b.data).localeCompare(String(a.data)); }); };
  G.newsCard = function (n, i) {
    return '<a class="news rv' + (i ? " d" + Math.min(3, i) : "") + '" href="noticias.html?id=' + encodeURIComponent(n.id) + '">' +
      '<div class="news__img">' + (n.imagem ? '<img src="' + esc(n.imagem) + '" alt="" loading="lazy">' : '<span class="mono">G</span>') + "</div>" +
      '<div class="news__b"><time>' + esc(fmtDate(n.data)) + "</time><h3>" + esc(n.titulo) + "</h3><p>" + esc(n.resumo || "") + '</p><span class="arrow-link">Ler mais ' + ic("arrow") + "</span></div></a>";
  };

  function logo(p, eager) {
    var img = '<img src="' + esc(p.logo) + '" alt="' + esc(p.nome) + '" title="' + esc(p.nome) + '"' + (eager ? "" : ' loading="lazy"') + ">";
    return p.url ? '<a class="plogo" href="' + esc(p.url) + '" target="_blank" rel="noopener">' + img + "</a>" : '<div class="plogo">' + img + "</div>";
  }
  G.partners = function (el) {
    el.innerHTML = (D.parceiros || []).filter(function (g) { return g.itens && g.itens.length; }).map(function (g) {
      return '<div class="pgroup rv"><div class="pgroup__t">' + esc(g.grupo) + '</div><div class="logos' + (g.grupo === "Organização" ? " logos--lg" : "") + '">' + g.itens.map(function (p) { return logo(p); }).join("") + "</div></div>";
    }).join("");
    observe(el);
  };
  G.marquee = function (el) {
    var all = []; (D.parceiros || []).forEach(function (g) { all = all.concat(g.itens || []); });
    var row = all.map(function (p) { return logo(p, true); }).join("");
    el.innerHTML = '<div class="marquee__track">' + row + row + "</div>";
  };
  G.partnerCount = function () { var n = 0; (D.parceiros || []).forEach(function (g) { if (g.grupo !== "Organização") n += (g.itens || []).length; }); return n; };

  /* ---------- forms: registered in the database (Supabase), then sent by e-mail or WhatsApp ---------- */
  var DB_URL = "https://sohducskrepqpsbrxwgr.supabase.co", DB_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNvaGR1Y3NrcmVwcXBzYnJ4d2dyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU0ODc5ODksImV4cCI6MjExMTA2Mzk4OX0.-YSWoI851LXBnKXKQB8FYvCFIkEdYb9mVz8fZl1Q3i0";
  G.forms = function () {
    $$("form[data-form]").forEach(function (form) {
      if (form._ok) return; form._ok = 1;
      var via = "email", st = $(".form__status", form);
      $$("[data-via]", form).forEach(function (b) { b.addEventListener("click", function () { via = b.getAttribute("data-via"); }); });
      var qs = new URLSearchParams(location.search);
      $$("[data-qs]", form).forEach(function (f) { var v = qs.get(f.getAttribute("data-qs")); if (v) f.value = v; });
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var ok = true;
        $$("[required]", form).forEach(function (f) {
          var bad = !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value.trim()));
          f.classList.toggle("bad", bad); if (bad) ok = false;
        });
        if (!ok) { st.className = "form__status err"; st.textContent = "Preencha os campos obrigatórios (*) correctamente."; return; }
        var lines = [form.getAttribute("data-form"), ""];
        $$("input, select, textarea", form).forEach(function (f) {
          var v = (f.value || "").trim(); if (!v || !f.name) return;
          var lab = f.closest(".field"); lines.push((lab ? lab.firstChild.textContent.replace("*", "").trim() : f.name) + ": " + v);
        });
        var nm = form.querySelector("[name=nome]"), dados = {};
        $$("input, select, textarea", form).forEach(function (f) { var v = (f.value || "").trim(); if (v && f.name) dados[f.name] = v; });
        var envia = function (cod) {
          if (cod) lines.splice(1, 0, "Código: " + cod);
          var body = lines.join("\n"), wl = waLink + "?text=" + encodeURIComponent(body);
          if (via === "wa") { if (win && !win.closed) win.location.href = wl; else location.href = wl; }
          else location.href = "mailto:" + E.email + "?subject=" + encodeURIComponent(form.getAttribute("data-form") + (cod ? " · " + cod : "") + (nm ? " — " + nm.value : "")) + "&body=" + encodeURIComponent(body);
          st.className = "form__status ok";
          st.textContent = (cod ? "Pedido registado com o código " + cod + ". " : "") + "Confirme o envio na aplicação de " + (via === "wa" ? "WhatsApp." : "e-mail.");
        };
        var win = via === "wa" ? window.open("", "_blank") : null, btns = $$("button", form);
        btns.forEach(function (x) { x.disabled = true; });
        st.className = "form__status"; st.textContent = "A registar o pedido…";
        var fim = false, pronto = function (cod) { if (fim) return; fim = true; btns.forEach(function (x) { x.disabled = false; }); envia(cod); };
        setTimeout(function () { pronto(""); }, 6000);
        fetch(DB_URL + "/rest/v1/rpc/forum_registar", { method: "POST", headers: { apikey: DB_KEY, Authorization: "Bearer " + DB_KEY, "Content-Type": "application/json" }, body: JSON.stringify({ p_formulario: form.getAttribute("data-form"), p_dados: dados }) })
          .then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { pronto(j && j.codigo || ""); }, function () { pronto(""); });
      });
    });
  };

  /* ---------- reveal ---------- */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (en) {
    en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } });
  }, { threshold: .08, rootMargin: "0px 0px -30px 0px" }) : null;
  function observe(root) { $$(".rv:not(.in)", root).forEach(function (el) { io ? io.observe(el) : el.classList.add("in"); }); }
  G.observe = observe;
  G.ready = function () { G.forms(); observe(document); };
})();
