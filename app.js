/* ==========================================================================
   ALESSIA IACHINI — INTERACTIVE PORTFOLIO ENGINE (EN / ES + REAL MEDIA)
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. REAL ASSETS FROM ALESSIA'S GOOGLE DRIVE + MDA TV PENDING PLACEHOLDERS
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

    // Folder 04: Case 02 — MDA Televisión (Drive folder currently empty — clean editorial placeholders)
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
     2. BILINGUAL I18N DICTIONARY (EN primary per Brief §2, full ES toggle)
     ------------------------------------------------------------------------ */
  const I18N = {
    en: {
      nav_about: 'About',
      nav_work: 'Selected Work',
      nav_edu: 'Education',
      nav_rec: 'Recognition',
      nav_contact: 'Contact',
      nav_reel: 'Watch Video',

      hero_eyebrow: 'CARACAS, VENEZUELA · GLOBAL REACH',
      hero_h1_l1: 'Alessia Iachini —',
      hero_h1_l2: 'Brand Strategy, Creative Direction',
      hero_h1_l3: '& Audiovisual Production.',
      hero_manifesto: 'Building brands, stories, and opportunities from Venezuela with empathy, strategy, and resilience.',
      hero_cta_reel: 'Watch Cannes Application Video',
      hero_cta_work: 'Explore Selected Work',
      hero_slot_badge: 'ALESSIA IACHINI · EDITORIAL PORTRAIT',
      hero_reel_kicker: 'CANNES LIONS APPLICATION VIDEO',
      hero_reel_title: 'Official Video Presentation (01:39)',
      hero_cred_1: 'Social Communicator (UCAB)',
      hero_cred_2: 'Boutique Marketing Agency Founder',
      hero_cred_3: 'Cannes Lions RHSA ’25 First Venezuelan Delegate',
      hero_cred_4: 'Executive Producer & TV Host',
      hero_scroll: 'Scroll to explore',

      about_kicker: 'ABOUT SNAPSHOT',
      about_statement: '<strong>Alessia Iachini</strong> bridges business strategy and creative direction — turning cultural insight into high-impact brands, broadcast formats, and films.',
      about_p1: 'I am a Venezuelan Social Communicator (UCAB), brand strategist, creative director, executive producer, and television presenter with <strong>over 5 years of trajectory</strong> across broadcast media, audiovisual production, and commercial strategy.',
      about_p2: 'As the founder of my own boutique marketing agency, I partner with heritage brands and emerging ventures to craft campaigns that drive measurable commercial growth. In 2025, I became the <strong>first historic Venezuelan delegate</strong> selected for the Cannes Lions Roger Hatchuel School Academy — a milestone that fuels my active commitment to mentoring the next generation of creative leaders.',
      about_cap_1: 'PORTRAIT · BRAND STRATEGY',
      about_cap_2: 'STUDIO · STRATEGIC LEADERSHIP',
      tag_1: 'Brand Strategy',
      tag_2: 'Creative Direction',
      tag_3: 'Executive Production',
      tag_4: 'TV Presenter',
      tag_5: 'Agency Founder',
      tag_6: 'Creative Mentor',
      imp_1_val: '5+ Years',
      imp_1_desc: 'Media direction, audiovisual production, and commercial strategy across TV and digital ecosystems.',
      imp_2_val: 'Executive Production',
      imp_2_desc: 'End-to-end leadership of production budgets, film sets, and multidisciplinary creative teams.',
      imp_3_val: 'Cannes Lions RHSA 2025',
      imp_3_desc: 'First Venezuelan representative selected in the global academy program.',

      work_kicker: 'SELECTED CASE STUDIES',
      work_heading: 'Work built at the intersection of <strong>strategy & storytelling.</strong>',
      work_sub: 'Click any project to open the full interactive case study drawer with native HD campaign videos, on-set photography, and measurable commercial impact.',
      flt_all: 'All Cases (4)',
      flt_brand: 'Brand Strategy',
      flt_tv: 'TV & Content',
      flt_film: 'Film Production',
      open_case: 'Open Case Study',

      edu_kicker: 'PERSONAL BRAND & EDUCATION',
      edu_heading: 'Marketing strategy, <strong>decoded for founders & creatives.</strong>',
      edu_sub: 'Real 9:16 educational reels focused strictly on business strategy, creative insight, and marketing clarity for emerging brands (distinct from TV hosting in "El Caraqueño").',
      comm_title: 'Join the Marketing & Creative Leadership Community',
      comm_desc: 'Weekly strategy breakdowns, brand case analyses, and executive insights on Instagram.',
      comm_btn: 'Follow @soyalessiaiachini',

      rec_kicker: 'RECOGNITION, PRESS & CREDENTIALS',
      rec_heading: 'Global milestones, <strong>academic rigor & voice.</strong>',
      rec_sub: 'International festival representation, published banking marketing research, graduate studies, and certified broadcasting credentials.',

      cannes_tag: 'GLOBAL MILESTONE · 2025',
      cannes_title: 'Cannes Lions Roger Hatchuel School Academy',
      cannes_desc: 'Selected as the historic first Venezuelan delegate in the global Cannes Lions academy — representing emerging Latin American talent and mentoring new generations of strategists and creatives.',
      cannes_p1: 'PHOTO 01 / 04 · OFFICIAL CERTIFICATE',
      cannes_p2: 'PHOTO 02 / 04 · ACADEMY STAGE',
      cannes_p3: 'PHOTO 03 / 04 · WORKSHOP SESSIONS',
      cannes_p4: 'PHOTO 04 / 04 · GLOBAL COHORT 2025',
      cannes_p5: 'CANNES LIONS · LIVE TEAM PITCH',
      cannes_p6: 'FEVAP · KEYNOTE STAGE SPEAKER',
      press_heading: 'Press Clippings & Media Coverage',
      press_read: 'Read article',

      ucab_tag: 'PUBLISHED ACADEMIC RESEARCH · UCAB',
      ucab_title: 'Disruptive Marketing in the Banking Industry: Case Study of Bancamiga in Venezuela',
      ucab_m1_label: 'Private banking market share analyzed',
      ucab_m2_label: 'National banking ranking achieved',
      ucab_acc_btn: 'Executive Summary (3-Line Key Abstract)',
      ucab_acc_text: 'An empirical investigation into how agile brand positioning, hyper-focused customer experience, and omnichannel financial innovation propelled Bancamiga to 3.54% private market share and #5 in Venezuela’s national banking ranking — establishing a replicable blueprint for disruptive growth in complex emerging markets.',
      ucab_btn_repo: 'Access Saber UCAB Repository',
      ucab_btn_modal: 'Open Full Data Card',
      ucab_photo_cap: 'UCAB GRADUATION · CARACAS',

      cred_tag: 'ACADEMIC FORMATION & OFFICIAL CERTIFICATIONS',
      cred_title: 'Continuous Strategy & Media Mastery',
      iesa_badge: 'FEATURED · IN PROGRESS',
      iesa_title: 'Master in Marketing (Maestría en Mercadeo)',
      iesa_inst: 'IESA — Instituto de Estudios Superiores de Administración',
      iesa_desc: 'Currently pursuing graduate specialization in strategic marketing, consumer analytics, and executive brand management at Venezuela’s premier business school.',
      ucab_deg_badge: 'UNDERGRADUATE DEGREE',
      ucab_deg_title: 'B.A. in Social Communication',
      ucab_deg_inst: 'Universidad Católica Andrés Bello (UCAB)',
      ucab_deg_desc: 'Major in Integrated & Corporate Communications, combining editorial storytelling with institutional brand architecture.',
      ucv_badge: 'OFFICIAL BROADCASTING LICENSE · UCV',
      ucv_title: 'University Certification in Voiceover & Broadcasting',
      ucv_inst: 'School of Social Communication — Universidad Central de Venezuela',
      ucv_desc: 'Accredited broadcast communicator and commercial voice talent for television, corporate narration, and brand manifestos.',
      ucv_photo_cap: 'BROADCASTING · STUDIO MIC',
      ucv_seal: 'Certificado de Locución Nº 62.760 · Cohorte CCXLVII',
      ucv_pdf_btn: 'Official UCV Certificate (PDF) ↗',
      voice_title: 'Voiceover Reel Sample · Demo Preview',
      voice_ready: 'Play Demo Chime (Audio Clip Pending)',
      voice_playing: 'Playing Demo Preview…',
      ai_badge: 'TECHNICAL CERTIFICATION · 2026',
      ai_title: 'Claude AI Technical Certification',
      ai_inst: 'Anthropic (2026)',
      ai_desc: 'Applied AI architecture for brand research, campaign prototyping, and creative production workflows.',

      contact_kicker: 'INSTITUTIONAL CLOSING & CONTACT',
      contact_heading: 'Let’s build your next <strong>brand chapter together.</strong>',
      contact_lead: 'Available for international brand consulting, creative direction, executive audiovisual production, speaking engagements, and global creative juries.',
      contact_email_btn: 'Email Alessia Directly',
      contact_copy_btn: 'Copy Email',
      contact_cv_btn: 'Preview / Download CV (PDF)',
      contact_cannes_btn: 'Watch Cannes Lions Application Video',
      contact_loc_label: 'Location',
      contact_loc_val: 'Caracas, Venezuela (Global Reach)',
      contact_phone_label: 'Direct Phone',
      contact_ig_label: 'Instagram',
      contact_li_label: 'LinkedIn',
      footer_copy: '© 2026 Alessia Iachini · Interactive Web Architecture Proposal by COEV Design',

      sitemap_fab: 'Architecture · 6 Sections',
      toast_copied: 'Email copied: soyalessiaiachini@gmail.com',
      drawer_role: 'Role Performed',
      drawer_scope: 'Category & Timeline',
      drawer_impact: 'Key Impact',
      drawer_strategy: 'Strategic Overview & Achievements',
      drawer_media_head: 'Campaign & Production Archive',
      drawer_prev: 'Prev Case',
      drawer_next: 'Next Case',
      drawer_close: 'Close',
    },
    es: {
      nav_about: 'Sobre Mí',
      nav_work: 'Portafolio',
      nav_edu: 'Educación',
      nav_rec: 'Reconocimientos',
      nav_contact: 'Contacto',
      nav_reel: 'Ver Video',

      hero_eyebrow: 'CARACAS, VENEZUELA · ALCANCE INTERNACIONAL',
      hero_h1_l1: 'Alessia Iachini —',
      hero_h1_l2: 'Estrategia de Marca, Dirección Creativa',
      hero_h1_l3: '& Producción Audiovisual.',
      hero_manifesto: 'Construyendo marcas, historias y oportunidades desde Venezuela con empatía, estrategia y resiliencia.',
      hero_cta_reel: 'Ver Video Postulación Cannes',
      hero_cta_work: 'Explorar Casos de Estudio',
      hero_slot_badge: 'ALESSIA IACHINI · RETRATO EDITORIAL',
      hero_reel_kicker: 'VIDEO POSTULACIÓN CANNES LIONS',
      hero_reel_title: 'Video Oficial de Presentación (01:39)',
      hero_cred_1: 'Comunicadora Social (UCAB)',
      hero_cred_2: 'Fundadora de Agencia Boutique de Marketing',
      hero_cred_3: 'Primera Delegada Venezolana Cannes Lions RHSA ’25',
      hero_cred_4: 'Productora Ejecutiva & Presentadora',
      hero_scroll: 'Desliza para explorar',

      about_kicker: 'BIENVENIDA / SOBRE MÍ',
      about_statement: '<strong>Alessia Iachini</strong> conecta estrategia de negocios y dirección creativa — transformando visión cultural en marcas, formatos de TV y producciones de alto impacto.',
      about_p1: 'Soy Comunicadora Social (UCAB), estratega de marca, directora creativa, productora ejecutiva y presentadora de televisión con <strong>más de 5 años de trayectoria</strong> en medios de comunicación, producción audiovisual y estrategia comercial.',
      about_p2: 'Al frente de mi propia agencia boutique de marketing, lidero alianzas y campañas con resultados cuantitativos medibles. En 2025 fui seleccionada como la <strong>primera delegada venezolana histórica</strong> en Cannes Lions Roger Hatchuel School Academy, un hito que impulsa mi compromiso con la mentoría activa a jóvenes talentos creativos.',
      about_cap_1: 'RETRATO · ESTRATEGIA DE MARCA',
      about_cap_2: 'ESTUDIO · LIDERAZGO ESTRATÉGICO',
      tag_1: 'Estrategia de Marca',
      tag_2: 'Dirección Creativa',
      tag_3: 'Producción Ejecutiva',
      tag_4: 'Presentadora TV',
      tag_5: 'Fundadora de Agencia',
      tag_6: 'Mentoría Creativa',
      imp_1_val: '5+ Años',
      imp_1_desc: 'Dirección de medios, producción audiovisual y estrategia comercial en televisión y ecosistemas digitales.',
      imp_2_val: 'Producción Ejecutiva',
      imp_2_desc: 'Liderazgo integral de presupuestos, rodajes y equipos creativos multidisciplinarios.',
      imp_3_val: 'Cannes Lions RHSA 2025',
      imp_3_desc: 'Primera representante venezolana seleccionada en el programa global.',

      work_kicker: 'PORTAFOLIO / CASOS SELECCIONADOS',
      work_heading: 'Proyectos diseñados entre <strong>estrategia y narrativa audiovisual.</strong>',
      work_sub: 'Haz clic en cualquier caso para abrir el drawer interactivo completo con videos reales en HD, fotografía editorial de producción y métricas medibles.',
      flt_all: 'Todos (4)',
      flt_brand: 'Estrategia de Marca',
      flt_tv: 'TV & Contenidos',
      flt_film: 'Cine & Producción',
      open_case: 'Abrir Caso de Estudio',

      edu_kicker: 'MARCA PERSONAL & EDUCACIÓN EN MARKETING',
      edu_heading: 'Estrategia de negocios y marketing <strong>para marcas emergentes.</strong>',
      edu_sub: 'Reels verticales (9:16) reales enfocados en estrategia de marca, análisis creativo y liderazgo empresarial (diferenciado de la conducción televisiva en "El Caraqueño").',
      comm_title: 'Únete a la comunidad de Marketing y Liderazgo Creativo',
      comm_desc: 'Análisis de tendencias, cápsulas de estrategia de marca y consejos de negocio en Instagram.',
      comm_btn: 'Seguir a @soyalessiaiachini',

      rec_kicker: 'RECONOCIMIENTOS, PRENSA Y FORMACIÓN',
      rec_heading: 'Hitos internacionales, <strong>investigación y credenciales.</strong>',
      rec_sub: 'Representación histórica en Cannes Lions, investigación académica publicada en UCAB, posgrado en IESA y certificación oficial de locución UCV.',

      cannes_tag: 'HITO INTERNACIONAL · 2025',
      cannes_title: 'Cannes Lions Roger Hatchuel School Academy',
      cannes_desc: 'Primera delegada histórica seleccionada por Venezuela en la academia global de Cannes Lions, combinando representación internacional con mentoría activa a nuevas generaciones creativas.',
      cannes_p1: 'FOTO 01 / 04 · CERTIFICADO OFICIAL',
      cannes_p2: 'FOTO 02 / 04 · ESCENARIO ACADEMIA',
      cannes_p3: 'FOTO 03 / 04 · SESIONES & NOTAS',
      cannes_p4: 'FOTO 04 / 04 · COHORTE GLOBAL 2025',
      cannes_p5: 'CANNES LIONS · PRESENTACIÓN EN EQUIPO',
      cannes_p6: 'FEVAP · PONENCIA EN ESCENARIO',
      press_heading: 'Recortes de Prensa y Cobertura Mediática',
      press_read: 'Leer nota',

      ucab_tag: 'INVESTIGACIÓN ACADÉMICA PUBLICADA · UCAB',
      ucab_title: 'Marketing Disruptivo en la Industria Bancaria: Análisis del Caso Bancamiga en Venezuela',
      ucab_m1_label: 'Participación en el mercado bancario privado',
      ucab_m2_label: 'Lugar en el ranking bancario nacional',
      ucab_acc_btn: 'Resumen Ejecutivo Desplegable (3 Líneas)',
      ucab_acc_text: 'Investigación publicada en la UCAB que analiza cómo el posicionamiento disruptivo, la innovación omnicanal y la cercanía de marca llevaron a Bancamiga a alcanzar el 3.54% de participación en la banca privada y el 5to lugar del ranking bancario nacional, estableciendo un caso referente de crecimiento estratégico en Venezuela.',
      ucab_btn_repo: 'Acceder al Repositorio Saber UCAB',
      ucab_btn_modal: 'Ver Tarjeta de Datos Completa',
      ucab_photo_cap: 'GRADUACIÓN UCAB · CARACAS',

      cred_tag: 'FORMACIÓN ACADÉMICA Y CREDENCIALES OFICIALES',
      cred_title: 'Rigor Estratégico y Maestría en Medios',
      iesa_badge: 'DESTACADO PREFERENCIAL · EN CURSO',
      iesa_title: 'Maestría en Mercadeo (Master in Marketing)',
      iesa_inst: 'IESA — Instituto de Estudios Superiores de Administración',
      iesa_desc: 'Actualmente cursando estudios de posgrado en mercadeo estratégico, analítica de consumidor y gerencia de marcas en la principal escuela de negocios del país.',
      ucab_deg_badge: 'PREGRADO UNIVERSITARIO',
      ucab_deg_title: 'Licenciatura en Comunicación Social',
      ucab_deg_inst: 'Universidad Católica Andrés Bello (UCAB)',
      ucab_deg_desc: 'Mención Comunicaciones Integradas / Corporativas, integrando narrativa editorial con arquitectura de marca institucional.',
      ucv_badge: 'CERTIFICACIÓN UNIVERSITARIA · UCV',
      ucv_title: 'Certificación Universitaria en Locución',
      ucv_inst: 'Escuela de Comunicación Social — Universidad Central de Venezuela',
      ucv_desc: 'Locutora certificada para televisión abierta, narración corporativa, vocería de marca y campañas audiovisuales.',
      ucv_photo_cap: 'LOCUCIÓN · MICRÓFONO EN ESTUDIO',
      ucv_seal: 'Certificado de Locución Nº 62.760 · Cohorte CCXLVII',
      ucv_pdf_btn: 'Constancia Oficial UCV (PDF) ↗',
      voice_title: 'Muestra de Voz / Clip de Locución · Demo',
      voice_ready: 'Reproducir Demo (Clip de Voz Pendiente)',
      voice_playing: 'Reproduciendo Demo…',
      ai_badge: 'CERTIFICACIÓN TÉCNICA · 2026',
      ai_title: 'Certificación Técnica en Claude AI',
      ai_inst: 'Anthropic (2026)',
      ai_desc: 'Flujos de inteligencia artificial aplicada a investigación de marca, estrategia creativa y producción digital.',

      contact_kicker: 'CIERRE INSTITUCIONAL Y CONTACTO',
      contact_heading: 'Construyamos juntos el próximo <strong>hito de tu marca.</strong>',
      contact_lead: 'Disponible para consultoría estratégica de marca, dirección creativa, producción ejecutiva audiovisual, conferencias y jurados internacionales.',
      contact_email_btn: 'Escribir a Alessia',
      contact_copy_btn: 'Copiar Correo',
      contact_cv_btn: 'Ver / Descargar CV (PDF)',
      contact_cannes_btn: 'Ver Video Postulación Cannes Lions',
      contact_loc_label: 'Ubicación',
      contact_loc_val: 'Caracas, Venezuela (Alcance Internacional)',
      contact_phone_label: 'Teléfono Directo',
      contact_ig_label: 'Instagram',
      contact_li_label: 'LinkedIn',
      footer_copy: '© 2026 Alessia Iachini · Propuesta de Arquitectura Web por COEV Design',

      sitemap_fab: 'Arquitectura · 6 Secciones',
      toast_copied: 'Correo copiado: soyalessiaiachini@gmail.com',
      drawer_role: 'Rol Desempeñado',
      drawer_scope: 'Categoría & Período',
      drawer_impact: 'Impacto Medible',
      drawer_strategy: 'Resumen Estratégico y Logros',
      drawer_media_head: 'Archivo Audiovisual y Fotográfico',
      drawer_prev: 'Caso Anterior',
      drawer_next: 'Siguiente Caso',
      drawer_close: 'Cerrar',
    },
  };

  /* ------------------------------------------------------------------------
     3. CASE STUDIES DATASET (ALL REAL UPLOADED DRIVE ASSETS INTEGRATED)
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
        synopsis: 'Strategic Father’s Day co-branding alliance between heritage rum Ron Roble and pastry chef Mónica Gentil, pairing immersive on-site tasting activations with high-conversion retail touchpoints.',
        fullStory: 'Designed and led the Father’s Day co-branding partnership uniting Ron Roble’s ultra-premium rum portfolio with celebrated pastry chef Mónica Gentil’s artisanal brigadeiros. Orchestrated immersive VIP tasting activations — including the flagship event at Vista Alegre 1824 — with full editorial direction and direct conversion tracking.',
        metrics: [
          { value: '+20%', label: 'Direct Conversion Lift' },
          { value: '2', label: 'Iconic Heritage Brands Allied' },
          { value: '5× 9:16', label: 'Official Campaign Reels' },
        ],
        mediaLayout: 'reels-5-plus-photos',
        reels: [
          { title: 'Behind the Strategy: Ron Roble × Mónica Gentil', slot: '9:16 CASE BREAKDOWN · 01/05', duration: '01:34', img: MEDIA.ronPoster1, videoSrc: MEDIA.ronVid1 },
          { title: '“Sweet & Robust” — Father’s Day Launch', slot: '9:16 CAMPAIGN REEL · 02/05', duration: '00:35', img: MEDIA.ronPoster2, videoSrc: MEDIA.ronVid2 },
          { title: 'Chef Mónica Gentil Artisanal Rum Pairing', slot: '9:16 PAIRING STORY · 03/05', duration: '00:50', img: MEDIA.ronPoster3, videoSrc: MEDIA.ronVid3 },
          { title: 'Official Father’s Day Edition Gift Box', slot: '9:16 PRODUCT LAUNCH · 04/05', duration: '00:57', img: MEDIA.ronPoster4, videoSrc: MEDIA.ronVid4 },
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
        subtitle: 'Co-Branding & Activación Experiencial',
        role: 'Marketing Advisor & Brand Strategist',
        timeline: 'Campaña Día del Padre · Activación de Marca',
        synopsis: 'Alianza estratégica de co-branding para el Día del Padre entre Ron Roble y la chef pastelera Mónica Gentil, con activaciones inmersivas de maridaje premium y foco en conversión directa.',
        fullStory: 'Estructuración y dirección estratégica de la alianza de co-branding entre Ron Roble y la chef pastelera Mónica Gentil para el Día del Padre. Ejecución de activaciones experienciales inmersivas — incluyendo la velada VIP en Vista Alegre 1824 — con dirección editorial de producto y medición directa de conversión.',
        metrics: [
          { value: '+20%', label: 'Incremento Conversión Directa' },
          { value: '2', label: 'Marcas Premium Aliadas' },
          { value: '5× 9:16', label: 'Reels Oficiales de Campaña' },
        ],
        mediaLayout: 'reels-5-plus-photos',
        reels: [
          { title: 'Detrás de la Estrategia: Ron Roble × Mónica Gentil', slot: '9:16 CASO POR ALESSIA · 01/05', duration: '01:34', img: MEDIA.ronPoster1, videoSrc: MEDIA.ronVid1 },
          { title: '“Dulce y Robusto” — Lanzamiento Día del Padre', slot: '9:16 REEL CAMPAÑA · 02/05', duration: '00:35', img: MEDIA.ronPoster2, videoSrc: MEDIA.ronVid2 },
          { title: 'Maridaje Artesanal con Chef Mónica Gentil', slot: '9:16 MARIDAJE · 03/05', duration: '00:50', img: MEDIA.ronPoster3, videoSrc: MEDIA.ronVid3 },
          { title: 'El Mejor Postre para Papá — Edición Especial', slot: '9:16 LANZAMIENTO · 04/05', duration: '00:57', img: MEDIA.ronPoster4, videoSrc: MEDIA.ronVid4 },
          { title: 'Vista Alegre 1824 — Cobertura Activación VIP', slot: '9:16 EVENTO EN VIVO · 05/05', duration: '01:34', img: MEDIA.ronPoster5, videoSrc: MEDIA.ronVid5 },
        ],
        photos: [
          { label: 'Fotografía Editorial de Producto — Ron Roble Maestro', img: MEDIA.ronPhoto1, pos: 'center 55%' },
          { label: 'Exhibición de Maridaje & Empaque Día del Padre', img: MEDIA.ronPhoto2, pos: 'center 55%' },
          { label: 'Chef Mónica Gentil en Estación VIP Ron Roble', img: MEDIA.ronPhoto3, pos: 'center 28%' },
        ],
      },
    },
    {
      id: 'mda-tv',
      num: '02',
      category: 'tv',
      cover: MEDIA.mdaHero,
      coverPos: 'center center',
      formats: ['16:9 Trailer Slot', 'Assets Pending'],
      en: {
        title: 'MDA Televisión',
        subtitle: 'Creative Direction & Content Programming',
        role: 'Executive Producer & Head of Content Programming (2021–2026)',
        timeline: '2021 – 2026 · Broadcast Network',
        synopsis: 'Operational and editorial leadership across 4 multidisciplinary broadcast teams, aligning television programming grids and digital formats directly with sponsorship revenue targets.',
        fullStory: 'Led end-to-end editorial architecture, studio operations, and commercial content strategy across 4 multidisciplinary television and digital teams. Transformed the network’s programming grid into a commercially attractive, cross-platform slate that expanded both viewer retention and corporate sponsorship billing.',
        metrics: [
          { value: '+40%', label: 'Audience Engagement Growth' },
          { value: '+25%', label: 'Sponsorship Revenue Growth' },
          { value: '4 Teams', label: 'Multidisciplinary Direction' },
        ],
        mediaLayout: 'trailer-16x9-plus-stills',
        pendingNote: {
          title: 'Awaiting Final MDA Televisión Assets',
          desc: 'Drive folder 04_Caso_MDA_Television is currently empty. Upload the 16:9 programming reel and studio stills to replace these placeholder frames.',
        },
        trailer: {
          title: 'MDA Televisión — Official Programming Grid Trailer',
          slot: '16:9 HORIZONTAL TRAILER · PENDING UPLOAD',
          duration: 'Pending',
          img: MEDIA.mdaHero,
          videoSrc: null,
        },
        photos: [
          { label: 'Live Broadcast Control Room (Placeholder)', img: MEDIA.mdaStill1, pos: 'center center' },
          { label: 'Studio Set & Camera Direction (Placeholder)', img: MEDIA.mdaStill2, pos: 'center center' },
          { label: 'On-Air Production Operations (Placeholder)', img: MEDIA.mdaHero, pos: 'center center' },
        ],
      },
      es: {
        title: 'MDA Televisión',
        subtitle: 'Dirección Creativa & Programación de Contenidos',
        role: 'Productora Ejecutiva & Jefa de Programación (2021–2026)',
        timeline: '2021 – 2026 · Televisión Abierta & Digital',
        synopsis: 'Dirección operativa y editorial de 4 equipos multidisciplinarios, alineando la parrilla televisiva y los formatos digitales con metas comerciales y facturación de patrocinios.',
        fullStory: 'Dirección integral operativa y editorial de 4 equipos multidisciplinarios de televisión y contenidos digitales. Rediseño estratégico de la parrilla de programación para conectar formatos de alto impacto con objetivos comerciales de anunciantes y patrocinadores corporativos.',
        metrics: [
          { value: '+40%', label: 'Crecimiento en Engagement' },
          { value: '+25%', label: 'Incremento en Patrocinios' },
          { value: '4 Equipos', label: 'Dirección Multidisciplinaria' },
        ],
        mediaLayout: 'trailer-16x9-plus-stills',
        pendingNote: {
          title: 'Material de MDA Televisión Pendiente en Drive',
          desc: 'La carpeta 04_Caso_MDA_Television está actualmente vacía. Al subir el tráiler 16:9 y las fotos de estudio se reemplazarán estos contenedores automáticamente.',
        },
        trailer: {
          title: 'MDA Televisión — Tráiler Oficial Parrilla de Contenido',
          slot: '16:9 TRÁILER HORIZONTAL · PENDIENTE',
          duration: 'Pendiente',
          img: MEDIA.mdaHero,
          videoSrc: null,
        },
        photos: [
          { label: 'Transmisión en Vivo (Contenedor Temporal)', img: MEDIA.mdaStill1, pos: 'center center' },
          { label: 'Estudio & Dirección Técnica (Contenedor Temporal)', img: MEDIA.mdaStill2, pos: 'center center' },
          { label: 'Operación de Parrilla (Contenedor Temporal)', img: MEDIA.mdaHero, pos: 'center center' },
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
        title: 'Programa “El Caraqueño”',
        subtitle: 'Multiplatform Content Platform & TV Show',
        role: 'Founder, Creative Director & Lead Presenter',
        timeline: '3-Year Growth Arc · TV & Digital',
        synopsis: 'End-to-end creation of the editorial concept, multiplatform brand identity, and lead television hosting — driving sustained community expansion across TV and digital ecosystems.',
        fullStory: 'Conceived, branded, produced, and hosted “El Caraqueño” as a contemporary cultural and lifestyle content platform. Built the entire multiplatform brand architecture from scratch, blending open-television chroma production and studio interviews with high-velocity digital storytelling to cultivate a loyal organic audience.',
        metrics: [
          { value: '+45%', label: 'Audience Growth (3 Years)' },
          { value: '+150K', label: 'Organic Digital Impressions' },
          { value: '360°', label: 'Founder & Lead Host' },
        ],
        mediaLayout: 'caraqueno-photo-showcase',
        heroPhotos: [
          { label: 'Official Brand Campaign Portrait — “El Caraqueño”', img: MEDIA.carLogoPortrait, pos: 'center 18%' },
          { label: 'Lead Hosting Desk & Broadcast Studio Microphone', img: MEDIA.carStudioMic, pos: 'center 16%' },
        ],
        btsPhotos: [
          { label: 'Broadcast Camera & Green-Screen Chroma Set', img: MEDIA.carOnSetCam, pos: 'center 38%' },
          { label: 'Live Studio Production Monitor View', img: MEDIA.carChromaMonitor, pos: 'center 36%' },
          { label: 'Multiplatform Brand Identity Shoot', img: MEDIA.carLogoSeated, pos: 'center 18%' },
        ],
        pendingVideoNote: {
          title: 'Broadcast Video Clips Ready to Connect',
          desc: 'All 5 studio & on-set photographs from Drive are live above. Add 16:9 broadcast clips or 9:16 show reels to folder 05_Caso_El_Caraqueno whenever ready.',
        },
      },
      es: {
        title: 'Programa “El Caraqueño”',
        subtitle: 'Plataforma de Contenidos & Televisión',
        role: 'Fundadora, Directora Creativa & Conductora Estelar',
        timeline: 'Expansión 3 Años · TV & Digital',
        synopsis: 'Desarrollo integral del concepto editorial, sistema de marca multiplataforma y conducción estelar, logrando expansión sostenida de audiencia en TV y ecosistemas digitales.',
        fullStory: 'Creación integral del concepto editorial, identidad de marca multiplataforma y conducción principal de “El Caraqueño”. Integración de grabación televisiva en estudio chroma, entrevistas con identidad propia y narrativa digital de alto alcance orgánico.',
        metrics: [
          { value: '+45%', label: 'Crecimiento de Audiencia (3 Años)' },
          { value: '+150,000', label: 'Impresiones Orgánicas' },
          { value: '360°', label: 'Fundación & Conducción' },
        ],
        mediaLayout: 'caraqueno-photo-showcase',
        heroPhotos: [
          { label: 'Retrato Oficial de Marca — “El Caraqueño”', img: MEDIA.carLogoPortrait, pos: 'center 18%' },
          { label: 'Conducción Estelar & Micrófono de Estudio', img: MEDIA.carStudioMic, pos: 'center 16%' },
        ],
        btsPhotos: [
          { label: 'Grabación en Set Chroma con Cámara Broadcast', img: MEDIA.carOnSetCam, pos: 'center 38%' },
          { label: 'Monitoreo de Producción en Set', img: MEDIA.carChromaMonitor, pos: 'center 36%' },
          { label: 'Sesión Editorial de Identidad del Programa', img: MEDIA.carLogoSeated, pos: 'center 18%' },
        ],
        pendingVideoNote: {
          title: 'Contenedor de Clips de TV Listo para Conectar',
          desc: 'Las 5 fotografías reales de estudio y rodaje en chroma ya están integradas. Cuando subas clips 16:9 o reels 9:16 en 05_Caso_El_Caraqueno los conectamos directo al reproductor.',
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
        title: 'Short Film “Regresa Pronto”',
        subtitle: 'Independent Cinema Production',
        role: 'Executive Producer',
        timeline: 'Film Production & Festival Circuit',
        synopsis: 'Financial and managerial leadership raising 100% of the production budget ($10,000+ USD) via commercial sponsorships and private investors, paired with festival PR earning 25+ press mentions.',
        fullStory: 'Directed financial structuring, sponsorship packaging, investor pitching, production logistics, and PR distribution for the short film “Regresa Pronto”. Successfully secured 100% of the $10,000+ USD budget and positioned the film across festivals and national media with over 25 press features.',
        metrics: [
          { value: '100%', label: 'Budget Raised ($10,000+ USD)' },
          { value: '25+', label: 'Media & Press Mentions' },
          { value: 'Festival', label: 'Official PR Circuit' },
        ],
        mediaLayout: 'film-poster-still-trailer-press',
        trailer: {
          title: '“Regresa Pronto” — Official Short Film Teaser Trailer',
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
          'El Universal — Cultural & Film Section Feature',
          'Revista Ocean Drive — Emerging Venezuelan Producers',
          'Circuito Éxitos — Live Prime-Time Production Interview',
        ],
      },
      es: {
        title: 'Cortometraje “Regresa Pronto”',
        subtitle: 'Producción Cinematográfica',
        role: 'Productora Ejecutiva',
        timeline: 'Producción & Circuito de Festivales',
        synopsis: 'Liderazgo gerencial y financiero con levantamiento del 100% del presupuesto ($10,000+ USD) mediante patrocinios e inversionistas privados, y gira de prensa con 25+ menciones.',
        fullStory: 'Dirección gerencial, financiera y de relaciones públicas del cortometraje “Regresa Pronto”. Estructuración de paquetes comerciales para levantar el 100% del presupuesto de producción ($10,000+ USD) y gestión de cobertura mediática y circuito de festivales con más de 25 menciones en prensa.',
        metrics: [
          { value: '100%', label: 'Presupuesto ($10,000+ USD)' },
          { value: '25+', label: 'Menciones en Prensa' },
          { value: 'Festivales', label: 'Relaciones Públicas & Gira' },
        ],
        mediaLayout: 'film-poster-still-trailer-press',
        trailer: {
          title: '“Regresa Pronto” — Tráiler Oficial del Cortometraje',
          slot: '16:9 HORIZONTAL · TRÁILER OFICIAL',
          duration: '00:45',
          img: MEDIA.filmTrailerPoster,
          videoSrc: MEDIA.filmTrailerVid,
        },
        stills: [
          { label: 'Retrato en Set — Producción Ejecutiva', img: MEDIA.filmPortrait, pos: 'center 22%', vertical: true },
          { label: 'Equipo Revisando Monitor de Cámara en Rodaje', img: MEDIA.filmMonitor, pos: 'center 30%', vertical: false },
          { label: 'Unidad de Cámara & Dirección en Set', img: MEDIA.filmCamera, pos: 'center 28%', vertical: false },
        ],
        pressNotes: [
          'El Universal — Reseña Especial de Cine Venezolano',
          'Revista Ocean Drive — Nuevas Productoras Ejecutivas',
          'Circuito Éxitos — Entrevista en Vivo sobre Rodaje y Patrocinios',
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
        desc: 'Why sharing real experience, answers, and frameworks turns ideas into tangible growth.',
      },
      es: {
        tag: 'Marca Personal',
        title: 'Construyendo una comunidad de marketing real',
        desc: 'Cómo compartir experiencia práctica, respuestas y criterio estratégico materializa resultados.',
      },
    },
    {
      id: 'edu-2',
      img: MEDIA.eduPoster2,
      videoSrc: MEDIA.eduVid2,
      duration: '01:37',
      en: {
        tag: 'Cannes Lions ’25',
        title: 'Cannes Lions Reflections: FOMO, Creativity & Why Ideas Fail',
        desc: 'Honest lessons directly from Cannes Lions 2025 sessions on consistency and creative execution.',
      },
      es: {
        tag: 'Cannes Lions ’25',
        title: 'Cannes Lions: FOMO, creatividad y por qué fracasan las ideas',
        desc: 'Aprendizajes reales desde las sesiones de Cannes Lions 2025 sobre constancia y criterio creativo.',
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
        desc: 'Breaking down why sustainable brands balance organic trust with intentional paid media.',
      },
      es: {
        tag: 'Estrategia',
        title: '¿El marketing es un truco? Estrategias orgánicas y pagas',
        desc: 'Por qué las marcas sostenibles combinan estrategia orgánica con inversión paga inteligente.',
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
        desc: 'Understanding what actually moves commercial weight behind every high-performing campaign.',
      },
      es: {
        tag: 'Estrategia de Marca',
        title: '¿El marketing realmente sirve para vender?',
        desc: 'Desmontando mitos comunes para enfocar la estrategia donde sí genera peso comercial.',
      },
    },
  ];

  /* ------------------------------------------------------------------------
     5. SECTION 05A — CANNES LIONS PRESS CLIPPINGS
     ------------------------------------------------------------------------ */
  const PRESS_CLIPPINGS = [
    {
      outlet: 'EL NACIONAL · CULTURA & TALENTO',
      date: '2025',
      en: 'Alessia Iachini Makes History as First Venezuelan Delegate at Cannes Lions RHSA',
      es: 'Alessia Iachini hace historia como primera delegada venezolana en Cannes Lions RHSA',
      url: '#recognition',
    },
    {
      outlet: 'PRODUCTO · MARKETING & MEDIOS',
      date: '2025',
      en: 'From Caracas to the French Riviera: Strategic Leadership Representing Emerging Talent',
      es: 'De Caracas a la Riviera Francesa: liderazgo estratégico que representa al talento emergente',
      url: '#recognition',
    },
    {
      outlet: 'UCAB · EL UCABISTA',
      date: '2025',
      en: 'UCAB Alumna Selected Among Global Cohort at Roger Hatchuel School Academy',
      es: 'Egresada ucabista seleccionada en la cohorte global de Roger Hatchuel School Academy',
      url: '#recognition',
    },
    {
      outlet: 'CIRCUITO ÉXITOS · ENTREVISTA',
      date: '2025',
      en: 'Mentoring the Next Creative Generation After Representing Venezuela in Cannes',
      es: 'Mentoría a nuevas generaciones creativas tras representar a Venezuela en Cannes',
      url: '#recognition',
    },
  ];

  /* ------------------------------------------------------------------------
     STATE
     ------------------------------------------------------------------------ */
  let currentLang = 'en';
  let activeCaseIndex = 0;
  let videoTimer = null;
  let audioCtx = null;
  let isVoicePlaying = false;
  let voiceInterval = null;
  let voiceProgress = 0;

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
    track.innerHTML = EDUCATION_REELS.map((r, i) => {
      const data = r[currentLang];
      return `
        <article class="reel-card" data-reel-idx="${i}" tabindex="0" role="button" aria-label="${data.title}">
          <img src="${r.img}" alt="${data.title}" loading="lazy" />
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
      <a class="press-card" href="${p.url}" data-press-title="${p[currentLang]}">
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

    $$('.press-card', track).forEach(card => {
      card.addEventListener('click', e => {
        e.preventDefault();
        showToast(currentLang === 'en'
          ? 'Press link slot ready — connect final article URL from Drive'
          : 'Contenedor de prensa listo — conectar URL oficial de la nota');
      });
    });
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
    if (indicator) indicator.textContent = `CASE ${cs.num} / 0${CASE_STUDIES.length}`;

    let mediaHTML = '';

    if (c.mediaLayout === 'reels-5-plus-photos') {
      mediaHTML = `
        <div>
          <div class="drawer-section-label">
            <span>${t.drawer_media_head}</span>
            <span class="media-spec-tag media-spec-tag--light">5× 9:16 REELS + 3 CAMPAIGN PHOTOS</span>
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
            <span class="media-spec-tag media-spec-tag--light">16:9 TRAILER + STUDIO STILLS</span>
          </div>
          ${c.pendingNote ? `
            <div class="drawer-pending-banner" style="margin-bottom:18px">
              <div>
                <strong>${c.pendingNote.title}</strong>
                <span>${c.pendingNote.desc}</span>
              </div>
              <span class="media-spec-tag media-spec-tag--light">FOLDER 04 · EMPTY</span>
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
            <span class="media-spec-tag media-spec-tag--light">5 STUDIO &amp; ON-SET PHOTOS</span>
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
              <span class="media-spec-tag media-spec-tag--light">16:9 / 9:16 TV CLIPS READY</span>
            </div>
          ` : ''}
        </div>
      `;
    } else if (c.mediaLayout === 'film-poster-still-trailer-press') {
      mediaHTML = `
        <div>
          <div class="drawer-section-label">
            <span>${t.drawer_media_head}</span>
            <span class="media-spec-tag media-spec-tag--light">16:9 OFFICIAL TRAILER + 3 STILLS + PRESS</span>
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
            <small style="font-size:0.72rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:var(--brand-primary);display:block;margin-bottom:10px">PRESS &amp; FESTIVAL CLIPPINGS (25+ MENTIONS)</small>
            <ul style="list-style:none;display:flex;flex-direction:column;gap:8px;font-size:0.9rem;color:var(--ink-dark)">
              ${c.pressNotes.map(n => `<li style="display:flex;align-items:center;gap:10px"><span style="width:6px;height:6px;border-radius:50%;background:var(--brand-cobalt)"></span>${n}</li>`).join('')}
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

    // Wire real video clicks inside the drawer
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

    // Wire lightbox clicks for all drawer stills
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
     CENTER MODALS (NATIVE HTML5 VIDEO PLAYER, PHOTO LIGHTBOX, RESEARCH, CV)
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
          ? `Native HD video playback (${duration}) · Optimized for instant streaming on desktop & mobile.`
          : `Reproducción nativa HD (${duration}) · Optimizado para carga instantánea en escritorio y móvil.`;
      }
      videoEl.play().catch(() => { /* User can click native Play control if autoplay is blocked */ });
    } else {
      stage.classList.remove('has-real-video');
      if (posterImg) posterImg.src = poster || MEDIA.mdaHero;
      const fill = $('#video-progress-fill');
      const status = $('#video-status-label');
      if (fill) fill.style.width = '0%';
      if (status) {
        status.textContent = currentLang === 'en'
          ? 'Awaiting final video upload in Drive folder 04_Caso_MDA_Television…'
          : 'Esperando subida de video final en carpeta 04_Caso_MDA_Television…';
      }
      if (noteEl) {
        noteEl.textContent = currentLang === 'en'
          ? 'Slot ready — upload the official MDA Televisión video to Drive to enable native playback here.'
          : 'Contenedor listo — sube el video oficial de MDA Televisión en Drive para activar la reproducción aquí.';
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
    if (img) {
      img.src = src;
      img.alt = caption || 'Alessia Iachini — Archive photograph';
    }
    if (cap) cap.textContent = caption || 'Alessia Iachini — Editorial Archive';
    openModalById('photo-modal');
  }

  function wireLightboxTargets(root = document) {
    $$('[data-lightbox-src]', root).forEach(el => {
      if (el.dataset.lightboxWired === '1') return;
      el.dataset.lightboxWired = '1';
      el.addEventListener('click', () => {
        const src = el.getAttribute('data-lightbox-src');
        const cap = el.getAttribute('data-lightbox-caption') || '';
        if (src) openPhotoLightbox(src, cap);
      });
    });
  }

  /* ------------------------------------------------------------------------
     UCV VOICEOVER INTERACTIVE SAMPLE PLAYER (Demo Preview until MP3 uploaded)
     ------------------------------------------------------------------------ */
  function toggleVoiceSample() {
    const player = $('#voice-player');
    const label = $('#voice-status-text');
    const timeEl = $('#voice-time');
    const bars = $$('.voice-bar', player);

    if (isVoicePlaying) {
      isVoicePlaying = false;
      clearInterval(voiceInterval);
      player.classList.remove('is-playing');
      label.textContent = I18N[currentLang].voice_ready;
      return;
    }

    isVoicePlaying = true;
    player.classList.add('is-playing');
    label.textContent = I18N[currentLang].voice_playing;

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        if (!audioCtx) audioCtx = new AudioCtx();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const now = audioCtx.currentTime;
        [329.63, 440, 523.25].forEach((freq, i) => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + i * 0.14);
          gain.gain.setValueAtTime(0.001, now + i * 0.14);
          gain.gain.exponentialRampToValueAtTime(0.035, now + i * 0.14 + 0.06);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.14 + 0.7);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now + i * 0.14);
          osc.stop(now + i * 0.14 + 0.75);
        });
      }
    } catch (_) { /* silent fallback */ }

    voiceProgress = 0;
    const totalSec = 28;
    clearInterval(voiceInterval);
    voiceInterval = setInterval(() => {
      voiceProgress += 1;
      const ratio = Math.min(voiceProgress / totalSec, 1);
      const litCount = Math.round(ratio * bars.length);
      bars.forEach((b, i) => b.classList.toggle('is-lit', i < litCount));
      const sec = String(voiceProgress).padStart(2, '0');
      timeEl.textContent = `0:${sec} / 0:28`;

      if (voiceProgress >= totalSec) {
        clearInterval(voiceInterval);
        isVoicePlaying = false;
        player.classList.remove('is-playing');
        label.textContent = I18N[currentLang].voice_ready;
        timeEl.textContent = '0:00 / 0:28';
        bars.forEach(b => b.classList.remove('is-lit'));
      }
    }, 350);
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

    // Hero, Header & Contact — Real Cannes Lions Application Video (01:39 · 16:9 HD)
    const openShowreel = () => openVideoModal({
      title: currentLang === 'en'
        ? 'Alessia Iachini — Cannes Lions RHSA 2025 Application Video'
        : 'Alessia Iachini — Video Postulación Cannes Lions RHSA 2025',
      kicker: '16:9 HD VIDEO · CANNES LIONS APPLICATION',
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

    // Education reels horizontal carousel buttons
    const reelsTrack = $('#reels-track');
    $('#reels-prev')?.addEventListener('click', () => reelsTrack?.scrollBy({ left: -340, behavior: 'smooth' }));
    $('#reels-next')?.addEventListener('click', () => reelsTrack?.scrollBy({ left: 340, behavior: 'smooth' }));

    // Cannes press carousel buttons
    const pressTrack = $('#press-track');
    $('#press-prev')?.addEventListener('click', () => pressTrack?.scrollBy({ left: -350, behavior: 'smooth' }));
    $('#press-next')?.addEventListener('click', () => pressTrack?.scrollBy({ left: 350, behavior: 'smooth' }));

    // UCAB Graduation 4-Photo Thumbnail Switcher
    const ucabMainPhoto = $('#ucab-main-photo');
    const ucabMainImg = $('#ucab-main-img');
    $$('.ucab-thumb').forEach(btn => {
      btn.addEventListener('click', () => {
        const src = btn.dataset.ucabSrc;
        const cap = btn.dataset.ucabCap || 'UCAB Graduation';
        if (ucabMainImg && src) ucabMainImg.src = src;
        if (ucabMainPhoto && src) {
          ucabMainPhoto.setAttribute('data-lightbox-src', src);
          ucabMainPhoto.setAttribute('data-lightbox-caption', cap);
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

    // UCV Voice Sample Player
    $('#voice-play-btn')?.addEventListener('click', toggleVoiceSample);

    // CV Preview Modal
    $('#open-cv-modal')?.addEventListener('click', () => openModalById('cv-modal'));

    // Copy email
    $('#copy-email-btn')?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('soyalessiaiachini@gmail.com');
      } catch (_) {}
      showToast(I18N[currentLang].toast_copied);
    });

    // Sitemap Architecture Inspector for Luis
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

    // Global Keyboard Shortcuts (Esc, Left/Right inside drawer)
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
    initScrollAndObservers();
  });
})();
