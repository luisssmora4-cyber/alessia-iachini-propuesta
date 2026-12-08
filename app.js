/* ==========================================================================
   ALESSIA IACHINI — OFFICIAL INTERACTIVE PORTFOLIO ENGINE (EN / ES)
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. REAL ASSETS FROM ALESSIA'S ARCHIVE (ZERO DUPLICATE IMAGERY)
     ------------------------------------------------------------------------ */
  const MEDIA = {
    // Folder 02: Studio Portraits & Personal Brand
    heroPortrait: 'assets/img/retrato-01-hero.jpg',
    aboutMarketing: 'assets/img/retrato-05-marketing.jpg',

    // Folder 07: Official Cannes Lions RHSA 2025 Application Video (16:9 · 01:39)
    cannesAppVideo: 'assets/video/alessia-cannes-application.mp4',
    cannesAppPoster: 'assets/img/posters/poster-cannes-application.jpg',

    // Folder 03: Case 01 — Ron Roble — Brigadeiro Roble (Horizontal Nano Banana Cover + 3 Unique Photos + 5 Real Reels)
    ronCoverHorizontal: 'assets/img/ron-roble-cover-horizontal.jpg',
    ronPhoto1: 'assets/img/ron-01-producto.jpg',
    ronPhoto2: 'assets/img/ron-02-mesa-evento.jpg',
    ronPhoto3: 'assets/img/ron-03-chef-activacion.jpg',
    ronVid1: 'assets/video/ron-01-caso-alessia.mp4',
    ronPoster1: 'assets/img/posters/poster-ron-01.jpg',
    ronVid2: 'assets/video/ron-02-dulce-robusto.mp4',
    ronPoster2: 'assets/img/posters/poster-ron-02.jpg',
    ronVid3: 'assets/video/ron-03-maridaje-chef.mp4',
    ronPoster3: 'assets/img/posters/poster-ron-03.jpg',
    ronVid4: 'assets/video/ron-04-postre-papa.mp4',
    ronPoster4: 'assets/img/posters/poster-ron-04.jpg',
    ronVid5: 'assets/video/ron-05-vista-alegre-evento.mp4',
    ronPoster5: 'assets/img/posters/poster-ron-05.jpg',

    // Folder 04: Case 02 — MDA Televisión (Distinct Outside Cover + Official Channel Video)
    mdaCover: 'assets/img/posters/poster-mda-reel.jpg',
    mdaVideoPoster: 'assets/img/posters/poster-mda-video.jpg',
    mdaVideo: 'assets/video/mda-television-reel.mp4',

    // Folder 05: Case 03 — El Caraqueño (IMG_6674 Cover + Macarena 30s Main Video + Pitch Intro Video + 2 Unique On-Set Photos)
    carCoverLogo: 'assets/img/caraqueno-cover-logo.jpg',
    carMacarenaVid: 'assets/video/el-caraqueno-macarena-30s.mp4',
    carMacarenaPoster: 'assets/img/posters/poster-caraqueno-macarena.jpg',
    carIntroVid: 'assets/video/el-caraqueno-intro.mp4',
    carIntroPoster: 'assets/img/posters/poster-caraqueno-intro.jpg',
    carOnSetCam: 'assets/img/caraqueno-01-camara-set.jpg',
    carChromaMonitor: 'assets/img/caraqueno-05-chroma-monitor.jpg',

    // Folder 06: Case 04 — Cortometraje Regresa Pronto (Cover + Trailer + 2 Unique On-Set Stills)
    filmMonitor: 'assets/img/regresa-01-monitor-crew.jpg',
    filmCamera: 'assets/img/regresa-02-camara-crew.jpg',
    filmPortrait: 'assets/img/regresa-03-retrato-set.jpg',
    filmTrailerVid: 'assets/video/regresa-pronto-trailer.mp4',
    filmTrailerPoster: 'assets/img/posters/poster-regresa-trailer.jpg',

    // Folder 02: Section 04 — Personal Brand & Marketing Education Reels (4 Real Videos)
    eduVid1: 'assets/video/edu-01-comunidad.mp4',
    eduPoster1: 'assets/img/posters/poster-edu-01.jpg',
    eduVid2: 'assets/video/edu-02-cannes-fomo.mp4',
    eduPoster2: 'assets/img/posters/poster-edu-02.jpg',
    eduVid3: 'assets/video/edu-03-estrategia-marketing.mp4',
    eduPoster3: 'assets/img/posters/poster-edu-03.jpg',
    eduVid4: 'assets/video/edu-04-marketing-vende.mp4',
    eduPoster4: 'assets/img/posters/poster-edu-04.jpg',
  };

  /* ------------------------------------------------------------------------
     2. BILINGUAL JOURNALISTIC & EXECUTIVE I18N DICTIONARY (EN / ES)
     ------------------------------------------------------------------------ */
  const I18N = {
    en: {
      nav_about: 'Profile',
      nav_work: 'Selected Work',
      nav_edu: 'Education',
      nav_rec: 'Recognition',
      nav_contact: 'Contact',
      nav_reel: 'Watch Video',

      hero_eyebrow: 'CARACAS, VENEZUELA · GLOBAL REACH',
      hero_h1_l1: 'Alessia Iachini —',
      hero_h1_l2: 'Brand Strategy, Creative Direction',
      hero_h1_l3: '& Audiovisual Production.',
      hero_manifesto: 'Driving brands, stories, and opportunities from Venezuela with creativity, vision, and resilience.',
      hero_cta_reel: 'Watch Cannes Application Video',
      hero_cta_work: 'Explore Selected Work',
      hero_reel_kicker: 'CANNES LIONS APPLICATION VIDEO',
      hero_reel_title: 'Official Video Presentation (01:39)',
      hero_cred_1: 'B.A. in Social Communication (UCAB) · Marketing & Audiovisual Production',
      hero_cred_2: 'Marketing Agency Founder',
      hero_cred_3: 'First Venezuelan Delegate · Cannes Lions RHSA ’25',
      hero_cred_4: 'Executive Producer & Presenter',
      hero_scroll: 'Scroll to explore',

      about_kicker: 'EXECUTIVE PROFILE',
      about_statement: '<strong>Alessia Iachini</strong> integrates brand strategy and creative direction to develop high-impact projects and audiovisual production.',
      about_p1: 'I hold a <strong>B.A. in Social Communication with a concentration in Marketing and Audiovisual Production from Universidad Católica Andrés Bello (UCAB)</strong>, backed by more than five years of continuous experience in media, audiovisual production direction, and commercial positioning strategy.',
      about_p2: 'At the helm of my own marketing agency, I lead partnerships and campaigns with measurable results. In 2025, I was selected as the first Venezuelan delegate at the Cannes Lions Roger Hatchuel Academy — an experience that strengthened my commitment to mentoring young creative talent.',
      tag_1: 'Brand Strategy',
      tag_2: 'Creative Direction',
      tag_3: 'Executive Production',
      tag_4: 'Television Presenter',
      tag_5: 'Agency Founder',
      tag_6: 'Creative Mentorship',
      imp_1_idx: '01 / TRACK RECORD',
      imp_1_val: '5+ Years',
      imp_1_desc: 'Editorial leadership, audiovisual production, and commercial strategy across television and digital ecosystems.',
      imp_2_idx: '02 / LEADERSHIP',
      imp_2_val: 'Executive Production',
      imp_2_desc: 'End-to-end stewardship of production budgets, film sets, and multidisciplinary creative teams.',
      imp_3_idx: '03 / INTERNATIONAL',
      imp_3_val: 'Cannes Lions RHSA 2025',
      imp_3_desc: 'First Venezuelan delegate selected for the academy and mentor to the 2026 cohort.',

      srv_kicker: 'STRATEGIC SERVICES',
      srv_heading: 'Services &amp; <strong>Strategic Advisory.</strong>',
      srv_cta: 'Inquire about a service',
      srv_what_label: 'What it is',
      srv_who_label: 'Who it’s for',
      srv_1_badge: 'PILLAR 01 · DIAGNOSIS & ROADMAP',
      srv_1_title: '1:1 Strategic Advisory',
      srv_1_what: 'Personalized diagnostic sessions, profile audits, value-proposition clarity, content planning, and an actionable commercial roadmap.',
      srv_1_who: 'Entrepreneurs, personal brands, and businesses posting without clear direction that need expert strategic guidance to start selling.',
      srv_2_badge: 'PILLAR 02 · POSITIONING',
      srv_2_title: 'Brand Strategy & Identity',
      srv_2_what: 'Definition of brand DNA, tone of voice, communication pillars, campaign concepts, and strategic co-branding and experiential marketing partnerships.',
      srv_2_who: 'Launching or rebranding businesses aiming to differentiate with authority and stop competing solely on price or discounts.',
      srv_3_badge: 'PILLAR 03 · PURPOSEFUL EXECUTION',
      srv_3_title: 'Creative Direction & Content Production',
      srv_3_what: 'Campaign conceptualization, strategic scripting for Reels, art direction, and conversion-focused audiovisual supervision.',
      srv_3_who: 'Established companies that need to elevate their visual and communication standards without losing commercial focus.',

      work_kicker: 'SELECTED CASE STUDIES',
      work_heading: 'Work built at the intersection of <strong>strategy & storytelling.</strong>',
      work_sub: 'Select any case study to explore native HD campaign videos, on-set photography, strategic context, and verified commercial impact.',
      flt_all: 'All Cases (4)',
      flt_brand: 'Brand Strategy',
      flt_tv: 'Streaming TV & Content',
      flt_film: 'Film Production',
      open_case: 'Explore Case Study',

      edu_kicker: 'PERSONAL BRAND & EDUCATION',
      edu_heading: 'Marketing strategy, <strong>decoded for founders & creatives.</strong>',
      edu_sub: 'Strategic brand analysis, market trends, and creative leadership for emerging brands and founders.',
      reels_pause: 'Pause Motion',
      reels_resume: 'Resume Motion',
      comm_title: 'Join the Marketing & Creative Leadership Community',
      comm_desc: 'Weekly strategic breakdowns, brand case analyses, and executive insights on Instagram.',
      comm_btn: 'Follow @soyalessiaiachini',

      rec_kicker: 'RECOGNITION, PRESS & CREDENTIALS',
      rec_heading: 'Global milestones, <strong>academic rigor & voice.</strong>',
      rec_sub: 'International representation at Cannes Lions, published banking thesis at UCAB, Master in Marketing at IESA, and university broadcasting certification at UCV.',

      cannes_tag: 'GLOBAL MILESTONE · 2025',
      cannes_title: 'Cannes Lions Roger Hatchuel Student Academy',
      cannes_desc: 'Selected as the First Venezuelan Delegate at the Cannes Lions Roger Hatchuel Student Academy (RHSA ’25), representing emerging Latin American talent and fostering mentorship for young creative professionals.',
      cannes_mentor: 'Following her participation, Alessia took on the role of mentor for Venezuelan candidates in the 2026 cohort, achieving the official selection and participation of a mentored delegate at the festival.',
      press_heading: 'Press Clippings & Verified Media Coverage',
      press_read: 'Read publication',

      ucab_tag: 'PUBLISHED DEGREE THESIS · UCAB',
      ucab_block_title: 'Saber UCAB — Banking Case Study',
      ucab_archive_badge: 'UCAB GRADUATION ARCHIVE + THESIS READER',
      ucab_title: 'Disruptive Marketing in the Banking Industry: Case Study of Bancamiga in Venezuela',
      ucab_m1_label: 'Private banking market share analyzed',
      ucab_m2_label: 'National banking ranking achieved',
      ucab_acc_btn: 'Executive Summary (Key Findings)',
      ucab_acc_text: 'An empirical investigation into how agile brand positioning, customer-centric service design, and omnichannel financial innovation propelled Bancamiga to a 3.54% share of the private banking sector and 5th place in Venezuela’s national banking ranking — offering a replicable blueprint for disruptive growth in emerging markets.',
      ucab_btn_repo: 'Read & Download on Saber UCAB',
      ucab_btn_modal: 'Open Interactive Thesis Reader',

      cred_tag: 'ACADEMIC CREDENTIALS & CERTIFICATIONS',
      cred_title: 'Academic Rigor & Executive Mastery',
      iesa_badge: 'FEATURED · IN PROGRESS',
      iesa_title: 'Maestría en Mercadeo (Master in Marketing)',
      iesa_inst: 'IESA — Instituto de Estudios Superiores de Administración',
      iesa_desc: 'Pursuing the Master in Marketing degree with a focus on strategic brand management, consumer analytics, and commercial growth at Venezuela’s premier business school.',
      ucab_deg_badge: 'UNDERGRADUATE DEGREE',
      ucab_deg_title: 'B.A. in Social Communication',
      ucab_deg_inst: 'Universidad Católica Andrés Bello (UCAB)',
      ucab_deg_desc: 'Concentration in Marketing and Audiovisual Production, uniting strategic communication with brand positioning and executive audiovisual direction.',
      ucab_deg_thesis_cta: 'Read & Download Degree Thesis (Bancamiga) ↗',
      ucv_badge: 'OFFICIAL BROADCASTING LICENSE · UCV',
      ucv_title: 'University Certification in Voiceover & Broadcasting',
      ucv_inst: 'School of Social Communication — Universidad Central de Venezuela',
      ucv_desc: 'Certified broadcaster and commercial voice talent for television, institutional narration, and brand manifestos.',
      ucv_seal: 'Certificado de Locución Nº 62.760 · Cohorte CCXLVII',
      ucv_pdf_btn: 'Official UCV Certificate (PDF) ↗',

      contact_kicker: 'INSTITUTIONAL CLOSING & CONTACT',
      contact_heading: 'Let’s shape your next <strong>brand chapter together.</strong>',
      contact_lead: 'Available for international brand consulting, creative direction, executive audiovisual production, keynote speaking, and global creative juries.',
      contact_email_btn: 'Email Alessia Directly',
      contact_copy_btn: 'Copy Email',
      contact_cv_btn: 'Preview / Download CV (PDF)',
      contact_cannes_btn: 'Watch Cannes Lions Application Video',
      contact_loc_label: 'Location',
      contact_loc_val: 'Caracas, Venezuela (Global Reach)',
      contact_email_label: 'Email',
      contact_ig_label: 'Instagram',
      contact_li_label: 'LinkedIn',
      footer_copy: '© 2026 Alessia Iachini · Official Portfolio & Personal Brand',

      sitemap_fab: 'Site Index · 6 Sections',
      toast_copied: 'Email copied: soyalessiaiachini@gmail.com',
      drawer_role: 'Role',
      drawer_scope: 'Scope & Timeline',
      drawer_impact: 'Key Impact',
      drawer_strategy: 'Strategic Overview & Outcomes',
      drawer_media_head: 'Campaign & Production Archive',
      drawer_prev: 'Prev Case',
      drawer_next: 'Next Case',
      drawer_close: 'Close',

      res_modal_kicker: 'SABER UCAB · INTERACTIVE THESIS READER',
      res_modal_title: 'Disruptive Marketing in the Banking Industry: Case Study of Bancamiga in Venezuela',
      res_modal_m1_val: '3.54%',
      res_modal_m1_lbl: 'Private banking market share',
      res_modal_m2_val: '#5 National',
      res_modal_m2_lbl: 'Venezuelan banking ranking',
      res_meta_inst_lbl: 'Institution & Degree',
      res_meta_inst_val: 'Universidad Católica Andrés Bello (UCAB) · B.A. in Social Communication (Marketing & Audiovisual Production)',
      res_meta_focus_lbl: 'Strategic Focus',
      res_meta_focus_val: 'Disruptive brand positioning, agile financial innovation, and customer-centric digital ecosystems in Venezuela.',
      res_modal_desc: 'Published by Universidad Católica Andrés Bello (UCAB), this degree thesis examines how Bancamiga’s disruptive brand positioning, agile digital product adoption, and customer-centric strategy accelerated market share growth within a highly regulated financial landscape.',
      res_modal_cta: 'Read & Download Full Thesis on Saber UCAB ↗',
      res_modal_print: 'Save Research Summary (PDF)',

      cv_modal_kicker: 'EXECUTIVE CURRICULUM VITAE',
      cv_modal_title: 'Alessia Andrea Iachini Silva — Executive Profile',
      cv_modal_exp: '<strong style="color:var(--ink-dark)">Experience:</strong> Executive Vice President at MDA Televisión (2021–2026) · Founder &amp; Lead Strategist, Marketing Agency · Creator &amp; Executive Host, «El Caraqueño» · Executive Producer, Short Film «Regresa Pronto».',
      cv_modal_edu: '<strong style="color:var(--ink-dark)">Education &amp; Credentials:</strong> First Venezuelan Delegate — Cannes Lions RHSA (2025) &amp; 2026 Cohort Mentor · Master in Marketing — IESA (In Progress) · B.A. in Social Communication (Marketing &amp; Audiovisual Production) — UCAB · Broadcasting Certification Nº 62.760 — UCV.',
      cv_modal_print: 'Print / Save Executive Snapshot (PDF)',
      cv_modal_req: 'Request Official PDF via Email',

      map_kicker: 'EDITORIAL NAVIGATION · ALESSIA IACHINI',
      map_title: 'Complete Portfolio Index (6 Sections)',
      map_desc: 'Navigate directly to any section of Alessia Iachini’s official personal brand and audiovisual portfolio:',
      map_s1_t: 'Hero & Official Video Presentation',
      map_s1_d: 'Headline, manifesto, editorial portrait, and Cannes Lions application video (01:39).',
      map_s2_t: 'Executive Profile & Strategic Services',
      map_s2_d: 'First-person biography, key track-record milestones, and the 3-pillar strategic service structure.',
      map_s3_t: 'Selected Case Studies (4 Projects)',
      map_s3_d: 'Ron Roble, MDA Televisión, «El Caraqueño», and Short Film «Regresa Pronto».',
      map_s4_t: 'Personal Brand & Marketing Education',
      map_s4_d: 'Floating stream of marketing strategy videos with native HD playback and Instagram community access.',
      map_s5_t: 'Recognition, Verified Press & Academic Credentials',
      map_s5_d: 'Cannes Lions RHSA 2025 & 2026 mentorship, curated press links, UCAB Bancamiga thesis reader, IESA Master in Marketing, and UCV Certificate PDF.',
      map_s6_t: 'Institutional Closing & Direct Contact',
      map_s6_d: 'Direct email, executive CV snapshot, Cannes Lions presentation video, Instagram, and LinkedIn.',
    },
    es: {
      nav_about: 'Perfil',
      nav_work: 'Portafolio',
      nav_edu: 'Educación',
      nav_rec: 'Reconocimientos',
      nav_contact: 'Contacto',
      nav_reel: 'Ver presentación',

      hero_eyebrow: 'CARACAS, VENEZUELA · PROYECCIÓN INTERNACIONAL',
      hero_h1_l1: 'Alessia Iachini —',
      hero_h1_l2: 'Estrategia de Marca, Dirección Creativa',
      hero_h1_l3: 'y Producción Audiovisual.',
      hero_manifesto: 'Impulsando marcas, historias y oportunidades desde Venezuela con creatividad, visión y resiliencia.',
      hero_cta_reel: 'Ver video de postulación a Cannes',
      hero_cta_work: 'Explorar casos de estudio',
      hero_reel_kicker: 'VIDEO DE POSTULACIÓN · CANNES LIONS',
      hero_reel_title: 'Presentación Oficial en Video (01:39)',
      hero_cred_1: 'Licenciada en Comunicación Social (UCAB) · Mención Mercadeo y Producción Audiovisual',
      hero_cred_2: 'Fundadora de Agencia de Marketing',
      hero_cred_3: 'Primera Delegada Venezolana Cannes Lions RHSA ’25',
      hero_cred_4: 'Productora Ejecutiva & Presentadora',
      hero_scroll: 'Desliza para explorar',

      about_kicker: 'PERFIL EJECUTIVO',
      about_statement: '<strong>Alessia Iachini</strong> integra estrategia de marca y dirección creativa para desarrollar proyectos y producción de alto impacto.',
      about_p1: 'Soy <strong>Licenciada en Comunicación Social con mención en Mercadeo y Producción Audiovisual por la Universidad Católica Andrés Bello (UCAB)</strong>, respaldada por más de 5 años de trayectoria continua en medios de comunicación, dirección de producción audiovisual y estrategia de posicionamiento comercial.',
      about_p2: 'Al frente de mi propia agencia de marketing, lidero alianzas y campañas con resultados medibles. En 2025 fui seleccionada como la primera delegada venezolana en la Cannes Lions Roger Hatchuel Academy, una experiencia que impulsó mi compromiso con la mentoría de jóvenes talentos creativos.',
      tag_1: 'Estrategia de Marca',
      tag_2: 'Dirección Creativa',
      tag_3: 'Producción Ejecutiva',
      tag_4: 'Presentadora de TV',
      tag_5: 'Fundadora de Agencia',
      tag_6: 'Mentoría Creativa',
      imp_1_idx: '01 / TRAYECTORIA',
      imp_1_val: '5+ Años',
      imp_1_desc: 'Dirección editorial, producción audiovisual y estrategia comercial en medios de comunicación y ecosistemas digitales.',
      imp_2_idx: '02 / LIDERAZGO',
      imp_2_val: 'Producción Ejecutiva',
      imp_2_desc: 'Gestión integral de presupuestos, rodajes y equipos multidisciplinarios en proyectos de alto alcance.',
      imp_3_idx: '03 / PROYECCIÓN INTERNACIONAL',
      imp_3_val: 'Cannes Lions RHSA 2025',
      imp_3_desc: 'Primera delegada venezolana seleccionada en la academia y mentora oficial de la cohorte 2026.',

      srv_kicker: 'SERVICIOS ESTRATÉGICOS',
      srv_heading: 'Servicios y <strong>Acompañamiento Estratégico.</strong>',
      srv_cta: 'Consultar disponibilidad',
      srv_what_label: 'Qué es',
      srv_who_label: 'Para quién es',
      srv_1_badge: 'PILAR 01 · DIAGNÓSTICO Y DIRECCIÓN',
      srv_1_title: 'Asesorías Estratégicas 1:1',
      srv_1_what: 'Sesiones personalizadas de diagnóstico, auditoría de perfil, claridad en la propuesta de valor, planificación de contenido y hoja de ruta comercial.',
      srv_1_who: 'Emprendedores, marcas personales o negocios que sienten que publican sin rumbo y necesitan dirección experta para empezar a vender.',
      srv_2_badge: 'PILAR 02 · POSICIONAMIENTO',
      srv_2_title: 'Estrategia de Marca e Identidad',
      srv_2_what: 'Definición del ADN de marca, tono de voz, pilares de comunicación, conceptos de campaña y colaboraciones basadas en co-branding y marketing de experiencia.',
      srv_2_who: 'Marcas en lanzamiento o proceso de rebranding que buscan diferenciarse y dejar de competir únicamente por precio o descuentos.',
      srv_3_badge: 'PILAR 03 · EJECUCIÓN CON PROPÓSITO',
      srv_3_title: 'Dirección Creativa y Producción de Contenido',
      srv_3_what: 'Conceptualización de campañas, guionización estratégica para Reels, dirección de arte y supervisión audiovisual enfocada en conversión.',
      srv_3_who: 'Empresas en operación que necesitan elevar su estándar visual y comunicacional sin perder foco comercial.',

      work_kicker: 'PORTAFOLIO · CASOS SELECCIONADOS',
      work_heading: 'Proyectos concebidos entre <strong>estrategia y narrativa audiovisual.</strong>',
      work_sub: 'Selecciona cada proyecto para explorar el caso de estudio completo: piezas audiovisuales en alta definición, fotografía de producción y resultados comerciales verificables.',
      flt_all: 'Todos los casos (4)',
      flt_brand: 'Estrategia de Marca',
      flt_tv: 'Televisión Streaming y Contenidos',
      flt_film: 'Cine y Producción',
      open_case: 'Explorar caso de estudio',

      edu_kicker: 'MARCA PERSONAL Y DIVULGACIÓN EN MERCADEO',
      edu_heading: 'Estrategia de marca y criterio comercial <strong>para fundadores y creativos.</strong>',
      edu_sub: 'Análisis estratégico, tendencias de mercado y liderazgo creativo para marcas emergentes y emprendedores.',
      reels_pause: 'Pausar movimiento',
      reels_resume: 'Reanudar movimiento',
      comm_title: 'Únete a la comunidad de Mercadeo y Liderazgo Creativo',
      comm_desc: 'Análisis de casos reales, criterio de marca y herramientas estratégicas cada semana en Instagram.',
      comm_btn: 'Seguir a @soyalessiaiachini',

      rec_kicker: 'RECONOCIMIENTOS, PRENSA Y FORMACIÓN',
      rec_heading: 'Hitos internacionales, <strong>rigor académico y vocería.</strong>',
      rec_sub: 'Representación venezolana en Cannes Lions, tesis de grado publicada en la UCAB, Maestría en Mercadeo (Master in Marketing) en el IESA y certificación universitaria de locución por la UCV.',

      cannes_tag: 'HITO INTERNACIONAL · 2025',
      cannes_title: 'Cannes Lions Roger Hatchuel Student Academy',
      cannes_desc: 'Primera Delegada Venezolana seleccionada en la Cannes Lions Roger Hatchuel Student Academy (RHSA ’25), representando al talento emergente latinoamericano y promoviendo la mentoría para jóvenes creativos.',
      cannes_mentor: 'Tras su paso por el certamen, Alessia asumió el rol de mentora para los aspirantes venezolanos de la cohorte 2026, logrando la selección y participación efectiva de un delegado apadrinado en el festival.',
      press_heading: 'Recortes de Prensa y Cobertura Mediática Verificada',
      press_read: 'Leer publicación',

      ucab_tag: 'TESIS DE GRADO PUBLICADA · UCAB',
      ucab_block_title: 'Saber UCAB — Caso de Estudio Bancario',
      ucab_archive_badge: 'ARCHIVO DE GRADUACIÓN UCAB + VISOR DE TESIS',
      ucab_title: 'Marketing Disruptivo en la Industria Bancaria: Análisis del Caso Bancamiga en Venezuela',
      ucab_m1_label: 'Participación en el mercado bancario privado',
      ucab_m2_label: 'Posición alcanzada en el ranking bancario nacional',
      ucab_acc_btn: 'Resumen Ejecutivo (Hallazgos Clave)',
      ucab_acc_text: 'Tesis de grado publicada en el repositorio Saber UCAB que analiza cómo el posicionamiento ágil, la innovación omnicanal y una experiencia centrada en el cliente impulsaron a Bancamiga hasta alcanzar el 3,54 % de participación en la banca privada y el 5.º lugar del ranking bancario nacional, consolidando un caso de referencia para mercados complejos.',
      ucab_btn_repo: 'Leer y descargar en Saber UCAB',
      ucab_btn_modal: 'Abrir visor interactivo de tesis',

      cred_tag: 'FORMACIÓN ACADÉMICA Y CREDENCIALES OFICIALES',
      cred_title: 'Rigor Académico y Dominio en Medios',
      iesa_badge: 'DESTACADO PREFERENCIAL · EN CURSO',
      iesa_title: 'Maestría en Mercadeo (Master in Marketing)',
      iesa_inst: 'IESA — Instituto de Estudios Superiores de Administración',
      iesa_desc: 'Cursando la Maestría en Mercadeo (Master in Marketing), con enfoque en gerencia estratégica de marcas, analítica del consumidor y crecimiento comercial en la principal escuela de negocios de Venezuela.',
      ucab_deg_badge: 'TÍTULO UNIVERSITARIO',
      ucab_deg_title: 'Licenciatura en Comunicación Social',
      ucab_deg_inst: 'Universidad Católica Andrés Bello (UCAB)',
      ucab_deg_desc: 'Mención Mercadeo y Producción Audiovisual, integrando el pensamiento estratégico con la dirección creativa y el posicionamiento comercial de marcas.',
      ucab_deg_thesis_cta: 'Leer / Descargar Tesis de Grado (Bancamiga) ↗',
      ucv_badge: 'CERTIFICACIÓN UNIVERSITARIA · UCV',
      ucv_title: 'Certificación Universitaria en Locución',
      ucv_inst: 'Escuela de Comunicación Social — Universidad Central de Venezuela',
      ucv_desc: 'Locutora certificada para televisión, narración institucional, vocería corporativa y campañas audiovisuales.',
      ucv_seal: 'Certificado de Locución N.º 62.760 · Cohorte CCXLVII',
      ucv_pdf_btn: 'Constancia Oficial UCV (PDF) ↗',

      contact_kicker: 'CIERRE INSTITUCIONAL Y CONTACTO',
      contact_heading: 'Construyamos juntos el próximo <strong>capítulo de tu marca.</strong>',
      contact_lead: 'Disponible para consultoría estratégica de marca, dirección creativa, producción ejecutiva audiovisual, conferencias especializadas y jurados internacionales.',
      contact_email_btn: 'Escribir a Alessia',
      contact_copy_btn: 'Copiar correo',
      contact_cv_btn: 'Ver / Descargar CV (PDF)',
      contact_cannes_btn: 'Ver video de postulación a Cannes Lions',
      contact_loc_label: 'Ubicación',
      contact_loc_val: 'Caracas, Venezuela (Alcance Internacional)',
      contact_email_label: 'Correo electrónico',
      contact_ig_label: 'Instagram',
      contact_li_label: 'LinkedIn',
      footer_copy: '© 2026 Alessia Iachini · Portafolio Oficial y Marca Personal',

      sitemap_fab: 'Índice · 6 Secciones',
      toast_copied: 'Correo copiado: soyalessiaiachini@gmail.com',
      drawer_role: 'Rol desempeñado',
      drawer_scope: 'Alcance y período',
      drawer_impact: 'Impacto verificado',
      drawer_strategy: 'Visión estratégica y resultados',
      drawer_media_head: 'Archivo audiovisual y fotográfico',
      drawer_prev: 'Caso anterior',
      drawer_next: 'Siguiente caso',
      drawer_close: 'Cerrar',

      res_modal_kicker: 'SABER UCAB · VISOR INTERACTIVO DE TESIS DE GRADO',
      res_modal_title: 'Marketing Disruptivo en la Industria Bancaria: Análisis del Caso Bancamiga en Venezuela',
      res_modal_m1_val: '3,54 %',
      res_modal_m1_lbl: 'Participación en banca privada',
      res_modal_m2_val: '5.º lugar',
      res_modal_m2_lbl: 'Ranking bancario nacional',
      res_meta_inst_lbl: 'Institución y título',
      res_meta_inst_val: 'Universidad Católica Andrés Bello (UCAB) · Licenciatura en Comunicación Social (Mención Mercadeo y Producción Audiovisual)',
      res_meta_focus_lbl: 'Enfoque estratégico',
      res_meta_focus_val: 'Posicionamiento disruptivo de marca, innovación financiera ágil y ecosistemas digitales centrados en el cliente en Venezuela.',
      res_modal_desc: 'Publicada por la Universidad Católica Andrés Bello (UCAB), esta tesis de grado examina cómo el posicionamiento disruptivo, la adopción ágil de productos digitales y una estrategia centrada en el cliente impulsaron el crecimiento de Bancamiga dentro de un entorno financiero altamente regulado.',
      res_modal_cta: 'Leer y descargar tesis completa en Saber UCAB ↗',
      res_modal_print: 'Guardar resumen académico (PDF)',

      cv_modal_kicker: 'CURRÍCULUM EJECUTIVO',
      cv_modal_title: 'Alessia Andrea Iachini Silva — Síntesis Curricular',
      cv_modal_exp: '<strong style="color:var(--ink-dark)">Trayectoria:</strong> Vicepresidenta Ejecutiva en MDA Televisión (2021–2026) · Fundadora y Estratega Principal de Agencia de Marketing · Creadora y Conductora Ejecutiva de «El Caraqueño» · Productora Ejecutiva del cortometraje «Regresa Pronto».',
      cv_modal_edu: '<strong style="color:var(--ink-dark)">Formación y credenciales:</strong> Primera Delegada Venezolana en Cannes Lions RHSA (2025) y Mentora Cohorte 2026 · Maestría en Mercadeo (Master in Marketing) — IESA (en curso) · Licenciatura en Comunicación Social (Mención Mercadeo y Producción Audiovisual) — UCAB · Certificado de Locución N.º 62.760 — UCV.',
      cv_modal_print: 'Imprimir / Guardar síntesis (PDF)',
      cv_modal_req: 'Solicitar CV oficial por correo',

      map_kicker: 'NAVEGACIÓN EDITORIAL · ALESSIA IACHINI',
      map_title: 'Índice Completo del Portafolio (6 Secciones)',
      map_desc: 'Desplázate directamente hacia cualquier sección del portafolio oficial de Alessia Iachini:',
      map_s1_t: 'Portada y Presentación Oficial en Video',
      map_s1_d: 'Titular, manifiesto profesional, retrato editorial y video oficial de postulación a Cannes Lions (01:39).',
      map_s2_t: 'Perfil Ejecutivo y Servicios Estratégicos',
      map_s2_d: 'Reseña biográfica, hitos clave de trayectoria y estructura de servicios en tres pilares.',
      map_s3_t: 'Casos de Estudio Seleccionados (4 Proyectos)',
      map_s3_d: 'Ron Roble, MDA Televisión, «El Caraqueño» y cortometraje «Regresa Pronto».',
      map_s4_t: 'Marca Personal y Divulgación en Mercadeo',
      map_s4_d: 'Secuencia flotante de piezas estratégicas con reproducción HD nativa y enlace directo a Instagram.',
      map_s5_t: 'Reconocimientos, Prensa Verificada y Formación',
      map_s5_d: 'Cannes Lions RHSA 2025 y mentoría 2026, enlaces de prensa seleccionados, visor de tesis UCAB, Maestría en Mercadeo IESA y Constancia UCV en PDF.',
      map_s6_t: 'Cierre Institucional y Contacto Directo',
      map_s6_d: 'Correo directo, síntesis curricular, video de postulación a Cannes Lions, Instagram y LinkedIn.',
    },
  };

  /* ------------------------------------------------------------------------
     3. CASE STUDIES DATASET (ALL REAL ARCHIVE MEDIA · ZERO DUPLICATES)
     ------------------------------------------------------------------------ */
  const CASE_STUDIES = [
    {
      id: 'ron-roble',
      num: '01',
      category: 'brand',
      cover: MEDIA.ronCoverHorizontal,
      coverPos: 'center center',
      en: {
        title: 'Ron Roble — Brigadeiro Roble',
        subtitle: 'Co-Branding & Strategic Marketing Experience',
        role: 'Marketing Advisor & Brand Strategist',
        timeline: 'Father’s Day Campaign · Brand Experience',
        synopsis: 'Design and execution of a marketing experience across strategic locations and a VIP evening at Vista Alegre, curating product staging and direct conversion measurement (+20%).',
        fullStory: 'Conceived and directed the Father’s Day co-branding alliance uniting Ron Roble’s ultra-premium rum portfolio with Mónica Gentil — a leading figure in fine pastry. Designed and executed a marketing experience across strategic touchpoints and a VIP evening at Vista Alegre, overseeing product staging and direct conversion tracking (+20%).',
        metrics: [
          { value: '+20%', label: 'Direct Conversion Lift' },
          { value: '2', label: 'Prestige Brands Allied' },
        ],
        mediaLayout: 'reels-5-plus-photos',
        reels: [
          { title: 'Behind the Strategy: Ron Roble × Mónica Gentil', img: MEDIA.ronPoster1, videoSrc: MEDIA.ronVid1 },
          { title: '«Sweet & Robust» — Father’s Day Edition Launch', img: MEDIA.ronPoster2, videoSrc: MEDIA.ronVid2 },
          { title: 'Mónica Gentil — Fine Pastry & Rum Pairing', img: MEDIA.ronPoster3, videoSrc: MEDIA.ronVid3 },
          { title: 'Official Father’s Day Limited Gift Box', img: MEDIA.ronPoster4, videoSrc: MEDIA.ronVid4 },
          { title: 'Vista Alegre — VIP Evening Marketing Experience', img: MEDIA.ronPoster5, videoSrc: MEDIA.ronVid5 },
        ],
        photos: [
          { alt: 'Ron Roble Maestro — Editorial Product Photography', img: MEDIA.ronPhoto1, pos: 'center 55%' },
          { alt: 'Father’s Day Product Staging & Packaging', img: MEDIA.ronPhoto2, pos: 'center 55%' },
          { alt: 'Mónica Gentil at Vista Alegre VIP Evening', img: MEDIA.ronPhoto3, pos: 'center 28%' },
        ],
      },
      es: {
        title: 'Ron Roble — Brigadeiro Roble',
        subtitle: 'Co-Branding y Experiencia de Marketing',
        role: 'Asesora de Marketing y Estratega de Marca',
        timeline: 'Campaña Día del Padre · Experiencia de Marca',
        synopsis: 'Diseño y ejecución de una experiencia de marketing en puntos estratégicos y una velada VIP en Vista Alegre, cuidando la puesta en escena del producto y la medición directa de conversión (+20%).',
        fullStory: 'Alianza estratégica de co-branding para el Día del Padre entre Ron Roble y Mónica Gentil, referente de pastelería de alta gama. Diseño y ejecución de una experiencia de marketing en puntos estratégicos y una velada VIP en Vista Alegre, cuidando la puesta en escena del producto, la narrativa visual y la medición directa de conversión (+20%).',
        metrics: [
          { value: '+20 %', label: 'Incremento en conversión directa' },
          { value: '2', label: 'Marcas de prestigio aliadas' },
        ],
        mediaLayout: 'reels-5-plus-photos',
        reels: [
          { title: 'Detrás de la estrategia: Ron Roble × Mónica Gentil', img: MEDIA.ronPoster1, videoSrc: MEDIA.ronVid1 },
          { title: '«Dulce y robusto» — Lanzamiento Día del Padre', img: MEDIA.ronPoster2, videoSrc: MEDIA.ronVid2 },
          { title: 'Maridaje de alta gama con Mónica Gentil', img: MEDIA.ronPoster3, videoSrc: MEDIA.ronVid3 },
          { title: 'El mejor postre para papá — Edición limitada', img: MEDIA.ronPoster4, videoSrc: MEDIA.ronVid4 },
          { title: 'Vista Alegre — Cobertura de la velada VIP', img: MEDIA.ronPoster5, videoSrc: MEDIA.ronVid5 },
        ],
        photos: [
          { alt: 'Fotografía editorial de producto — Ron Roble Maestro', img: MEDIA.ronPhoto1, pos: 'center 55%' },
          { alt: 'Puesta en escena y empaque del Día del Padre', img: MEDIA.ronPhoto2, pos: 'center 55%' },
          { alt: 'Mónica Gentil en la velada VIP de Vista Alegre', img: MEDIA.ronPhoto3, pos: 'center 28%' },
        ],
      },
    },
    {
      id: 'mda-tv',
      num: '02',
      category: 'tv',
      cover: MEDIA.mdaCover,
      coverPos: 'center center',
      youtubeUrl: 'https://www.youtube.com/@mdatelevision/videos',
      en: {
        title: 'MDA Televisión',
        subtitle: 'Streaming Television',
        role: 'Executive Vice President (2021–2026)',
        timeline: '2021 – 2026 · Streaming Television',
        synopsis: 'Executive oversight of overall channel operations, multidisciplinary technical and creative team coordination, and strategic closure of commercial partnerships and sponsorships.',
        fullStory: 'As Executive Vice President of MDA Televisión, Alessia led three core operational pillars: supervision and control of overall streaming channel operations; end-to-end coordination of multidisciplinary technical and creative teams; and strategic development and closing of commercial alliances and corporate sponsorship agreements.',
        metrics: [
          { value: '+40%', label: 'Audience Engagement Growth' },
          { value: '+25%', label: 'Sponsorship Revenue Growth' },
          { value: 'VP', label: 'Executive Vice President' },
        ],
        mediaLayout: 'video-16x9-only',
        videos: [
          {
            title: 'MDA Televisión — Official Streaming Channel Reel',
            img: MEDIA.mdaVideoPoster,
            videoSrc: MEDIA.mdaVideo,
          },
        ],
      },
      es: {
        title: 'MDA Televisión',
        subtitle: 'Televisión Streaming',
        role: 'Vicepresidenta Ejecutiva (2021–2026)',
        timeline: '2021 – 2026 · Televisión Streaming',
        synopsis: 'Supervisión y control de la operativa general del canal, coordinación integral de equipos multidisciplinarios técnicos y creativos, y desarrollo y cierre estratégico de alianzas comerciales y patrocinios.',
        fullStory: 'Como Vicepresidenta Ejecutiva de MDA Televisión, lideró la operación del canal sobre tres pilares centrales: la supervisión y el control de la operativa general de la señal streaming; la coordinación integral de equipos multidisciplinarios técnicos y creativos; y el desarrollo y cierre estratégico de alianzas comerciales y acuerdos de patrocinio.',
        metrics: [
          { value: '+40 %', label: 'Crecimiento en interacción de audiencia' },
          { value: '+25 %', label: 'Incremento en acuerdos de patrocinio' },
          { value: 'VP', label: 'Vicepresidenta Ejecutiva' },
        ],
        mediaLayout: 'video-16x9-only',
        videos: [
          {
            title: 'MDA Televisión — Video Oficial del Canal Streaming',
            img: MEDIA.mdaVideoPoster,
            videoSrc: MEDIA.mdaVideo,
          },
        ],
      },
    },
    {
      id: 'el-caraqueno',
      num: '03',
      category: 'tv',
      cover: MEDIA.carCoverLogo,
      coverPos: 'center 32%',
      youtubeUrl: 'https://www.youtube.com/@elcaraquenove',
      en: {
        title: '«El Caraqueño»',
        subtitle: 'Digital Cultural Agenda → Flagship TV Program',
        role: 'Founder, Creative Director & Executive Host',
        timeline: '3-Year Organic Evolution · Digital & MDA Televisión',
        synopsis: 'Born as a digital cultural agenda covering Caracas’s gastronomy, arts, and entertainment scene, scaled organically into MDA Televisión’s flagship show with international celebrity interviews.',
        fullStory: '«El Caraqueño» began as a digital cultural agenda focused on Caracas’s gastronomic, artistic, and entertainment scene before scaling organically into the flagship television program of MDA Televisión under Alessia’s executive hosting. Its interview roster has featured national and international figures including Emmanuel, Víctor Muñoz, Bacilos, Lasso, Karina, Jorge Celedón, Jerry Rivera, Elvis Crespo, Santiago Cruz, Yordano, and Siudy Garrido, among others.',
        metrics: [
          { value: '+45%', label: 'Audience Growth (3 Years)' },
          { value: '+150K', label: 'Organic Digital Impressions' },
          { value: '11+ Stars', label: 'National & Global Interviews' },
        ],
        mediaLayout: 'caraqueno-videos-plus-photos',
        videos: [
          {
            title: '«El Caraqueño» — Official Show Opening (00:30)',
            img: MEDIA.carMacarenaPoster,
            videoSrc: MEDIA.carMacarenaVid,
          },
          {
            title: '«El Caraqueño» — Pitch Presentation',
            img: MEDIA.carIntroPoster,
            videoSrc: MEDIA.carIntroVid,
          },
        ],
        photos: [
          { alt: 'Broadcast Camera & Green-Screen Chroma Set', img: MEDIA.carOnSetCam, pos: 'center 32%' },
          { alt: 'Live Studio Production Monitor View', img: MEDIA.carChromaMonitor, pos: 'center 34%' },
        ],
      },
      es: {
        title: '«El Caraqueño»',
        subtitle: 'Agenda Cultural Digital → Programa Insignia de TV',
        role: 'Fundadora, Directora Creativa y Conductora Ejecutiva',
        timeline: 'Evolución orgánica · Digital y MDA Televisión',
        synopsis: 'Nació como agenda cultural digital dedicada a la movida gastronómica, artística y de entretenimiento en Caracas, y escaló hasta convertirse en el programa insignia de MDA Televisión bajo la conducción ejecutiva de Alessia.',
        fullStory: 'Concebido originalmente como una agenda cultural digital orientada a la movida gastronómica, artística y de entretenimiento en Caracas, «El Caraqueño» evolucionó de forma orgánica hasta consolidarse como programa insignia de MDA Televisión bajo la conducción ejecutiva de Alessia. Su cobertura de entrevistas reúne a personalidades de proyección nacional e internacional como Emmanuel, Víctor Muñoz, Bacilos, Lasso, Karina, Jorge Celedón, Jerry Rivera, Elvis Crespo, Santiago Cruz, Yordano y Siudy Garrido, entre otros.',
        metrics: [
          { value: '+45 %', label: 'Crecimiento de audiencia (3 años)' },
          { value: '+150.000', label: 'Impresiones orgánicas digitales' },
          { value: '11+ Figuras', label: 'Entrevistas nacionales e internacionales' },
        ],
        mediaLayout: 'caraqueno-videos-plus-photos',
        videos: [
          {
            title: '«El Caraqueño» — Intro Oficial del Programa (00:30)',
            img: MEDIA.carMacarenaPoster,
            videoSrc: MEDIA.carMacarenaVid,
          },
          {
            title: '«El Caraqueño» — Presentación Oficial (Pitch)',
            img: MEDIA.carIntroPoster,
            videoSrc: MEDIA.carIntroVid,
          },
        ],
        photos: [
          { alt: 'Grabación en set chroma con cámara profesional', img: MEDIA.carOnSetCam, pos: 'center 32%' },
          { alt: 'Monitoreo técnico de producción en estudio', img: MEDIA.carChromaMonitor, pos: 'center 34%' },
        ],
      },
    },
    {
      id: 'regresa-pronto',
      num: '04',
      category: 'film',
      cover: MEDIA.filmMonitor,
      coverPos: 'center 34%',
      en: {
        title: 'Short Film «Regresa Pronto»',
        subtitle: 'Independent Cinema Production',
        role: 'Executive Producer',
        timeline: 'Film Production & Festival Circuit',
        synopsis: 'Financial and managerial leadership raising 100% of the production budget ($10,000+ USD) via commercial sponsorships and private investors, paired with more than 5 press mentions.',
        fullStory: 'Directed financial structuring, sponsorship packaging, investor pitching, set logistics, and media relations for the short film «Regresa Pronto» (premiered at Centro Cultural Chacao). Secured 100% of the $10,000+ USD budget and positioned the production in national media with more than 5 press mentions.',
        metrics: [
          { value: '100%', label: 'Budget Raised ($10,000+ USD)' },
          { value: '5+', label: 'More Than 5 Press Mentions' },
          { value: 'Festival', label: 'Official PR Circuit' },
        ],
        mediaLayout: 'film-poster-still-trailer-press',
        videos: [
          {
            title: '«Regresa Pronto» — Official Short Film Teaser Trailer',
            img: MEDIA.filmTrailerPoster,
            videoSrc: MEDIA.filmTrailerVid,
          },
        ],
        stills: [
          { alt: 'On-Set Executive Producer Portrait', img: MEDIA.filmPortrait, pos: 'center 22%' },
          { alt: 'Camera Unit & Lighting Production Behind the Scenes', img: MEDIA.filmCamera, pos: 'center 28%' },
        ],
        pressLinks: [
          {
            outlet: 'El Diario',
            title: 'Son Cortos: UCAB’s initiative to cultivate new generations of filmmakers',
            url: 'https://eldiario.com/2025/01/28/son-cortos-iniciativa-ucab-cultivar-nuevas-generaciones-de-cineastas/',
          },
        ],
      },
      es: {
        title: 'Cortometraje «Regresa Pronto»',
        subtitle: 'Producción Cinematográfica Independiente',
        role: 'Productora Ejecutiva',
        timeline: 'Producción y Circuito de Festivales',
        synopsis: 'Liderazgo gerencial y financiero con el levantamiento del 100 % del presupuesto ($10.000+ USD) mediante patrocinios e inversionistas privados, junto a una gira de medios con más de 5 menciones en prensa.',
        fullStory: 'Dirección gerencial, financiera y de relaciones públicas del cortometraje «Regresa Pronto» (estrenado en el Centro Cultural Chacao). Estructuración de alianzas y patrocinios comerciales que permitieron cubrir el 100 % del presupuesto ($10.000+ USD) y posicionar la obra en medios nacionales con más de 5 menciones en prensa.',
        metrics: [
          { value: '100 %', label: 'Presupuesto cubierto ($10.000+ USD)' },
          { value: '5+', label: 'Más de 5 menciones en prensa' },
          { value: 'Festivales', label: 'Gira y relaciones públicas' },
        ],
        mediaLayout: 'film-poster-still-trailer-press',
        videos: [
          {
            title: '«Regresa Pronto» — Tráiler Oficial del Cortometraje',
            img: MEDIA.filmTrailerPoster,
            videoSrc: MEDIA.filmTrailerVid,
          },
        ],
        stills: [
          { alt: 'Retrato en set — Producción ejecutiva', img: MEDIA.filmPortrait, pos: 'center 22%' },
          { alt: 'Unidad de cámara y dirección en set', img: MEDIA.filmCamera, pos: 'center 28%' },
        ],
        pressLinks: [
          {
            outlet: 'El Diario',
            title: 'Son Cortos: la iniciativa de la UCAB para cultivar nuevas generaciones de cineastas',
            url: 'https://eldiario.com/2025/01/28/son-cortos-iniciativa-ucab-cultivar-nuevas-generaciones-de-cineastas/',
          },
        ],
      },
    },
  ];

  /* ------------------------------------------------------------------------
     4. SECTION 04 — PERSONAL BRAND & MARKETING EDUCATION REELS (4 REAL VIDEOS)
     ------------------------------------------------------------------------ */
  const EDUCATION_REELS = [
    {
      id: 'edu-1',
      img: MEDIA.eduPoster1,
      videoSrc: MEDIA.eduVid1,
      en: { title: 'Building a Strategy & Marketing Community' },
      es: { title: 'Construir una comunidad con criterio estratégico' },
    },
    {
      id: 'edu-2',
      img: MEDIA.eduPoster2,
      videoSrc: MEDIA.eduVid2,
      en: { title: 'Cannes Lions Reflections: FOMO, Creativity & Execution' },
      es: { title: 'Cannes Lions: FOMO, creatividad y ejecución real' },
    },
    {
      id: 'edu-3',
      img: MEDIA.eduPoster3,
      videoSrc: MEDIA.eduVid3,
      en: { title: 'Marketing Is Not a Trick: Organic vs. Paid Strategy' },
      es: { title: 'El mercadeo no es un truco: orgánico frente a pauta' },
    },
    {
      id: 'edu-4',
      img: MEDIA.eduPoster4,
      videoSrc: MEDIA.eduVid4,
      en: { title: 'Does Marketing Really Sell? Strategy Over Noise' },
      es: { title: '¿El mercadeo realmente sirve para vender?' },
    },
  ];

  /* ------------------------------------------------------------------------
     5. SECTION 05A — CURATED PRESS CLIPPINGS & LIVE ARTICLE LINKS (ALESSIA BRIEF)
     ------------------------------------------------------------------------ */
  const PRESS_CLIPPINGS = [
    {
      outlet: 'PUBLICIDAD Y MERCADEO · P&M',
      date: 'Mar 2025',
      en: 'Road to Cannes Lions 2025 — Alessia Iachini represents Venezuela at the Roger Hatchuel Academy',
      es: 'Rumbo a Cannes Lions 2025',
      url: 'https://www.publicidadymercadeo.net/rumbo-a-cannes-lion-2025/',
    },
    {
      outlet: 'EL IMPULSO · VENEZUELA',
      date: 'Mar 2025',
      en: 'UCAB Social Communication student to participate in the Cannes Lions advertising festival',
      es: 'Estudiante de Comunicación Social de la UCAB participará en festival publicitario de Cannes',
      url: 'https://www.elimpulso.com/2025/03/19/estudiante-de-comunicacion-social-de-la-ucab-participara-en-festival-publicitario-de-cannes-19mar/',
    },
    {
      outlet: 'BANCA Y NEGOCIOS',
      date: 'Mar 2025',
      en: 'Venezuela returns to the Cannes Lions 2025 International Festival of Creativity',
      es: 'Venezuela regresa al festival de creatividad publicitaria Cannes Lions 2025',
      url: 'https://www.bancaynegocios.com/venezuela-regresa-al-festival-de-creatividad-publicitaria-cannes-lions-2025/',
    },
    {
      outlet: 'ADLATINA · LATAM',
      date: '2025',
      en: 'The rebirth of Venezuela at Cannes Lions',
      es: 'El renacer de Venezuela en Cannes',
      url: 'https://www.adlatina.com/publicidad/el-renacer-de-venezuela-en-cannes',
    },
    {
      outlet: 'VPITV · ENTREVISTA',
      date: '2025',
      en: 'First Venezuelan delegate at Cannes Lions: Alessia Iachini',
      es: 'Primera venezolana en Cannes Lions: Alessia Iachini',
      url: 'https://vpitv.com/programas/primera-venezolana-en-cannes-lions-alessia-iachini/',
    },
  ];

  /* ------------------------------------------------------------------------
     STATE
     ------------------------------------------------------------------------ */
  let currentLang = 'en';
  let activeCaseIndex = 0;
  let videoTimer = null;
  let isMarqueePaused = false;

  /* ------------------------------------------------------------------------
     DOM HELPERS
     ------------------------------------------------------------------------ */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  function showToast(msg) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toast.classList.remove('is-visible'), 2800);
  }

  /* ------------------------------------------------------------------------
     RENDER FUNCTIONS
     ------------------------------------------------------------------------ */
  function renderCases() {
    const grid = $('#cases-grid');
    if (!grid) return;
    const t = I18N[currentLang];
    const activeFilter = $('.filter-btn.is-active')?.dataset.filter || 'all';
    const ytLabel = currentLang === 'es' ? 'Canal de YouTube' : 'YouTube Channel';

    grid.innerHTML = CASE_STUDIES.map((cs, idx) => {
      const c = cs[currentLang];
      const hidden = activeFilter !== 'all' && cs.category !== activeFilter ? ' is-hidden' : '';
      return `
        <article class="case-card${hidden}" data-case-idx="${idx}" data-category="${cs.category}" tabindex="0" role="button" aria-label="${c.title}">
          <div class="case-media">
            <img src="${cs.cover}" alt="${c.title}" style="object-position:${cs.coverPos || 'center center'}" loading="lazy" />
            <div class="case-media-overlay">
              <div class="case-media-top">
                <span class="case-num-badge">CASE ${cs.num}</span>
                <span class="case-hover-iso" aria-hidden="true">
                  <svg viewBox="0 0 550 562"><use href="#brand-isotipo"></use></svg>
                </span>
              </div>
            </div>
          </div>
          <div class="case-body">
            <span class="case-role">${c.role}</span>
            <h3 class="case-title">${c.title}</h3>
            <p class="case-subtitle-cat">${c.subtitle}</p>
            <p class="case-synopsis">${c.synopsis}</p>
            <div class="case-metrics-row">
              ${c.metrics.slice(0, 2).map(m => `
                <div class="case-metric">
                  <strong>${m.value}</strong>
                  <span>${m.label}</span>
                </div>
              `).join('')}
            </div>
            <div class="case-cta-row">
              <span class="case-cta-open">
                <span>${t.open_case}</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
              </span>
              ${cs.youtubeUrl ? `
                <a class="case-yt-btn" href="${cs.youtubeUrl}" target="_blank" rel="noopener noreferrer" aria-label="${c.title} — ${ytLabel}">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3.02 3.02 0 00-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.56A3.02 3.02 0 00.5 6.2 31.6 31.6 0 000 12a31.6 31.6 0 00.5 5.8 3.02 3.02 0 002.12 2.14c1.88.56 9.38.56 9.38.56s7.5 0 9.38-.56a3.02 3.02 0 002.12-2.14A31.6 31.6 0 0024 12a31.6 31.6 0 00-.5-5.8zM9.75 15.52V8.48L15.82 12l-6.07 3.52z"/></svg>
                  <span>${ytLabel} ↗</span>
                </a>
              ` : ''}
            </div>
          </div>
        </article>
      `;
    }).join('');

    $$('.case-yt-btn', grid).forEach(link => {
      link.addEventListener('click', e => e.stopPropagation());
    });

    $$('.case-card', grid).forEach(card => {
      const open = () => openCaseDrawer(Number(card.dataset.caseIdx));
      card.addEventListener('click', open);
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
      });
    });
  }

  function renderEducationReels() {
    const track = $('#reels-track');
    if (!track) return;

    // Seamless 2-copy loop for continuous left-to-right floating marquee (clean video tiles — no gradient or text overlay)
    const items = [...EDUCATION_REELS, ...EDUCATION_REELS];

    track.innerHTML = items.map((r, loopIdx) => {
      const origIdx = loopIdx % EDUCATION_REELS.length;
      const data = r[currentLang];
      const isDuplicate = loopIdx >= EDUCATION_REELS.length;
      return `
        <article class="reel-card" data-reel-idx="${origIdx}" style="--bob-i:${loopIdx % 4}" tabindex="${isDuplicate ? '-1' : '0'}" role="button" aria-label="${data.title}" ${isDuplicate ? 'aria-hidden="true"' : ''}>
          <img src="${r.img}" alt="${data.title}" decoding="async" />
          <div class="reel-overlay">
            <div class="reel-play-center" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg>
            </div>
          </div>
        </article>
      `;
    }).join('');

    $$('.reel-card', track).forEach(card => {
      const idx = Number(card.dataset.reelIdx);
      const trigger = () => {
        const r = EDUCATION_REELS[idx];
        const d = r[currentLang];
        openVideoModal({
          title: d.title,
          poster: r.img,
          videoSrc: r.videoSrc,
          vertical: true,
        });
      };
      card.addEventListener('click', trigger);
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); trigger(); }
      });
    });
  }

  function renderPressClippings() {
    const track = $('#press-track');
    if (!track) return;
    const t = I18N[currentLang];
    track.innerHTML = PRESS_CLIPPINGS.map(p => `
      <a class="press-card" href="${p.url}" target="_blank" rel="noopener noreferrer">
        <div class="press-outlet">
          <span>${p.outlet}</span>
          <span>${p.date}</span>
        </div>
        <h5>${p[currentLang]}</h5>
        <span class="press-link-row">
          ${t.press_read}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7M7 7h10v10"/></svg>
        </span>
      </a>
    `).join('');
  }

  function syncMarqueeToggleLabel() {
    const btn = $('#reels-toggle-motion');
    const span = btn?.querySelector('span');
    if (!btn || !span) return;
    const t = I18N[currentLang];
    span.textContent = isMarqueePaused ? t.reels_resume : t.reels_pause;
    btn.setAttribute('aria-pressed', String(isMarqueePaused));
  }

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    const dict = I18N[lang];

    $$('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) {
        if (el.dataset.i18nHtml === 'true') {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    $$('.lang-btn').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.lang === lang);
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
    });

    renderCases();
    renderEducationReels();
    renderPressClippings();
    syncMarqueeToggleLabel();

    if ($('#case-drawer')?.classList.contains('is-open')) {
      populateCaseDrawer(activeCaseIndex);
    }
  }

  /* ------------------------------------------------------------------------
     FULL-SCREEN CASE STUDY DRAWER
     ------------------------------------------------------------------------ */
  function renderReelCardHTML(r, ri) {
    return `
      <div class="drawer-reel-9x16" data-play-reel="${ri}" tabindex="0" role="button" aria-label="${r.title}">
        <img src="${r.img}" alt="${r.title}" loading="lazy" />
        <div class="video-tile-overlay">
          <div class="reel-play-center"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg></div>
        </div>
      </div>
    `;
  }

  function renderWideVideoCardHTML(v, vi) {
    return `
      <div class="drawer-video-16x9" data-play-video="${vi}" tabindex="0" role="button" aria-label="${v.title}">
        <img src="${v.img}" alt="${v.title}" />
        <div class="video-tile-overlay">
          <div class="reel-play-center"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg></div>
        </div>
      </div>
    `;
  }

  function populateCaseDrawer(idx) {
    activeCaseIndex = (idx + CASE_STUDIES.length) % CASE_STUDIES.length;
    const cs = CASE_STUDIES[activeCaseIndex];
    const c = cs[currentLang];
    const t = I18N[currentLang];
    const body = $('#drawer-body');
    const indicator = $('#drawer-case-indicator');
    if (indicator) indicator.textContent = `${currentLang === 'es' ? 'CASO' : 'CASE'} ${cs.num} / 0${CASE_STUDIES.length}`;

    let mediaHTML = '';

    if (c.mediaLayout === 'reels-5-plus-photos') {
      mediaHTML = `
        <div>
          <div class="drawer-section-label">
            <span>${t.drawer_media_head}</span>
          </div>
          <div class="drawer-reels-3" style="margin-bottom:16px">
            ${c.reels.slice(0, 3).map((r, ri) => renderReelCardHTML(r, ri)).join('')}
          </div>
          <div class="drawer-reels-2" style="margin-bottom:22px">
            ${c.reels.slice(3, 5).map((r, ri) => renderReelCardHTML(r, ri + 3)).join('')}
          </div>
          <div class="drawer-photos-row">
            ${c.photos.map(ph => `
              <div class="drawer-media-tile" style="aspect-ratio:4/5" data-lightbox-src="${ph.img}">
                <img src="${ph.img}" alt="${ph.alt}" style="object-position:${ph.pos || 'center center'}" loading="lazy" />
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else if (c.mediaLayout === 'video-16x9-only') {
      mediaHTML = `
        <div>
          <div class="drawer-section-label">
            <span>${t.drawer_media_head}</span>
          </div>
          <div class="drawer-videos-stack">
            ${(c.videos || []).map((v, vi) => renderWideVideoCardHTML(v, vi)).join('')}
          </div>
        </div>
      `;
    } else if (c.mediaLayout === 'caraqueno-videos-plus-photos') {
      mediaHTML = `
        <div>
          <div class="drawer-section-label">
            <span>${t.drawer_media_head}</span>
          </div>
          <div class="drawer-videos-stack" style="margin-bottom:18px">
            ${(c.videos || []).map((v, vi) => renderWideVideoCardHTML(v, vi)).join('')}
          </div>
          <div class="drawer-photos-2">
            ${(c.photos || []).map(ph => `
              <div class="drawer-media-tile" style="aspect-ratio:3/4" data-lightbox-src="${ph.img}">
                <img src="${ph.img}" alt="${ph.alt}" style="object-position:${ph.pos || 'center 22%'}" loading="lazy" />
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else if (c.mediaLayout === 'film-poster-still-trailer-press') {
      mediaHTML = `
        <div>
          <div class="drawer-section-label">
            <span>${t.drawer_media_head}</span>
          </div>
          <div class="drawer-videos-stack" style="margin-bottom:18px">
            ${(c.videos || []).map((v, vi) => renderWideVideoCardHTML(v, vi)).join('')}
          </div>
          <div class="drawer-photos-2" style="margin-bottom:18px">
            ${c.stills.map(st => `
              <div class="drawer-media-tile" style="aspect-ratio:4/3" data-lightbox-src="${st.img}">
                <img src="${st.img}" alt="${st.alt}" style="object-position:${st.pos || 'center 24%'}" loading="lazy" />
              </div>
            `).join('')}
          </div>
          <div class="case-press-bar">
            <span class="case-press-bar-label">${currentLang === 'es' ? 'Cobertura de prensa' : 'Press coverage'}</span>
            <div class="case-press-links-grid">
              ${(c.pressLinks || []).map(item => `
                <a class="case-press-btn" href="${item.url}" target="_blank" rel="noopener noreferrer">
                  <strong>${item.outlet}</strong>
                  <span>${item.title}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }

    const ytDrawerLabel = currentLang === 'es' ? 'Visitar canal oficial de YouTube' : 'Visit Official YouTube Channel';

    body.innerHTML = `
      <div>
        <span class="case-role">${c.subtitle}</span>
        <h2 class="drawer-hero-title">${c.title}</h2>
        <div class="drawer-meta-grid">
          <div>
            <small>${t.drawer_role}</small>
            <strong>${c.role}</strong>
          </div>
          <div>
            <small>${t.drawer_scope}</small>
            <strong>${c.timeline}</strong>
          </div>
          <div>
            <small>${t.drawer_impact}</small>
            <strong style="color:var(--brand-primary)">${c.metrics[0].value} · ${c.metrics[0].label}</strong>
          </div>
        </div>
        ${cs.youtubeUrl ? `
          <div class="drawer-yt-row">
            <a class="case-yt-btn" href="${cs.youtubeUrl}" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3.02 3.02 0 00-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.56A3.02 3.02 0 00.5 6.2 31.6 31.6 0 000 12a31.6 31.6 0 00.5 5.8 3.02 3.02 0 002.12 2.14c1.88.56 9.38.56 9.38.56s7.5 0 9.38-.56a3.02 3.02 0 002.12-2.14A31.6 31.6 0 0024 12a31.6 31.6 0 00-.5-5.8zM9.75 15.52V8.48L15.82 12l-6.07 3.52z"/></svg>
              <span>${ytDrawerLabel} ↗</span>
            </a>
          </div>
        ` : ''}
      </div>

      <div style="display:grid;grid-template-columns:repeat(${c.metrics.length},minmax(0,1fr));gap:14px">
        ${c.metrics.map(m => `
          <div class="research-metric-box">
            <strong>${m.value}</strong>
            <span>${m.label}</span>
          </div>
        `).join('')}
      </div>

      <div>
        <div class="drawer-section-label"><span>${t.drawer_strategy}</span></div>
        <p style="font-size:1.02rem;font-weight:300;line-height:1.75;color:var(--ink-muted)">${c.fullStory}</p>
      </div>

      ${mediaHTML}
    `;

    $$('[data-play-reel]', body).forEach(el => {
      const launch = () => {
        const r = c.reels[Number(el.dataset.playReel)];
        openVideoModal({
          title: `${c.title} — ${r.title}`,
          poster: r.img,
          videoSrc: r.videoSrc,
          vertical: true,
        });
      };
      el.addEventListener('click', launch);
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); launch(); }
      });
    });

    $$('[data-play-video]', body).forEach(el => {
      const launch = () => {
        const v = c.videos?.[Number(el.dataset.playVideo)];
        if (!v) return;
        openVideoModal({
          title: v.title,
          poster: v.img,
          videoSrc: v.videoSrc,
          vertical: false,
        });
      };
      el.addEventListener('click', launch);
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); launch(); }
      });
    });

    wireLightboxTargets(body);

    $('#case-drawer').scrollTop = 0;
  }

  function openCaseDrawer(idx) {
    populateCaseDrawer(idx);
    $('#drawer-backdrop').classList.add('is-open');
    $('#case-drawer').classList.add('is-open');
    document.body.classList.add('modal-open');
  }

  function closeCaseDrawer() {
    $('#drawer-backdrop').classList.remove('is-open');
    $('#case-drawer').classList.remove('is-open');
    if (!$('.center-modal.is-open')) document.body.classList.remove('modal-open');
  }

  /* ------------------------------------------------------------------------
     CENTER MODALS (CLEAN FRAMELESS VIDEO PLAYER & PURE PHOTO LIGHTBOX)
     ------------------------------------------------------------------------ */
  function stopActiveVideo() {
    clearInterval(videoTimer);
    const videoEl = $('#video-player-el');
    if (videoEl) {
      try {
        videoEl.pause();
        videoEl.removeAttribute('src');
        videoEl.load();
      } catch (_) {}
    }
  }

  function openModalById(id) {
    closeAllCenterModals(false);
    $('#modal-backdrop').classList.add('is-open');
    const modal = $(`#${id}`);
    if (modal) modal.classList.add('is-open');
    document.body.classList.add('modal-open');
  }

  function closeAllCenterModals(unlockBody = true) {
    stopActiveVideo();
    $$('.center-modal.is-open').forEach(m => m.classList.remove('is-open'));
    $('#modal-backdrop').classList.remove('is-open');
    if (unlockBody && !$('#case-drawer')?.classList.contains('is-open')) {
      document.body.classList.remove('modal-open');
    }
  }

  function openVideoModal({ title, poster, videoSrc, vertical }) {
    openModalById('video-modal');

    const modal = $('#video-modal');
    const stage = $('#video-stage');
    const videoEl = $('#video-player-el');
    const posterImg = $('#video-modal-poster');

    if (modal && title) modal.setAttribute('aria-label', title);
    stage.classList.toggle('is-vertical', Boolean(vertical));

    if (videoSrc && videoEl) {
      stage.classList.add('has-real-video');
      videoEl.poster = poster || '';
      videoEl.src = videoSrc;
      videoEl.load();
      videoEl.play().catch(() => {});
    } else {
      stage.classList.remove('has-real-video');
      if (posterImg) posterImg.src = poster || MEDIA.mdaCover;
    }
  }

  function openPhotoLightbox(src, altText) {
    const img = $('#photo-modal-img');
    if (img) {
      img.src = src;
      img.alt = altText || 'Alessia Iachini';
    }
    openModalById('photo-modal');
  }

  function wireLightboxTargets(root = document) {
    $$('[data-lightbox-src]', root).forEach(el => {
      if (el.dataset.lightboxWired === '1') return;
      el.dataset.lightboxWired = '1';
      el.addEventListener('click', () => {
        const src = el.getAttribute('data-lightbox-src');
        const innerImg = el.tagName === 'IMG' ? el : $('img', el);
        const alt = innerImg?.getAttribute('alt') || '';
        if (src) openPhotoLightbox(src, alt);
      });
    });
  }

  /* ------------------------------------------------------------------------
     CURSOR & MOBILE TOUCH-REACTIVE BLUE AURA GRADIENT (.aura-stage)
     ------------------------------------------------------------------------ */
  function initCursorAuraGlow() {
    const stages = $$('.aura-stage');
    if (!stages.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const isTouchEnv = window.matchMedia('(hover: none)').matches || window.innerWidth <= 1120;

    stages.forEach((stage, stageIdx) => {
      const glow = $('.aura-cursor-glow', stage);
      if (!glow) return;

      let targetX = 62;
      let targetY = 44;
      let currentX = 62;
      let currentY = 44;
      let rafId = null;
      let userInteracting = false;
      let touchTimeout = null;

      const animate = () => {
        currentX += (targetX - currentX) * 0.11;
        currentY += (targetY - currentY) * 0.11;
        glow.style.setProperty('--mx', `${currentX.toFixed(2)}%`);
        glow.style.setProperty('--my', `${currentY.toFixed(2)}%`);

        if (Math.abs(targetX - currentX) > 0.08 || Math.abs(targetY - currentY) > 0.08) {
          rafId = requestAnimationFrame(animate);
        } else {
          rafId = null;
        }
      };

      const startLoop = () => {
        if (!rafId) rafId = requestAnimationFrame(animate);
      };

      const trackPoint = (clientX, clientY) => {
        const rect = stage.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        targetX = Math.max(4, Math.min(96, ((clientX - rect.left) / rect.width) * 100));
        targetY = Math.max(4, Math.min(96, ((clientY - rect.top) / rect.height) * 100));
        userInteracting = true;
        stage.classList.add('is-pointer-active');
        startLoop();
      };

      stage.addEventListener('pointermove', e => {
        trackPoint(e.clientX, e.clientY);
      }, { passive: true });

      stage.addEventListener('pointerleave', () => {
        userInteracting = false;
        stage.classList.remove('is-pointer-active');
        targetX = 62;
        targetY = 44;
        startLoop();
      });

      // Mobile touch tracking so dragging/tapping on phones pulls the blue aura smoothly
      stage.addEventListener('touchstart', e => {
        if (e.touches && e.touches[0]) {
          clearTimeout(touchTimeout);
          trackPoint(e.touches[0].clientX, e.touches[0].clientY);
        }
      }, { passive: true });

      stage.addEventListener('touchmove', e => {
        if (e.touches && e.touches[0]) {
          clearTimeout(touchTimeout);
          trackPoint(e.touches[0].clientX, e.touches[0].clientY);
        }
      }, { passive: true });

      stage.addEventListener('touchend', () => {
        touchTimeout = setTimeout(() => {
          userInteracting = false;
          stage.classList.remove('is-pointer-active');
        }, 1600);
      }, { passive: true });

      // Smooth autonomous ambient drift on mobile/touchscreens so the blue glow visibly animates
      if (isTouchEnv) {
        const phase = stageIdx * 2.1;
        const driftLoop = (now) => {
          if (!userInteracting) {
            const t = now * 0.00055 + phase;
            const ax = 50 + Math.sin(t) * 28;
            const ay = 46 + Math.cos(t * 0.78) * 22;
            currentX += (ax - currentX) * 0.06;
            currentY += (ay - currentY) * 0.06;
            glow.style.setProperty('--mx', `${currentX.toFixed(2)}%`);
            glow.style.setProperty('--my', `${currentY.toFixed(2)}%`);
          }
          requestAnimationFrame(driftLoop);
        };
        requestAnimationFrame(driftLoop);
      }
    });
  }

  /* ------------------------------------------------------------------------
     SCROLL BEHAVIORS, HEADER THEME & REVEAL OBSERVERS
     ------------------------------------------------------------------------ */
  function initScrollAndObservers() {
    const progressBar = $('#scroll-progress');
    const header = $('#site-header');
    const heroIso = $('#hero-bg-isotipo');
    const sections = $$('main > section[id]');
    const navLinks = $$('.nav-link');

    const updateScroll = () => {
      const y = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      if (progressBar && docH > 0) {
        progressBar.style.width = `${Math.min(100, (y / docH) * 100)}%`;
      }

      if (heroIso && y < window.innerHeight * 1.4) {
        heroIso.style.transform = `translateY(calc(-50% + ${y * 0.16}px)) rotate(${y * 0.018}deg)`;
      }

      let currentSec = sections[0];
      const probeY = y + 96;
      for (const sec of sections) {
        if (sec.offsetTop <= probeY) currentSec = sec;
      }
      if (currentSec && header) {
        header.classList.toggle('is-light', currentSec.dataset.theme === 'light');
      }
      navLinks.forEach(link => {
        link.classList.toggle('is-active', link.getAttribute('href') === `#${currentSec?.id}`);
      });
    };

    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();

    const revObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.02, rootMargin: '0px 0px -20px 0px' });

    $$('[data-reveal]').forEach(el => revObs.observe(el));

    const numObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        const prefix = el.dataset.prefix || '';
        const decimals = Number(el.dataset.decimals || 0);
        const duration = 720;
        const start = performance.now();

        const step = (now) => {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 4);
          const val = (target * eased).toFixed(decimals);
          el.textContent = `${prefix}${val}${suffix}`;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        numObs.unobserve(el);
      });
    }, { threshold: 0.35 });

    $$('[data-count]').forEach(el => numObs.observe(el));
  }

  /* ------------------------------------------------------------------------
     WIRE ALL INTERACTIONS
     ------------------------------------------------------------------------ */
  function initInteractions() {
    // Language switcher
    $$('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
    });

    // Portfolio filters
    $$('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        $$('.filter-btn').forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        renderCases();
      });
    });

    // Hero, Header & Contact — Official Cannes Lions Application Video (01:39 · 16:9 HD)
    const openShowreel = () => openVideoModal({
      title: currentLang === 'en'
        ? 'Alessia Iachini — Cannes Lions RHSA 2025 Application Video'
        : 'Alessia Iachini — Video de Postulación a Cannes Lions RHSA 2025',
      poster: MEDIA.cannesAppPoster,
      videoSrc: MEDIA.cannesAppVideo,
      vertical: false,
    });

    $$('[data-open-reel]').forEach(btn => btn.addEventListener('click', openShowreel));

    // Drawer controls
    $('#drawer-close-btn')?.addEventListener('click', closeCaseDrawer);
    $('#drawer-backdrop')?.addEventListener('click', closeCaseDrawer);
    $('#drawer-prev-btn')?.addEventListener('click', () => populateCaseDrawer(activeCaseIndex - 1));
    $('#drawer-next-btn')?.addEventListener('click', () => populateCaseDrawer(activeCaseIndex + 1));

    // Center modal close
    $('#modal-backdrop')?.addEventListener('click', () => closeAllCenterModals());
    $$('[data-close-modal]').forEach(btn => btn.addEventListener('click', () => closeAllCenterModals()));

    // Floating Education Reels Pause/Resume toggle
    $('#reels-toggle-motion')?.addEventListener('click', () => {
      isMarqueePaused = !isMarqueePaused;
      $('#reels-marquee-viewport')?.classList.toggle('is-paused', isMarqueePaused);
      syncMarqueeToggleLabel();
    });

    // Cannes press carousel horizontal buttons
    const pressTrack = $('#press-track');
    $('#press-prev')?.addEventListener('click', () => pressTrack?.scrollBy({ left: -350, behavior: 'smooth' }));
    $('#press-next')?.addEventListener('click', () => pressTrack?.scrollBy({ left: 350, behavior: 'smooth' }));

    // Wire all static lightbox photographs on the page
    wireLightboxTargets(document);

    // UCAB Research Accordion + Modal
    const accBtn = $('#ucab-accordion-btn');
    const accPanel = $('#ucab-accordion-panel');
    accBtn?.addEventListener('click', () => {
      const expanded = accBtn.getAttribute('aria-expanded') === 'true';
      accBtn.setAttribute('aria-expanded', String(!expanded));
      accPanel.classList.toggle('is-open', !expanded);
    });
    $('#ucab-open-modal')?.addEventListener('click', () => openModalById('research-modal'));
    $('#ucab-card-open-thesis')?.addEventListener('click', () => openModalById('research-modal'));

    // CV Preview Modal
    $('#open-cv-modal')?.addEventListener('click', () => openModalById('cv-modal'));

    // Copy email
    $('#copy-email-btn')?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('soyalessiaiachini@gmail.com');
      } catch (_) {}
      showToast(I18N[currentLang].toast_copied);
    });

    // Editorial Site Index Modal
    $('#sitemap-fab')?.addEventListener('click', () => openModalById('sitemap-modal'));
    $$('[data-sitemap-jump]').forEach(link => {
      link.addEventListener('click', () => closeAllCenterModals());
    });

    // Mobile Menu
    const mobileOverlay = $('#mobile-nav-overlay');
    $('#mobile-menu-btn')?.addEventListener('click', () => {
      mobileOverlay.classList.add('is-open');
      document.body.classList.add('modal-open');
    });
    $('#mobile-nav-close')?.addEventListener('click', () => {
      mobileOverlay.classList.remove('is-open');
      document.body.classList.remove('modal-open');
    });
    $$('.mobile-nav-links a').forEach(a => {
      a.addEventListener('click', () => {
        mobileOverlay.classList.remove('is-open');
        document.body.classList.remove('modal-open');
      });
    });

    // Global Keyboard Shortcuts
    window.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        if ($('.center-modal.is-open')) {
          closeAllCenterModals();
        } else if ($('#case-drawer')?.classList.contains('is-open')) {
          closeCaseDrawer();
        } else if (mobileOverlay?.classList.contains('is-open')) {
          mobileOverlay.classList.remove('is-open');
          document.body.classList.remove('modal-open');
        }
      }
      if ($('#case-drawer')?.classList.contains('is-open') && !$('.center-modal.is-open')) {
        if (e.key === 'ArrowRight') populateCaseDrawer(activeCaseIndex + 1);
        if (e.key === 'ArrowLeft') populateCaseDrawer(activeCaseIndex - 1);
      }
    });
  }

  /* ------------------------------------------------------------------------
     BOOT
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    applyLanguage('en');
    initInteractions();
    initCursorAuraGlow();
    initScrollAndObservers();
  });
})();
