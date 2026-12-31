/* =====================================================================
   PARSE website — ALL THE CONTENT LIVES IN THIS FILE
   ---------------------------------------------------------------------
   To update the site you only need to edit this file and reload the
   page. Nothing else has to be touched (app.js and style.css are the
   engine and the look).

   Simple rules:
   - Every text goes between double quotes "like this".
   - Items in a list are separated by a comma. A missing comma, or a
     missing quote, is the most common mistake: if the site shows a red
     box saying "content.js has an error", look at your last change.
   - Texts may contain simple HTML: <em>, <strong>, <a href="...">,
     <sub>, <sup>, <br>. Example: "z &sim; 10", "M<sub>UV</sub>".
   - A field written as  null  means "not decided yet": the site shows
     "To be announced" in its place.
   - Change "updated" (just below) whenever you edit: it is shown in
     the footer of every page.
   ===================================================================== */

window.PARSE = {

  updated: "1 December 2026",

  /* ---------------------------------------------------------------
     PROJECT IDENTITY
     --------------------------------------------------------------- */
  project: {
    acronym: "PARSE",
    // The letters in [ ] are highlighted in the big title, as in the proposal
    titleMarked: "[PAR]sec-scale [S]tar formation in the [E]arly Universe",
    subtitle: "from VLT/JWST to the ELT",
    pi: "Eros Vanzella",
    piRole: "First Researcher, INAF – Astrophysics and Space Science Observatory of Bologna (OAS)",
    funding: "INAF Astrofisica di Frontiera 2025 — Excellence Track",
    period: "2027–2029",
    contactEmail: "eros.vanzella @ inaf.it"
  },

  /* ---------------------------------------------------------------
     NEWS — newest first. Add a line at the top for every update.
     --------------------------------------------------------------- */
  news: [
    { date: "December 2026",
      text: "Save the date: the first PARSE Team Meeting will take place in Riva del Garda, 21–24 June 2027. <a href=\"meeting/index.html\">Meeting page</a>." }
  ],

  /* ---------------------------------------------------------------
     HOME PAGE
     --------------------------------------------------------------- */
  summary: [
    "PARSE aims to consolidate INAF’s leadership in spatially resolved studies of high-redshift galaxies and in the quest for the first generations of stars. Gravitational lensing lets us reach physical scales of a few tens of parsecs, or even smaller, probing star-forming clumps and individual star clusters at cosmological distances, back to epochs preceding reionization.",
    "Extreme adaptive optics (xAO) on VLT/MAVIS and ELT/MORFEO, in which INAF is strongly involved, will deliver 10–20 mas images: less than 100 pc at any redshift, even without lensing. PARSE goes one step further. It aims to resolve star-forming clumps down to star-cluster scales (&lt;30 pc) in lensed galaxies, and to build the expertise, tools and coordination the Italian community needs to exploit diffraction-limited imaging and spectroscopy in the 2030s, starting from today’s JWST experience."
  ],

  highlights: [
    { value: "&lt;30 pc", label: "star-cluster scales resolved in lensed galaxies" },
    { value: "&gt;10,000", label: "lensed clumps at 1 &lt; z &lt; 15+, hundreds of them at &lt;30 pc" },
    { value: "3", label: "Large Programmes with PARSE as Co-I: JWST VENUS, VLT/X-Shooter, JWST/NIRSpec on Abell 2744" },
    { value: "≳30", label: "PARSE-led refereed papers expected, plus ≳100 co-authored" }
  ],

  /* ---------------------------------------------------------------
     SCIENCE PAGE — the three objectives
     --------------------------------------------------------------- */
  objectives: [
    {
      n: 1,
      title: "Star clusters and pristine star formation in the early Universe",
      tagline: "A new golden epoch",
      text: [
        "High-redshift galaxies in blank fields likely host substantial, yet unresolved, populations of star clusters. Already before JWST, our team pioneered small-scale star formation studies, delivering detailed analyses of clumps and young star clusters up to z &sim; 6 in gravitationally lensed fields. JWST, with diffraction-limited near-infrared imaging and spectroscopy, now gives direct access to the rest-frame UV and optical light of the most distant known lensed systems.",
        "When lensing and angular resolution are enough to resolve star-cluster scales (&lt;30 pc), strong links with the host galaxy emerge: clusters can be major drivers of galaxy growth, feedback and ionizing-photon production, possible globular-cluster precursors, and potential sites of intermediate-mass black-hole formation. This opens a unique path to measure the star-cluster mass function and the cluster formation efficiency beyond the local Universe.",
        "The same strategy reaches unprecedentedly faint, low-mass systems, and is therefore tied to the search for pristine star formation at the extreme low-mass end of the mass–metallicity relation, where Population III–like systems may hide."
      ],
      questions: [
        "The Cosmic Gems galaxy at z &sim; 10 has no clear local analogue. Does this imply a distinct high-z star-formation mode, in which massive clusters dominate the ionizing-photon budget and drive reionization?",
        "By pushing to M<sub>UV</sub> &asymp; −10 and to the smallest spatial scales, can we isolate genuinely pristine star-forming complexes within the first Gyr of cosmic time?"
      ],
      figures: [
        { src: "assets/img/fig3-cosmic-gems.jpg",
          caption: "The Cosmic Gems arc, spectroscopically confirmed at z = 9.625: five dense, pc-scale, &sim;10<sup>6</sup> M<sub>&#8857;</sub> star clusters within a &sim;70 pc region, lensed by the galaxy cluster SPT-CL J0615−5746 (Messa+26). On the right, the weakly magnified counter-image (&mu; &asymp; 1.8) at the same cutout size." },
        { src: "assets/img/fig4-metal-poor.jpg",
          caption: "The most metal-poor and lowest-mass objects currently known (green area) are strongly magnified, and were discovered by VLT/MUSE via Ly&alpha; emission and colour selection. PARSE will search for similar pristine complexes over dozens of galaxy clusters observed with JWST and VLT." }
      ]
    },
    {
      n: 2,
      title: "The key role of gravitational lensing",
      tagline: "The backbone of the project",
      text: [
        "State-of-the-art strong-lensing models convert highly magnified images into robust intrinsic luminosities, sizes, morphologies and physical scales. In PARSE they provide magnification, shear and distortion maps, source-plane reconstructions, and the propagation of uncertainties needed to build homogeneous catalogues of clumps and star clusters, while quantifying differential amplification and completeness.",
        "The same models probe the inner mass distribution of galaxy clusters: slope, shape and concentration of the total and dark-matter profiles, and the abundance and radial distribution of substructures. A key recent result of our group is that galaxy–galaxy strong-lensing events in cluster cores are far more frequent than predicted by Cold Dark Matter simulations (Meneghetti+22,23). Either cluster galaxies are more compact than current galaxy-formation models predict, or dark matter is not cold: PARSE will test Self-Interacting Dark Matter against CDM with robust lens models and hydrodynamical simulations such as AIDA-TNG."
      ],
      questions: [],
      figures: [
        { src: "assets/img/fig1-cosmic-history.jpg",
          caption: "Cosmic history and the rapid growth of star-cluster detections from cosmic noon to the reionization epoch, all based on strong gravitational lensing. On the right, two local starburst galaxies with star clusters (ESO 338 and ESO 185) [Figure adapted from Adamo et al. 2025, NatAs...9.1134A]" }
      ]
    },
    {
      n: 3,
      title: "Extreme adaptive optics",
      tagline: "Even finer details, preparing for new discoveries",
      text: [
        "The ELT will deliver diffraction-limited images of &sim;8–12 mas in the near infrared, resolving &lt;100 pc at any accessible redshift without lensing, &lt;30 pc with moderate magnification (&mu; &sim; 4–6), a few parsecs in the strong regime (&mu; ≳ 10–30), and, for the first time, sub-parsec scales at &mu; ≳ 30–50. INAF is a major contributor to these facilities, notably VLT/MAVIS and the ELT/MORFEO module feeding MICADO and HARMONI.",
        "PARSE will build highly realistic mock imaging and spectroscopy at the star-cluster scale that xAO will probe, starting from real lensed systems observed with JWST and from cosmological zoom-in simulations. These mocks will quantify detection limits, the impact of PSF reconstruction and asterism choice, and will identify the best targets for xAO follow-up. A public gallery of simulated observations and a library of representative PSFs will be released to the INAF community, to prepare for ELT guaranteed and open time (about 80 GTO nights with MORFEO) and for VLT/MAVIS."
      ],
      questions: [],
      showScaleTool: true,
      figures: [
        { src: "assets/img/fig2-physical-scales.jpg",
          caption: "Physical scales probed by different PSF sizes (FWHM, in milliarcseconds) as a function of redshift. Right axis: the same with a modest lensing stretch &mu; = 4. Already with &mu; = 4 the ELT probes less than 30 pc at any accessible redshift." }
      ]
    }
  ],

  impact: [
    { title: "Parsec-scale and pristine star formation",
      text: "The first robust, completeness-corrected measurements of the star-cluster mass function and cluster formation efficiency in the first Gyrs, linked to host-galaxy properties, and a test of whether star formation is universal across cosmic time." },
    { title: "Ready for the xAO quantum leap",
      text: "xAO-ready strategies, realistic mocks and the most compelling targets, so that INAF can lead the diffraction-limited ELT/VLT era, where pc and sub-pc science at high redshift becomes routine." },
    { title: "Dark matter",
      text: "Precision lens models constraining the inner mass distribution and substructure of galaxy clusters, for controlled tests of CDM versus SIDM." },
    { title: "A methodological advance",
      text: "The first end-to-end, lensing-aware completeness and selection-function framework, turning magnification, shear, differential amplification and source-plane uncertainties into controlled systematics." }
  ],

  /* ---------------------------------------------------------------
     WORK PACKAGES PAGE
     "lead" must match the "name" and "surname" of a person in team.
     --------------------------------------------------------------- */
  workPackages: [
    {
      id: 1, short: "WP1", title: "High-redshift studies", lead: "Matteo Messa",
      summary: "From data to high-z science: identifying gravitationally bound star clusters and extremely metal-poor systems in thousands of lensed sources.",
      years: [
        { label: "Year 1 · Setup & systematics",
          text: "Homogenise the full multi-programme dataset (imaging and spectroscopy) into consistent catalogues for thousands of lensed high-z sources, prioritising the most magnified systems and extremely metal-poor candidates, in synergy with large public programmes such as VENUS and with archival data such as GLIMPSE. Deliver the first rigorous, lensing-aware completeness and selection-function analysis." },
        { label: "Year 2 · Population statistics",
          text: "Completeness-corrected cluster demographics: cluster mass function, cluster formation efficiency, ionizing output and their dependence on host-galaxy and clump properties, with the first robust comparisons across redshift bins." },
        { label: "Year 3 · Expansion & xAO readiness",
          text: "Consolidate and extend the results with new JWST and ground-based data, lead further JWST and ESO proposals, and translate the measured distributions into xAO-ready predictions at 10–20 mas resolution: a first test of whether star formation on tens-of-parsec scales differs from z &sim; 0 to z ≳ 14." }
      ]
    },
    {
      id: 2, short: "WP2", title: "Lens models", lead: "Pietro Bergamini",
      summary: "The lensing backbone of PARSE: mass models, magnification and deflection maps, source-plane reconstructions with calibrated uncertainties.",
      years: [
        { label: "Year 1",
          text: "Assemble the full set of constraints on the most promising clusters and on newly discovered Euclid lenses (multiple images, redshifts, cluster members, ancillary spectroscopy) and deliver first-generation models and magnification maps for immediate high-z exploitation and follow-up selection." },
        { label: "Year 2",
          text: "Extend the analysis to a larger sample, refine source reconstructions through forward modelling, and compare the reconstructed clusters with hydrodynamical simulations with different galaxy-formation prescriptions and alternative dark-matter models." },
        { label: "Year 3",
          text: "Consolidate the final lens-model library for science and xAO simulations, deliver uncertainty-calibrated source-plane products to WP1, and identify the best targets for JWST, ELT/MORFEO and VLT/MAVIS follow-up." }
      ]
    },
    {
      id: 3, short: "WP3", title: "Adaptive Optics (ELT, VLT), Simulations", lead: "Anita Zanella",
      summary: "Interpreting the observations with sub-pc cosmological zoom-in simulations, and producing realistic lensed mock observations for MORFEO–MICADO, HARMONI and VLT/MAVIS.",
      years: [
        { label: "Year 2",
          text: "Extract observables (stellar mass, SFR, size, age) from the SIEGE zoom-in simulations and compare them with the star clusters measured in WP1. Lens SIEGE galaxies with WP2 models and create mock MICADO, HARMONI and MAVIS observations with realistic PSFs." },
        { label: "Year 3",
          text: "Compare simulation-based mocks with analytical ones built on promising JWST targets, reconstructed in the source plane and populated with synthetic clusters. Quantify cluster detectability with future facilities, identify the best JWST targets for xAO follow-up, and release a public gallery of mock datasets for the INAF community." }
      ]
    }
  ],

  // Timeline, from the work plan (Fig. 8 of the proposal)
  timeline: [
    { year: "2027", items: ["Completeness studies and lens models", "Data organisation, VENUS DR1", "Large Programmes and GO programmes with JWST and VLT", "New proposals (JWST, VLT, HST, ALMA)"] },
    { year: "2028", items: ["Completeness studies and xAO simulations", "VENUS DR2, lens-model production", "New proposals based on the first results"] },
    { year: "2029", items: ["xAO simulations based on WP1 + WP2 inputs", "VENUS DR3, master spectroscopic catalogue", "Forward modelling and lens models; xAO-oriented proposals"] }
  ],

  tools: [
    { name: "Gravity.jl", what: "Fast Bayesian, multi-plane parametric lens modelling with rigorous uncertainty quantification (Lombardi+24)." },
    { name: "GravityFM", what: "Image-plane forward modelling of positions, shapes and fluxes; completeness corrections (Bergamini et al., in prep.)." },
    { name: "ClumPyLen", what: "Analytic simulation of clumps and star clusters injected into lensed galaxies (Mini+25)." },
    { name: "SIEGE", what: "Cosmological zoom-in simulations reaching sub-parsec resolution (Calura+25, Pascale+25)." },
    { name: "AIDA-TNG", what: "The same cluster structures simulated in cold, self-interacting and warm dark matter." },
    { name: "ScopeSim · HSIM · Mavisim · TipTop", what: "Simulators for ELT/MICADO, ELT/HARMONI and VLT/MAVIS, and realistic xAO PSFs." },
    { name: "Galfit · Bagpipes", what: "Morphology and SED fitting, together with home-made star-cluster extraction tools." }
  ],

  programmes: [
    { name: "JWST VENUS", detail: "295 h over 60 galaxy clusters in Cycles 4–5 (246 h imaging + 49 h spectroscopy). PI Fujimoto." },
    { name: "VLT/X-Shooter Large Programme", detail: "212 h on Euclid-selected super-bright gravitational arcs. PI Sonnenfeld." },
    { name: "JWST/NIRSpec MSA on Abell 2744", detail: "170 h of deep spectroscopy on the flagship lens. PI Treu." },
    { name: "PARSE GO programmes", detail: "JWST and VLT programmes led by PARSE members: at least one JWST proposal led in every cycle 1–5, involvement in more than 50 approved programmes." }
  ],

  /* ---------------------------------------------------------------
     TEAM — one block per person. To add someone, copy a block,
     paste it, and change the fields.
       role: "PI" or "CoI"
       wps:  the work packages, e.g. [1, 2]
       lead: the WP led by the person (1, 2 or 3), or null
     --------------------------------------------------------------- */
  teamIntro: "researchers from INAF institutes and universities in Italy, Germany and Spain, combining expertise on the early Universe, gravitational lensing and simulations.",

  team: [
    /*{ name: "Eros", surname: "Vanzella", affiliation: "INAF – OAS Bologna", role: "PI", wps: [1, 2, 3], lead: null,
     activity: "Coordination of the activities among the work packages, scientific publications and PARSE-related JWST/VLT proposals; simulations of extreme adaptive optics via forward modelling." },
    */
    { name: "Eros", surname: "Vanzella", affiliation: "INAF – OAS Bologna", role: "PI", lead: null,
     activity: "Coordination of the activities among the work packages, scientific publications and PARSE-related JWST/VLT proposals; simulations of extreme adaptive optics via forward modelling." },
    { name: "Anita", surname: "Zanella", affiliation: "INAF – OAS Bologna", role: "CoI", wps: [1, 3], lead: 3,
      activity: "Lead of WP3. Development of mock observations for future facilities." },
    { name: "Matteo", surname: "Messa", affiliation: "INAF – OAS Bologna", role: "CoI", wps: [1], lead: 1,
      activity: "Lead of WP1 (high-z): search and collection of extremely magnified high-z galaxies hosting star clusters, (spectro-)photometric analysis and SED fitting, completeness scripts, statistical properties of the star-cluster sample." },
    { name: "Pietro", surname: "Bergamini", affiliation: "INAF – OAS Bologna", role: "CoI", wps: [2], lead: 2,
      activity: "Lead of WP2 (lensing). Development and use of strong-lensing models." },
    { name: "Claudio", surname: "Grillo", affiliation: "University of Milan; INAF – IASF Milano", role: "CoI", wps: [2], lead: null,
      activity: "New strong-lensing models. PI and CoI of several JWST, HST and VLT programmes on strong lensing by galaxies and clusters." },
    { name: "Marco", surname: "Lombardi", affiliation: "University of Milan; INAF – Bologna", role: "CoI", wps: [2], lead: null,
      activity: "Development of Gravity.jl and strong-lensing models." },
    { name: "Marco", surname: "Castellano", affiliation: "INAF – OAR Roma", role: "CoI", wps: [1], lead: null,
      activity: "Photometric and spectroscopic analysis of JWST-detected sources, JWST/VLT proposals, science cases for future xAO observations." },
    { name: "Maurizio", surname: "D’Addona", affiliation: "INAF – OACN Napoli", role: "CoI", wps: [1, 2], lead: null,
      activity: "Contributions to WP1 and WP2." },
    { name: "Giulia", surname: "Despali", affiliation: "University of Bologna; INAF – OAS Bologna", role: "CoI", wps: [2, 3], lead: null,
      activity: "Simulations with different dark-matter models, lens models." },
    { name: "Andrea", surname: "Bolamperti", affiliation: "Max Planck Institute for Astrophysics; INAF – IASF Milano", role: "CoI", wps: [1, 2], lead: null,
      activity: "Spectro-photometric analysis and SED fitting of high-z sources; strong-lensing mass models." },
    { name: "Carlo", surname: "Giocoli", affiliation: "INAF – OAS Bologna", role: "CoI", wps: [2, 3], lead: null,
      activity: "Dedicated simulations for mass reconstruction." },
    { name: "Massimo", surname: "Meneghetti", affiliation: "INAF – OAS Bologna", role: "CoI", wps: [1, 2, 3], lead: null,
      activity: "Image simulations, lens models, source characterisation." },
    { name: "Piero", surname: "Rosati", affiliation: "University of Ferrara", role: "CoI", wps: [1, 2], lead: null,
      activity: "Contributions to WP1 and WP2." },
    { name: "Francesco", surname: "Calura", affiliation: "INAF – OAS Bologna", role: "CoI", wps: [3], lead: null,
      activity: "Zoom-in simulations at sub-pc resolution, mock observations." },
    { name: "Irene", surname: "Mini", affiliation: "University of Bologna", role: "CoI", wps: [2], lead: null,
      activity: "Implementation of ClumPyLen." },
    { name: "Lorenzo", surname: "Bazzanini", affiliation: "University of Ferrara", role: "CoI", wps: [2], lead: null,
      activity: "Development of strong-lensing models." },
    { name: "Ana", surname: "Acebron", affiliation: "Instituto de Física de Cantabria; INAF – IASF Milano", role: "CoI", wps: [2], lead: null,
      activity: "Developing and improving lens models." },
    { name: "Cristiana", surname: "Spingola", affiliation: "INAF – IRA Bologna", role: "CoI", wps: [1], lead: null,
      activity: "Radio-to-submm characterisation of high-z sources." },
    { name: "Giuseppe", surname: "Angora", affiliation: "INAF – OACN Napoli", role: "CoI", wps: [2], lead: null,
      activity: "Contributions to WP2." },
    { name: "Nicola", surname: "Bianchetti", affiliation: "University of Milan", role: "CoI", wps: [2], lead: null,
      activity: "Study of dark matter with strong lensing." },
    { name: "Crescenzo", surname: "Tortora", affiliation: "INAF – OACN Napoli", role: "CoI", wps: [2], lead: null,
      activity: "Contributions to WP2." },
    { name: "Enrico", surname: "Maraboli", affiliation: "University of Milan", role: "CoI", wps: [2], lead: null,
      activity: "Study of dark matter with strong lensing." },
    { name: "Xincheng", surname: "Zhu", affiliation: "INAF – OAS Bologna", role: "CoI", wps: [3], lead: null,
      activity: "Cosmological simulations, strong-lensing mocks." },
    { name: "Raffaele", surname: "Pascale", affiliation: "INAF – OAS Bologna", role: "CoI", wps: [3], lead: null,
      activity: "Zoom-in cosmological simulations at sub-pc resolution, mock observations." },
    { name: "Amata", surname: "Mercurio", affiliation: "University of Salerno", role: "CoI", wps: [1], lead: null,
      activity: "Spectro-photometric analysis and catalogue homogenisation." },
    { name: "Michele", surname: "Fogliardi", affiliation: "University of Ferrara", role: "CoI", wps: [2, 3], lead: null,
      activity: "Contributions to WP2 and WP3." }
  ],

  /* ---------------------------------------------------------------
     SPONSORS — all are shown on the meeting page.
     The home page shows only the project's funder (INAF): a sponsor
     of the meeting only has  meetingOnly: true.
     logo: path of an image in assets/img/, or null for a text card.
     To add a logo: put the file in assets/img/ and write its name.
     --------------------------------------------------------------- */
  sponsors: [
    { name: "Comune di Riva del Garda",
      note: "Municipality of Riva del Garda",
      url: "https://www.comune.rivadelgarda.tn.it/",
      logo: null, meetingOnly: true },
    { name: "INAF — Astrofisica di Frontiera 2025",
      note: "Excellence Track · PARSE",
      url: "https://www.inaf.it/",
      logo: "assets/img/inaf-logo.png" }
  ],

  /* ---------------------------------------------------------------
     FIRST TEAM MEETING — Riva del Garda, 21–24 June 2027
     This block feeds meeting/index.html, the reference page for the
     participants. Fill the fields as decisions are taken.
     --------------------------------------------------------------- */
  meeting: {
    title: "First PARSE Team Meeting",
    place: "Riva del Garda (Trento), Italy",
    dates: "21–24 June 2027",
    startDate: "2027-06-21",      // used for the countdown
    endDate: "2027-06-24",

    intro: [
      "The first in-person meeting of the PARSE collaboration, bringing together the members of the three work packages (high-redshift studies, lens models, simulations/ AO-future facilities) including external collaborators, on the northern shore of Lake Garda.",
      "This page is the reference for the participants: programme, logistics and social activities will be updated here as they are defined."
    ],

    // Key dates. Write the date as text; null = to be announced.
    keyDates: [
      { label: "Meeting", date: "21–24 June 2027" },
      { label: "Registration deadline", date: null },
      { label: "Final programme online", date: null }
    ],

    // Registration: put the link to a form (e.g. Google Form) in "url".
    registration: {
      url: null,
      text: "Registration details will be announced here."
    },

    // Programme, day by day. Each item: { time: "09:00", title: "...", speaker: "...", link: "..." }
    // Example:  { time: "09:00", title: "Welcome and introduction", speaker: "E. Vanzella" },
    programme: [
      { day: "Monday 21 June",    items: [] },
      { day: "Tuesday 22 June",   items: [] },
      { day: "Wednesday 23 June", items: [] },
      { day: "Thursday 24 June",  items: [] }
    ],

    // Venue: write name, address and a web link when decided.
    venue: {
      //name: null,
      name: "Palazzo Martini",
      address: "Via Maffei 18, 38066 Riva del Garda, Italy",
      url: "https://www.gardatrentino.it/it/info/palazzo-martini_56319",
      text: "The venue in Riva del Garda will be announced here."
    },

    // General travel information (true in 2025; check timetables before the meeting).
    travel: [
      { title: "By train",
        text: "The closest railway station is Rovereto, on the Verona–Brennero line. From Rovereto, Trentino Trasporti buses reach Riva del Garda (line B332 in 2025: <a href=\"https://www.trentinotrasporti.it/en/\">timetables</a>)." },
      { title: "By plane",
        text: "Verona (VRN) is the closest major airport. Bergamo (BGY), Milan (MXP, LIN) and Venice (VCE) are also convenient, with train connections to Rovereto." },
      { title: "By car",
        text: "Take the A22 Brennero motorway and exit at Rovereto Sud – Lago di Garda Nord. Parking in the centre of Riva is difficult in summer: the free <a href=\"https://www.gardatrentino.it/en/plan-your-trip/local-mobility/rivetta\">Rivetta</a> shuttle connects the car parks outside town with the centre." },
      { title: "Garda Guest Card",
        text: "Guests of the hotels of the area can obtain the <a href=\"https://www.gardatrentino.it/en/plan-your-trip/garda-guest-card\">Garda Guest Card</a>, with free public transport in Trentino and discounts on many local attractions." }
    ],

    accommodation: {
      text: "Information on accommodation will be posted here.",
      hotels: []   // Example: { name: "Hotel ...", url: "https://...", note: "breakfast included" }
    },

    // ial activities. status: "tba" (to be announced) or "confirmed".
    social: [
      { title: "Excursion", when: null, where: null, status: "tba",
        text: "An excursion in the Garda Trentino area. Details to be announced." },
      { title: "Workshop dinner", when: null, where: null, status: "tba",
        text: "The social dinner of the meeting. Restaurant and date to be announced." }
    ],

    // PARTICIPANTS — PARSE members who attend the meeting.
    // One name per line, written exactly as in "team" above (the affiliation
    // is taken from there). If someone cannot attend, put // at the start of
    // the line: the name disappears from the meeting page (not from Team).
    participants: [
      "Eros Vanzella",
      "Anita Zanella",
      "Matteo Messa",
      "Pietro Bergamini",
      "Claudio Grillo",
      "Marco Lombardi",
      "Marco Castellano",
      "Maurizio D’Addona",
      "Giulia Despali",
      "Andrea Bolamperti",
      "Carlo Giocoli",
      "Massimo Meneghetti",
      "Piero Rosati",
      "Francesco Calura",
      //"Irene Mini",
      "Lorenzo Bazzanini",
      "Ana Acebron",
      "Cristiana Spingola",
      "Giuseppe Angora",
      "Nicola Bianchetti",
      //"Crescenzo Tortora",
      "Enrico Maraboli",
      //"Xincheng Zhu",
      //"Raffaele Pascale",
      //"Amata Mercurio",
      "Michele Fogliardi",
    ],

    // EXTERNAL COLLABORATORS — invited people who are not in the PARSE team.
    // One block per person: copy the example line, remove the // and fill it.
    guests: [
      // { name: "Name Surname", affiliation: "Institute" },
      { name: "Letizia Scaloni", affiliation: "INAF - OAS, Bologna" },
      { name: "Giulia Tozzi", affiliation: "Max-Planck-Institut für Extraterrestrische Physik (MPE)" },
      { name: "Stefan Schuldt", affiliation: "Finnish Centre for Astronomy with ESO (FINCA) at the University of Turku in Finland" },
      { name: "Giorgia di Rosa", affiliation: "Ferrara University" },
      { name: "Paola Santini", affiliation: "INAF - OAR, Rome" },
      { name: "Mahsa Kohandel", affiliation: "INAF - OAS, Bologna" },
      { name: "Lorenzo Parente", affiliation: "Bologna University (TBC)" },
    ],

    // Slides and material, after the meeting. Example: { title: "Slides — WP1 status", url: "https://..." }
    downloads: [],

    contacts: [
      { role: "SOC", name: "Eros Vanzella, Marco Lombardi, Anita Zanella, Matteo Messa, Pietro Bergamini", email: "eros.vanzella @ inaf.it" }
    ]
  }
};
