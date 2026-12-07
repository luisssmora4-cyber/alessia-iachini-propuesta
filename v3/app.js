/* ==========================================================================
   ALESSIA IACHINI — VERSION 3 ENGINE (SWISS EDITORIAL MAGAZINE + CINEMA INDEX)
   100% Brief Content · EN/ES · Interactive Hover-Preview Directory & Inline Accordions
   ========================================================================== */

(() => {
  'use strict';

  const MEDIA = {
    heroPortrait: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=85',
    heroSideSet: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?auto=format&fit=crop&w=900&q=85',
    aboutPortrait: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=1000&q=85',
    aboutOnSet: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=85',

    ronHero: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=85',
    ronReel1: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?auto=format&fit=crop&w=900&q=85',
    ronReel2: 'https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&w=900&q=85',
    ronReel3: 'https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=900&q=85',

    mdaHero: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?auto=format&fit=crop&w=1200&q=85',
    mdaStill1: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1100&q=85',
    mdaStill2: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1100&q=85',

    carHero: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=1200&q=85',
    carReel1: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=900&q=85',
    carReel2: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=85',

    filmHero: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=85',
    filmPoster: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=900&q=85',
    filmStill: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1100&q=85',

    edu1: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=85',
    edu2: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=85',
    edu3: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=800&q=85',
    edu4: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=85',
    edu5: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=85',

    cannes1: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=85',
    cannes2: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1000&q=85',
    cannes3: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1000&q=85',
    cannes4: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=85',
    ucabGrad: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1000&q=85',
    ucvMic: 'https://images.unsplash.com/photo-1590602846989-e99596d2a6ee?auto=format&fit=crop&w=900&q=85',
  };

  const I18N = {
    en: {
      folio_left: 'ISSUE 01 — DEC 2026 · CARACAS / GLOBAL',
      folio_reel: 'WATCH 2026 REEL ↗',
      hero_role_line: 'Brand Strategy, Creative Direction & Audiovisual Production.',
      hero_manifesto: '“Building brands, stories, and opportunities from Venezuela with empathy, strategy, and resilience.”',
      hero_cta_reel: 'Watch Reel / Application Video',
      hero_cta_work: 'Explore Cinema Index',
      slate_1_k: 'TRAJECTORY', slate_1_v: '5+ Years Media & Strategy',
      slate_2_k: 'DISTINCTION', slate_2_v: 'Cannes Lions RHSA ’25',
      slate_3_k: 'EDUCATION', slate_3_v: 'UCAB · IESA · UCV',
      slate_4_k: 'VENTURE', slate_4_v: 'Boutique Agency Founder',
      play_box_k: '16:9 SHOWREEL · 01:45',
      play_box_v: 'Play Director & Cannes Application Video →',

      ch2_tag: 'CHAPTER II · PROFILE & MANIFESTO',
      about_mega: 'A Venezuelan strategist and <em>executive producer</em> turning cultural insight into high-impact brands, broadcast formats, and films.',
      about_p1: 'I am a Social Communicator (UCAB), brand strategist, creative director, executive producer, and television presenter with <strong>over 5 years of trajectory</strong> across broadcast media, production, and commercial strategy.',
      about_p2: 'Founder of my own boutique marketing agency, I became the <strong>first historic Venezuelan delegate</strong> selected for Cannes Lions Roger Hatchuel School Academy (2025) — fueling my active commitment to mentoring emerging creative talent.',
      about_cap_1: 'PLT 01 · STUDIO PORTRAIT',
      about_cap_2: 'PLT 02 · ON-SET DIRECTION',
      imp_1_val: '5+ Years', imp_1_desc: 'Media direction, audiovisual production & commercial strategy.',
      imp_2_val: 'Executive Production', imp_2_desc: 'End-to-end leadership of budgets, film sets & creative teams.',
      imp_3_val: 'Cannes Lions RHSA ’25', imp_3_desc: 'First Venezuelan delegate in the global academy program.',

      ch3_tag: 'CHAPTER III · SELECTED CASE DIRECTORY (CLICK ROW TO UNFOLD)',
      work_title: 'SELECTED <em>Case Studies</em>',
      flt_all: 'ALL [04]', flt_brand: 'STRATEGY [01]', flt_tv: 'TV & CONTENT [02]', flt_film: 'FILM [01]',
      row_expand: 'EXPAND +', row_collapse: 'CLOSE −',
      drawer_strategy: 'STRATEGIC OVERVIEW & ACHIEVEMENTS',
      drawer_media: 'STRUCTURED MULTIMEDIA CONTAINERS (BRIEF §4 & §6)',

      ch4_tag: 'CHAPTER IV · PERSONAL BRAND & MARKETING EDUCATION',
      edu_title: 'MARKETING <em>Decoded</em>',
      edu_sub: 'Vertical 9:16 educational reels strictly focused on business strategy, trends & creative leadership (separate from TV hosting in "El Caraqueño").',
      edu_cta_text: 'Weekly strategy breakdowns, trend analyses & brand frameworks on Instagram.',
      edu_cta_btn: 'JOIN @SOYALESSIAIACHINI ↗',

      ch5_tag: 'CHAPTER V · RECOGNITION, RESEARCH & VOICE DOSSIER',
      cannes_h: 'Cannes Lions Roger Hatchuel School Academy (2025)',
      cannes_sub: 'First historic Venezuelan delegate · Active mentor to emerging creative generations.',
      ucab_h: 'Published Academic Research — UCAB (Bancamiga Case)',
      ucab_title: 'Disruptive Marketing in the Banking Industry: Case Study of Bancamiga in Venezuela',
      ucab_m1: 'Private banking market share analyzed',
      ucab_m2: 'National banking ranking achieved',
      ucab_acc_btn: 'EXECUTIVE SUMMARY (3-LINE ABSTRACT)',
      ucab_acc_text: 'An empirical investigation into how agile brand positioning, hyper-focused customer experience, and omnichannel financial innovation propelled Bancamiga to 3.54% private market share and #5 in Venezuela’s national banking ranking — establishing a replicable blueprint for disruptive growth in emerging markets.',
      ucab_repo: 'ACCESS SABER UCAB REPOSITORY ↗',
      ucab_modal_btn: 'OPEN DATA CARD',

      cred_h: 'Academic Credentials & Broadcast License',
      iesa_b: 'FEATURED · IN PROGRESS', iesa_t: 'Master in Marketing', iesa_i: 'IESA · Graduate School', iesa_d: 'Currently pursuing graduate specialization in strategic marketing & executive brand management.',
      ucab_b: 'UNDERGRADUATE', ucab_t: 'B.A. Social Communication', ucab_i: 'UCAB · Integrated Comm.', ucab_d: 'Major in Integrated & Corporate Communications, blending narrative craft with brand architecture.',
      ucv_b: 'BROADCAST LICENSE', ucv_t: 'University Certification in Voiceover', ucv_i: 'UCV · Cert. Nº 62.760', ucv_d: 'Accredited broadcast communicator (Cohorte CCXLVII) for TV, narration & brand manifestos.',
      ai_b: 'TECHNICAL · 2026', ai_t: 'Claude AI Certification', ai_i: 'Anthropic (2026)', ai_d: 'Applied AI architecture for brand research, campaign prototyping & production workflows.',
      on_air_title: 'Studio Voiceover Sample — UCV Certificado Nº 62.760 (Cohorte CCXLVII)',
      voice_ready: 'PLAY VOICE SAMPLE', voice_playing: 'ON AIR — PLAYING DEMO…',

      ch6_tag: 'CHAPTER VI · CLOSING & DIRECT CONTACT',
      contact_h: 'LET’S CREATE <em>something</em> UNFORGETTABLE.',
      contact_sub: 'Available for international brand consulting, creative direction, executive production, keynotes & global creative juries.',
      copy_btn: 'COPY EMAIL',
      ft_downloads: 'RESOURCES', ft_cv: 'Preview / Download CV (PDF) ↗', ft_cannes: 'Cannes Lions Application Video ▶',
      ft_social: 'PLATFORMS', ft_direct: 'DIRECT LINE',
      toast_copied: 'COPIED: SOYALESSIAIACHINI@GMAIL.COM',
    },
    es: {
      folio_left: 'EDICIÓN 01 — DIC 2026 · CARACAS / GLOBAL',
      folio_reel: 'VER REEL 2026 ↗',
      hero_role_line: 'Estrategia de Marca, Dirección Creativa & Producción Audiovisual.',
      hero_manifesto: '“Construyendo marcas, historias y oportunidades desde Venezuela con empatía, estrategia y resiliencia.”',
      hero_cta_reel: 'Ver Reel / Video Postulación',
      hero_cta_work: 'Explorar Índice de Casos',
      slate_1_k: 'TRAYECTORIA', slate_1_v: '5+ Años Medios & Estrategia',
      slate_2_k: 'DISTINCIÓN', slate_2_v: 'Cannes Lions RHSA ’25',
      slate_3_k: 'FORMACIÓN', slate_3_v: 'UCAB · IESA · UCV',
      slate_4_k: 'EMPRENDIMIENTO', slate_4_v: 'Fundadora Agencia Boutique',
      play_box_k: 'SHOWREEL 16:9 · 01:45',
      play_box_v: 'Reproducir Reel & Video Postulación Cannes →',

      ch2_tag: 'CAPÍTULO II · PERFIL & MANIFIESTO',
      about_mega: 'Estratega venezolana y <em>productora ejecutiva</em> que transforma visión cultural en marcas, formatos de TV y cine de alto impacto.',
      about_p1: 'Soy Comunicadora Social (UCAB), estratega de marca, directora creativa, productora ejecutiva y presentadora con <strong>más de 5 años de trayectoria</strong> en medios, producción y estrategia comercial.',
      about_p2: 'Fundadora de mi propia agencia boutique de marketing, fui seleccionada como la <strong>primera delegada venezolana histórica</strong> en Cannes Lions Roger Hatchuel School Academy (2025), impulsando mi mentoría activa a jóvenes creativos.',
      about_cap_1: 'PLACA 01 · RETRATO ESTUDIO',
      about_cap_2: 'PLACA 02 · DIRECCIÓN EN SET',
      imp_1_val: '5+ Años', imp_1_desc: 'Dirección de medios, producción audiovisual y estrategia comercial.',
      imp_2_val: 'Producción Ejecutiva', imp_2_desc: 'Liderazgo integral de presupuestos, rodajes y equipos creativos.',
      imp_3_val: 'Cannes Lions RHSA ’25', imp_3_desc: 'Primera representante venezolana en el programa global.',

      ch3_tag: 'CAPÍTULO III · DIRECTORIO DE CASOS (CLIC EN CADA FILA PARA DESPLEGAR)',
      work_title: 'CASOS <em>Seleccionados</em>',
      flt_all: 'TODOS [04]', flt_brand: 'ESTRATEGIA [01]', flt_tv: 'TV & CONTENIDO [02]', flt_film: 'CINE [01]',
      row_expand: 'DESPLEGAR +', row_collapse: 'CERRAR −',
      drawer_strategy: 'RESUMEN ESTRATÉGICO Y LOGROS',
      drawer_media: 'CONTENEDORES MULTIMEDIA ESTRUCTURADOS (BRIEF §4 & §6)',

      ch4_tag: 'CAPÍTULO IV · MARCA PERSONAL & EDUCACIÓN EN MARKETING',
      edu_title: 'MARKETING <em>Decodificado</em>',
      edu_sub: 'Reels verticales 9:16 enfocados estrictamente en estrategia de negocios, tendencias y liderazgo creativo (separado de conducción en "El Caraqueño").',
      edu_cta_text: 'Píldoras de estrategia, análisis de tendencias y consejos de negocio en Instagram.',
      edu_cta_btn: 'UNIRSE A @SOYALESSIAIACHINI ↗',

      ch5_tag: 'CAPÍTULO V · DOSSIER DE RECONOCIMIENTOS, TESIS & LOCUCIÓN',
      cannes_h: 'Cannes Lions Roger Hatchuel School Academy (2025)',
      cannes_sub: 'Primera delegada histórica por Venezuela · Mentoría activa a nuevas generaciones creativas.',
      ucab_h: 'Investigación Académica Publicada — UCAB (Caso Bancamiga)',
      ucab_title: 'Marketing Disruptivo en la Industria Bancaria: Análisis del Caso Bancamiga en Venezuela',
      ucab_m1: 'Participación en el mercado bancario privado',
      ucab_m2: 'Lugar en el ranking bancario nacional',
      ucab_acc_btn: 'RESUMEN EJECUTIVO DESPLEGABLE (3 LÍNEAS)',
      ucab_acc_text: 'Investigación publicada en la UCAB que analiza cómo el posicionamiento disruptivo, la innovación omnicanal y la cercanía de marca llevaron a Bancamiga al 3.54% de participación en banca privada y 5to lugar del ranking nacional, estableciendo un modelo de crecimiento estratégico.',
      ucab_repo: 'ACCEDER A SABER UCAB ↗',
      ucab_modal_btn: 'VER TARJETA COMPLETA',

      cred_h: 'Formación Académica & Certificado de Locución',
      iesa_b: 'DESTACADO · EN CURSO', iesa_t: 'Maestría en Mercadeo', iesa_i: 'IESA · Posgrado', iesa_d: 'Actualmente cursando estudios de posgrado en mercadeo estratégico y gerencia de marcas.',
      ucab_b: 'PREGRADO', ucab_t: 'Lic. Comunicación Social', ucab_i: 'UCAB · Com. Integradas', ucab_d: 'Mención Comunicaciones Integradas / Corporativas, uniendo narrativa y arquitectura de marca.',
      ucv_b: 'LOCUCIÓN OFICIAL', ucv_t: 'Certificación Universitaria en Locución', ucv_i: 'UCV · Cert. Nº 62.760', ucv_d: 'Locutora certificada (Cohorte CCXLVII) para TV abierta, vocería y campañas audiovisuales.',
      ai_b: 'TÉCNICA · 2026', ai_t: 'Certificación Claude AI', ai_i: 'Anthropic (2026)', ai_d: 'Flujos de inteligencia artificial aplicados a estrategia de marca y producción creativa.',
      on_air_title: 'Muestra de Voz / Locución — UCV Certificado Nº 62.760 (Cohorte CCXLVII)',
      voice_ready: 'REPRODUCIR MUESTRA', voice_playing: 'AL AIRE — REPRODUCIENDO…',

      ch6_tag: 'CAPÍTULO VI · CIERRE INSTITUCIONAL & CONTACTO',
      contact_h: 'CREEMOS <em>algo</em> INOLVIDABLE.',
      contact_sub: 'Disponible para consultoría estratégica de marca, dirección creativa, producción ejecutiva, conferencias y jurados internacionales.',
      copy_btn: 'COPIAR EMAIL',
      ft_downloads: 'DESCARGABLES', ft_cv: 'Ver / Descargar CV (PDF) ↗', ft_cannes: 'Video Postulación Cannes Lions ▶',
      ft_social: 'PLATAFORMAS', ft_direct: 'CONTACTO DIRECTO',
      toast_copied: 'COPIADO: SOYALESSIAIACHINI@GMAIL.COM',
    },
  };

  const CASE_STUDIES = [
    {
      id: 'ron-roble', num: '01', category: 'brand', cover: MEDIA.ronHero,
      formats: '3× 9:16 REELS · EDITORIAL STILLS',
      en: {
        title: 'Ron Roble — Brigadeiro Roble', subtitle: 'CO-BRANDING & EXPERIENTIAL ACTIVATION',
        role: 'Marketing Advisor & Brand Strategist',
        metricMain: '+20%', metricSub: 'Direct Conversion Lift',
        fullStory: 'Strategic Father’s Day co-branding alliance between heritage rum Ron Roble and pastry chef Mónica Gentil. Orchestrated immersive on-site tasting activations focused on premium pairing and direct attendee conversion (+20%).',
        metrics: [{ v: '+20%', l: 'Direct Conversion' }, { v: '2', l: 'Allied Brands' }, { v: '3× 9:16', l: 'Campaign Reels' }],
        layout: 'reels-3',
        reels: [
          { title: 'Campaign Launch Reel', slot: '9:16 REEL · 01/03', dur: '00:34', img: MEDIA.ronReel1 },
          { title: 'Chef Mónica Gentil Pairing', slot: '9:16 REEL · 02/03', dur: '00:42', img: MEDIA.ronReel2 },
          { title: 'Live Point-of-Sale Recap', slot: '9:16 REEL · 03/03', dur: '00:29', img: MEDIA.ronReel3 },
        ],
        photos: [
          { label: 'Editorial Product Key Visual', img: MEDIA.ronHero },
          { label: 'Artisanal Pairing Craft', img: MEDIA.ronReel2 },
          { label: 'Event Activation Coverage', img: MEDIA.ronReel1 },
        ],
      },
      es: {
        title: 'Ron Roble — Brigadeiro Roble', subtitle: 'CO-BRANDING & ACTIVACIÓN EXPERIENCIAL',
        role: 'Marketing Advisor & Brand Strategist',
        metricMain: '+20%', metricSub: 'Conversión Directa',
        fullStory: 'Alianza estratégica de co-branding para el Día del Padre entre Ron Roble y la chef pastelera Mónica Gentil. Ejecución de activaciones inmersivas en puntos clave con foco en maridaje premium y conversión directa (+20%).',
        metrics: [{ v: '+20%', l: 'Conversión Directa' }, { v: '2', l: 'Marcas Aliadas' }, { v: '3× 9:16', l: 'Reels Campaña' }],
        layout: 'reels-3',
        reels: [
          { title: 'Reel Lanzamiento Campaña', slot: '9:16 REEL · 01/03', dur: '00:34', img: MEDIA.ronReel1 },
          { title: 'Maridaje Chef Mónica Gentil', slot: '9:16 REEL · 02/03', dur: '00:42', img: MEDIA.ronReel2 },
          { title: 'Activación Punto de Venta', slot: '9:16 REEL · 03/03', dur: '00:29', img: MEDIA.ronReel3 },
        ],
        photos: [
          { label: 'Fotografía Editorial Producto', img: MEDIA.ronHero },
          { label: 'Detalle Maridaje Premium', img: MEDIA.ronReel2 },
          { label: 'Cobertura del Evento', img: MEDIA.ronReel1 },
        ],
      },
    },
    {
      id: 'mda-tv', num: '02', category: 'tv', cover: MEDIA.mdaHero,
      formats: '16:9 TRAILER · LIVE STUDIO STILLS',
      en: {
        title: 'MDA Televisión', subtitle: 'CREATIVE DIRECTION & CONTENT PROGRAMMING',
        role: 'Executive Producer & Head of Content Programming (2021–2026)',
        metricMain: '+40% / +25%', metricSub: 'Engagement & Sponsorships',
        fullStory: 'Operational and editorial direction of 4 multidisciplinary teams. Aligned television programming grids and digital formats with commercial targets, driving +40% audience engagement and +25% growth in sponsorship billing.',
        metrics: [{ v: '+40%', l: 'Engagement Growth' }, { v: '+25%', l: 'Sponsorship Billing' }, { v: '4 Teams', l: 'Directed' }],
        layout: 'trailer-16x9',
        trailer: { title: 'MDA Televisión — Official Programming Grid Trailer', slot: '16:9 TRAILER · VIMEO/YT', dur: '02:10', img: MEDIA.mdaHero },
        photos: [
          { label: 'Live Broadcast Control Room', img: MEDIA.mdaStill1 },
          { label: 'Studio Set & Camera Rig', img: MEDIA.mdaStill2 },
          { label: 'On-Air Production Still', img: MEDIA.mdaHero },
        ],
      },
      es: {
        title: 'MDA Televisión', subtitle: 'DIRECCIÓN CREATIVA & PROGRAMACIÓN',
        role: 'Productora Ejecutiva & Jefa de Programación (2021–2026)',
        metricMain: '+40% / +25%', metricSub: 'Engagement & Patrocinios',
        fullStory: 'Dirección operativa y editorial de 4 equipos multidisciplinarios. Alineación de parrilla televisiva y formatos digitales con metas comerciales, logrando +40% en engagement de audiencia y +25% en facturación de patrocinios.',
        metrics: [{ v: '+40%', l: 'Engagement' }, { v: '+25%', l: 'Patrocinios' }, { v: '4 Equipos', l: 'Dirección' }],
        layout: 'trailer-16x9',
        trailer: { title: 'MDA Televisión — Tráiler Oficial Parrilla de Contenido', slot: '16:9 TRÁILER · VIMEO/YT', dur: '02:10', img: MEDIA.mdaHero },
        photos: [
          { label: 'Captura Transmisión en Vivo', img: MEDIA.mdaStill1 },
          { label: 'Stills de Estudio', img: MEDIA.mdaStill2 },
          { label: 'Producción en Set', img: MEDIA.mdaHero },
        ],
      },
    },
    {
      id: 'el-caraqueno', num: '03', category: 'tv', cover: MEDIA.carHero,
      formats: 'MIXED 16:9 TV CLIPS · 9:16 REELS',
      en: {
        title: 'Programa “El Caraqueño”', subtitle: 'MULTIPLATFORM CONTENT & TV',
        role: 'Founder, Creative Director & Lead Presenter',
        metricMain: '+45% / 150K+', metricSub: 'Audience & Organic Reach',
        fullStory: 'End-to-end editorial concept, cross-platform brand system, and lead television hosting. Achieved +45% sustained audience growth over 3 years and 150,000+ organic digital impressions.',
        metrics: [{ v: '+45%', l: 'Audience (3 Yrs)' }, { v: '150K+', l: 'Organic Impressions' }, { v: '360°', l: 'Founder & Host' }],
        layout: 'mixed',
        hClip: { title: 'Lead Hosting & Flagship Interview Highlights', slot: '16:9 HORIZONTAL · TV CLIP', dur: '03:15', img: MEDIA.carHero },
        vClips: [
          { title: 'Studio Interview Reel', slot: '9:16 VERTICAL · 01', dur: '00:48', img: MEDIA.carReel1 },
          { title: 'Community Highlights Reel', slot: '9:16 VERTICAL · 02', dur: '00:38', img: MEDIA.carReel2 },
        ],
      },
      es: {
        title: 'Programa “El Caraqueño”', subtitle: 'PLATAFORMA DE CONTENIDOS & TV',
        role: 'Fundadora, Directora Creativa & Conductora Estelar',
        metricMain: '+45% / 150K+', metricSub: 'Audiencia & Alcance Orgánico',
        fullStory: 'Desarrollo integral del concepto editorial, sistema de marca multiplataforma y conducción estelar. Expansión sostenida con +45% de crecimiento de audiencia en 3 años y +150,000 impresiones orgánicas.',
        metrics: [{ v: '+45%', l: 'Audiencia (3 Años)' }, { v: '+150K', l: 'Impresiones Org.' }, { v: '360°', l: 'Fundación & TV' }],
        layout: 'mixed',
        hClip: { title: 'Conducción & Entrevistas Estelares', slot: '16:9 HORIZONTAL · CLIP TV', dur: '03:15', img: MEDIA.carHero },
        vClips: [
          { title: 'Reel Entrevista en Estudio', slot: '9:16 VERTICAL · 01', dur: '00:48', img: MEDIA.carReel1 },
          { title: 'Comunidad Digital', slot: '9:16 VERTICAL · 02', dur: '00:38', img: MEDIA.carReel2 },
        ],
      },
    },
    {
      id: 'regresa-pronto', num: '04', category: 'film', cover: MEDIA.filmHero,
      formats: '16:9 TRAILER · 2 STILLS · PRESS',
      en: {
        title: 'Short Film “Regresa Pronto”', subtitle: 'INDEPENDENT FILM PRODUCTION',
        role: 'Executive Producer',
        metricMain: '100% / 25+', metricSub: '$10K+ Budget & Press',
        fullStory: 'Managerial and financial leadership raising 100% of the production budget ($10,000+ USD) via commercial sponsorships and private investors, plus PR coordination and festival circuit with 25+ press mentions.',
        metrics: [{ v: '100%', l: '$10,000+ Raised' }, { v: '25+', l: 'Press Mentions' }, { v: 'Festival', l: 'Official Circuit' }],
        layout: 'film',
        trailer: { title: '“Regresa Pronto” — Official Short Film Trailer', slot: '16:9 OFFICIAL TRAILER', dur: '01:52', img: MEDIA.filmHero },
        poster: { label: 'Official Poster · 2:3 Slot', img: MEDIA.filmPoster },
        still: { label: 'On-Set Cinema Production Still', img: MEDIA.filmStill },
        press: ['El Universal — Cultural & Film Feature', 'Ocean Drive — Emerging Venezuelan Producers', 'Circuito Éxitos — Prime-Time Interview'],
      },
      es: {
        title: 'Cortometraje “Regresa Pronto”', subtitle: 'PRODUCCIÓN CINEMATOGRÁFICA',
        role: 'Productora Ejecutiva',
        metricMain: '100% / 25+', metricSub: '$10K+ Presupuesto & Prensa',
        fullStory: 'Liderazgo gerencial y financiero: levantamiento del 100% del presupuesto ($10,000+ USD) con patrocinios e inversionistas privados, coordinación de RR.PP. y circuito de festivales con 25+ menciones en prensa.',
        metrics: [{ v: '100%', l: '$10,000+ USD' }, { v: '25+', l: 'Menciones Prensa' }, { v: 'Festivales', l: 'Circuito Oficial' }],
        layout: 'film',
        trailer: { title: '“Regresa Pronto” — Tráiler Oficial', slot: '16:9 TRÁILER OFICIAL', dur: '01:52', img: MEDIA.filmHero },
        poster: { label: 'Afiche Oficial · 2:3', img: MEDIA.filmPoster },
        still: { label: 'Still de Rodaje Cinematográfico', img: MEDIA.filmStill },
        press: ['El Universal — Reseña Especial Cine Venezolano', 'Ocean Drive — Nuevas Productoras Ejecutivas', 'Circuito Éxitos — Entrevista en Vivo'],
      },
    },
  ];

  const EDU_REELS = [
    { img: MEDIA.edu1, dur: '00:54', en: { tag: 'FRM 01 · STRATEGY', t: 'How Boutique Brands Win Without Big Budgets', d: 'Positioning clarity & trust frameworks.' }, es: { tag: 'FRM 01 · ESTRATEGIA', t: 'Cómo ganan las marcas boutique sin grandes presupuestos', d: 'Claridad de posicionamiento y valor.' } },
    { img: MEDIA.edu2, dur: '01:08', en: { tag: 'FRM 02 · CO-BRANDING', t: '3 Rules Behind High-Converting Alliances', d: 'Real takeaways from +20% pairing activations.' }, es: { tag: 'FRM 02 · CO-BRANDING', t: '3 reglas de alianzas que sí convierten', d: 'Claves detrás de activaciones reales.' } },
    { img: MEDIA.edu3, dur: '00:47', en: { tag: 'FRM 03 · TRENDS', t: 'Cannes Lions Lessons on Cultural Insight', d: 'Turning local resilience into global campaigns.' }, es: { tag: 'FRM 03 · TENDENCIAS', t: 'Lo que enseñó Cannes Lions sobre cultura', d: 'De historia local a estándar global.' } },
    { img: MEDIA.edu4, dur: '01:12', en: { tag: 'FRM 04 · LEADERSHIP', t: 'Leading 4 Creative Teams Calmly', d: 'Executive production rituals that scale.' }, es: { tag: 'FRM 04 · LIDERAZGO', t: 'Dirigir 4 equipos creativos con claridad', d: 'Rituales de producción ejecutiva.' } },
    { img: MEDIA.edu5, dur: '00:59', en: { tag: 'FRM 05 · GROWTH', t: 'Turning Content Into Sponsorship Revenue', d: 'Pitching ROI instead of vanity views.' }, es: { tag: 'FRM 05 · NEGOCIOS', t: 'Convertir métricas en patrocinios reales', d: 'Cómo presentar ROI a marcas.' } },
  ];

  const PRESS_ITEMS = [
    { out: 'EL NACIONAL · 2025', en: 'Alessia Iachini Makes History as First Venezuelan Delegate at Cannes Lions RHSA', es: 'Alessia Iachini hace historia como primera delegada venezolana en Cannes Lions RHSA' },
    { out: 'PRODUCTO · 2025', en: 'From Caracas to the French Riviera: Strategic Leadership for Emerging Talent', es: 'De Caracas a la Riviera Francesa: liderazgo estratégico para el talento emergente' },
    { out: 'EL UCABISTA · 2025', en: 'UCAB Alumna Selected Among Global Cohort at Roger Hatchuel School Academy', es: 'Egresada ucabista seleccionada en la cohorte global de Roger Hatchuel School Academy' },
    { out: 'CIRCUITO ÉXITOS · 2025', en: 'Mentoring the Next Creative Generation After Representing Venezuela in Cannes', es: 'Mentoría a nuevas generaciones creativas tras representar a Venezuela en Cannes' },
  ];

  let lang = 'en';
  let expandedIdx = 0; // First case open OR null — let's default to -1 (clean index) so clicking unfolds dramatically!
  expandedIdx = -1;
  let videoTimer = null;
  let audioCtx = null;
  let isVoicePlaying = false;
  let voiceInterval = null;
  let voiceSec = 0;

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  function showToast(msg) {
    const t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('is-visible');
    clearTimeout(t._t);
    t._t = setTimeout(() => t.classList.remove('is-visible'), 2600);
  }

  /* ------------------------------------------------------------------------
     RENDER INTERACTIVE CINEMA DIRECTORY + INLINE ACCORDION THEATER
     ------------------------------------------------------------------------ */
  function buildTheaterMedia(cs, c) {
    if (c.layout === 'reels-3') {
      return `
        <div class="t-reels-3">
          ${c.reels.map((r, i) => `
            <div class="t-video-slot t-video-slot--9x16" data-play-v="reel-${i}">
              <img src="${r.img}" alt="${r.title}" loading="lazy" />
              <div class="t-slot-hud">
                <span class="mono-meta" style="color:var(--orange)">${r.slot}</span>
                <span class="t-play-square"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg></span>
                <div><strong style="display:block;font-size:0.9rem">${r.title}</strong><span class="mono-meta" style="opacity:0.7">${r.dur}</span></div>
              </div>
            </div>
          `).join('')}
        </div>
        <div class="t-photos-3">
          ${c.photos.map(ph => `<div class="t-photo-tile"><img src="${ph.img}" alt="${ph.label}" loading="lazy" /><span class="frame-tag">${ph.label}</span></div>`).join('')}
        </div>
      `;
    }
    if (c.layout === 'trailer-16x9') {
      return `
        <div class="t-video-slot t-video-slot--16x9" data-play-v="trailer" style="margin-bottom:16px">
          <img src="${c.trailer.img}" alt="${c.trailer.title}" loading="lazy" />
          <div class="t-slot-hud">
            <span class="mono-meta" style="color:var(--orange)">${c.trailer.slot}</span>
            <span class="t-play-square"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg></span>
            <div><strong style="display:block;font-size:1.05rem">${c.trailer.title}</strong><span class="mono-meta" style="opacity:0.75">${c.trailer.dur}</span></div>
          </div>
        </div>
        <div class="t-photos-3">
          ${c.photos.map(ph => `<div class="t-photo-tile"><img src="${ph.img}" alt="${ph.label}" loading="lazy" /><span class="frame-tag">${ph.label}</span></div>`).join('')}
        </div>
      `;
    }
    if (c.layout === 'mixed') {
      return `
        <div class="t-mixed">
          <div class="t-video-slot" data-play-v="hclip" style="min-height:300px">
            <img src="${c.hClip.img}" alt="${c.hClip.title}" loading="lazy" />
            <div class="t-slot-hud">
              <span class="mono-meta" style="color:var(--orange)">${c.hClip.slot}</span>
              <span class="t-play-square"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg></span>
              <div><strong style="display:block;font-size:0.96rem">${c.hClip.title}</strong><span class="mono-meta" style="opacity:0.75">${c.hClip.dur}</span></div>
            </div>
          </div>
          ${c.vClips.map((vc, i) => `
            <div class="t-video-slot t-video-slot--9x16" data-play-v="vclip-${i}">
              <img src="${vc.img}" alt="${vc.title}" loading="lazy" />
              <div class="t-slot-hud">
                <span class="mono-meta" style="color:var(--orange)">${vc.slot}</span>
                <span class="t-play-square"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg></span>
                <div><strong style="display:block;font-size:0.84rem">${vc.title}</strong><span class="mono-meta" style="opacity:0.75">${vc.dur}</span></div>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    }
    return `
      <div class="t-video-slot t-video-slot--16x9" data-play-v="trailer" style="margin-bottom:16px">
        <img src="${c.trailer.img}" alt="${c.trailer.title}" loading="lazy" />
        <div class="t-slot-hud">
          <span class="mono-meta" style="color:var(--orange)">${c.trailer.slot}</span>
          <span class="t-play-square"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg></span>
          <div><strong style="display:block;font-size:1.05rem">${c.trailer.title}</strong><span class="mono-meta" style="opacity:0.75">${c.trailer.dur}</span></div>
        </div>
      </div>
      <div class="t-photos-2">
        <div class="t-photo-tile" style="aspect-ratio:3/4"><img src="${c.poster.img}" alt="${c.poster.label}" loading="lazy" /><span class="frame-tag">${c.poster.label}</span></div>
        <div class="t-photo-tile" style="aspect-ratio:16/10"><img src="${c.still.img}" alt="${c.still.label}" loading="lazy" /><span class="frame-tag">${c.still.label}</span></div>
      </div>
      <div style="border:1px solid var(--rule-light);padding:18px 22px">
        <span class="mono-meta" style="color:var(--orange);display:block;margin-bottom:10px">PRESS & FESTIVAL CLIPPINGS (25+ MENTIONS)</span>
        <div style="display:flex;flex-wrap:wrap;gap:10px 28px;font-size:0.88rem">${c.press.map(p => `<span>✦ ${p}</span>`).join('')}</div>
      </div>
    `;
  }

  function renderDirectory() {
    const wrap = $('#case-directory');
    if (!wrap) return;
    const t = I18N[lang];
    const activeFilter = $('.filter-tab.is-active')?.dataset.filter || 'all';
    const preview = $('#index-hover-preview');
    const previewImg = $('#index-hover-img');
    const previewMeta = $('#index-hover-meta');

    wrap.innerHTML = CASE_STUDIES.map((cs, idx) => {
      const c = cs[lang];
      const hidden = activeFilter !== 'all' && cs.category !== activeFilter ? ' is-hidden' : '';
      const expanded = idx === expandedIdx ? ' is-expanded' : '';
      return `
        <article class="case-row-item${hidden}${expanded}" data-idx="${idx}">
          <button type="button" class="case-row-trigger" aria-expanded="${idx === expandedIdx}">
            <span class="row-num">${cs.num}</span>
            <div>
              <h3 class="row-title">${c.title}</h3>
              <span class="row-subtitle">${c.subtitle}</span>
            </div>
            <span class="row-role">${c.role}</span>
            <div class="row-metrics-wrap">
              <strong class="row-metric-main">${c.metricMain}</strong>
              <span class="row-metric-sub">${c.metricSub}</span>
            </div>
            <span class="row-expand-tag">${idx === expandedIdx ? t.row_collapse : t.row_expand}</span>
          </button>

          <div class="case-accordion-panel">
            <div class="theater-top-grid">
              <div class="theater-story">
                <span class="mono-meta" style="color:var(--orange)">${t.drawer_strategy}</span>
                <p>${c.fullStory}</p>
              </div>
              <div class="theater-kpi-col">
                ${c.metrics.map(m => `<div class="theater-kpi"><strong>${m.v}</strong><span>${m.l}</span></div>`).join('')}
              </div>
            </div>
            <div class="theater-media-zone">
              <div class="theater-media-bar">
                <span class="mono-meta" style="color:var(--orange)">${t.drawer_media}</span>
                <span class="mono-meta" style="opacity:0.7">${cs.formats}</span>
              </div>
              ${buildTheaterMedia(cs, c)}
            </div>
          </div>
        </article>
      `;
    }).join('');

    $$('.case-row-item', wrap).forEach(item => {
      const idx = Number(item.dataset.idx);
      const cs = CASE_STUDIES[idx];
      const c = cs[lang];
      const trigger = $('.case-row-trigger', item);

      trigger.addEventListener('click', () => {
        expandedIdx = expandedIdx === idx ? -1 : idx;
        preview?.classList.remove('is-visible');
        renderDirectory();
      });

      trigger.addEventListener('pointerenter', () => {
        if (idx === expandedIdx || !preview) return;
        previewImg.src = cs.cover;
        previewMeta.textContent = `CASE ${cs.num} · ${cs.formats}`;
        preview.classList.add('is-visible');
      });
      trigger.addEventListener('pointermove', (e) => {
        if (!preview || idx === expandedIdx) return;
        const px = Math.min(window.innerWidth - 330, e.clientX + 26);
        const py = Math.max(20, Math.min(window.innerHeight - 220, e.clientY - 95));
        preview.style.transform = `translate3d(${px}px, ${py}px, 0) scale(1)`;
      });
      trigger.addEventListener('pointerleave', () => {
        preview?.classList.remove('is-visible');
      });

      // Wire inline video triggers
      $$('[data-play-v]', item).forEach(slot => {
        slot.addEventListener('click', () => {
          const kind = slot.dataset.playV;
          if (kind.startsWith('reel-')) {
            const r = c.reels[Number(kind.split('-')[1])];
            openVideoModal({ title: `${c.title} — ${r.title}`, kicker: r.slot, poster: r.img, dur: r.dur, vertical: true });
          } else if (kind === 'trailer') {
            openVideoModal({ title: c.trailer.title, kicker: c.trailer.slot, poster: c.trailer.img, dur: c.trailer.dur, vertical: false });
          } else if (kind === 'hclip') {
            openVideoModal({ title: `${c.title} — ${c.hClip.title}`, kicker: c.hClip.slot, poster: c.hClip.img, dur: c.hClip.dur, vertical: false });
          } else if (kind.startsWith('vclip-')) {
            const vc = c.vClips[Number(kind.split('-')[1])];
            openVideoModal({ title: `${c.title} — ${vc.title}`, kicker: vc.slot, poster: vc.img, dur: vc.dur, vertical: true });
          }
        });
      });
    });
  }

  function renderFilmstrip() {
    const track = $('#filmstrip-track');
    if (!track) return;
    track.innerHTML = EDU_REELS.map((r, i) => {
      const d = r[lang];
      return `
        <article class="film-reel" data-fi="${i}" tabindex="0" role="button" aria-label="${d.t}">
          <div class="film-reel-frame">
            <img src="${r.img}" alt="${d.t}" loading="lazy" />
            <div class="t-slot-hud">
              <span class="mono-meta" style="color:var(--orange)">9:16 · ${r.dur}</span>
              <span class="t-play-square"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg></span>
              <span></span>
            </div>
          </div>
          <div class="film-reel-meta">
            <small>${d.tag}</small>
            <h3>${d.t}</h3>
            <p>${d.d}</p>
          </div>
        </article>
      `;
    }).join('');

    $$('.film-reel', track).forEach(el => {
      const idx = Number(el.dataset.fi);
      const trigger = () => {
        const r = EDU_REELS[idx];
        const d = r[lang];
        openVideoModal({ title: d.t, kicker: `INSTAGRAM REEL 9:16 · ${d.tag}`, poster: r.img, dur: r.dur, vertical: true });
      };
      el.addEventListener('click', trigger);
      el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); trigger(); } });
    });
  }

  function renderPressLedger() {
    const grid = $('#press-ledger');
    if (!grid) return;
    grid.innerHTML = PRESS_ITEMS.map(p => `
      <a class="press-ledger-item" href="#recognition">
        <span class="mono-meta" style="color:var(--orange)">${p.out}</span>
        <h5>${p[lang]}</h5>
        <span class="mono-meta">${lang === 'en' ? 'READ CLIPPING ↗' : 'VER NOTA ↗'}</span>
      </a>
    `).join('');

    $$('.press-ledger-item', grid).forEach(a => a.addEventListener('click', e => {
      e.preventDefault();
      showToast(lang === 'en' ? 'PRESS LINK SLOT READY' : 'CONTENEDOR DE PRENSA LISTO');
    }));
  }

  function applyLang(next) {
    lang = next;
    document.documentElement.lang = lang;
    const dict = I18N[lang];
    $$('[data-i18n]').forEach(el => {
      const k = el.dataset.i18n;
      if (dict[k] !== undefined) {
        if (el.dataset.i18nHtml === 'true') el.innerHTML = dict[k];
        else el.textContent = dict[k];
      }
    });
    $$('.lang-btn').forEach(b => b.classList.toggle('is-active', b.dataset.lang === lang));
    renderDirectory();
    renderFilmstrip();
    renderPressLedger();
  }

  /* ------------------------------------------------------------------------
     MODALS & ON-AIR AUDIO DECK
     ------------------------------------------------------------------------ */
  function openModal(id) {
    closeModals(false);
    $('#modal-backdrop').classList.add('is-open');
    $(`#${id}`)?.classList.add('is-open');
    document.body.classList.add('modal-open');
  }

  function closeModals(unlock = true) {
    clearInterval(videoTimer);
    $$('.sharp-modal.is-open').forEach(m => m.classList.remove('is-open'));
    $('#modal-backdrop').classList.remove('is-open');
    if (unlock) document.body.classList.remove('modal-open');
  }

  function openVideoModal({ title, kicker, poster, dur, vertical }) {
    $('#video-kicker').textContent = kicker;
    $('#video-title').textContent = title;
    $('#video-poster').src = poster;
    $('#video-dur').textContent = dur;
    $('#video-stage').classList.toggle('is-vertical', Boolean(vertical));
    const fill = $('#video-bar-fill');
    fill.style.width = '0%';
    openModal('video-modal');

    let pct = 0;
    clearInterval(videoTimer);
    videoTimer = setInterval(() => {
      pct = pct >= 100 ? 0 : pct + 1.5;
      fill.style.width = `${pct}%`;
    }, 130);
  }

  function toggleOnAir() {
    const deck = $('#on-air-deck');
    const lamp = $('#on-air-lamp');
    const lbl = $('#vu-status');
    const time = $('#vu-time');
    const bars = $$('.vu-bar', deck);

    if (isVoicePlaying) {
      isVoicePlaying = false;
      clearInterval(voiceInterval);
      deck.classList.remove('is-playing');
      lamp.textContent = '● STANDBY';
      lbl.textContent = I18N[lang].voice_ready;
      return;
    }

    isVoicePlaying = true;
    deck.classList.add('is-playing');
    lamp.textContent = '● ON AIR';
    lbl.textContent = I18N[lang].voice_playing;

    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        if (!audioCtx) audioCtx = new AC();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const now = audioCtx.currentTime;
        [261.63, 329.63, 392.0].forEach((f, i) => {
          const osc = audioCtx.createOscillator();
          const g = audioCtx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(f, now + i * 0.14);
          g.gain.setValueAtTime(0.001, now + i * 0.14);
          g.gain.exponentialRampToValueAtTime(0.032, now + i * 0.14 + 0.05);
          g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.14 + 0.65);
          osc.connect(g); g.connect(audioCtx.destination);
          osc.start(now + i * 0.14); osc.stop(now + i * 0.14 + 0.7);
        });
      }
    } catch (_) {}

    voiceSec = 0;
    clearInterval(voiceInterval);
    voiceInterval = setInterval(() => {
      voiceSec += 1;
      const lit = Math.round(Math.min(voiceSec / 28, 1) * bars.length);
      bars.forEach((b, i) => b.classList.toggle('is-lit', i < lit));
      time.textContent = `0:${String(voiceSec).padStart(2, '0')} / 0:28`;
      if (voiceSec >= 28) {
        clearInterval(voiceInterval);
        isVoicePlaying = false;
        deck.classList.remove('is-playing');
        lamp.textContent = '● STANDBY';
        lbl.textContent = I18N[lang].voice_ready;
        time.textContent = '0:00 / 0:28';
        bars.forEach(b => b.classList.remove('is-lit'));
      }
    }, 350);
  }

  function initScrollAndEvents() {
    const sections = $$('main > section[id]');
    const railLinks = $$('.rail-link, .mobile-dock a');
    const prog = $('#rail-progress-fill');

    const onScroll = () => {
      const y = window.scrollY;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (prog && h > 0) prog.style.height = `${Math.min(100, (y / h) * 100)}%`;

      let active = sections[0];
      for (const s of sections) {
        if (s.offsetTop <= y + 180) active = s;
      }
      railLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === `#${active?.id}`));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); obs.unobserve(e.target); }
      });
    }, { threshold: 0.08 });
    $$('[data-reveal]').forEach(el => obs.observe(el));

    $$('.lang-btn').forEach(b => b.addEventListener('click', () => applyLang(b.dataset.lang)));
    $('#mobile-lang-toggle')?.addEventListener('click', () => applyLang(lang === 'en' ? 'es' : 'en'));

    $$('.filter-tab').forEach(tab => tab.addEventListener('click', () => {
      $$('.filter-tab').forEach(x => x.classList.remove('is-active'));
      tab.classList.add('is-active');
      expandedIdx = -1;
      renderDirectory();
    }));

    const openShowreel = () => openVideoModal({
      title: lang === 'en' ? 'Alessia Iachini — 2026 Showreel & Cannes Application' : 'Alessia Iachini — Showreel 2026 & Video Postulación Cannes',
      kicker: '16:9 HORIZONTAL · DECOUPLED VIMEO / YOUTUBE PLAYER',
      poster: MEDIA.heroPortrait, dur: '01:45', vertical: false,
    });
    $$('[data-open-reel]').forEach(el => el.addEventListener('click', openShowreel));

    $('#edu-prev')?.addEventListener('click', () => $('#filmstrip-track')?.scrollBy({ left: -330, behavior: 'smooth' }));
    $('#edu-next')?.addEventListener('click', () => $('#filmstrip-track')?.scrollBy({ left: 330, behavior: 'smooth' }));

    const accBtn = $('#ucab-acc-btn');
    const accPanel = $('#ucab-acc-panel');
    accBtn?.addEventListener('click', () => {
      const open = accBtn.getAttribute('aria-expanded') === 'true';
      accBtn.setAttribute('aria-expanded', String(!open));
      accPanel.classList.toggle('is-open', !open);
    });

    $('#ucab-open-modal')?.addEventListener('click', () => openModal('research-modal'));
    $('#open-cv-modal')?.addEventListener('click', () => openModal('cv-modal'));
    $('#vu-play-btn')?.addEventListener('click', toggleOnAir);

    $('#copy-email-btn')?.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText('soyalessiaiachini@gmail.com'); } catch (_) {}
      showToast(I18N[lang].toast_copied);
    });

    $('#modal-backdrop')?.addEventListener('click', () => closeModals());
    $$('[data-close-modal]').forEach(b => b.addEventListener('click', () => closeModals()));
    window.addEventListener('keydown', e => { if (e.key === 'Escape') closeModals(); });
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyLang('en');
    initScrollAndEvents();
  });
})();
