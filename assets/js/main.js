/* la vida toa — site behaviour
   Shared header/footer, scroll reveals, content rendering, the network
   map, portfolio filters and the two forms. Content lives in content.js. */
(function () {
  "use strict";
  var T = window.TOA || {};
  var C = T.contact || {};
  var doc = document;
  var body = doc.body;
  var page = body.getAttribute("data-page") || "";
  doc.documentElement.classList.remove("no-js");

  /* ---------- helpers ---------- */
  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function $(sel, root) { return (root || doc).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || doc).querySelectorAll(sel)); }
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function media(src, label, alt, poster) {
    if (src) {
      if (/\.(mp4|webm)$/i.test(src)) {
        return '<video class="media" src="' + esc(src) + '"' + (poster ? ' poster="' + esc(poster) + '"' : "") +
          (calm ? " controls" : " autoplay loop") + ' muted playsinline preload="metadata" aria-label="' + esc(alt || label || "Video") + '"></video>';
      }
      return '<img class="media" src="' + esc(src) + '" alt="' + esc(alt || label || "") + '" loading="lazy">';
    }
    return '<span class="ph-label">' + esc(label) + "</span>";
  }
  var CATS = {
    "destinations": "Destinations",
    "hospitality": "Hospitality and dining",
    "experiences": "Experiences"
  };
  var IG = C.instagram ? "https://www.instagram.com/" + C.instagram + "/" : "";
  var TT = C.tiktok ? "https://www.tiktok.com/@" + C.tiktok : "";

  /* ---------- header ---------- */
  var links = [
    ["brands", "/brands", "For brands"],
    ["creators", "/creators", "For creators"],
    ["work", "/work", "Our work"],
    ["network", "/network", "Network"],
    ["about", "/about", "About"]
  ];
  var hdr = doc.createElement("header");
  hdr.className = "hdr";
  hdr.innerHTML =
    '<div class="wrap"><a class="logo" href="/" aria-label="la vida toa, home">la vida toa</a>' +
    '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>' +
    '<nav class="nav" id="site-nav" aria-label="Main">' +
    links.map(function (l) {
      return '<a href="' + l[1] + '"' + (page === l[0] ? ' aria-current="page"' : "") + ">" + l[2] + "</a>";
    }).join("") +
    '<a class="btn" href="/brands#inquiry">Work with us</a></nav></div>';
  body.insertBefore(hdr, body.firstChild);
  var skip = doc.createElement("a");
  skip.className = "skip"; skip.href = "#main"; skip.textContent = "Skip to content";
  body.insertBefore(skip, body.firstChild);

  var darkTop = body.getAttribute("data-hdr") === "dark";
  function setHdr() {
    var scrolled = window.scrollY > 40;
    hdr.classList.toggle("solid", scrolled || !darkTop);
    hdr.classList.toggle("on-dark", darkTop && !scrolled);
  }
  setHdr();
  window.addEventListener("scroll", setHdr, { passive: true });

  var menuBtn = $(".menu-btn", hdr), nav = $(".nav", hdr);
  menuBtn.addEventListener("click", function () {
    var open = !nav.classList.contains("open");
    nav.classList.toggle("open", open);
    hdr.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.textContent = open ? "Close" : "Menu";
  });
  doc.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("open")) menuBtn.click();
  });

  /* ---------- footer ---------- */
  var ftr = doc.createElement("footer");
  ftr.className = "ftr";
  var social = [];
  if (IG) social.push('<li><a href="' + IG + '">Instagram @' + esc(C.instagram) + "</a></li>");
  if (TT) social.push('<li><a href="' + TT + '">TikTok @' + esc(C.tiktok) + "</a></li>");
  ftr.innerHTML =
    '<div class="wrap"><p class="tag">out &amp; about.</p>' +
    '<div class="ftr-grid">' +
    '<div><h4>Partnership inquiries</h4><ul><li><a href="/brands#inquiry">Work with us</a></li>' +
    '<li><a href="mailto:' + esc(C.email) + '">' + esc(C.email) + "</a></li>" +
    (C.phone ? '<li><a href="tel:' + esc(C.phone.replace(/[^+\d]/g, "")) + '">' + esc(C.phone) + "</a></li>" : "") +
    "</ul></div>" +
    '<div><h4>Creator applications</h4><ul><li><a href="/creators#apply">Become a creator</a></li><li><a href="/network">Where we are</a></li></ul></div>' +
    "<div><h4>Follow</h4><ul>" + social.join("") + "</ul></div>" +
    '<div><h4>Explore</h4><ul><li><a href="/work">Our work</a></li><li><a href="/about">About us</a></li><li><a href="/privacy">Privacy policy</a></li></ul></div>' +
    "</div>" +
    '<div class="ftr-base"><span>© ' + new Date().getFullYear() + " la vida toa</span><span>" + esc(C.location || "") + "</span></div></div>";
  body.appendChild(ftr);

  /* ---------- fill contact placeholders anywhere on the page ---------- */
  $$("[data-email]").forEach(function (el) {
    el.textContent = C.email;
    if (el.tagName === "A") el.href = "mailto:" + C.email;
  });
  $$("[data-ig]").forEach(function (el) {
    el.textContent = "@" + C.instagram;
    if (el.tagName === "A") el.href = IG;
  });

  /* ---------- hero media ---------- */
  var heroMedia = $("[data-hero-media]");
  if (heroMedia && T.hero) {
    var h = T.hero;
    if (h.video) {
      heroMedia.innerHTML = '<video class="media" src="' + esc(h.video) + '"' + (h.image ? ' poster="' + esc(h.image) + '"' : "") +
        ' autoplay muted loop playsinline aria-hidden="true"></video>';
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        var v = $("video", heroMedia); v.removeAttribute("autoplay"); v.pause();
      }
    } else if (h.image) {
      heroMedia.innerHTML = '<img class="media" src="' + esc(h.image) + '" alt="">';
    }
  }

  /* ---------- cities (homepage list + network list) ---------- */
  var cities = T.cities || [];
  function statusLabel(s) { return s === "established" ? "Established" : "Developing"; }

  var cityRows = $("[data-cities]");
  if (cityRows) {
    cityRows.innerHTML = cities.map(function (c) {
      return '<li class="city rv"><a href="/network#' + esc(c.id) + '">' +
        '<span class="city-name">' + esc(c.name) + "</span>" +
        '<span class="city-meta">' + esc(c.country) + " · " + esc(c.season) + "</span>" +
        '<span class="pill ' + (c.status === "established" ? "est" : "dev") + '">' + statusLabel(c.status) + "</span>" +
        '<span class="city-img ph">' + media(c.image, c.name, c.name + ", " + c.country) + "</span>" +
        "</a></li>";
    }).join("");
  }

  /* ---------- network map ---------- */
  var map = $("[data-map]");
  if (map) {
    var pins = $(".pins", map);
    var card = $("[data-city-card]");
    // Map image is equirectangular: lon -180..180, lat 80..-60
    pins.innerHTML = cities.map(function (c) {
      var x = (c.lon + 180) / 360 * 100, y = (80 - c.lat) / 140 * 100;
      return '<button type="button" class="pin ' + (c.status === "established" ? "est" : "dev") + (c.label === "left" ? " left" : "") +
        '" style="left:' + x.toFixed(2) + "%;top:" + y.toFixed(2) + '%" data-id="' + esc(c.id) + '" aria-pressed="false">' +
        '<span class="dot" aria-hidden="true"></span><span class="pin-label">' + esc(c.name) + "</span></button>";
    }).join("");
    var listEl = $("[data-city-list]");
    if (listEl) {
      listEl.innerHTML = cities.map(function (c) {
        return '<li><button type="button" data-id="' + esc(c.id) + '" aria-pressed="false"><span>' + esc(c.name) +
          '</span><span class="pill ' + (c.status === "established" ? "est" : "dev") + '">' + statusLabel(c.status) + "</span></button></li>";
      }).join("");
    }
    function pick(id, scroll) {
      var c = cities.filter(function (x) { return x.id === id; })[0] || cities[0];
      if (!c) return;
      $$("[data-id]").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-id") === c.id); });
      card.innerHTML =
        '<div class="cc-img ph">' + media(c.image, c.name, c.name) + "</div>" +
        '<div class="cc-body"><p class="kicker">' + esc(c.country) + " · " + esc(c.season) + "</p>" +
        "<h3>" + esc(c.name) + "</h3>" +
        '<p class="pill ' + (c.status === "established" ? "est" : "dev") + '">' + statusLabel(c.status) + " market</p>" +
        "<p>" + esc(c.note) + "</p>" +
        '<div class="cc-links"><a class="arrow" href="/brands#inquiry">Partner in ' + esc(c.name) + '</a><a class="arrow" href="/creators#apply">Create in ' + esc(c.name) + "</a></div></div>";
      if (location.hash.slice(1) !== c.id) history.replaceState(null, "", "#" + c.id);
      if (scroll && window.innerWidth < 900) card.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    doc.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest("[data-id]");
      if (b) pick(b.getAttribute("data-id"), true);
    });
    pick(location.hash.slice(1), false);
    window.addEventListener("hashchange", function () { pick(location.hash.slice(1), false); });
  }

  /* ---------- portfolio ---------- */
  var grid = $("[data-work]");
  if (grid) {
    var limit = parseInt(grid.getAttribute("data-limit") || "0", 10);
    var items = (T.work || []).slice(0, limit || undefined);
    grid.innerHTML = items.map(function (w) {
      var inner = '<div class="w-media ph ' + esc(w.shape || "square") + '">' +
        media(w.image, (w.placeholder ? "Placeholder · " : "") + (w.type === "video" ? "Video" : "Photo"), w.title, w.poster) +
        (w.type === "video" ? '<span class="w-type">Video</span>' : "") + "</div>" +
        '<div class="w-cap"><span class="w-title">' + esc(w.title) + '</span><span class="muted">' + esc(w.city) + " · " + esc(CATS[w.category] || "") + "</span></div>";
      return '<article class="w rv" data-cat="' + esc(w.category) + '">' +
        (w.link ? '<a href="' + esc(w.link) + '">' + inner + "</a>" : inner) + "</article>";
    }).join("");

    /* Masonry in reading order: each piece goes, in list order, into the
       shortest column, so the first pieces sit side by side along the top. */
    var all = $$(".w", grid);
    var RATIO = { tall: 16 / 9, wide: 9 / 16, square: 5 / 4 };
    var lastCols = 0;
    function layout(force) {
      var w = grid.clientWidth;
      var n = w >= 860 ? 3 : w >= 540 ? 2 : 1;
      if (n === lastCols && !force) return;
      lastCols = n;
      var colW = (w - 24 * (n - 1)) / n;
      var cols = [], hs = [];
      for (var i = 0; i < n; i++) {
        var c = doc.createElement("div"); c.className = "wcol"; cols.push(c); hs.push(0);
      }
      all.forEach(function (el, idx) {
        if (el.hidden) { cols[0].appendChild(el); return; }
        var shape = (items[idx] && items[idx].shape) || "square";
        var h = Math.min(colW * (RATIO[shape] || 1.25), shape === "tall" ? 520 : 9999) + 90;
        var k = hs.indexOf(Math.min.apply(null, hs));
        cols[k].appendChild(el); hs[k] += h;
      });
      grid.innerHTML = "";
      cols.forEach(function (c) { grid.appendChild(c); });
    }
    layout(true);
    var rt;
    window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { layout(false); }, 120); });

    var filters = $("[data-filters]");
    if (filters) {
      var counts = {};
      (T.work || []).forEach(function (w) { counts[w.category] = (counts[w.category] || 0) + 1; });
      filters.innerHTML = '<button type="button" data-f="all" aria-pressed="true">All</button>' +
        Object.keys(CATS).map(function (k) {
          return '<button type="button" data-f="' + k + '" aria-pressed="false"' + (counts[k] ? "" : " disabled") + ">" + CATS[k] + "</button>";
        }).join("");
      function applyFilter(f) {
        if (!CATS[f]) f = "all";
        $$("button", filters).forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-f") === f); });
        all.forEach(function (el) {
          el.hidden = !(f === "all" || el.getAttribute("data-cat") === f);
        });
        layout(true);
        var want = f === "all" ? "" : "#" + f;
        if (location.hash !== want) history.replaceState(null, "", want || location.pathname);
      }
      filters.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (b && !b.disabled) applyFilter(b.getAttribute("data-f"));
      });
      applyFilter(location.hash.slice(1));
    }
  }

  /* ---------- team ---------- */
  var team = $("[data-team]");
  if (team) {
    team.innerHTML = (T.team || []).map(function (p) {
      return '<li class="rv"><div class="t-img ph">' + media(p.image, "Portrait", p.name) + "</div>" +
        '<p class="t-name"><span class="t-init">' + esc(p.name.charAt(0)) + "</span>" + esc(p.name.slice(1)) + '</p><p class="muted">' + esc(p.role) + " · " + esc(p.from || p.city || "") + "</p>" +
        (p.now ? '<p class="t-now">' + esc(p.now) + "</p>" : "") + "</li>";
    }).join("");
  }

  /* ---------- creator form: show group members box when not applying alone ---------- */
  var grp = document.getElementById("c-group"), grpWho = document.getElementById("c-group-who-field");
  if (grp && grpWho) {
    var syncGroup = function () { grpWho.hidden = grp.selectedIndex === 0; };
    grp.addEventListener("change", syncGroup);
    grp.form && grp.form.addEventListener("reset", function () { setTimeout(syncGroup, 0); });
    syncGroup();
  }

  /* ---------- forms ---------- */
  $$("form[data-form]").forEach(function (form) {
    var key = form.getAttribute("data-form");
    var F = T.forms || {};
    var w3key = (F.web3formsKey || "").trim();
    var endpoint = w3key ? "https://api.web3forms.com/submit" : (F[key] || "");
    var status = $(".status", form);
    var btn = $("button[type=submit]", form);
    var subject = form.getAttribute("data-subject") || "Website enquiry";

    function answers() {
      var out = [];
      $$(".field", form).forEach(function (f) {
        var lab = $("label, legend", f);
        if (!lab) return;
        var vals = $$("input, select, textarea", f).filter(function (i) {
          return (i.type === "checkbox" || i.type === "radio") ? i.checked : true;
        }).map(function (i) { return i.value.trim(); }).filter(Boolean);
        out.push(lab.textContent.replace(/\s*\(optional\)\s*$/i, "").trim() + ": " + (vals.join(", ") || "—"));
      });
      return out.join("\n");
    }
    function show(html) { status.innerHTML = html; status.classList.add("show"); status.focus(); }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var bad = null;
      $$("[required]", form).forEach(function (i) {
        var ok = i.value.trim() && (i.type !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.value.trim()));
        i.setAttribute("aria-invalid", ok ? "false" : "true");
        if (!ok && !bad) bad = i;
      });
      if (bad) {
        show("<p><strong>A few fields still need an answer.</strong> They’re marked in red.</p>");
        bad.focus();
        return;
      }
      if ($(".hp input", form) && $(".hp input", form).value) return; // spam bot

      if (!endpoint) {
        var text = answers();
        var mail = "mailto:" + C.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(text);
        show(
          "<p><strong>Online submissions aren’t switched on yet, so nothing has been sent.</strong></p>" +
          "<p>Please email your answers to <strong>" + esc(C.email) + "</strong> — we’ve put them together for you.</p>" +
          '<div class="row"><a class="btn" href="' + esc(mail) + '">Open email draft</a>' +
          '<button class="btn ghost" type="button" data-copy>Copy answers</button></div>'
        );
        var cp = $("[data-copy]", status);
        cp.addEventListener("click", function () {
          try {
            navigator.clipboard.writeText(text).then(function () { cp.textContent = "Copied"; }, function () { cp.textContent = "Couldn’t copy"; });
          } catch (err) { cp.textContent = "Couldn’t copy"; }
        });
        return;
      }

      btn.disabled = true; btn.textContent = "Sending…";
      var raw = new FormData(form), data = new FormData(), seen = {};
      raw.forEach(function (v, k) {
        if (k === "_gotcha") return;                       // honeypot, already checked
        if (k === "_subject") { data.set("subject", v); return; }
        var name = k.replace(/\[\]$/, "");                 // checkbox groups -> one line
        if (seen[name]) data.set(name, data.get(name) + ", " + v);
        else { data.set(name, v); seen[name] = 1; }
      });
      if (!data.get("subject")) data.set("subject", subject);
      if (w3key) {
        data.set("access_key", w3key);
        data.set("from_name", F.fromName || "la vida toa website");
        data.set("form", subject);
      }
      fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } })
        .then(function (r) {
          return r.json().catch(function () { return {}; }).then(function (j) {
            if (!r.ok || j.success === false) throw new Error(j.message || r.status);
          });
        })
        .then(function () {
          form.reset();
          show("<p><strong>Thank you — it’s with us.</strong></p><p>We read every message and will reply to your email within a few days.</p>");
        })
        .catch(function () {
          show("<p><strong>That didn’t go through.</strong> Please try again, or email us at <strong>" + esc(C.email) + "</strong>.</p>");
        })
        .then(function () { btn.disabled = false; btn.textContent = btn.getAttribute("data-label"); });
    });
    btn.setAttribute("data-label", btn.textContent);
    status.setAttribute("tabindex", "-1");
    status.setAttribute("role", "status");
  });

  /* ---------- scroll reveals ---------- */
  var rv = $$(".rv");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    rv.forEach(function (el) { io.observe(el); });
  } else {
    rv.forEach(function (el) { el.classList.add("in"); });
  }
})();
