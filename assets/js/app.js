/* =====================================================================
   PARSE website — engine
   Nothing to edit here: the content lives in content.js.
   Works both online and by double-clicking the .html files (file://):
   no fetch, no modules, no external libraries.
   ===================================================================== */
(function () {
  'use strict';

  var app  = document.getElementById('app');
  var body = document.body;
  var ROOT = body.getAttribute('data-root') || '';
  var PAGE = body.getAttribute('data-page') || 'home';
  var C    = window.PARSE;
  var RM   = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- content.js broken? say it clearly instead of a blank page */
  if (!C || typeof C !== 'object') {
    app.innerHTML =
      '<div class="broken"><h1>content.js has an error</h1>' +
      '<p>The site could not read <code>assets/js/content.js</code>. ' +
      'This usually means a missing comma, quote or bracket in the last change. ' +
      'Undo the last edit, or check the line indicated by the browser console.</p></div>';
    return;
  }

  /* ---------- helpers ------------------------------------------------- */
  function url(u) {
    if (!u) return u;
    return /^(https?:|mailto:|tel:|#|\/|data:)/.test(u) ? u : ROOT + u;
  }
  function attr(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  }
  // A normal address (name@domain) becomes a mailto link; a disguised one
  // (e.g. "name @ domain", against spam bots) is shown as plain text.
  function email(e) {
    if (!e) return '';
    return /^[^\s@]+@[^\s@]+$/.test(e)
      ? '<a href="mailto:' + attr(e) + '">' + attr(e) + '</a>'
      : '<span class="email">' + attr(e) + '</span>';
  }
  function tba(v, label) {
    return v ? v : '<span class="tba">' + (label || 'To be announced') + '</span>';
  }
  function list(a) { return Array.isArray(a) ? a : []; }
  function paras(a) { return list(a).map(function (p) { return '<p>' + p + '</p>'; }).join(''); }
  // Links written inside content.js texts are relative to the site root:
  // fix them when the page lives in a sub-folder (meeting/).
  function fixLinks(html) {
    if (!ROOT) return html;
    return String(html).replace(/(href|src)="(?!https?:|mailto:|tel:|#|\/|data:)([^"]*)"/g,
      function (m, a, u) { return a + '="' + ROOT + u + '"'; });
  }
  function markTitle(s) {
    return String(s).replace(/\[([^\]]+)\]/g, '<span class="initial">$1</span>');
  }
  function fullName(p) { return p.name + ' ' + p.surname; }
  function wpClass(n) { return 'wp' + n; }
  function personByName(n) {
    return list(C.team).filter(function (p) { return fullName(p) === n; })[0];
  }
  /* ---------- header & footer ---------------------------------------- */
  var NAV = [
    { id: 'home',     href: 'index.html',          label: 'Home' },
    { id: 'science',  href: 'science.html',        label: 'Science' },
    // Hidden from the menu (December 2026); the page itself still exists.
    // Remove the // at the start of the next line to show it again.
    // { id: 'workplan', href: 'work-packages.html',  label: 'Work packages' },
    { id: 'team',     href: 'team.html',           label: 'Team' },
    { id: 'meeting',  href: 'meeting/index.html',  label: 'Team Meeting 2027', cta: true }
  ];

  function header() {
    var links = NAV.map(function (n) {
      return '<a href="' + url(n.href) + '" class="' + (n.cta ? 'nav-cta ' : '') +
        (n.id === PAGE ? 'active' : '') + '"' + (n.id === PAGE ? ' aria-current="page"' : '') + '>' +
        n.label + '</a>';
    }).join('');
    return '<header class="topbar"><div class="wrap topbar-in">' +
      '<a class="brand" href="' + url('index.html') + '" aria-label="PARSE home">' +
        '<span class="brand-mark" aria-hidden="true"></span>' + C.project.acronym + '</a>' +
      '<button class="nav-toggle" aria-expanded="false" aria-controls="mainnav" aria-label="Menu">' +
        '<span></span><span></span><span></span></button>' +
      '<nav id="mainnav" class="mainnav">' + links + '</nav>' +
    '</div></header>';
  }

  // projectOnly = true: only the project's funder (sponsors without
  // "meetingOnly: true"), for the home page. Otherwise all sponsors (meeting page).
  function sponsorCards(cls, projectOnly) {
    var items = list(C.sponsors).filter(function (s) { return !projectOnly || !s.meetingOnly; });
    return '<div class="sponsors ' + (cls || '') + '">' + items.map(function (s) {
      var inner = s.logo
        ? '<img src="' + url(s.logo) + '" alt="' + attr(s.name) + '" loading="lazy">'
        : '<span class="sponsor-word">' + s.name + '</span>';
      return '<a class="sponsor" href="' + attr(s.url || '#') + '" target="_blank" rel="noopener">' +
        '<span class="sponsor-logo' + (s.logo ? '' : ' text') + '">' + inner + '</span>' +
        '<span class="sponsor-name">' + s.name + '</span>' +
        (s.note ? '<span class="sponsor-note">' + s.note + '</span>' : '') + '</a>';
    }).join('') + '</div>';
  }

  function footer() {
    var P = C.project;
    return '<footer class="site-foot"><div class="wrap foot-grid">' +
      '<div><div class="foot-brand">' + P.acronym + '</div>' +
        '<p>' + markTitle(P.titleMarked) + ': ' + P.subtitle + '.</p>' +
        '<p>Funded by ' + P.funding + '.</p></div>' +
      '<div><h4>Contact</h4><p>PI: ' + P.pi + '<br>' + P.piRole + '<br>' +
        email(P.contactEmail) + '</p></div>' +
      '<div><h4>Pages</h4><p>' + NAV.map(function (n) {
          return '<a href="' + url(n.href) + '">' + n.label + '</a>'; }).join('<br>') + '</p></div>' +
    '</div><div class="wrap foot-small">Figures adapted from the PARSE proposal; see the references quoted in each panel. ' +
      'Last updated: ' + (C.updated || '') + '.</div></footer>';
  }

  function pageHead(kicker, title, lead) {
    return '<section class="page-head"><div class="wrap">' +
      '<div class="kicker">' + kicker + '</div><h1>' + title + '</h1>' +
      (lead ? '<p class="lead">' + lead + '</p>' : '') + '</div></section>';
  }

  function figure(f, cls) {
    return '<figure class="fig ' + (cls || '') + '">' +
      '<a href="' + url(f.src) + '" target="_blank" rel="noopener" class="fig-img" title="Open full size">' +
      '<img src="' + url(f.src) + '" alt="" loading="lazy"></a>' +
      '<figcaption>' + f.caption + '</figcaption></figure>';
  }

  function wpChips(p) {
    return list(p.wps).slice().sort().map(function (n) {
      return '<span class="chip ' + wpClass(n) + '">WP' + n + '</span>';
    }).join('');
  }

  /* ---------- pages --------------------------------------------------- */
  var pages = {};

  pages.home = function () {
    var P = C.project, M = C.meeting || {};
    var news = list(C.news);
    var h = '';
    h += '<section class="hero"><canvas class="sky" aria-hidden="true"></canvas>' +
      '<div class="wrap hero-in">' +
        '<div class="hero-kicker">' + P.funding + '</div>' +
        '<h1 class="hero-acr">' + P.acronym + '</h1>' +
        '<p class="hero-title">' + markTitle(P.titleMarked) + '</p>' +
        '<p class="hero-sub">' + P.subtitle + '</p>' +
        '<p class="hero-pi">Principal Investigator: <strong>' + P.pi + '</strong> · INAF – OAS Bologna · ' + P.period + '</p>' +
        '<div class="hero-cta">' +
          '<a class="btn btn-primary" href="' + url('meeting/index.html') + '">Team Meeting · ' + (M.dates || '') + '</a>' +
          '<a class="btn btn-ghost" href="' + url('science.html') + '">The science</a>' +
        '</div>' +
      '</div></section>';

    if (news.length) {
      h += '<section class="newsbar"><div class="wrap newsbar-in"><span class="news-label">News</span>' +
        '<div class="news-list">' + news.slice(0, 3).map(function (n) {
          return '<p><span class="news-date">' + n.date + '</span> ' + n.text + '</p>';
        }).join('') + '</div></div></section>';
    }

    h += '<section class="section"><div class="wrap two-col">' +
      '<div><div class="kicker">The project</div><h2>Resolving star formation at its fundamental scales in the early Universe</h2>' +
        paras(C.summary) + '</div>' +
      '<div class="stats">' + list(C.highlights).map(function (s) {
          return '<div class="stat"><div class="stat-v">' + s.value + '</div><div class="stat-l">' + s.label + '</div></div>';
        }).join('') + '</div>' +
    '</div></section>';

    // "Three interconnected work packages" section: hidden from the home page
    // (December 2026). Remove the // at the start of the 7 lines below to show it again.
    // h += '<section class="section alt"><div class="wrap">' +
    //   '<div class="kicker">Organisation</div><h2>Three interconnected work packages</h2>' +
    //   '<div class="wp-cards">' + list(C.workPackages).map(function (w) {
    //     return '<a class="wp-card ' + wpClass(w.id) + '" href="' + url('work-packages.html#wp' + w.id) + '">' +
    //       '<span class="wp-num">' + w.short + '</span><h3>' + w.title + '</h3>' +
    //       '<p>' + w.summary + '</p><span class="wp-lead">Lead: ' + w.lead + '</span></a>';
    //   }).join('') + '</div></div></section>';

    h += '<section class="section"><div class="wrap">' +
      '<a class="meeting-banner" href="' + url('meeting/index.html') + '">' + lakeSVG('banner') +
        '<div class="mb-text"><div class="kicker">' + (M.dates || '') + ' · ' + (M.place || '') + '</div>' +
        '<h2>' + (M.title || '') + '</h2>' +
        '<p>Programme, logistics and social activities for the participants.</p>' +
        '<span class="btn btn-primary">Go to the meeting page</span></div></a>' +
    '</div></section>';

    h += '<section class="section alt"><div class="wrap">' +
      '<div class="kicker">Support</div><h2>Funding</h2>' + sponsorCards('', true) + '</div></section>';
    return h;
  };

  pages.science = function () {
    var h = pageHead('Science', 'Scientific objectives',
      'Gravitational lensing turns the most distant galaxies into laboratories at parsec resolution. PARSE builds on it along three lines.');
    list(C.objectives).forEach(function (o, i) {
      h += '<section class="section objective' + (i % 2 ? ' alt' : '') + '" id="objective' + o.n + '"><div class="wrap">' +
        '<div class="obj-head"><span class="obj-n">' + o.n + '</span><div>' +
          '<div class="kicker">Objective ' + o.n + ' · ' + o.tagline + '</div><h2>' + o.title + '</h2></div></div>' +
        '<div class="obj-body"><div class="prose">' + paras(o.text) +
          list(o.questions).map(function (q) { return '<blockquote class="question">' + q + '</blockquote>'; }).join('') +
        '</div><div class="obj-figs">' + list(o.figures).map(function (f) { return figure(f); }).join('') + '</div></div>' +
        (o.showScaleTool ? scaleTool() : '') +
      '</div></section>';
    });
    h += '<section class="section"><div class="wrap"><div class="kicker">Impact</div>' +
      '<h2>What PARSE will deliver</h2><div class="impact">' + list(C.impact).map(function (x) {
        return '<div class="impact-item"><h3>' + x.title + '</h3><p>' + x.text + '</p></div>';
      }).join('') + '</div></div></section>';
    return h;
  };

  pages.workplan = function () {
    var leads = list(C.workPackages).map(function (w) { return w.lead + ' (' + w.short + ')'; }).join(', ');
    var h = pageHead('Work plan', 'Work packages',
      'Three interconnected work packages over three years (' + C.project.period + '), led by three young INAF researchers: ' + leads + '.');
    list(C.workPackages).forEach(function (w) {
      var lead = personByName(w.lead);
      h += '<section class="section wp-section ' + wpClass(w.id) + '" id="wp' + w.id + '"><div class="wrap">' +
        '<div class="wp-head"><span class="wp-badge">' + w.short + '</span><div><h2>' + w.title + '</h2>' +
        '<p class="wp-leadline">Lead: <strong>' + w.lead + '</strong>' + (lead ? ' · ' + lead.affiliation : '') + '</p></div></div>' +
        '<p class="lead">' + w.summary + '</p>' +
        '<ol class="years">' + list(w.years).map(function (y) {
          return '<li><h3>' + y.label + '</h3><p>' + y.text + '</p></li>';
        }).join('') + '</ol>' +
        '<p class="wp-members"><span>Members:</span> ' + list(C.team).filter(function (p) {
          return list(p.wps).indexOf(w.id) >= 0; }).map(fullName).join(', ') + '</p>' +
      '</div></section>';
    });
    h += '<section class="section alt"><div class="wrap"><div class="kicker">Method</div>' +
      '<h2>An end-to-end framework</h2>' +
      figure({ src: 'assets/img/fig7-methodology.jpg', caption: 'Methodology and tools. WP1 extracts physical and morphological properties from the observations; intrinsic quantities are reconstructed with magnification maps from WP2; forward-modelling pipelines produce mock lensed images for completeness corrections; parametric models and zoom-in simulations are injected into xAO simulators (WP2–WP3).' }, 'wide') +
      '<div class="tools">' + list(C.tools).map(function (t) {
        return '<div class="tool"><h3>' + t.name + '</h3><p>' + t.what + '</p></div>';
      }).join('') + '</div></div></section>';

    h += '<section class="section"><div class="wrap"><div class="kicker">Timeline</div><h2>Three years</h2>' +
      '<div class="timeline">' + list(C.timeline).map(function (t) {
        return '<div class="tl-year"><div class="tl-y">' + t.year + '</div><ul>' +
          list(t.items).map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul></div>';
      }).join('') + '</div>' +
      figure({ src: 'assets/img/fig8-workflow.jpg', caption: 'Workflow of the three-year plan and links among the work packages. PARSE members are also part of the ELT/MORFEO science team (Vanzella, Zanella, Meneghetti, Tortora) and contributed to the phase-A science case of MAVIS.' }, 'wide') +
    '</div></section>';

    h += '<section class="section alt"><div class="wrap"><div class="kicker">Data</div>' +
      '<h2>Key observing programmes</h2>' +
      '<div class="two-col"><div class="progs">' + list(C.programmes).map(function (p) {
        return '<div class="prog"><h3>' + p.name + '</h3><p>' + p.detail + '</p></div>';
      }).join('') + '</div>' +
      figure({ src: 'assets/img/fig6-programs.jpg', caption: 'State of the art in studies of lensed high-redshift galaxies: the observational programmes (top) and the first statistical constraints on high-z star clusters, denser than local ones and with a larger contribution to their host (bottom; Claeyssens+26, Nakane+26).' }) +
      '</div></div></section>';
    return h;
  };

  pages.team = function () {
    var team = list(C.team);
    var h = pageHead('People', 'The PARSE team',
      team.length + ' ' + (C.teamIntro || 'researchers.'));
    // Simple list: name and affiliation only (December 2026).
    // The work-package filters, the "Lead WPx" badges, the activity text and the
    // WP chips are switched off below; remove the // to bring them back.
    h += '<section class="section"><div class="wrap">' +
      // '<div class="filters" role="group" aria-label="Filter by work package">' +
      //   '<button class="filter active" data-wp="all">All</button>' +
      //   list(C.workPackages).map(function (w) {
      //     return '<button class="filter ' + wpClass(w.id) + '" data-wp="' + w.id + '">' + w.short + ' · ' + w.title + '</button>';
      //   }).join('') +
      // '</div>' +
      '<div class="people">' + team.map(function (p) {
        var badges = '';
        if (p.role === 'PI') badges += '<span class="badge pi">Principal Investigator</span>';
        // if (p.lead) badges += '<span class="badge lead ' + wpClass(p.lead) + '">Lead WP' + p.lead + '</span>';
        return '<article class="person" data-wps="' + list(p.wps).join(' ') + '">' +
          '<div class="person-top"><span class="avatar" aria-hidden="true">' + p.name.charAt(0) + p.surname.charAt(0) + '</span>' +
          '<div><h3>' + fullName(p) + '</h3><p class="aff">' + p.affiliation + '</p></div></div>' +
          (badges ? '<div class="badges">' + badges + '</div>' : '') +
          // '<p class="activity">' + (p.activity || '') + '</p>' +
          // '<div class="chips">' + wpChips(p) + '</div>' +
          '</article>';
      }).join('') + '</div></div></section>';
    return h;
  };

  pages.meeting = function () {
    var M = C.meeting || {};
    var tabs = [
      ['overview', 'Overview'], ['programme', 'Programme'], ['venue', 'Venue & travel'],
      ['accommodation', 'Accommodation'], ['social', 'Social'], ['participants', 'Participants'],
      ['downloads', 'Downloads'], ['contacts', 'Contacts']
    ];
    var h = '';
    h += '<section class="mhero">' + lakeSVG('hero') + '<div class="wrap mhero-in">' +
      '<a class="back" href="' + url('index.html') + '">← PARSE project</a>' +
      '<div class="hero-kicker">' + C.project.acronym + ' · ' + C.project.funding + '</div>' +
      '<h1>' + M.title + '</h1>' +
      '<p class="mhero-when">' + M.dates + ' <span>·</span> ' + M.place + '</p>' +
      '<p class="countdown" id="countdown"></p>' +
      '<div class="hero-cta">' + (M.registration && M.registration.url
        ? '<a class="btn btn-primary" href="' + attr(M.registration.url) + '" target="_blank" rel="noopener">Register</a>'
        : '<span class="btn btn-disabled">Registration: to be announced</span>') +
      '<a class="btn btn-ghost" href="#programme">Programme</a></div>' +
    '</div></section>';

    h += '<nav class="tabs" aria-label="Meeting sections"><div class="wrap tabs-in">' +
      tabs.map(function (t) { return '<a href="#' + t[0] + '" data-tab="' + t[0] + '">' + t[1] + '</a>'; }).join('') +
    '</div></nav>';

    // Overview
    h += msection('overview', 'Overview', '<div class="two-col"><div class="prose">' + fixLinks(paras(M.intro)) +
      '<p>The scientific context of the meeting is described on the <a href="' + url('science.html') + '">project pages</a>.</p></div>' +
      '<div class="keydates"><h3>Key dates</h3>' + list(M.keyDates).map(function (k) {
        return '<div class="kd"><span>' + k.label + '</span><strong>' + tba(k.date) + '</strong></div>';
      }).join('') +
      '<h3>Registration</h3><p>' + (M.registration && M.registration.url
        ? '<a href="' + attr(M.registration.url) + '" target="_blank" rel="noopener">Registration form</a>'
        : fixLinks((M.registration && M.registration.text) || '') ) + '</p></div></div>');

    // Programme
    h += msection('programme', 'Programme', '<div class="days">' + list(M.programme).map(function (d) {
      var items = list(d.items);
      return '<div class="day"><h3>' + d.day + '</h3>' + (items.length
        ? '<ul class="slots">' + items.map(function (it) {
            var title = it.link ? '<a href="' + attr(url(it.link)) + '" target="_blank" rel="noopener">' + it.title + '</a>' : it.title;
            return '<li><span class="slot-t">' + (it.time || '') + '</span><span class="slot-x">' + title +
              (it.speaker ? ' <em>(' + it.speaker + ')</em>' : '') + '</span></li>';
          }).join('') + '</ul>'
        : '<p class="muted">' + tba(null, 'Sessions to be announced') + '</p>') + '</div>';
    }).join('') + '</div>');

    // Venue & travel
    var V = M.venue || {};
    h += msection('venue', 'Venue & travel',
      '<div class="two-col"><div><div class="venue-card"><h3>Venue</h3>' +
        (V.name ? '<p class="venue-name">' + (V.url ? '<a href="' + attr(V.url) + '" target="_blank" rel="noopener">' + V.name + '</a>' : V.name) + '</p>' : '<p class="venue-name">' + tba(null) + '</p>') +
        (V.address ? '<p>' + V.address + '</p>' : '') +
        (V.text && !V.name ? '<p class="muted">' + V.text + '</p>' : '') + '</div>' +
        '<div class="travel">' + list(M.travel).map(function (t) {
          return '<div class="travel-item"><h3>' + t.title + '</h3><p>' + fixLinks(t.text) + '</p></div>';
        }).join('') + '</div></div>' +
      '<div class="map"><iframe title="Map of Riva del Garda" loading="lazy" ' +
        'src="https://www.openstreetmap.org/export/embed.html?bbox=10.80%2C45.865%2C10.88%2C45.905&amp;layer=mapnik&amp;marker=45.88522%2C10.84013"></iframe>' +
        '<a class="map-link" href="https://www.openstreetmap.org/?mlat=45.88522&amp;mlon=10.84013#map=17/45.88522/10.84013" target="_blank" rel="noopener">Open a larger map</a></div></div>');

    // Accommodation
    var A = M.accommodation || {};
    h += msection('accommodation', 'Accommodation', list(A.hotels).length
      ? '<div class="cards">' + list(A.hotels).map(function (x) {
          return '<div class="card"><h3>' + (x.url ? '<a href="' + attr(x.url) + '" target="_blank" rel="noopener">' + x.name + '</a>' : x.name) + '</h3>' +
            (x.note ? '<p>' + x.note + '</p>' : '') + '</div>';
        }).join('') + '</div>' + (A.text ? '<p class="muted">' + fixLinks(A.text) + '</p>' : '')
      : '<p class="muted">' + tba(null) + ' · ' + fixLinks(A.text || '') + '</p>');

    // Social
    h += msection('social', 'Social activities', '<div class="cards">' + list(M.social).map(function (s) {
      return '<div class="card social"><div class="card-top"><h3>' + s.title + '</h3>' +
        '<span class="status ' + (s.status === 'confirmed' ? 'ok' : '') + '">' + (s.status === 'confirmed' ? 'Confirmed' : 'To be announced') + '</span></div>' +
        '<p class="meta"><span>When</span> ' + tba(s.when, '—') + '</p>' +
        '<p class="meta"><span>Where</span> ' + tba(s.where, '—') + '</p>' +
        '<p>' + fixLinks(s.text || '') + '</p></div>';
    }).join('') + '</div>');

    // Participants
    // PARSE members attending: the "participants" list in content.js (names as
    // in "team"; the affiliation comes from there). Without that list, the
    // whole team is shown. External collaborators come from "guests".
    var members = Array.isArray(M.participants)
      ? M.participants.map(function (n) {
          var p = personByName(n);
          return { name: n, affiliation: p ? p.affiliation : '' };
        })
      : list(C.team).map(function (p) { return { name: fullName(p), affiliation: p.affiliation }; });
    var guests = list(M.guests);
    function plist(a, cls) {
      return '<ul class="plist">' + a.map(function (g) {
        return '<li' + (cls ? ' class="' + cls + '"' : '') + '><strong>' + g.name + '</strong><span>' + (g.affiliation || '') + '</span></li>';
      }).join('') + '</ul>';
    }
    function n(k, one, many) { return k + ' ' + (k === 1 ? one : many); }
    var total = members.length + guests.length;
    h += msection('participants', 'Participants',
      (total === 0
        ? '<p class="muted">The list of participants will be published here.</p>'
        : '<p class="muted">' + n(total, 'participant', 'participants') + ': ' +
            n(members.length, 'PARSE member', 'PARSE members') +
            (guests.length ? ' and ' + n(guests.length, 'external collaborator', 'external collaborators') : '') + '.</p>' +
          plist(members) +
          (guests.length ? '<h3 class="sp-title">External collaborators</h3>' + plist(guests, 'guest') : '')));

    // Downloads
    var D = list(M.downloads);
    h += msection('downloads', 'Downloads', D.length
      ? '<ul class="dl">' + D.map(function (d) {
          return '<li><a href="' + attr(url(d.url)) + '" target="_blank" rel="noopener">' + d.title + '</a></li>';
        }).join('') + '</ul>'
      : '<p class="muted">Slides and material will be shared here.</p>');

    // Contacts + sponsors
    h += msection('contacts', 'Contacts', '<div class="cards">' + list(M.contacts).map(function (c) {
      return '<div class="card"><p class="meta"><span>' + c.role + '</span></p><h3>' + c.name + '</h3>' +
        (c.email ? '<p>' + email(c.email) + '</p>' : '') + '</div>';
    }).join('') + '</div><h3 class="sp-title">Sponsors</h3><p class="muted">The meeting is made possible by the support of:</p>' + sponsorCards());
    return h;
  };

  function msection(id, title, inner) {
    return '<section class="section msec" id="' + id + '"><div class="wrap"><h2>' + title + '</h2>' + inner + '</div></section>';
  }

  /* ---------- "what can we resolve?" calculator ----------------------- */
  // Flat LambdaCDM, H0 = 70 km/s/Mpc, Om = 0.3 (radiation neglected).
  var COSMO = { H0: 70, Om: 0.3 };
  function E(z) { return Math.sqrt(COSMO.Om * Math.pow(1 + z, 3) + (1 - COSMO.Om)); }
  function comovingMpc(z) {
    var n = 600, hstep = z / n, s = 1 / E(0) + 1 / E(z);
    for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) / E(i * hstep);
    return (299792.458 / COSMO.H0) * s * hstep / 3;
  }
  function angDiamPc(z) { return comovingMpc(z) / (1 + z) * 1e6; }
  function ageMyr(z) { // analytic age for flat LambdaCDM
    var OL = 1 - COSMO.Om, tH = 977.792 / COSMO.H0 * 1000; // Hubble time in Myr
    return (2 / (3 * Math.sqrt(OL))) * tH * Math.asinh(Math.sqrt(OL / COSMO.Om) * Math.pow(1 + z, -1.5));
  }
  function fmtPc(x) {
    if (x >= 1000) return (x / 1000).toFixed(x >= 10000 ? 0 : 1) + ' kpc';
    if (x >= 100) return Math.round(x) + ' pc';
    if (x >= 10) return x.toFixed(0) + ' pc';
    if (x >= 1) return x.toFixed(1) + ' pc';
    return x.toFixed(2) + ' pc';
  }
  var PSFS = [
    { id: 'hst',  label: 'HST/WFC3 · 160 mas', mas: 160 },
    { id: 'jwst', label: 'JWST/NIRCam · 60 mas', mas: 60 },
    { id: 'vlt',  label: 'VLT/MAVIS · 25 mas', mas: 25 },
    { id: 'elt',  label: 'ELT/MORFEO–MICADO · 10 mas', mas: 10 }
  ];
  function scaleTool() {
    return '<div class="scaletool" id="scaletool"><div class="st-head"><div class="kicker">Try it</div>' +
      '<h3>What can we resolve?</h3><p class="muted">The physical size of one resolution element (PSF FWHM) at a given redshift, stretched by a lensing magnification &mu; along one direction.</p></div>' +
      '<div class="st-grid"><div class="st-controls">' +
        '<label>Telescope / instrument<select id="st-psf">' + PSFS.map(function (p, i) {
          return '<option value="' + p.mas + '"' + (i === 3 ? ' selected' : '') + '>' + p.label + '</option>'; }).join('') + '</select></label>' +
        '<label>Redshift <output id="st-zv"></output><input id="st-z" type="range" min="0.2" max="15" step="0.05" value="9.6"></label>' +
        '<label>Lensing stretch &mu; <output id="st-mv"></output><input id="st-m" type="range" min="0" max="2" step="0.01" value="0.6"></label>' +
      '</div><div class="st-out">' +
        '<div class="st-big" id="st-res">—</div><div class="st-cap" id="st-cap"></div>' +
        '<div class="st-bar"><div class="st-fill" id="st-fill"></div><span class="st-mark" style="left:' + barPos(30) + '%">30 pc</span><span class="st-mark" style="left:' + barPos(1) + '%">1 pc</span><span class="st-mark" style="left:' + barPos(1000) + '%">1 kpc</span></div>' +
        '<p class="st-age" id="st-age"></p>' +
      '</div></div>' +
      '<p class="st-note">Flat &Lambda;CDM, H<sub>0</sub> = 70 km s<sup>−1</sup> Mpc<sup>−1</sup>, &Omega;<sub>m</sub> = 0.3. Below &sim;30 pc we enter the regime of individual star clusters.</p></div>';
  }
  function barPos(pc) { // log scale from 0.1 pc to 10 kpc
    var v = (Math.log10(Math.max(pc, 0.1)) + 1) / 5;
    return Math.max(0, Math.min(1, v)) * 100;
  }
  function initScaleTool() {
    var root = document.getElementById('scaletool');
    if (!root) return;
    var psf = root.querySelector('#st-psf'), z = root.querySelector('#st-z'), m = root.querySelector('#st-m');
    function upd() {
      var zz = parseFloat(z.value), mu = Math.pow(10, parseFloat(m.value)), mas = parseFloat(psf.value);
      var size = mas / 1000 / 206264.806 * angDiamPc(zz) / mu;
      root.querySelector('#st-zv').textContent = 'z = ' + zz.toFixed(2);
      root.querySelector('#st-mv').textContent = '× ' + (mu < 10 ? mu.toFixed(1) : Math.round(mu));
      root.querySelector('#st-res').textContent = fmtPc(size);
      var label = size < 30 ? 'star-cluster scale' : (size < 1000 ? 'clump scale' : 'galaxy scale');
      root.querySelector('#st-cap').textContent = 'per resolution element · ' + label;
      root.querySelector('#st-res').className = 'st-big ' + (size < 30 ? 'good' : '');
      root.querySelector('#st-fill').style.width = barPos(size) + '%';
      var age = ageMyr(zz);
      root.querySelector('#st-age').textContent = 'At z = ' + zz.toFixed(2) + ' the Universe was ' +
        (age < 1000 ? Math.round(age) + ' million' : (age / 1000).toFixed(1) + ' billion') + ' years old.';
    }
    [psf, z, m].forEach(function (el) { el.addEventListener('input', upd); });
    upd();
  }

  /* ---------- artwork ------------------------------------------------- */
  // Seeded random numbers: the sky looks the same at every visit.
  function rng(seed) {
    return function () { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
  }

  // Lake Garda at night, mountains and town lights (inline SVG).
  function lakeSVG(kind) {
    var r = rng(kind === 'hero' ? 7 : 11), stars = '';
    for (var i = 0; i < 110; i++) {
      var x = r() * 1600, y = r() * 330, s = r() * 1.3 + 0.3;
      stars += '<circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="' + s.toFixed(2) + '" opacity="' + (0.35 + r() * 0.6).toFixed(2) + '"/>';
    }
    var lights = '';
    for (var j = 0; j < 46; j++) {
      var lx = 560 + r() * 520, ly = 452 + r() * 10;
      lights += '<circle cx="' + lx.toFixed(0) + '" cy="' + ly.toFixed(0) + '" r="' + (1 + r() * 1.4).toFixed(1) + '"/>';
      lights += '<rect x="' + (lx - 0.8).toFixed(1) + '" y="' + (ly + 14).toFixed(0) + '" width="1.6" height="' + (8 + r() * 30).toFixed(0) + '" opacity="0.35"/>';
    }
    return '<svg class="lake ' + kind + '" viewBox="0 0 1600 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<defs><linearGradient id="sky-' + kind + '" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#050913"/><stop offset="0.6" stop-color="#0d1a33"/><stop offset="1" stop-color="#1b2c4f"/></linearGradient>' +
        '<linearGradient id="water-' + kind + '" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#14233f"/><stop offset="1" stop-color="#060b16"/></linearGradient>' +
        '<radialGradient id="moon-' + kind + '"><stop offset="0" stop-color="#fff6dc"/><stop offset="0.25" stop-color="#ffe7a8" stop-opacity="0.5"/><stop offset="1" stop-color="#ffe7a8" stop-opacity="0"/></radialGradient></defs>' +
      '<rect width="1600" height="600" fill="url(#sky-' + kind + ')"/>' +
      '<g fill="#ffffff">' + stars + '</g>' +
      '<circle cx="1290" cy="120" r="70" fill="url(#moon-' + kind + ')"/><circle cx="1290" cy="120" r="16" fill="#fff4d6"/>' +
      '<path d="M0 300 L120 250 L210 285 L330 190 L430 260 L520 230 L600 300 L640 300 L700 250 L760 280 L820 330 L0 360 Z" fill="#101c33"/>' +
      '<path d="M900 360 L980 260 L1060 300 L1150 170 L1230 240 L1310 210 L1420 290 L1500 250 L1600 290 L1600 400 L900 400 Z" fill="#0e1a30"/>' +
      '<path d="M0 340 L90 310 L180 330 L260 280 L360 340 L470 320 L560 390 L640 420 L700 455 L0 470 Z" fill="#0a1426"/>' +
      '<path d="M1600 330 L1520 300 L1440 340 L1360 300 L1250 360 L1160 380 L1100 430 L1060 455 L1600 470 Z" fill="#09121f"/>' +
      '<path d="M520 456 Q800 446 1120 456 L1120 462 L520 462 Z" fill="#0b1525"/>' +
      '<rect y="462" width="1600" height="138" fill="url(#water-' + kind + ')"/>' +
      '<g fill="#ffcf7a">' + lights + '</g>' +
      '<g stroke="#ffe7a8" stroke-opacity="0.28" stroke-width="2">' +
        '<line x1="1250" y1="490" x2="1330" y2="490"/><line x1="1262" y1="510" x2="1318" y2="510"/><line x1="1274" y1="532" x2="1306" y2="532"/><line x1="1282" y1="556" x2="1298" y2="556"/></g>' +
    '</svg>';
  }

  // Home hero: a galaxy cluster bending the light of background galaxies
  // into arcs, with bright knots (star clusters) along them.
  function drawSky(canvas) {
    var ctx = canvas.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = canvas.clientWidth, hgt = canvas.clientHeight;
    if (!w || !hgt) return;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(hgt * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var r = rng(42);
    var mobile = w < 760;
    var cx = mobile ? w * 0.62 : w * 0.72, cy = mobile ? hgt * 0.30 : hgt * 0.48;
    var R = Math.min(w, hgt) * (mobile ? 0.36 : 0.30);

    var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, hgt));
    g.addColorStop(0, '#16213d'); g.addColorStop(0.45, '#0a1124'); g.addColorStop(1, '#04070f');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, hgt);

    // background stars and tiny galaxies
    var n = Math.round(w * hgt / 1500);
    for (var i = 0; i < n; i++) {
      var x = r() * w, y = r() * hgt, s = Math.pow(r(), 3) * 1.6 + 0.25;
      ctx.globalAlpha = 0.25 + r() * 0.7;
      ctx.fillStyle = r() < 0.15 ? '#ffd9a0' : (r() < 0.3 ? '#b9d4ff' : '#ffffff');
      ctx.beginPath(); ctx.arc(x, y, s, 0, 6.2832); ctx.fill();
    }
    ctx.globalAlpha = 1;

    function blob(x, y, rx, ry, rot, col, a) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(1, ry / rx);
      var gg = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
      gg.addColorStop(0, 'rgba(' + col + ',' + a + ')'); gg.addColorStop(0.35, 'rgba(' + col + ',' + (a * 0.45) + ')');
      gg.addColorStop(1, 'rgba(' + col + ',0)');
      ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(0, 0, rx, 0, 6.2832); ctx.fill(); ctx.restore();
    }
    // intracluster light and cluster members
    blob(cx, cy, R * 1.25, R * 0.9, 0.5, '255,196,120', 0.10);
    blob(cx, cy, R * 0.22, R * 0.16, 0.5, '255,214,150', 0.95);
    for (var k = 0; k < 34; k++) {
      var ang = r() * 6.2832, d = Math.pow(r(), 1.6) * R * 1.15;
      var sz = (2 + r() * 7) * (1.2 - d / (R * 1.3));
      blob(cx + Math.cos(ang) * d * 1.2, cy + Math.sin(ang) * d * 0.85, Math.max(sz, 1.5) * 2.2, Math.max(sz, 1.5) * 1.5, r() * 3, '255,' + (190 + Math.round(r() * 40)) + ',' + (110 + Math.round(r() * 50)), 0.85);
    }

    // lensed arcs (tangential, around the critical curve)
    var arcs = [
      { a0: -2.55, a1: -1.95, rr: 1.00, wdt: 2.6, knots: 5, col: [150, 205, 255] },
      { a0: 0.35,  a1: 0.95,  rr: 1.07, wdt: 2.0, knots: 3, col: [190, 170, 255] },
      { a0: 1.85,  a1: 2.25,  rr: 0.93, wdt: 1.6, knots: 2, col: [140, 225, 255] },
      { a0: -0.95, a1: -0.62, rr: 1.20, wdt: 1.4, knots: 2, col: [255, 170, 190] },
      { a0: 2.75,  a1: 3.05,  rr: 1.28, wdt: 1.1, knots: 1, col: [170, 210, 255] }
    ];
    arcs.forEach(function (a) {
      var rad = R * a.rr, ex = 1.2, ey = 0.85;
      var c = a.col.join(',');
      ctx.save();
      ctx.lineCap = 'round';
      for (var pass = 0; pass < 3; pass++) {
        ctx.strokeStyle = 'rgba(' + c + ',' + [0.10, 0.25, 0.9][pass] + ')';
        ctx.lineWidth = a.wdt * [7, 3, 1][pass];
        ctx.beginPath();
        for (var t = 0; t <= 40; t++) {
          var th = a.a0 + (a.a1 - a.a0) * t / 40;
          var taper = Math.sin(Math.PI * t / 40);
          var px = cx + Math.cos(th) * rad * ex, py = cy + Math.sin(th) * rad * ey;
          if (t === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          if (pass === 2 && t % 10 === 0) ctx.lineWidth = a.wdt * (0.6 + taper);
        }
        ctx.stroke();
      }
      // bright knots: the star clusters PARSE is after
      for (var q = 0; q < a.knots; q++) {
        var th2 = a.a0 + (a.a1 - a.a0) * (0.2 + 0.6 * (a.knots === 1 ? 0.5 : q / (a.knots - 1)));
        var kx = cx + Math.cos(th2) * rad * ex, ky = cy + Math.sin(th2) * rad * ey;
        blob(kx, ky, 7, 7, 0, '255,255,255', 0.95);
        blob(kx, ky, 16, 16, 0, c, 0.35);
      }
      ctx.restore();
    });
  }
  function initSky() {
    var c = document.querySelector('canvas.sky');
    if (!c) return;
    var t;
    drawSky(c);
    window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(function () { drawSky(c); }, 150); });
  }

  /* ---------- behaviours --------------------------------------------- */
  function initNav() {
    var b = document.querySelector('.nav-toggle'), n = document.getElementById('mainnav');
    if (!b || !n) return;
    b.addEventListener('click', function () {
      var open = body.classList.toggle('nav-open');
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    n.addEventListener('click', function (e) { if (e.target.tagName === 'A') body.classList.remove('nav-open'); });
  }

  function initFilters() {
    var btns = document.querySelectorAll('.filter');
    if (!btns.length) return;
    Array.prototype.forEach.call(btns, function (b) {
      b.addEventListener('click', function () {
        var wp = b.getAttribute('data-wp');
        Array.prototype.forEach.call(btns, function (x) { x.classList.toggle('active', x === b); });
        Array.prototype.forEach.call(document.querySelectorAll('.person'), function (p) {
          var show = wp === 'all' || (' ' + p.getAttribute('data-wps') + ' ').indexOf(' ' + wp + ' ') >= 0;
          p.classList.toggle('hidden', !show);
        });
      });
    });
  }

  function initMeeting() {
    var cd = document.getElementById('countdown');
    var M = C.meeting || {};
    if (cd && M.startDate) {
      var start = new Date(M.startDate + 'T00:00:00'), end = new Date((M.endDate || M.startDate) + 'T23:59:59');
      var now = new Date(), today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      var days = Math.round((start - today) / 86400000);
      cd.textContent = now > end ? 'The meeting has taken place.' :
        (now >= start ? 'The meeting is under way.' : (days === 1 ? 'Tomorrow.' : 'In ' + days + ' days.'));
    }
    var tabs = document.querySelectorAll('.tabs a');
    if (!tabs.length) return;
    var secs = Array.prototype.slice.call(document.querySelectorAll('.msec'));
    var current = null, lock = 0, ticking = false;
    function setActive(id) {
      if (id === current) return;
      current = id;
      Array.prototype.forEach.call(tabs, function (a) {
        var on = a.getAttribute('data-tab') === id;
        a.classList.toggle('active', on);
        if (on) {
          var bar = a.parentNode;
          if (bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: a.offsetLeft - 16, behavior: RM ? 'auto' : 'smooth' });
        }
      });
    }
    function spy() {
      ticking = false;
      if (Date.now() < lock) return;
      var limit = 150, id = null;
      secs.forEach(function (s) { if (s.getBoundingClientRect().top <= limit) id = s.id; });
      // at the very bottom of the page the last section wins
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) id = secs[secs.length - 1].id;
      setActive(id);
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(spy); } }, { passive: true });
    Array.prototype.forEach.call(tabs, function (a) {
      a.addEventListener('click', function () { setActive(a.getAttribute('data-tab')); lock = Date.now() + 900; });
    });
    spy();
  }

  /* ---------- render -------------------------------------------------- */
  try {
    var main = (pages[PAGE] || pages.home)();
    app.innerHTML = header() + '<main id="main">' + main + '</main>' + footer();
    initNav(); initSky(); initFilters(); initScaleTool(); initMeeting();
    if (location.hash) {
      var target = document.getElementById(location.hash.slice(1));
      if (target) target.scrollIntoView();
    }
  } catch (err) {
    app.innerHTML = '<div class="broken"><h1>Something in content.js is not as expected</h1>' +
      '<p>' + attr(err.message) + '</p><p>Check the last change: a field may be missing or misspelled.</p></div>';
    if (window.console) console.error(err);
  }
})();
