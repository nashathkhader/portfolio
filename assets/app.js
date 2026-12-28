(function () {
  var D = window.PORTFOLIO;
  var root = document.body.getAttribute("data-root") || "";
  var page = document.body.getAttribute("data-page") || "home";
  var P = D.profile;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function $(sel) { return document.querySelector(sel); }
  function path(p) { return root + p; }
  function pathwayUrl(slug) { return path(slug + "/index.html"); }
  function join(parts, sep) { return parts.filter(Boolean).join(sep || " · "); }

  var saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  if (saved) document.documentElement.setAttribute("data-theme", saved);

  function renderNav() {
    var items = [
      ["Home", path("index.html"), "home"],
      ["Brand Marketing", pathwayUrl("brand-marketing"), "brand-marketing"],
      ["Ecommerce", pathwayUrl("ecommerce"), "ecommerce"],
      ["Digital Innovation", pathwayUrl("digital-innovation"), "digital-innovation"],
      ["Selected Work", path("index.html#selected-work"), "selected-work"],
      ["Experience", path("index.html#experience"), "experience"],
      ["About", path("index.html#about"), "about"],
      ["Contact", path("index.html#contact"), "contact"]
    ];
    var li = items.map(function (i) {
      return '<li><a href="' + i[1] + '"' + (page === i[2] ? ' class="active"' : "") + ">" + i[0] + "</a></li>";
    }).join("");
    $("#nav").innerHTML =
      '<div class="wrap"><a class="brand" href="' + path("index.html") + '">' + esc(P.name) + "</a>" +
      '<ul id="menu">' + li +
      '<li><button class="theme-btn" id="themeBtn" aria-label="Toggle theme">&#9680;</button></li></ul>' +
      '<button class="menu-btn" id="menuBtn" aria-label="Menu">Menu</button></div>';
    $("#menuBtn").onclick = function () { $("#menu").classList.toggle("open"); };
    $("#menu").addEventListener("click", function (e) {
      if (e.target.tagName === "A") $("#menu").classList.remove("open");
    });
    $("#themeBtn").onclick = function () {
      var cur = document.documentElement.getAttribute("data-theme");
      var dark = cur === "dark";
      var next = dark ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
    };
  }

  function list(arr) {
    return "<ul>" + (arr || []).map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") + "</ul>";
  }
  function labelled(arr) {
    if (!arr || !arr.length) return "";
    return "<ul>" + (arr || []).map(function (a) {
      var i = a.indexOf(": ");
      return "<li>" + (i > 0 ? "<strong>" + esc(a.slice(0, i)) + ":</strong> " + esc(a.slice(i + 2)) : esc(a)) + "</li>";
    }).join("") + "</ul>";
  }
  function tools() {
    return '<section id="tools"><div class="wrap"><div class="section-head"><div class="eyebrow">Tools &amp; platforms</div>' +
      '<h2>What I work with</h2></div><div class="grid four">' +
      Object.keys(P.tools).map(function (g) {
        return '<div class="card"><h4 class="tool-h">' + esc(g) + '</h4><div class="chips">' +
          P.tools[g].map(function (t) { return '<span class="chip">' + esc(t) + "</span>"; }).join("") + "</div></div>";
      }).join("") + "</div></div></section>";
  }
  function fitMockup() {
    var img = "https://www.blacks.co.uk/cdn/shop/files/bl_814016_a.jpg?width=600";
    var im = function (cls) { return '<img class="' + cls + '" src="' + img + '" alt="Merrell Speed Strike 2 Vented walking shoe in White Sage" loading="lazy" onerror="this.style.display=\'none\'">'; };
    var rows = function (arr) { return arr.map(function (r) { return "<tr>" + r.map(function (c, i) { return (i === 0 && r.length === 2 ? "<th>" : "<td>") + c + (i === 0 && r.length === 2 ? "</th>" : "</td>"); }).join("") + "</tr>"; }).join(""); };
    return '<div class="fit-mock" role="group" aria-label="Concept mock-up of Fit Intelligence on a product page, using illustrative data">' +
      '<div class="fm-col"><div class="fm-tag">1. Product page: proposed feature</div><div class="fm-card">' +
      im("fm-shoe") + '<h5>Merrell Speed Strike 2 Vented</h5><p class="fm-sub">White Sage</p>' +
      '<p class="fm-label">Pick your UK size</p><div class="fm-sizes"><span>7</span><span>8</span><span>9</span><span>10</span><span>11</span></div>' +
      '<p class="fm-link">Size Guide</p>' +
      '<div class="fm-feature"><strong>Fit Intelligence &rarr;</strong><span>Find your size. Understand the fit.</span></div>' +
      '<div class="fm-bag">Add to bag</div></div></div>' +
      '<div class="fm-col"><div class="fm-tag">2. After clicking: Fit Intelligence</div><div class="fm-card fm-panel">' +
      '<div class="fm-head"><h4>Fit Intelligence</h4><span class="fm-badge">Illustrative demo data</span></div>' +
      '<div class="fm-prod">' + im("fm-thumb") + '<div><strong>Merrell Speed Strike 2 Vented</strong><br><span class="fm-sub">White Sage, men\'s walking shoes</span></div></div>' +
      '<p class="fm-note">Example content to demonstrate the feature, not verified sizing advice.</p>' +
      '<div class="fm-two"><div><h6>Size conversion (example)</h6><table class="fm-table"><thead><tr><th>UK</th><th>EU</th><th>US</th><th>CM</th></tr></thead><tbody>' +
      rows([["7", "41", "8", "26"], ["8", "42", "9", "27"], ["9", "43", "10", "28"], ["10", "44", "11", "29"]]) +
      '</tbody></table><p class="fm-small">Sample values. Replace with the brand\'s verified chart.</p></div>' +
      '<div><h6>Shoe fit notes (example)</h6><table class="fm-table fm-kv"><tbody>' +
      rows([["Overall fit", "True to size"], ["Width", "Standard"], ["Toe box", "Regular room"], ["Between sizes?", "Check foot length and sock thickness"]]) +
      '</tbody></table></div></div>' +
      '<h6>Customer fit rating (example)</h6><div class="fm-scale"><div class="fm-scale-labels"><span>Runs small</span><span>True to size</span><span>Runs large</span></div><div class="fm-line"><i></i></div></div>' +
      '<h6>Illustrative customer feedback</h6><div class="fm-split"><span>15% Sized up</span><span class="on">75% Usual size</span><span>10% Sized down</span></div>' +
      '<p class="fm-small">Hypothetical feedback distribution, not actual customer results.</p>' +
      '<h6>Common fit questions (example answers)</h6><table class="fm-table fm-kv"><tbody>' +
      rows([["Is this shoe true to size?", "Example: most reviewers found their usual size comfortable."], ["Is it suitable for wide feet?", "Example: standard-width fit; wider feet may need a wide-fit alternative."], ["How do I check my size?", "Measure both feet from heel to longest toe, use the longer measurement and compare with the brand chart."]]) +
      '</tbody></table><p class="fm-small">Planned sources: brand size charts, verified reviews and store feedback.</p>' +
      '</div></div></div><p class="fm-cap">Concept mock-up. All sizing and feedback values are illustrative and require validation.</p>';
  }

  function visual(p) {
    var out = "";
    if (p.images && p.images.length) {
      out += '<div class="gallery' + (p.galleryStyle ? " " + p.galleryStyle : "") + '">' + p.images.map(function (im) {
        var src = path(im.src);
        return '<figure><a href="' + src + '" target="_blank" rel="noopener"><img src="' + src + '" alt="' + esc(im.alt || p.title) + '" loading="lazy"></a>' +
          (im.caption ? "<figcaption>" + esc(im.caption) + "</figcaption>" : "") + "</figure>";
      }).join("") + "</div>";
    } else if (p.image && p.image.src) {
      out += '<figure class="case-visual' + (p.image.contain ? " contain" : "") + '"><img src="' + path(p.image.src) + '" alt="' + esc(p.image.alt || p.title) + '" loading="lazy"></figure>';
    } else if (D.showImagePlaceholders && p.imageHint) {
      out += '<div class="case-visual placeholder">Image slot: ' + esc(p.imageHint) + "</div>";
    }
    if (p.mockup === "fit") out += fitMockup();
    if (p.video) {
      if (p.video.embed) {
        out += '<div class="video embed" style="max-width:' + (p.video.width || 504) + 'px;height:' + (p.video.height || 542) + 'px"><iframe src="' + esc(p.video.embed) + '" title="' + esc(p.video.title || p.title) + '" loading="lazy" allowfullscreen></iframe></div>';
      } else if (p.video.src) {
        out += '<div class="video"><video controls preload="metadata"' + (p.video.poster ? ' poster="' + path(p.video.poster) + '"' : "") + '><source src="' + path(p.video.src) + '"></video></div>';
      }
    }
    return out;
  }
  function block(label, body, cls) {
    return '<div' + (cls ? ' class="' + cls + '"' : "") + "><h4>" + label + "</h4>" + body + "</div>";
  }

  function caseStudy(p, open) {
    var links = (p.links || []).map(function (l) {
      return '<a href="' + esc(/^https?:/.test(l.url) ? l.url : path(l.url)) + '" target="_blank" rel="noopener">' + esc(l.label) + " &rarr;</a>";
    }).join("");
    return (
      '<details class="case" id="' + esc(p.id) + '"' + (open ? " open" : "") + ">" +
      '<summary><div><span class="chip">' + esc(p.tag) + '</span><h3 style="margin-top:10px">' + esc(p.title) +
      "</h3><p>" + esc(p.summary) + '</p></div><span class="toggle">+</span></summary>' +
      '<div class="case-body">' + visual(p) + '<div class="case-flow">' +
      block("Challenge", "<p>" + esc(p.challenge) + "</p>", "full") +
      (p.tools ? block("Tools", "<p>" + esc(p.tools) + "</p>", "full") : "") +
      block("My contribution", list(p.actions)) +
      block("Results", Array.isArray(p.results) ? list(p.results) : "<p>" + esc(p.results) + "</p>") +
      (p.credit ? block("Ownership and scope", "<p>" + esc(p.credit) + "</p>", "full") : "") +
      (p.status ? block("Status", "<p>" + esc(p.status) + "</p>", "full") : "") +
      (p.learned ? block("What I learned", "<p>" + esc(p.learned) + "</p>", "full") : "") +
      "</div>" + (links ? '<div class="case-links">' + links + "</div>" : "") +
      "</div></details>"
    );
  }

  function writingList(items) {
    if (!items.length) return "";
    return '<div class="writing">' + items.map(function (w) {
      return '<a class="post" href="' + esc(w.url) + '" target="_blank" rel="noopener"><div>' +
        '<span class="chip">' + esc(w.type) + "</span><h3 style=\"margin-top:8px\">" + esc(w.title) + "</h3><p>" + esc(w.summary) +
        '</p></div><span class="meta">' + esc(join([w.brand, w.date])) + " &rarr;</span></a>";
    }).join("") + "</div>";
  }

  function contactBlock() {
    return (
      '<section id="contact"><div class="wrap"><div class="cta"><h2>Let\'s connect</h2>' +
      "<p>Interested in opportunities across Brand Marketing, Ecommerce and Digital Growth.</p>" +
      "<p>Based in Manchester, UK, and open to opportunities internationally.</p>" +
      "<p>For role-specific applications, I'm happy to share a tailored CV directly.</p>" +
      '<div class="btn-row" style="justify-content:center">' +
      '<a class="btn primary" href="mailto:' + esc(P.email) + '">Email me</a>' +
      '<a class="btn ghost" href="' + esc(P.linkedin) + '" target="_blank" rel="noopener">Connect on LinkedIn</a>' +
      "</div></div></div></section>"
    );
  }

  function pathwayCards(active) {
    return Object.keys(D.pathways).map(function (k) {
      var w = D.pathways[k];
      var n = D.projects.filter(function (p) { return p.pathway === k; }).length;
      return '<a class="card' + (k === active ? " hl" : "") + '" href="' + pathwayUrl(w.slug) + '"><div class="eyebrow">' + n + " case studies</div><h3>" +
        esc(w.title) + '</h3><p class="muted">' + esc(w.short) + '</p><span class="arrow">Explore &rarr;</span>' +
        '<div class="roles">' + esc(w.targetRoles) + "</div></a>";
    }).join("");
  }

  function impact() {
    return '<section id="impact"><div class="wrap"><div class="section-head"><div class="eyebrow">Selected impact</div>' +
      "<h2>Impact at a glance</h2></div>" +
      '<div class="impact">' + D.impact.map(function (i) {
        var m = /^(\d+)(.*)$/.exec(i.value);
        return '<div class="stat"><div class="num"' + (m ? ' data-count="' + m[1] + '" data-suffix="' + esc(m[2]) + '"' : "") + ">" + esc(i.value) + "</div><p>" + esc(i.label) + "</p></div>";
      }).join("") + "</div></div></section>";
  }

  function experience() {
    var exp = P.experience.map(function (e) {
      return '<div class="item' + (e.milestone ? " milestone" : "") + '"><h4>' + esc(e.title) + "</h4><small>" + esc(join([e.org, e.period])) + "</small>" + labelled(e.points) + "</div>";
    }).join("");
    return '<section id="experience"><div class="wrap"><div class="section-head"><div class="eyebrow">Experience</div>' +
      '<h2>Professional experience</h2></div><div class="timeline">' + exp + "</div></div></section>";
  }

  function certsBlock() {
    if (!D.certificates || !D.certificates.length) return "";
    return '<h3 style="margin-top:28px">Certificates</h3><div class="certs">' + D.certificates.map(function (c) {
      var src = path(c.image);
      return '<figure><a href="' + src + '" data-alt="' + esc(c.alt || c.title) + '" aria-label="View certificate: ' + esc(c.title) + '"><img src="' + src + '" alt="' + esc(c.alt || c.title) + '" loading="lazy"></a>' +
        "<figcaption><strong>" + esc(c.title) + "</strong><br>" + esc(join([c.issuer, c.date])) + "</figcaption></figure>";
    }).join("") + "</div>";
  }
  function lightboxHtml() {
    return '<dialog id="lightbox" aria-label="Certificate viewer"><button type="button" class="lb-close" aria-label="Close">&times;</button><img alt=""></dialog>';
  }

  function about() {
    var skills = Object.keys(P.skills).map(function (g) {
      return '<div class="skill-group"><h4>' + esc(g) + '</h4><div class="chips">' +
        P.skills[g].map(function (s) { return '<span class="chip">' + esc(s) + "</span>"; }).join("") + "</div></div>";
    }).join("");
    var edu = P.education.map(function (e) {
      return '<div class="item"><h4>' + esc(e.title) + "</h4><small>" + esc(join([e.org, e.period])) + "</small></div>";
    }).join("");
    return (
      '<section id="about"><div class="wrap"><div class="section-head"><div class="eyebrow">About</div>' +
      "<h2>Brand, Ecommerce &amp; Digital Growth</h2></div>" +
      '<div class="about-grid"><div>' + P.about.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") +
      '<h3 style="margin-top:28px">Qualifications</h3><div class="timeline">' + edu + "</div>" + certsBlock() + "</div>" +
      '<div class="card"><h3>Skills</h3>' + skills + "</div></div></div></section>"
    );
  }

  function buttons() {
    return '<div class="btn-row"><a class="btn primary" href="#work">Explore my work</a>' +
      '<a class="btn ghost" href="' + esc(P.linkedin) + '" target="_blank" rel="noopener">LinkedIn</a>' +
      '<a class="btn ghost" href="#contact">Get in touch</a></div>';
  }

  function contours() {
    if (!window.CONTOUR_PATHS) return "";
    return '<svg class="contours" viewBox="' + window.CONTOUR_VIEW + '" preserveAspectRatio="xMaxYMid slice" aria-hidden="true" focusable="false">' +
      window.CONTOUR_PATHS.map(function (d, i) {
        return '<path d="' + d + '" pathLength="1" style="animation-delay:' + (i * 0.03).toFixed(2) + 's"/>';
      }).join("") + "</svg>";
  }

  function lensByKey(k) {
    for (var i = 0; i < D.lenses.length; i++) if (D.lenses[i].key === k) return D.lenses[i];
    return D.lenses[0];
  }
  function byId(id) { return D.projects.filter(function (p) { return p.id === id; })[0]; }
  function featuredHtml(lens) {
    var featured = D.projects.filter(function (p) { return p.featured; });
    if (!lens.priority) {
      return featured.map(function (p) { return caseStudy(p, false); }).join("");
    }
    var first = lens.priority.map(byId).filter(Boolean);
    var rest = featured.filter(function (p) { return lens.priority.indexOf(p.id) < 0; });
    return '<h3 class="group-h">Most relevant: ' + esc(lens.label) + "</h3>" +
      first.map(function (p) { return caseStudy(p, false); }).join("") +
      '<h3 class="group-h">More case studies</h3>' +
      rest.map(function (p) { return caseStudy(p, false); }).join("");
  }
  function lensControl(active) {
    return '<fieldset class="lens"><legend>' + esc(D.lensLabel) + '</legend><div class="lens-opts">' +
      D.lenses.map(function (l) {
        return '<span class="lens-opt"><input type="radio" name="lens" id="lens-' + l.key + '" value="' + l.key + '"' + (l.key === active ? " checked" : "") +
          '><label for="lens-' + l.key + '">' + esc(l.label) + "</label></span>";
      }).join("") + "</div></fieldset>";
  }
  function applyLens(key, fromUser) {
    var lens = lensByKey(key);
    $("#lens-line").textContent = lens.line || P.subintro2;
    $("#featured-list").innerHTML = featuredHtml(lens);
    $("#pathway-cards").innerHTML = pathwayCards(lens.key === "all" ? null : lens.key);
    var fl = $("#featured-list"); fl.classList.remove("swap"); void fl.offsetWidth; fl.classList.add("swap");
    if (fromUser) {
      try {
        var u = new URL(location.href);
        if (lens.key === "all") u.searchParams.delete("lens"); else u.searchParams.set("lens", lens.key);
        history.replaceState(null, "", u.toString());
      } catch (e) {}
    }
  }

  function home() {
    var startKey = "all";
    try { var q = new URLSearchParams(location.search).get("lens"); if (q && lensByKey(q).key === q) startKey = q; } catch (e) {}
    var startLens = lensByKey(startKey);
    $("#app").innerHTML =
      '<header class="hero">' + contours() + '<div class="wrap"><div class="eyebrow">' + esc(P.name) + "</div>" +
      "<h1>" + esc(P.headline) + '</h1><p class="lead">' + esc(P.intro) + '</p><p class="sub">' + esc(P.subintro) +
      '</p><p class="sub" id="lens-line" aria-live="polite">' + esc(startLens.line || P.subintro2) + "</p>" + lensControl(startKey) + buttons() + "</div></header>" +
      impact() +
      '<section id="work"><div class="wrap"><div class="section-head"><div class="eyebrow">Pathways</div><h2>Three questions, three pathways</h2>' +
      '<p class="muted">Choose the pathway most relevant to you, or scroll for selected work.</p></div>' +
      '<div class="grid three" id="pathway-cards">' + pathwayCards(startLens.key === "all" ? null : startLens.key) + "</div></div></section>" +
      '<section id="selected-work"><div class="wrap"><div class="section-head"><div class="eyebrow">Selected work</div><h2>Featured case studies</h2></div>' +
      '<div id="featured-list">' + featuredHtml(startLens) + "</div>" +
      '<div class="section-head" style="margin-top:48px"><h3>Supporting evidence: published articles</h3>' +
      '<p class="muted">Selected examples across GO Outdoors and Blacks.</p></div>' +
      writingList(D.writing) + "</div></section>" +
      experience() + about() + tools() + contactBlock() + lightboxHtml();
    var lb = document.getElementById("lightbox");
    if (lb && lb.showModal) {
      var lbImg = lb.querySelector("img");
      Array.prototype.forEach.call(document.querySelectorAll(".certs a"), function (a) {
        a.addEventListener("click", function (e) {
          e.preventDefault();
          lbImg.src = a.getAttribute("href"); lbImg.alt = a.getAttribute("data-alt") || "";
          lb.showModal();
        });
      });
      lb.addEventListener("click", function (e) { if (e.target === lb || e.target.className === "lb-close") lb.close(); });
    }
    Array.prototype.forEach.call(document.querySelectorAll('input[name="lens"]'), function (r) {
      r.addEventListener("change", function () { applyLens(r.value, true); });
    });
  }

  function pathwayPage() {
    var w = D.pathways[page];
    var projects = D.projects.filter(function (p) { return p.pathway === page; });
    var posts = D.writing.filter(function (x) { return x.pathway === page; });
    var others = Object.keys(D.pathways).filter(function (k) { return k !== page; }).map(function (k) {
      return '<a class="btn ghost" href="' + pathwayUrl(k) + '">' + esc(D.pathways[k].title) + "</a>";
    }).join("");
    var focus = (w.focus || []).map(function (f) { return '<span class="chip">' + esc(f) + "</span>"; }).join("");
    $("#app").innerHTML =
      '<header class="hero">' + contours() + '<div class="wrap"><div class="breadcrumb"><a href="' + path("index.html") + '">Home</a> / ' + esc(w.title) + "</div>" +
      '<div class="eyebrow">' + esc(P.name) + "</div><h1>" + esc(w.title) + '</h1><p class="lead"><em>' + esc(w.question) + '</em></p><p class="sub">' + esc(w.intro) + "</p>" +
      '<div class="hero-tags">' + focus + "</div>" +
      '<p class="sub" style="margin-top:14px">Relevant for: ' + esc(w.targetRoles) + "</p>" +
      '<div class="btn-row"><a class="btn primary" href="#cases">View case studies</a>' +
      '<a class="btn ghost" href="' + esc(P.linkedin) + '" target="_blank" rel="noopener">LinkedIn</a>' +
      '<a class="btn ghost" href="#contact">Get in touch</a></div></div></header>' +
      '<section id="cases"><div class="wrap"><div class="section-head"><h2>Case studies</h2>' +
      '<p class="muted">Challenge, my contribution, results and what I learned.</p></div>' +
      projects.map(function (p, i) { return caseStudy(p, i === 0); }).join("") + "</div></section>" +
      (posts.length ? '<section><div class="wrap"><div class="section-head"><h2>Supporting articles</h2></div>' + writingList(posts) + "</div></section>" : "") +
      '<section><div class="wrap"><div class="section-head"><h2>Other pathways</h2></div><div class="btn-row" style="margin-top:0">' + others + "</div></div></section>" +
      contactBlock();
  }

  $("#footer").innerHTML =
    '<div class="wrap"><span>&copy; ' + new Date().getFullYear() + " " + esc(P.name) + "</span><span>" + esc(P.location) + "</span></div>";
  renderNav();
  if (page === "home") home(); else pathwayPage();
  document.title = page === "home" ? P.name + " | " + P.headline : D.pathways[page].title + " | " + P.name;

  if (location.hash) {
    var el = document.getElementById(location.hash.slice(1));
    if (el) { if (el.tagName === "DETAILS") el.open = true; el.scrollIntoView(); }
  }

  /* ---------- Motion (respects prefers-reduced-motion) ---------- */
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var canObserve = "IntersectionObserver" in window;

  if (!reduce && canObserve) {
    document.documentElement.classList.add("js-motion");
    var revealEls = document.querySelectorAll(".section-head, .card, .case, .stat, .post, .timeline .item, .cta");
    var rio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); rio.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el, i) {
      el.classList.add("reveal");
      el.style.transitionDelay = (i % 4) * 50 + "ms";
      rio.observe(el);
    });

    var counters = document.querySelectorAll(".num[data-count]");
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        cio.unobserve(en.target);
        var el = en.target, end = parseInt(el.getAttribute("data-count"), 10), suf = el.getAttribute("data-suffix") || "";
        var start = null, dur = 1100;
        function tick(t) {
          if (start === null) start = t;
          var k = Math.min((t - start) / dur, 1), v = Math.round(end * (1 - Math.pow(1 - k, 3)));
          el.textContent = v + (k === 1 ? suf : "");
          if (k < 1) requestAnimationFrame(tick);
        }
        el.textContent = "0";
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { cio.observe(c); });
  }

  /* Active-section indicator in the nav (home page only) */
  if (page === "home" && canObserve) {
    var links = {};
    document.querySelectorAll("#menu a").forEach(function (a) {
      var h = a.getAttribute("href"); var i = h.indexOf("#");
      if (i > -1) links[h.slice(i + 1)] = a;
    });
    var sio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        Object.keys(links).forEach(function (k) { links[k].classList.remove("active"); });
        var a = links[en.target.id]; if (a) a.classList.add("active");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(links).forEach(function (id) { var el = document.getElementById(id); if (el) sio.observe(el); });
  }
})();
