/* ==========================================================================
   ALESSIA IACHINI — OFFICIAL INTERACTIVE PORTFOLIO ENGINE (EN / ES)
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. REAL ASSETS FROM ALESSIA'S ARCHIVE + MDA TV PENDING PLACEHOLDERS
     ------------------------------------------------------------------------ */
  const MEDIA = {
    // Folder 02: Studio Portraits & Personal Brand
    heroPortrait: 'assets/img/retrato-01-hero.jpg',
    aboutMarketing: 'assets/img/retrato-05-marketing.jpg',
    aboutBooks: 'assets/img/retrato-06-libros.jpg',
    portraitPhone: 'assets/img/retrato-02-telefono.jpg',
    portraitIpad: 'assets/img/retrato-03-ipad.jpg',
    portraitGlasses: 'assets/img/retrato-04-lentes.jpg',

    // Folder 07: Official Cannes Lions RHSA 2025 Application Video (16:9 · 01:39)
    cannesAppVideo: 'assets/video/alessia-cannes-application.mp4',
    cannesAppPoster: 'assets/img/posters/poster-cannes-application.jpg',

    // Folder 03: Case 01 — Ron Roble — Brigadeiro Roble (3 Photos + 5 Real Reels)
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

    // Folder 04: Case 02 — MDA Televisión (Drive folder currently empty — editorial placeholders)
    mdaHero: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?auto=format&fit=crop&w=1200&q=85',
    mdaStill1: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1100&q=85',
    mdaStill2: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1100&q=85',

    // Folder 05: Case 03 — El Caraqueño (5 Real Studio & Chroma Set Photos)
    carOnSetCam: 'assets/img/caraqueno-01-camara-set.jpg',
    carLogoPortrait: 'assets/img/caraqueno-02-logo-retrato.jpg',
    carLogoSeated: 'assets/img/caraqueno-03-logo-sentada.jpg',
    carStudioMic: 'assets/img/caraqueno-04-microfono.jpg',
    carChromaMonitor: 'assets/img/caraqueno-05-chroma-monitor.jpg',

    // Folder 06: Case 04 — Cortometraje Regresa Pronto (1 Real 16:9 Trailer + 3 Real Stills)
    filmMonitor: 'assets/img/regresa-01-monitor-crew.jpg',
    filmCamera: 'assets/img/regresa-02-camara-crew.jpg',
    filmPortrait: 'assets/img/regresa-03-retrato-set.jpg',
    filmTrailerVid: 'assets/video/regresa-pronto-trailer.mp4',
    filmTrailerPoster: 'assets/img/posters/poster-regresa-trailer.jpg',

    // Folder 02: Section 04 — Personal Brand & Marketing Education Reels (4 Real 9:16 Videos)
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
      hero_manifesto: 'Shaping brands, narratives, and opportunities from Venezuela through empathy, strategic rigor, and resilience.',
      hero_cta_reel: 'Watch Cannes Application Video',
      hero_cta_work: 'Explore Selected Work',
      hero_slot_badge: 'ALESSIA IACHINI · EDITORIAL PORTRAIT',
      hero_reel_kicker: 'CANNES LIONS APPLICATION VIDEO',
      hero_reel_title: 'Official Video Presentation (01:39)',
      hero_cred_1: 'Journalist & Social Communicator (UCAB)',
      hero_cred_2: 'Boutique Marketing Agency Founder',
      hero_cred_3: 'Cannes Lions RHSA ’25 First Venezuelan Delegate',
      hero_cred_4: 'Executive Producer & Television Host',
      hero_scroll: 'Scroll to explore',

      about_kicker: 'EXECUTIVE PROFILE',
      about_statement: '<strong>Alessia Iachini</strong> bridges business strategy and creative direction — transforming cultural insight into high-impact brands, broadcast formats, and films.',
      about_p1: 'I am a Venezuelan journalist and Social Communicator (UCAB), brand strategist, creative director, executive producer, and television presenter with <strong>over five years of experience</strong> across broadcast media, audiovisual production, and commercial strategy.',
      about_p2: 'As the founder of a boutique marketing agency, I partner with heritage brands and emerging ventures to design campaigns that deliver measurable commercial growth. In 2025, I became the <strong>first Venezuelan delegate in history</strong> selected for the Cannes Lions Roger Hatchuel Student Academy — a milestone that fuels my active commitment to mentoring emerging creative leaders.',
      about_cap_1: 'PORTRAIT · BRAND STRATEGY',
      about_cap_2: 'STUDIO · STRATEGIC LEADERSHIP',
      tag_1: 'Brand Strategy',
      tag_2: 'Creative Direction',
      tag_3: 'Executive Production',
      tag_4: 'Television Host',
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
      imp_3_desc: 'First Venezuelan delegate selected to represent the country in the global academy program.',

      work_kicker: 'SELECTED CASE STUDIES',
      work_heading: 'Work built at the intersection of <strong>strategy & storytelling.</strong>',
      work_sub: 'Select any case study to explore native HD campaign videos, on-set photography, strategic context, and verified commercial impact.',
      flt_all: 'All Cases (4)',
      flt_brand: 'Brand Strategy',
      flt_tv: 'TV & Content',
      flt_film: 'Film Production',
      open_case: 'Explore Case Study',

      edu_kicker: 'PERSONAL BRAND & EDUCATION',
      edu_heading: 'Marketing strategy, <strong>decoded for founders & creatives.</strong>',
      edu_sub: 'Vertical 9:16 educational reels focused strictly on brand strategy, creative insight, and business clarity for emerging ventures (distinct from television hosting on «El Caraqueño»).',
      reels_pause: 'Pause Motion',
      reels_resume: 'Resume Motion',
      comm_title: 'Join the Marketing & Creative Leadership Community',
      comm_desc: 'Weekly strategic breakdowns, brand case analyses, and executive insights on Instagram.',
      comm_btn: 'Follow @soyalessiaiachini',

      rec_kicker: 'RECOGNITION, PRESS & CREDENTIALS',
      rec_heading: 'Global milestones, <strong>academic rigor & voice.</strong>',
      rec_sub: 'International festival representation, published banking marketing research, graduate business studies, and certified broadcasting credentials.',

      cannes_tag: 'GLOBAL MILESTONE · 2025',
      cannes_title: 'Cannes Lions Roger Hatchuel Student Academy',
      cannes_desc: 'Selected as the first Venezuelan delegate in the history of the global Cannes Lions student academy — representing emerging Latin American talent and mentoring new generations of strategists and communicators.',
      cannes_p1: 'PHOTO 01 / 04 · OFFICIAL CERTIFICATE',
      cannes_p2: 'PHOTO 02 / 04 · ACADEMY STAGE',
      cannes_p3: 'PHOTO 03 / 04 · WORKSHOP SESSIONS',
      cannes_p4: 'PHOTO 04 / 04 · GLOBAL COHORT 2025',
      cannes_p5: 'CANNES LIONS · LIVE TEAM PITCH',
      cannes_p6: 'FEVAP · KEYNOTE STAGE SPEAKER',
      press_heading: 'Press Clippings & Verified Media Coverage',
      press_read: 'Read publication',

      ucab_tag: 'PUBLISHED ACADEMIC RESEARCH · UCAB',
      ucab_block_title: 'Saber UCAB — Banking Case Study',
      ucab_archive_badge: 'UCAB GRADUATION ARCHIVE + RESEARCH CARD',
      ucab_title: 'Disruptive Marketing in the Banking Industry: Case Study of Bancamiga in Venezuela',
      ucab_m1_label: 'Private banking market share analyzed',
      ucab_m2_label: 'National banking ranking achieved',
      ucab_acc_btn: 'Executive Summary (Key Findings)',
      ucab_acc_text: 'An empirical investigation into how agile brand positioning, customer-centric service design, and omnichannel financial innovation propelled Bancamiga to a 3.54% share of the private banking sector and 5th place in Venezuela’s national banking ranking — offering a replicable blueprint for disruptive growth in emerging markets.',
      ucab_btn_repo: 'Access Saber UCAB Repository',
      ucab_btn_modal: 'Open Full Research Card',
      ucab_photo_cap: 'UCAB GRADUATION · CARACAS',

      cred_tag: 'ACADEMIC CREDENTIALS & CERTIFICATIONS',
      cred_title: 'Academic Rigor & Executive Mastery',
      iesa_badge: 'FEATURED · IN PROGRESS',
      iesa_title: 'Master in Marketing (Maestría en Mercadeo)',
      iesa_inst: 'IESA — Instituto de Estudios Superiores de Administración',
      iesa_desc: 'Pursuing graduate specialization in strategic marketing, consumer analytics, and executive brand management at Venezuela’s premier business school.',
      ucab_deg_badge: 'UNDERGRADUATE DEGREE',
      ucab_deg_title: 'B.A. in Social Communication',
      ucab_deg_inst: 'Universidad Católica Andrés Bello (UCAB)',
      ucab_deg_desc: 'Major in Integrated & Corporate Communications, combining journalistic rigor with institutional brand architecture.',
      ucv_badge: 'OFFICIAL BROADCASTING LICENSE · UCV',
      ucv_title: 'University Certification in Voiceover & Broadcasting',
      ucv_inst: 'School of Social Communication — Universidad Central de Venezuela',
      ucv_desc: 'Certified broadcaster and commercial voice talent for television, institutional narration, and brand manifestos.',
      ucv_photo_cap: 'BROADCASTING · STUDIO MIC',
      ucv_seal: 'Certificado de Locución Nº 62.760 · Cohorte CCXLVII',
      ucv_pdf_btn: 'Official UCV Certificate (PDF) ↗',
      ai_badge: 'TECHNICAL CERTIFICATION · 2026',
      ai_title: 'Claude AI Technical Certification',
      ai_inst: 'Anthropic (2026)',
      ai_desc: 'Applied AI workflows for brand research, strategic prototyping, and contemporary audiovisual production.',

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
      photo_kicker: 'ALESSIA IACHINI · ARCHIVE',

      res_modal_kicker: 'SABER UCAB · OFFICIAL REPOSITORY',
      res_modal_title: 'Disruptive Marketing in the Banking Industry: Case Study of Bancamiga in Venezuela',
      res_modal_m1_val: '3.54%',
      res_modal_m1_lbl: 'Private banking market share',
      res_modal_m2_val: '#5 National',
      res_modal_m2_lbl: 'Venezuelan banking ranking',
      res_modal_desc: 'Published by Universidad Católica Andrés Bello (UCAB), this academic investigation examines how Bancamiga’s disruptive brand positioning, agile digital product adoption, and customer-centric empathy accelerated market share growth within a highly regulated financial landscape.',
      res_modal_cta: 'Open Official Saber UCAB Record ↗',

      cv_modal_kicker: 'EXECUTIVE CURRICULUM VITAE',
      cv_modal_title: 'Alessia Andrea Iachini Silva — Executive Profile',
      cv_modal_exp: '<strong style="color:var(--ink-dark)">Experience:</strong> Executive Producer &amp; Head of Content Programming at MDA Televisión (2021–2026) · Founder &amp; Lead Strategist, Boutique Marketing Agency · Creator &amp; Host, «El Caraqueño» · Executive Producer, Short Film «Regresa Pronto».',
      cv_modal_edu: '<strong style="color:var(--ink-dark)">Education &amp; Credentials:</strong> First Venezuelan Delegate — Cannes Lions RHSA (2025) · Master in Marketing — IESA (In Progress) · B.A. in Social Communication — UCAB · Broadcasting Certification Nº 62.760 — UCV · Claude AI Technical Certification — Anthropic (2026).',
      cv_modal_print: 'Print / Save Executive Snapshot (PDF)',
      cv_modal_req: 'Request Official PDF via Email',

      map_kicker: 'EDITORIAL NAVIGATION · ALESSIA IACHINI',
      map_title: 'Complete Portfolio Index (6 Sections)',
      map_desc: 'Navigate directly to any section of Alessia Iachini’s official personal brand and audiovisual portfolio:',
      map_s1_t: 'Hero & Official Video Presentation',
      map_s1_d: 'Headline, manifesto, editorial portrait, and Cannes Lions application video (01:39).',
      map_s2_t: 'Executive Profile & Studio Lookbook',
      map_s2_d: 'First-person biography, six studio portraits, core disciplines, and key track-record milestones.',
      map_s3_t: 'Selected Case Studies (4 Full-Screen Drawers)',
      map_s3_d: 'Ron Roble (5 reels + 3 photos), MDA Televisión, «El Caraqueño» (5 photos), and «Regresa Pronto» (trailer + stills).',
      map_s4_t: 'Personal Brand & Marketing Education',
      map_s4_d: 'Floating stream of 9:16 vertical strategy reels with native HD playback and Instagram community access.',
      map_s5_t: 'Recognition, Verified Press & Academic Credentials',
      map_s5_d: 'Cannes Lions RHSA 2025 & FEVAP archive, live press links, UCAB Bancamiga study, IESA, UCV Certificate PDF, and Anthropic Claude AI.',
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
      hero_manifesto: 'Impulsando marcas, relatos y oportunidades desde Venezuela con empatía, rigor estratégico y resiliencia.',
      hero_cta_reel: 'Ver video de postulación a Cannes',
      hero_cta_work: 'Explorar casos de estudio',
      hero_slot_badge: 'ALESSIA IACHINI · RETRATO EDITORIAL',
      hero_reel_kicker: 'VIDEO DE POSTULACIÓN · CANNES LIONS',
      hero_reel_title: 'Presentación Oficial en Video (01:39)',
      hero_cred_1: 'Periodista y Comunicadora Social (UCAB)',
      hero_cred_2: 'Fundadora de Agencia Boutique de Mercadeo',
      hero_cred_3: 'Primera Delegada Venezolana en Cannes Lions RHSA ’25',
      hero_cred_4: 'Productora Ejecutiva y Conductora de Televisión',
      hero_scroll: 'Desliza para explorar',

      about_kicker: 'PERFIL EJECUTIVO',
      about_statement: '<strong>Alessia Iachini</strong> articula la estrategia de negocios con la dirección creativa — convirtiendo la lectura cultural en marcas sólidas, formatos televisivos y piezas audiovisuales de alto impacto.',
      about_p1: 'Soy periodista y Comunicadora Social venezolana egresada de la UCAB, estratega de marca, directora creativa, productora ejecutiva y conductora de televisión, con <strong>más de cinco años de trayectoria profesional</strong> en medios de comunicación, producción audiovisual y consultoría comercial.',
      about_p2: 'Al frente de mi propia agencia boutique de mercadeo, acompaño a marcas consolidadas y emprendimientos emergentes en el diseño de campañas con resultados medibles. En 2025 me convertí en la <strong>primera delegada venezolana en la historia</strong> de la Roger Hatchuel Student Academy de Cannes Lions, un hito que respalda mi compromiso activo con la mentoría de nuevas generaciones creativas.',
      about_cap_1: 'RETRATO · ESTRATEGIA DE MARCA',
      about_cap_2: 'ESTUDIO · LIDERAZGO ESTRATÉGICO',
      tag_1: 'Estrategia de Marca',
      tag_2: 'Dirección Creativa',
      tag_3: 'Producción Ejecutiva',
      tag_4: 'Conducción Televisiva',
      tag_5: 'Fundadora de Agencia',
      tag_6: 'Mentoría Creativa',
      imp_1_idx: '01 / TRAYECTORIA',
      imp_1_val: '5+ Años',
      imp_1_desc: 'Dirección editorial, producción audiovisual y estrategia comercial en televisión y ecosistemas digitales.',
      imp_2_idx: '02 / LIDERAZGO',
      imp_2_val: 'Producción Ejecutiva',
      imp_2_desc: 'Gestión integral de presupuestos, rodajes y equipos multidisciplinarios en proyectos de alto alcance.',
      imp_3_idx: '03 / PROYECCIÓN INTERNACIONAL',
      imp_3_val: 'Cannes Lions RHSA 2025',
      imp_3_desc: 'Primera representante venezolana seleccionada en la academia estudiantil oficial del festival.',

      work_kicker: 'PORTAFOLIO · CASOS SELECCIONADOS',
      work_heading: 'Proyectos concebidos entre <strong>estrategia y narrativa audiovisual.</strong>',
      work_sub: 'Selecciona cada proyecto para explorar el caso de estudio completo: piezas audiovisuales en alta definición, fotografía de producción y resultados comerciales verificables.',
      flt_all: 'Todos los casos (4)',
      flt_brand: 'Estrategia de Marca',
      flt_tv: 'Televisión y Contenidos',
      flt_film: 'Cine y Producción',
      open_case: 'Explorar caso de estudio',

      edu_kicker: 'MARCA PERSONAL Y DIVULGACIÓN EN MERCADEO',
      edu_heading: 'Estrategia de marca y criterio comercial <strong>para fundadores y creativos.</strong>',
      edu_sub: 'Cápsulas verticales (9:16) dedicadas al análisis estratégico, las tendencias de mercado y el liderazgo creativo para marcas emergentes (un eje independiente de la conducción televisiva en «El Caraqueño»).',
      reels_pause: 'Pausar movimiento',
      reels_resume: 'Reanudar movimiento',
      comm_title: 'Únete a la comunidad de Mercadeo y Liderazgo Creativo',
      comm_desc: 'Análisis de casos reales, criterio de marca y herramientas estratégicas cada semana en Instagram.',
      comm_btn: 'Seguir a @soyalessiaiachini',

      rec_kicker: 'RECONOCIMIENTOS, PRENSA Y FORMACIÓN',
      rec_heading: 'Hitos internacionales, <strong>rigor académico y vocería.</strong>',
      rec_sub: 'Representación histórica de Venezuela en Cannes Lions, investigación académica publicada en la UCAB, estudios de posgrado en el IESA y certificación universitaria de locución por la UCV.',

      cannes_tag: 'HITO INTERNACIONAL · 2025',
      cannes_title: 'Cannes Lions Roger Hatchuel Student Academy',
      cannes_desc: 'Primera delegada venezolana seleccionada en la historia de la academia internacional de Cannes Lions, representando al talento emergente latinoamericano y promoviendo la mentoría para jóvenes comunicadores.',
      cannes_p1: 'FOTO 01 / 04 · CERTIFICADO OFICIAL',
      cannes_p2: 'FOTO 02 / 04 · PRESENTACIÓN EN ESCENARIO',
      cannes_p3: 'FOTO 03 / 04 · TALLERES Y SESIONES',
      cannes_p4: 'FOTO 04 / 04 · COHORTE GLOBAL 2025',
      cannes_p5: 'CANNES LIONS · PRESENTACIÓN GRUPAL',
      cannes_p6: 'FEVAP · PONENCIA EN ESCENARIO',
      press_heading: 'Recortes de Prensa y Cobertura Mediática Verificada',
      press_read: 'Leer publicación',

      ucab_tag: 'INVESTIGACIÓN ACADÉMICA PUBLICADA · UCAB',
      ucab_block_title: 'Saber UCAB — Caso de Estudio Bancario',
      ucab_archive_badge: 'ARCHIVO DE GRADUACIÓN UCAB + FICHA ACADÉMICA',
      ucab_title: 'Marketing Disruptivo en la Industria Bancaria: Análisis del Caso Bancamiga en Venezuela',
      ucab_m1_label: 'Participación en el mercado bancario privado',
      ucab_m2_label: 'Posición alcanzada en el ranking bancario nacional',
      ucab_acc_btn: 'Resumen Ejecutivo (Hallazgos Clave)',
      ucab_acc_text: 'Investigación publicada en el repositorio Saber UCAB que analiza cómo el posicionamiento ágil, la innovación omnicanal y una experiencia centrada en el cliente impulsaron a Bancamiga hasta alcanzar el 3,54 % de participación en la banca privada y el 5.º lugar del ranking bancario nacional, consolidando un caso de referencia para mercados complejos.',
      ucab_btn_repo: 'Acceder al Repositorio Saber UCAB',
      ucab_btn_modal: 'Abrir ficha académica completa',
      ucab_photo_cap: 'GRADUACIÓN UCAB · CARACAS',

      cred_tag: 'FORMACIÓN ACADÉMICA Y CREDENCIALES OFICIALES',
      cred_title: 'Rigor Académico y Dominio en Medios',
      iesa_badge: 'DESTACADO PREFERENCIAL · EN CURSO',
      iesa_title: 'Maestría en Mercadeo (Master in Marketing)',
      iesa_inst: 'IESA — Instituto de Estudios Superiores de Administración',
      iesa_desc: 'Cursando estudios de posgrado en mercadeo estratégico, analítica del consumidor y gerencia de marcas en la principal escuela de negocios de Venezuela.',
      ucab_deg_badge: 'TÍTULO UNIVERSITARIO',
      ucab_deg_title: 'Licenciatura en Comunicación Social',
      ucab_deg_inst: 'Universidad Católica Andrés Bello (UCAB)',
      ucab_deg_desc: 'Mención Comunicaciones Integradas y Corporativas, articulando el rigor periodístico con la arquitectura institucional de marca.',
      ucv_badge: 'CERTIFICACIÓN UNIVERSITARIA · UCV',
      ucv_title: 'Certificación Universitaria en Locución',
      ucv_inst: 'Escuela de Comunicación Social — Universidad Central de Venezuela',
      ucv_desc: 'Locutora certificada para televisión abierta, narración institucional, vocería corporativa y campañas audiovisuales.',
      ucv_photo_cap: 'LOCUCIÓN · MICRÓFONO DE ESTUDIO',
      ucv_seal: 'Certificado de Locución N.º 62.760 · Cohorte CCXLVII',
      ucv_pdf_btn: 'Constancia Oficial UCV (PDF) ↗',
      ai_badge: 'CERTIFICACIÓN TÉCNICA · 2026',
      ai_title: 'Certificación Técnica en Claude AI',
      ai_inst: 'Anthropic (2026)',
      ai_desc: 'Aplicación estratégica de inteligencia artificial en investigación de marcas, prototipado de campañas y flujos contemporáneos de producción audiovisual.',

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
      photo_kicker: 'ALESSIA IACHINI · ARCHIVO EDITORIAL',

      res_modal_kicker: 'SABER UCAB · REPOSITORIO OFICIAL',
      res_modal_title: 'Marketing Disruptivo en la Industria Bancaria: Análisis del Caso Bancamiga en Venezuela',
      res_modal_m1_val: '3,54 %',
      res_modal_m1_lbl: 'Participación en banca privada',
      res_modal_m2_val: '5.º lugar',
      res_modal_m2_lbl: 'Ranking bancario nacional',
      res_modal_desc: 'Publicada por la Universidad Católica Andrés Bello (UCAB), esta investigación examina cómo el posicionamiento disruptivo, la adopción ágil de productos digitales y una estrategia empática de marca aceleraron el crecimiento de Bancamiga en un entorno financiero altamente regulado.',
      res_modal_cta: 'Abrir registro oficial en Saber UCAB ↗',

      cv_modal_kicker: 'CURRÍCULUM EJECUTIVO',
      cv_modal_title: 'Alessia Andrea Iachini Silva — Síntesis Curricular',
      cv_modal_exp: '<strong style="color:var(--ink-dark)">Trayectoria:</strong> Productora Ejecutiva y Jefa de Programación de Contenidos en MDA Televisión (2021–2026) · Fundadora y Estratega Principal de Agencia Boutique de Mercadeo · Creadora y Conductora de «El Caraqueño» · Productora Ejecutiva del cortometraje «Regresa Pronto».',
      cv_modal_edu: '<strong style="color:var(--ink-dark)">Formación y credenciales:</strong> Primera Delegada Venezolana en Cannes Lions RHSA (2025) · Maestría en Mercadeo — IESA (en curso) · Licenciatura en Comunicación Social — UCAB · Certificado de Locución N.º 62.760 — UCV · Certificación Técnica en Claude AI — Anthropic (2026).',
      cv_modal_print: 'Imprimir / Guardar síntesis (PDF)',
      cv_modal_req: 'Solicitar CV oficial por correo',

      map_kicker: 'NAVEGACIÓN EDITORIAL · ALESSIA IACHINI',
      map_title: 'Índice Completo del Portafolio (6 Secciones)',
      map_desc: 'Desplázate directamente hacia cualquier sección del portafolio oficial de Alessia Iachini:',
      map_s1_t: 'Portada y Presentación Oficial en Video',
      map_s1_d: 'Titular, manifiesto profesional, retrato editorial y video oficial de postulación a Cannes Lions (01:39).',
      map_s2_t: 'Perfil Ejecutivo y Galería de Estudio',
      map_s2_d: 'Reseña biográfica, seis retratos editoriales de estudio, especialidades e hitos clave de trayectoria.',
      map_s3_t: 'Casos de Estudio Seleccionados (4 Proyectos)',
      map_s3_d: 'Ron Roble (5 reels y 3 fotos), MDA Televisión, «El Caraqueño» (5 fotografías) y «Regresa Pronto» (tráiler y rodaje).',
      map_s4_t: 'Marca Personal y Divulgación en Mercadeo',
      map_s4_d: 'Secuencia flotante de cápsulas verticales 9:16 con reproducción HD nativa y enlace directo a Instagram.',
      map_s5_t: 'Reconocimientos, Prensa Verificada y Formación',
      map_s5_d: 'Archivo Cannes Lions RHSA 2025 y FEVAP, enlaces reales a prensa, investigación UCAB, IESA, Constancia UCV en PDF y Anthropic Claude AI.',
      map_s6_t: 'Cierre Institucional y Contacto Directo',
      map_s6_d: 'Correo directo, síntesis curricular, video de postulación a Cannes Lions, Instagram y LinkedIn.',
    },
  };

  /* ------------------------------------------------------------------------
     3. CASE STUDIES DATASET (ALL REAL ARCHIVE MEDIA + JOURNALISTIC COPY)
     ------------------------------------------------------------------------ */
  const CASE_STUDIES = [
    {
      id: 'ron-roble',
      num: '01',
      category: 'brand',
      cover: MEDIA.ronPhoto1,
      coverPos: 'center 42%',
      formats: ['5× 9:16 Reels', '3 Campaign Photos'],
      en: {
        title: 'Ron Roble — Brigadeiro Roble',
        subtitle: 'Co-Branding & Experiential Activation',
        role: 'Marketing Advisor & Brand Strategist',
        timeline: 'Father’s Day Campaign · Brand Activation',
        synopsis: 'Strategic Father’s Day co-branding alliance between heritage rum house Ron Roble and pastry chef Mónica Gentil, pairing immersive on-site tastings with high-conversion retail touchpoints.',
        fullStory: 'Conceived and directed the Father’s Day co-branding alliance uniting Ron Roble’s ultra-premium rum portfolio with celebrated pastry chef Mónica Gentil’s artisanal brigadeiros. Orchestrated immersive VIP tastings — including the flagship evening at Vista Alegre 1824 — with full editorial direction and measurable retail conversion.',
        metrics: [
          { value: '+20%', label: 'Direct Conversion Lift' },
          { value: '2', label: 'Heritage Brands Allied' },
          { value: '5× 9:16', label: 'Official Campaign Reels' },
        ],
        mediaLayout: 'reels-5-plus-photos',
        reels: [
          { title: 'Behind the Strategy: Ron Roble × Mónica Gentil', slot: '9:16 CASE BREAKDOWN · 01/05', duration: '01:34', img: MEDIA.ronPoster1, videoSrc: MEDIA.ronVid1 },
          { title: '«Sweet & Robust» — Father’s Day Edition Launch', slot: '9:16 CAMPAIGN REEL · 02/05', duration: '00:35', img: MEDIA.ronPoster2, videoSrc: MEDIA.ronVid2 },
          { title: 'Chef Mónica Gentil Artisanal Rum Pairing', slot: '9:16 PAIRING STORY · 03/05', duration: '00:50', img: MEDIA.ronPoster3, videoSrc: MEDIA.ronVid3 },
          { title: 'Official Father’s Day Limited Gift Box', slot: '9:16 PRODUCT LAUNCH · 04/05', duration: '00:57', img: MEDIA.ronPoster4, videoSrc: MEDIA.ronVid4 },
          { title: 'Vista Alegre 1824 — Live VIP Tasting Recap', slot: '9:16 EVENT RECAP · 05/05', duration: '01:34', img: MEDIA.ronPoster5, videoSrc: MEDIA.ronVid5 },
        ],
        photos: [
          { label: 'Editorial Product Key Visual — Ron Roble Maestro', img: MEDIA.ronPhoto1, pos: 'center 55%' },
          { label: 'Father’s Day Tasting Display & Packaging', img: MEDIA.ronPhoto2, pos: 'center 55%' },
          { label: 'Chef Mónica Gentil at VIP Tasting Station', img: MEDIA.ronPhoto3, pos: 'center 28%' },
        ],
      },
      es: {
        title: 'Ron Roble — Brigadeiro Roble',
        subtitle: 'Co-Branding y Activación Experiencial',
        role: 'Asesora de Mercadeo y Estratega de Marca',
        timeline: 'Campaña Día del Padre · Activación de Marca',
        synopsis: 'Alianza estratégica de co-branding para el Día del Padre entre la casa ronera Ron Roble y la chef pastelera Mónica Gentil, articulando catas experienciales con conversión directa en punto de venta.',
        fullStory: 'Diseño y dirección estratégica de la alianza de co-branding que unió el portafolio ultrapremium de Ron Roble con la pastelería artesanal de la chef Mónica Gentil para el Día del Padre. Coordinación de experiencias inmersivas de maridaje —incluida la velada VIP en Vista Alegre 1824— con dirección visual editorial y medición directa de conversión.',
        metrics: [
          { value: '+20 %', label: 'Incremento en conversión directa' },
          { value: '2', label: 'Marcas de prestigio aliadas' },
          { value: '5× 9:16', label: 'Reels oficiales de campaña' },
        ],
        mediaLayout: 'reels-5-plus-photos',
        reels: [
          { title: 'Detrás de la estrategia: Ron Roble × Mónica Gentil', slot: '9:16 ANÁLISIS POR ALESSIA · 01/05', duration: '01:34', img: MEDIA.ronPoster1, videoSrc: MEDIA.ronVid1 },
          { title: '«Dulce y robusto» — Lanzamiento Día del Padre', slot: '9:16 REEL DE CAMPAÑA · 02/05', duration: '00:35', img: MEDIA.ronPoster2, videoSrc: MEDIA.ronVid2 },
          { title: 'Maridaje artesanal con la chef Mónica Gentil', slot: '9:16 MARIDAJE · 03/05', duration: '00:50', img: MEDIA.ronPoster3, videoSrc: MEDIA.ronVid3 },
          { title: 'El mejor postre para papá — Edición limitada', slot: '9:16 LANZAMIENTO · 04/05', duration: '00:57', img: MEDIA.ronPoster4, videoSrc: MEDIA.ronVid4 },
          { title: 'Vista Alegre 1824 — Cobertura de activación VIP', slot: '9:16 EVENTO EN VIVO · 05/05', duration: '01:34', img: MEDIA.ronPoster5, videoSrc: MEDIA.ronVid5 },
        ],
        photos: [
          { label: 'Fotografía editorial de producto — Ron Roble Maestro', img: MEDIA.ronPhoto1, pos: 'center 55%' },
          { label: 'Exhibición de maridaje y empaque del Día del Padre', img: MEDIA.ronPhoto2, pos: 'center 55%' },
          { label: 'Chef Mónica Gentil en la estación VIP de Ron Roble', img: MEDIA.ronPhoto3, pos: 'center 28%' },
        ],
      },
    },
    {
      id: 'mda-tv',
      num: '02',
      category: 'tv',
      cover: MEDIA.mdaHero,
      coverPos: 'center center',
      formats: ['16:9 Broadcast Reel', 'Archive Pending'],
      en: {
        title: 'MDA Televisión',
        subtitle: 'Creative Direction & Content Programming',
        role: 'Executive Producer & Head of Content Programming (2021–2026)',
        timeline: '2021 – 2026 · Broadcast Network',
        synopsis: 'Operational and editorial leadership across four multidisciplinary broadcast teams, aligning television programming grids and digital formats directly with sponsorship revenue targets.',
        fullStory: 'Directed editorial architecture, studio operations, and commercial content strategy across four multidisciplinary television and digital teams. Restructured the network’s programming slate into a commercially compelling cross-platform offering that expanded both audience retention and corporate sponsorship billing.',
        metrics: [
          { value: '+40%', label: 'Audience Engagement Growth' },
          { value: '+25%', label: 'Sponsorship Revenue Growth' },
          { value: '4 Teams', label: 'Multidisciplinary Direction' },
        ],
        mediaLayout: 'trailer-16x9-plus-stills',
        pendingNote: {
          title: 'MDA Televisión Broadcast Archive Pending',
          desc: 'Official programming reel and studio stills for MDA Televisión will be published here once uploaded to the project archive.',
        },
        trailer: {
          title: 'MDA Televisión — Official Programming Grid Reel',
          slot: '16:9 HORIZONTAL REEL · ARCHIVE PENDING',
          duration: 'Pending',
          img: MEDIA.mdaHero,
          videoSrc: null,
        },
        photos: [
          { label: 'Broadcast Control Room Reference', img: MEDIA.mdaStill1, pos: 'center center' },
          { label: 'Television Studio Direction Reference', img: MEDIA.mdaStill2, pos: 'center center' },
          { label: 'On-Air Production Reference', img: MEDIA.mdaHero, pos: 'center center' },
        ],
      },
      es: {
        title: 'MDA Televisión',
        subtitle: 'Dirección Creativa y Programación de Contenidos',
        role: 'Productora Ejecutiva y Jefa de Programación (2021–2026)',
        timeline: '2021 – 2026 · Televisión y Medios Digitales',
        synopsis: 'Dirección operativa y editorial de cuatro equipos multidisciplinarios, alineando la parrilla televisiva y los formatos digitales con metas comerciales y facturación de patrocinios.',
        fullStory: 'Liderazgo integral de la arquitectura editorial, la operación en estudio y la estrategia comercial de cuatro equipos multidisciplinarios de televisión y contenidos digitales. Rediseño de la parrilla programática para articular formatos de alto interés editorial con objetivos de anunciantes y patrocinadores corporativos.',
        metrics: [
          { value: '+40 %', label: 'Crecimiento en interacción de audiencia' },
          { value: '+25 %', label: 'Incremento en patrocinios' },
          { value: '4 Equipos', label: 'Dirección multidisciplinaria' },
        ],
        mediaLayout: 'trailer-16x9-plus-stills',
        pendingNote: {
          title: 'Archivo audiovisual de MDA Televisión en actualización',
          desc: 'El tráiler 16:9 de la parrilla de programación y las fotografías oficiales de estudio se incorporarán en cuanto se carguen al archivo del proyecto.',
        },
        trailer: {
          title: 'MDA Televisión — Tráiler Oficial de Parrilla de Contenidos',
          slot: '16:9 TRÁILER HORIZONTAL · PENDIENTE',
          duration: 'Pendiente',
          img: MEDIA.mdaHero,
          videoSrc: null,
        },
        photos: [
          { label: 'Referencia de sala técnica de transmisión', img: MEDIA.mdaStill1, pos: 'center center' },
          { label: 'Referencia de dirección de estudio', img: MEDIA.mdaStill2, pos: 'center center' },
          { label: 'Referencia de operación televisiva', img: MEDIA.mdaHero, pos: 'center center' },
        ],
      },
    },
    {
      id: 'el-caraqueno',
      num: '03',
      category: 'tv',
      cover: MEDIA.carOnSetCam,
      coverPos: 'center 42%',
      formats: ['5 Studio & Set Photos', 'TV & Digital Format'],
      en: {
        title: '«El Caraqueño» TV Show',
        subtitle: 'Multiplatform Content Platform & Television Format',
        role: 'Founder, Creative Director & Lead Host',
        timeline: '3-Year Growth Arc · TV & Digital',
        synopsis: 'End-to-end creation of the editorial concept, multiplatform visual identity, and lead television hosting — driving sustained audience expansion across broadcast and digital channels.',
        fullStory: 'Conceived, branded, produced, and hosted «El Caraqueño» as a contemporary cultural and lifestyle television platform spotlighting Caracas’s creative scene. Built the multiplatform brand identity from scratch, integrating chroma-key studio production, cultural interviews, and agile digital distribution to grow a loyal organic audience.',
        metrics: [
          { value: '+45%', label: 'Audience Growth (3 Years)' },
          { value: '+150K', label: 'Organic Digital Impressions' },
          { value: '360°', label: 'Creator & Lead Host' },
        ],
        mediaLayout: 'caraqueno-photo-showcase',
        heroPhotos: [
          { label: 'Official Brand Campaign Portrait — «El Caraqueño»', img: MEDIA.carLogoPortrait, pos: 'center 18%' },
          { label: 'Lead Hosting Desk & Broadcast Studio Microphone', img: MEDIA.carStudioMic, pos: 'center 16%' },
        ],
        btsPhotos: [
          { label: 'Broadcast Camera & Green-Screen Chroma Set', img: MEDIA.carOnSetCam, pos: 'center 38%' },
          { label: 'Live Studio Production Monitor View', img: MEDIA.carChromaMonitor, pos: 'center 36%' },
          { label: 'Multiplatform Brand Identity Shoot', img: MEDIA.carLogoSeated, pos: 'center 18%' },
        ],
        pendingVideoNote: {
          title: 'Broadcast Video Clips Archive',
          desc: 'All five official studio and behind-the-scenes photographs are live above. Selected television interview clips can be attached here upon archival upload.',
        },
      },
      es: {
        title: 'Programa «El Caraqueño»',
        subtitle: 'Plataforma Editorial y Programa de Televisión',
        role: 'Fundadora, Directora Creativa y Conductora Estelar',
        timeline: 'Expansión de 3 años · TV y Ecosistema Digital',
        synopsis: 'Desarrollo integral del concepto periodístico, la identidad de marca multiplataforma y la conducción estelar, logrando una expansión sostenida de audiencia en televisión y redes.',
        fullStory: 'Creación integral del concepto editorial, la identidad visual multiplataforma y la conducción principal de «El Caraqueño», espacio dedicado a la movida cultural y al talento venezolano. Integración de grabaciones televisivas en estudio chroma, entrevistas culturales y distribución digital orgánica.',
        metrics: [
          { value: '+45 %', label: 'Crecimiento de audiencia (3 años)' },
          { value: '+150.000', label: 'Impresiones orgánicas digitales' },
          { value: '360°', label: 'Creación y conducción estelar' },
        ],
        mediaLayout: 'caraqueno-photo-showcase',
        heroPhotos: [
          { label: 'Retrato oficial de marca — «El Caraqueño»', img: MEDIA.carLogoPortrait, pos: 'center 18%' },
          { label: 'Conducción estelar y micrófono de estudio', img: MEDIA.carStudioMic, pos: 'center 16%' },
        ],
        btsPhotos: [
          { label: 'Grabación en set chroma con cámara broadcast', img: MEDIA.carOnSetCam, pos: 'center 38%' },
          { label: 'Monitoreo técnico de producción en estudio', img: MEDIA.carChromaMonitor, pos: 'center 36%' },
          { label: 'Sesión editorial de identidad del programa', img: MEDIA.carLogoSeated, pos: 'center 18%' },
        ],
        pendingVideoNote: {
          title: 'Archivo de cápsulas televisivas',
          desc: 'Las cinco fotografías oficiales de estudio y rodaje en chroma ya forman parte de este archivo. Los fragmentos de transmisión televisiva se incorporarán en la próxima actualización.',
        },
      },
    },
    {
      id: 'regresa-pronto',
      num: '04',
      category: 'film',
      cover: MEDIA.filmMonitor,
      coverPos: 'center 34%',
      formats: ['16:9 Official Trailer', '3 On-Set Stills', 'Press'],
      en: {
        title: 'Short Film «Regresa Pronto»',
        subtitle: 'Independent Cinema Production',
        role: 'Executive Producer',
        timeline: 'Film Production & Festival Circuit',
        synopsis: 'Financial and managerial leadership raising 100% of the production budget ($10,000+ USD) via commercial sponsorships and private investors, paired with a PR circuit earning 25+ press mentions.',
        fullStory: 'Directed financial structuring, sponsorship packaging, investor pitching, set logistics, and media relations for the short film «Regresa Pronto» (premiered at Centro Cultural Chacao). Secured 100% of the $10,000+ USD budget and positioned the production across national media and festivals with more than 25 press mentions.',
        metrics: [
          { value: '100%', label: 'Budget Raised ($10,000+ USD)' },
          { value: '25+', label: 'Media & Press Mentions' },
          { value: 'Festival', label: 'Official PR Circuit' },
        ],
        mediaLayout: 'film-poster-still-trailer-press',
        trailer: {
          title: '«Regresa Pronto» — Official Short Film Teaser Trailer',
          slot: '16:9 HORIZONTAL · OFFICIAL TRAILER',
          duration: '00:45',
          img: MEDIA.filmTrailerPoster,
          videoSrc: MEDIA.filmTrailerVid,
        },
        stills: [
          { label: 'On-Set Executive Producer Portrait', img: MEDIA.filmPortrait, pos: 'center 22%', vertical: true },
          { label: 'Crew Reviewing Cinema Monitor On-Set', img: MEDIA.filmMonitor, pos: 'center 30%', vertical: false },
          { label: 'Camera Unit & Lighting Production Behind the Scenes', img: MEDIA.filmCamera, pos: 'center 28%', vertical: false },
        ],
        pressNotes: [
          { text: 'El Diario — «Son cortos»: UCAB’s New Generation of Filmmakers (Executive Production Feature)', url: 'https://eldiario.com/2025/01/28/son-cortos-iniciativa-ucab-cultivar-nuevas-generaciones-de-cineastas/' },
          { text: 'Centro Cultural Chacao — Official Premiere & Venezuelan Independent Cinema Showcase', url: null },
          { text: 'National Cultural Press Circuit — Over 25 Media Features & Interviews', url: null },
        ],
      },
      es: {
        title: 'Cortometraje «Regresa Pronto»',
        subtitle: 'Producción Cinematográfica Independiente',
        role: 'Productora Ejecutiva',
        timeline: 'Producción y Circuito de Festivales',
        synopsis: 'Liderazgo gerencial y financiero con el levantamiento del 100 % del presupuesto ($10.000+ USD) mediante patrocinios e inversionistas privados, junto a una gira de prensa con más de 25 menciones.',
        fullStory: 'Dirección gerencial, financiera y de relaciones públicas del cortometraje «Regresa Pronto» (estrenado en el Centro Cultural Chacao). Estructuración de alianzas y patrocinios comerciales que permitieron cubrir el 100 % del presupuesto ($10.000+ USD) y posicionar la obra en el circuito de festivales y medios nacionales con más de 25 reseñas.',
        metrics: [
          { value: '100 %', label: 'Presupuesto cubierto ($10.000+ USD)' },
          { value: '25+', label: 'Menciones en prensa nacional' },
          { value: 'Festivales', label: 'Gira y relaciones públicas' },
        ],
        mediaLayout: 'film-poster-still-trailer-press',
        trailer: {
          title: '«Regresa Pronto» — Tráiler Oficial del Cortometraje',
          slot: '16:9 HORIZONTAL · TRÁILER OFICIAL',
          duration: '00:45',
          img: MEDIA.filmTrailerPoster,
          videoSrc: MEDIA.filmTrailerVid,
        },
        stills: [
          { label: 'Retrato en set — Producción ejecutiva', img: MEDIA.filmPortrait, pos: 'center 22%', vertical: true },
          { label: 'Equipo técnico revisando monitor en rodaje', img: MEDIA.filmMonitor, pos: 'center 30%', vertical: false },
          { label: 'Unidad de cámara y dirección en set', img: MEDIA.filmCamera, pos: 'center 28%', vertical: false },
        ],
        pressNotes: [
          { text: 'El Diario — «Son cortos»: iniciativa desde la UCAB para cultivar nuevas generaciones de cineastas', url: 'https://eldiario.com/2025/01/28/son-cortos-iniciativa-ucab-cultivar-nuevas-generaciones-de-cineastas/' },
          { text: 'Centro Cultural Chacao — Estreno oficial y muestra de cine universitario venezolano', url: null },
          { text: 'Circuito de prensa cultural — Más de 25 reseñas y entrevistas sobre producción y financiamiento', url: null },
        ],
      },
    },
  ];

  /* ------------------------------------------------------------------------
     4. SECTION 04 — MARKETING EDUCATION 9:16 REELS (4 REAL UPLOADED VIDEOS)
     ------------------------------------------------------------------------ */
  const EDUCATION_REELS = [
    {
      id: 'edu-1',
      img: MEDIA.eduPoster1,
      videoSrc: MEDIA.eduVid1,
      duration: '00:45',
      en: {
        tag: 'Personal Brand',
        title: 'Building a Strategy & Marketing Community',
        desc: 'How sharing field experience, clear answers, and disciplined frameworks turns ideas into tangible growth.',
      },
      es: {
        tag: 'Marca Personal',
        title: 'Construir una comunidad con criterio estratégico',
        desc: 'Cómo compartir experiencia práctica, respuestas honestas y método profesional materializa resultados reales.',
      },
    },
    {
      id: 'edu-2',
      img: MEDIA.eduPoster2,
      videoSrc: MEDIA.eduVid2,
      duration: '01:37',
      en: {
        tag: 'Cannes Lions ’25',
        title: 'Cannes Lions Reflections: FOMO, Creativity & Execution',
        desc: 'Firsthand insights from Cannes Lions 2025 on creative consistency and why promising ideas fall short.',
      },
      es: {
        tag: 'Cannes Lions ’25',
        title: 'Cannes Lions: FOMO, creatividad y ejecución real',
        desc: 'Reflexiones en primera persona desde Cannes Lions 2025 sobre la constancia y por qué fracasan las ideas sin método.',
      },
    },
    {
      id: 'edu-3',
      img: MEDIA.eduPoster3,
      videoSrc: MEDIA.eduVid3,
      duration: '01:25',
      en: {
        tag: 'Growth Strategy',
        title: 'Marketing Is Not a Trick: Organic vs. Paid Strategy',
        desc: 'Why enduring brands balance organic credibility with deliberate, well-structured paid media.',
      },
      es: {
        tag: 'Estrategia',
        title: 'El mercadeo no es un truco: orgánico frente a pauta',
        desc: 'Por qué las marcas sostenibles equilibran la credibilidad orgánica con una inversión publicitaria planificada.',
      },
    },
    {
      id: 'edu-4',
      img: MEDIA.eduPoster4,
      videoSrc: MEDIA.eduVid4,
      duration: '00:45',
      en: {
        tag: 'Brand Strategy',
        title: 'Does Marketing Really Sell? Strategy Over Noise',
        desc: 'Dismantling common myths to focus strategic investment where it truly carries commercial weight.',
      },
      es: {
        tag: 'Estrategia de Marca',
        title: '¿El mercadeo realmente sirve para vender?',
        desc: 'Desmontando mitos frecuentes para concentrar la estrategia donde genera verdadero peso comercial.',
      },
    },
  ];

  /* ------------------------------------------------------------------------
     5. SECTION 05A — REAL, VERIFIED PRESS CLIPPINGS & LIVE ARTICLE LINKS
     ------------------------------------------------------------------------ */
  const PRESS_CLIPPINGS = [
    {
      outlet: 'CANNES LIONS · OFFICIAL PRESS',
      date: '2025',
      en: 'Announcing the Roger Hatchuel Student Academy Class of 2025 — First-Ever Delegate for Venezuela: Alessia Iachini',
      es: 'Anuncio oficial de la Cohorte 2025 de Roger Hatchuel Student Academy — Venezuela participa por primera vez con Alessia Iachini',
      url: 'https://www.canneslions.com/learning/academies/roger-hatchuel/announcing-the-roger-hatchuel-student-academy-class-of-2025',
    },
    {
      outlet: 'EL UCABISTA · UCAB',
      date: 'Mar 2025',
      en: 'Historic Milestone: UCAB Social Communication Student Selected for the Cannes Lions International Festival',
      es: '¡Histórico! Estudiante ucabista de Comunicación Social participará en el festival publicitario de Cannes',
      url: 'https://elucabista.com/2025/03/19/estudiante-ucabista-de-comunicacion-social-participara-en-festival-publicitario-de-cannes/',
    },
    {
      outlet: 'REVISTA P&M · VENEZUELA',
      date: 'Mar 2025',
      en: 'Alessia Iachini Makes History as the First Venezuelan Selected for the Roger Hatchuel Academy at Cannes Lions',
      es: 'Alessia Iachini, primera venezolana en el Roger Hatchuel Academy de Cannes Lions',
      url: 'https://www.publicidadymercadeo.net/rumbo-a-cannes-lion-2025/',
    },
    {
      outlet: 'MUNDO UR · CIRCUITO ÉXITOS',
      date: 'Abr 2025',
      en: 'Alessia Iachini Becomes the First Venezuelan Representative at Cannes Lions’ Roger Hatchuel Student Academy',
      es: 'Iachini, primera venezolana en participar en la Roger Hatchuel Student Academy en Cannes',
      url: 'https://mundour.com/2025/04/29/iachini-primera-venezolana-en-participar-en-roger-hatchuel-student-academy-en-cannes/',
    },
    {
      outlet: 'DIARIO 2001 · CULTURA Y MEDIOS',
      date: 'Feb 2023',
      en: 'Alessia Iachini Launches «El Caraqueño», a Dedicated Television Space for Venezuelan Artists and Culture',
      es: 'Alessia Iachini estrena «El Caraqueño», un nuevo espacio televisivo para artistas venezolanos',
      url: 'https://2001online.com/farandula/alessia-iachini-tendra-nuevo-espacio-para-artistas-criollos',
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
              <div class="case-format-pills">
                ${cs.formats.map(f => `<span class="media-spec-tag">${f}</span>`).join('')}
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
              <span>${t.open_case}</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
            </div>
          </div>
        </article>
      `;
    }).join('');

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

    // Seamless 2-copy loop for continuous left-to-right floating marquee
    const items = [...EDUCATION_REELS, ...EDUCATION_REELS];

    track.innerHTML = items.map((r, loopIdx) => {
      const origIdx = loopIdx % EDUCATION_REELS.length;
      const data = r[currentLang];
      const isDuplicate = loopIdx >= EDUCATION_REELS.length;
      return `
        <article class="reel-card" data-reel-idx="${origIdx}" style="--bob-i:${loopIdx % 4}" tabindex="${isDuplicate ? '-1' : '0'}" role="button" aria-label="${data.title}" ${isDuplicate ? 'aria-hidden="true"' : ''}>
          <img src="${r.img}" alt="${data.title}" decoding="async" />
          <div class="reel-overlay">
            <div class="reel-top">
              <span class="media-spec-tag">${data.tag}</span>
              <span class="media-spec-tag">9:16 · ${r.duration}</span>
            </div>
            <div class="reel-play-center" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg>
            </div>
            <div class="reel-bottom">
              <h3>${data.title}</h3>
              <p>${data.desc}</p>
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
          kicker: `INSTAGRAM REEL · 9:16 VERTICAL · ${d.tag.toUpperCase()}`,
          poster: r.img,
          videoSrc: r.videoSrc,
          duration: r.duration,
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
          <span class="media-spec-tag">${r.slot}</span>
          <div class="reel-play-center"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg></div>
          <div>
            <strong style="font-size:0.86rem;display:block;line-height:1.25">${r.title}</strong>
            <small style="opacity:0.84;font-size:0.72rem">${r.duration}</small>
          </div>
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
            <span class="media-spec-tag media-spec-tag--light">5× 9:16 REELS + 3 ${currentLang === 'es' ? 'FOTOGRAFÍAS' : 'PHOTOS'}</span>
          </div>
          <div class="drawer-reels-3" style="margin-bottom:16px">
            ${c.reels.slice(0, 3).map((r, ri) => renderReelCardHTML(r, ri)).join('')}
          </div>
          <div class="drawer-reels-2" style="margin-bottom:22px">
            ${c.reels.slice(3, 5).map((r, ri) => renderReelCardHTML(r, ri + 3)).join('')}
          </div>
          <div class="drawer-photos-row">
            ${c.photos.map(ph => `
              <div class="drawer-media-tile" style="aspect-ratio:4/5" data-lightbox-src="${ph.img}" data-lightbox-caption="${ph.label}">
                <img src="${ph.img}" alt="${ph.label}" style="object-position:${ph.pos || 'center center'}" loading="lazy" />
                <span class="about-photo-caption">${ph.label}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else if (c.mediaLayout === 'trailer-16x9-plus-stills') {
      mediaHTML = `
        <div>
          <div class="drawer-section-label">
            <span>${t.drawer_media_head}</span>
            <span class="media-spec-tag media-spec-tag--light">16:9 ${currentLang === 'es' ? 'TRÁILER + ESTUDIO' : 'REEL + STUDIO'}</span>
          </div>
          ${c.pendingNote ? `
            <div class="drawer-pending-banner" style="margin-bottom:18px">
              <div>
                <strong>${c.pendingNote.title}</strong>
                <span>${c.pendingNote.desc}</span>
              </div>
              <span class="media-spec-tag media-spec-tag--light">${currentLang === 'es' ? 'EN ACTUALIZACIÓN' : 'ARCHIVE PENDING'}</span>
            </div>
          ` : ''}
          <div class="drawer-video-16x9" data-play-trailer="true" style="margin-bottom:18px">
            <img src="${c.trailer.img}" alt="${c.trailer.title}" />
            <div class="video-tile-overlay">
              <span class="media-spec-tag">${c.trailer.slot}</span>
              <div class="reel-play-center"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg></div>
              <div>
                <strong style="font-size:1.05rem;display:block">${c.trailer.title}</strong>
                <small style="opacity:0.82">${c.trailer.duration}</small>
              </div>
            </div>
          </div>
          <div class="drawer-photos-row">
            ${c.photos.map(ph => `
              <div class="drawer-media-tile" style="aspect-ratio:16/10" data-lightbox-src="${ph.img}" data-lightbox-caption="${ph.label}">
                <img src="${ph.img}" alt="${ph.label}" style="object-position:${ph.pos || 'center center'}" loading="lazy" />
                <span class="about-photo-caption">${ph.label}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else if (c.mediaLayout === 'caraqueno-photo-showcase') {
      mediaHTML = `
        <div>
          <div class="drawer-section-label">
            <span>${t.drawer_media_head}</span>
            <span class="media-spec-tag media-spec-tag--light">5 ${currentLang === 'es' ? 'FOTOS DE ESTUDIO Y SET' : 'STUDIO & SET PHOTOS'}</span>
          </div>
          <div class="drawer-photos-2" style="margin-bottom:16px">
            ${c.heroPhotos.map(ph => `
              <div class="drawer-media-tile" style="aspect-ratio:4/5" data-lightbox-src="${ph.img}" data-lightbox-caption="${ph.label}">
                <img src="${ph.img}" alt="${ph.label}" style="object-position:${ph.pos || 'center 18%'}" loading="lazy" />
                <span class="about-photo-caption">${ph.label}</span>
              </div>
            `).join('')}
          </div>
          <div class="drawer-photos-row" style="margin-bottom:18px">
            ${c.btsPhotos.map(ph => `
              <div class="drawer-media-tile" style="aspect-ratio:3/4" data-lightbox-src="${ph.img}" data-lightbox-caption="${ph.label}">
                <img src="${ph.img}" alt="${ph.label}" style="object-position:${ph.pos || 'center 25%'}" loading="lazy" />
                <span class="about-photo-caption">${ph.label}</span>
              </div>
            `).join('')}
          </div>
          ${c.pendingVideoNote ? `
            <div class="drawer-pending-banner">
              <div>
                <strong>${c.pendingVideoNote.title}</strong>
                <span>${c.pendingVideoNote.desc}</span>
              </div>
              <span class="media-spec-tag media-spec-tag--light">TV &amp; DIGITAL</span>
            </div>
          ` : ''}
        </div>
      `;
    } else if (c.mediaLayout === 'film-poster-still-trailer-press') {
      mediaHTML = `
        <div>
          <div class="drawer-section-label">
            <span>${t.drawer_media_head}</span>
            <span class="media-spec-tag media-spec-tag--light">16:9 ${currentLang === 'es' ? 'TRÁILER OFICIAL + 3 STILLS + PRENSA' : 'OFFICIAL TRAILER + 3 STILLS + PRESS'}</span>
          </div>
          <div class="drawer-video-16x9" data-play-trailer="true" style="margin-bottom:18px">
            <img src="${c.trailer.img}" alt="${c.trailer.title}" />
            <div class="video-tile-overlay">
              <span class="media-spec-tag">${c.trailer.slot}</span>
              <div class="reel-play-center"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg></div>
              <div>
                <strong style="font-size:1.05rem;display:block">${c.trailer.title}</strong>
                <small style="opacity:0.82">${c.trailer.duration}</small>
              </div>
            </div>
          </div>
          <div class="drawer-film-stills" style="margin-bottom:18px">
            ${c.stills.map(st => `
              <div class="drawer-media-tile" style="aspect-ratio:${st.vertical ? '3/4' : '4/3'}" data-lightbox-src="${st.img}" data-lightbox-caption="${st.label}">
                <img src="${st.img}" alt="${st.label}" style="object-position:${st.pos || 'center 24%'}" loading="lazy" />
                <span class="about-photo-caption">${st.label}</span>
              </div>
            `).join('')}
          </div>
          <div style="padding:20px;border-radius:16px;background:var(--bg-light);border:1px solid var(--line-light)">
            <small style="font-size:0.72rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:var(--brand-primary);display:block;margin-bottom:10px">${currentLang === 'es' ? 'PRENSA Y CIRCUITO DE FESTIVALES (25+ MENCIONES)' : 'PRESS & FESTIVAL CLIPPINGS (25+ MENTIONS)'}</small>
            <ul style="list-style:none;display:flex;flex-direction:column;gap:9px;font-size:0.9rem;color:var(--ink-dark)">
              ${c.pressNotes.map(n => `
                <li style="display:flex;align-items:center;gap:10px">
                  <span style="width:6px;height:6px;border-radius:50%;background:var(--brand-cobalt);flex-shrink:0"></span>
                  ${n.url
                    ? `<a href="${n.url}" target="_blank" rel="noopener noreferrer" style="color:var(--brand-primary);font-weight:500;text-decoration:underline;text-underline-offset:3px">${n.text} ↗</a>`
                    : `<span>${n.text}</span>`
                  }
                </li>
              `).join('')}
            </ul>
          </div>
        </div>
      `;
    }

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
      </div>

      <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px">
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
          kicker: r.slot,
          poster: r.img,
          videoSrc: r.videoSrc,
          duration: r.duration,
          vertical: true,
        });
      };
      el.addEventListener('click', launch);
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); launch(); }
      });
    });

    const trailerBtn = $('[data-play-trailer]', body);
    if (trailerBtn && c.trailer) {
      trailerBtn.addEventListener('click', () => {
        openVideoModal({
          title: c.trailer.title,
          kicker: c.trailer.slot,
          poster: c.trailer.img,
          videoSrc: c.trailer.videoSrc,
          duration: c.trailer.duration,
          vertical: false,
        });
      });
    }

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
     CENTER MODALS (NATIVE HTML5 VIDEO PLAYER, FRAMELESS PHOTO LIGHTBOX, ETC.)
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

  function openVideoModal({ title, kicker, poster, videoSrc, duration, vertical }) {
    openModalById('video-modal');

    $('#video-modal-kicker').textContent = kicker;
    $('#video-modal-title').textContent = title;
    $('#video-modal-duration').textContent = duration || '';

    const stage = $('#video-stage');
    const videoEl = $('#video-player-el');
    const posterImg = $('#video-modal-poster');
    const noteEl = $('#video-modal-note');

    stage.classList.toggle('is-vertical', Boolean(vertical));

    if (videoSrc && videoEl) {
      stage.classList.add('has-real-video');
      videoEl.poster = poster || '';
      videoEl.src = videoSrc;
      videoEl.load();
      if (noteEl) {
        noteEl.textContent = currentLang === 'en'
          ? `Native HD video playback (${duration}) · Optimized for seamless desktop and mobile viewing.`
          : `Reproducción nativa en alta definición (${duration}) · Optimizada para escritorio y dispositivos móviles.`;
      }
      videoEl.play().catch(() => {});
    } else {
      stage.classList.remove('has-real-video');
      if (posterImg) posterImg.src = poster || MEDIA.mdaHero;
      const fill = $('#video-progress-fill');
      const status = $('#video-status-label');
      if (fill) fill.style.width = '0%';
      if (status) {
        status.textContent = currentLang === 'en'
          ? 'Broadcast reel for MDA Televisión pending archive upload…'
          : 'Tráiler oficial de MDA Televisión pendiente de incorporación al archivo…';
      }
      if (noteEl) {
        noteEl.textContent = currentLang === 'en'
          ? 'Media container ready — native playback activates automatically once the official MDA Televisión video is added.'
          : 'Contenedor preparado — la reproducción nativa se activará en cuanto se incorpore el material oficial de MDA Televisión.';
      }
      let pct = 0;
      videoTimer = setInterval(() => {
        pct = pct >= 100 ? 0 : pct + 1.2;
        if (fill) fill.style.width = `${pct}%`;
      }, 140);
    }
  }

  function openPhotoLightbox(src, caption) {
    const img = $('#photo-modal-img');
    const cap = $('#photo-modal-caption');
    const kicker = $('#photo-modal-kicker');
    if (img) {
      img.src = src;
      img.alt = caption || 'Alessia Iachini — Editorial photograph';
    }
    if (kicker) kicker.textContent = I18N[currentLang].photo_kicker;
    if (cap) cap.textContent = caption || (currentLang === 'es' ? 'Archivo editorial — Alessia Iachini' : 'Editorial archive — Alessia Iachini');
    openModalById('photo-modal');
  }

  function wireLightboxTargets(root = document) {
    $$('[data-lightbox-src]', root).forEach(el => {
      if (el.dataset.lightboxWired === '1') return;
      el.dataset.lightboxWired = '1';
      el.addEventListener('click', () => {
        const src = el.getAttribute('data-lightbox-src');
        const cap =
          (currentLang === 'es' ? el.getAttribute('data-lightbox-caption-es') : el.getAttribute('data-lightbox-caption-en')) ||
          el.getAttribute('data-lightbox-caption') ||
          '';
        if (src) openPhotoLightbox(src, cap);
      });
    });
  }

  /* ------------------------------------------------------------------------
     CURSOR-FOLLOWING BLUE AURA GRADIENT ON ALL DARK SECTIONS (.aura-stage)
     ------------------------------------------------------------------------ */
  function initCursorAuraGlow() {
    const stages = $$('.aura-stage');
    if (!stages.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    stages.forEach(stage => {
      const glow = $('.aura-cursor-glow', stage);
      if (!glow) return;

      let targetX = 62;
      let targetY = 44;
      let currentX = 62;
      let currentY = 44;
      let rafId = null;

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

      stage.addEventListener('pointermove', e => {
        const rect = stage.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        targetX = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
        targetY = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
        stage.classList.add('is-pointer-active');
        startLoop();
      }, { passive: true });

      stage.addEventListener('pointerleave', () => {
        stage.classList.remove('is-pointer-active');
        targetX = 62;
        targetY = 44;
        startLoop();
      });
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
      kicker: currentLang === 'en'
        ? '16:9 HD VIDEO · CANNES LIONS APPLICATION'
        : 'VIDEO HD 16:9 · POSTULACIÓN CANNES LIONS',
      poster: MEDIA.cannesAppPoster,
      videoSrc: MEDIA.cannesAppVideo,
      duration: '01:39',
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

    // UCAB Graduation 4-Photo Thumbnail Switcher (bilingual captions)
    const ucabMainPhoto = $('#ucab-main-photo');
    const ucabMainImg = $('#ucab-main-img');
    $$('.ucab-thumb').forEach(btn => {
      btn.addEventListener('click', () => {
        const src = btn.dataset.ucabSrc;
        const capEn = btn.getAttribute('data-ucab-cap-en') || 'UCAB Graduation';
        const capEs = btn.getAttribute('data-ucab-cap-es') || 'Graduación UCAB';
        if (ucabMainImg && src) ucabMainImg.src = src;
        if (ucabMainPhoto && src) {
          ucabMainPhoto.setAttribute('data-lightbox-src', src);
          ucabMainPhoto.setAttribute('data-lightbox-caption-en', capEn);
          ucabMainPhoto.setAttribute('data-lightbox-caption-es', capEs);
        }
        $$('.ucab-thumb').forEach(b => b.classList.toggle('is-active', b === btn));
      });
    });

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
