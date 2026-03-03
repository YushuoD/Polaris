const DEFAULT_LANG = "en";
const storageKey = "foundation_demo_language";

const translations = {
  en: {
    "brand.name": "Aurora Foundation",
    "nav.home": "Home",
    "nav.membership": "Membership",
    "nav.donate": "Donate",
    "nav.media": "Media",
    "nav.programs": "Programs",

    "hero.eyebrow": "501(c)(3) Non-Profit Demo",
    "hero.title": "Growing impact through community, stewardship, and care.",
    "hero.subtitle":
      "This draft demonstrates the structure for membership log-ins, donation channels, media assets, multilingual content, and responsive storytelling.",
    "hero.ctaDonate": "Support the Mission",
    "hero.ctaMember": "Member Sign-In",

    "features.title": "Core Platform Modules",
    "features.subtitle":
      "A minimal, elegant base architecture ready for future backend integration.",
    "features.card1.kicker": "Membership",
    "features.card1.title": "Login, profiles, and role permissions",
    "features.card1.desc":
      "Secure access points for supporters, volunteers, and staff with account-level dashboards.",
    "features.card1.link": "View skeleton",
    "features.card2.kicker": "Donations",
    "features.card2.title": "Multi-channel giving workflows",
    "features.card2.desc":
      "Placeholder pathways for one-time gifts, recurring donations, and institutional sponsorships.",
    "features.card2.link": "View skeleton",
    "features.card3.kicker": "Media",
    "features.card3.title": "Asset management and publishing",
    "features.card3.desc":
      "Organize photos, videos, and campaign materials in a central multimedia library.",
    "features.card3.link": "View skeleton",

    "map.title": "Interactive Story Map",
    "map.subtitle":
      "Inspired by hand-drawn cartography: hover to preview each location, click to explore its page.",
    "map.pin1.title": "Learning Garden",
    "map.pin1.desc": "Weekly workshops in food, ecology, and family wellness.",
    "map.pin2.title": "Arts Studio",
    "map.pin2.desc":
      "Community storytelling, youth media, and cultural preservation.",
    "map.pin3.title": "Habitat Zone",
    "map.pin3.desc":
      "Biodiversity restoration and citizen science initiatives.",
    "map.pin4.title": "Community Center",
    "map.pin4.desc": "Volunteer orientation, events, and impact briefings.",

    "roadmap.eyebrow": "Build-Ready Foundation",
    "roadmap.title": "What this demo already proves",
    "roadmap.body":
      "A coherent visual identity, responsive composition, multilingual support, and modular page architecture for scaling features.",
    "roadmap.item1": "Responsive design for desktop, tablet, and mobile.",
    "roadmap.item2":
      "Reusable design system with clear navigation structure.",
    "roadmap.item3": "Trilingual switch with shared translation dictionary.",
    "roadmap.item4":
      "Placeholder experiences for login, donations, and media.",

    "membership.eyebrow": "Membership Portal",
    "membership.title": "Sign in and manage supporter accounts",
    "membership.subtitle":
      "Demo wireframe for authentication, user roles, and personalized member dashboards.",
    "membership.loginTitle": "Member Sign-In",
    "membership.emailLabel": "Email address",
    "membership.passwordLabel": "Password",
    "membership.remember": "Keep me signed in",
    "membership.loginBtn": "Login (Demo)",
    "membership.portalTitle": "Portal capabilities in this skeleton",
    "membership.portalDesc":
      "These tiles represent modules ready to connect with your backend and CRM.",
    "membership.portalItem1Title": "Member Profile",
    "membership.portalItem1Desc":
      "Contact details, preferences, volunteer hours, and communication settings.",
    "membership.portalItem2Title": "Role-Based Access",
    "membership.portalItem2Desc":
      "Separate experiences for supporters, coordinators, and admin teams.",
    "membership.portalItem3Title": "Engagement Timeline",
    "membership.portalItem3Desc":
      "A clear history of events attended, donations, and program interactions.",
    "membership.joinTitle": "Need an account?",
    "membership.joinDesc":
      "Create a simple onboarding flow for new members, volunteers, or partners.",
    "membership.joinBtn": "Create account flow",

    "donate.eyebrow": "Donation Platform",
    "donate.title": "Flexible giving channels",
    "donate.subtitle":
      "Design-ready placeholders for payment integrations and transparent impact reporting.",
    "donate.metricsTitle": "Live impact metrics (sample)",
    "donate.metric1Label": "Monthly supporters",
    "donate.metric2Label": "Recurring donations",
    "donate.metric3Label": "Projects funded",
    "donate.channelsTitle": "Available donation channels",
    "donate.channel1Title": "Card Payments",
    "donate.channel1Desc":
      "Integrate providers such as Stripe, Square, or donor-advised giving tools.",
    "donate.channel2Title": "Bank Transfer",
    "donate.channel2Desc":
      "ACH / wire-ready flow for major gifts, endowments, and sponsorship commitments.",
    "donate.channel3Title": "Digital Wallets",
    "donate.channel3Desc":
      "Mobile-first giving for campaign moments and event-based fundraising.",
    "donate.formTitle": "Quick donation form (demo)",
    "donate.amountLabel": "Donation amount",
    "donate.frequencyLabel": "Frequency",
    "donate.frequencyOnce": "One-time",
    "donate.frequencyMonthly": "Monthly",
    "donate.frequencyAnnual": "Annual",
    "donate.methodLabel": "Payment method",
    "donate.methodCard": "Card",
    "donate.methodBank": "Bank transfer",
    "donate.methodWallet": "Digital wallet",
    "donate.nameLabel": "Full name",
    "donate.emailLabel": "Email address",
    "donate.submit": "Proceed to secure checkout",

    "media.eyebrow": "Media Library",
    "media.title": "Multimedia asset management",
    "media.subtitle":
      "A placeholder workspace for photos, videos, campaign assets, and publication workflow.",
    "media.libraryTitle": "Asset filters",
    "media.libraryDesc":
      "Use labels and permissions to keep your archive organized and secure.",
    "media.filterAll": "All assets",
    "media.filterPhoto": "Photos",
    "media.filterVideo": "Videos",
    "media.filterCampaign": "Campaign files",
    "media.uploadTitle": "Upload panel",
    "media.uploadDesc":
      "Connect this area to cloud storage and generate versions for web, social, and press kits.",
    "media.uploadBtn": "Upload asset (Demo)",
    "media.tableTitle": "Recent media entries",
    "media.row1.name": "Spring Volunteer Day Reel",
    "media.row1.type": "Video",
    "media.row1.status": "Ready",
    "media.row2.name": "Community Garden Portraits",
    "media.row2.type": "Photo Set",
    "media.row2.status": "In Review",
    "media.row3.name": "Annual Report Infographics",
    "media.row3.type": "Campaign",
    "media.row3.status": "Draft",
    "media.portalTipTitle": "Publishing workflow",
    "media.portalTipDesc":
      "Future versions can include approval stages, scheduled publishing, and multilingual captions.",
    "media.step1.kicker": "Step 01",
    "media.step1.title": "Upload",
    "media.step1.desc": "Asset arrives with metadata tags and language labels.",
    "media.step2.kicker": "Step 02",
    "media.step2.title": "Review",
    "media.step2.desc":
      "Internal approvals for legal, editorial, and campaign alignment.",
    "media.step3.kicker": "Step 03",
    "media.step3.title": "Publish",
    "media.step3.desc":
      "Push to website pages, social channels, and donor updates.",

    "programs.eyebrow": "Program Map Destinations",
    "programs.title": "Explore each highlighted location",
    "programs.subtitle":
      "Every map point on the homepage links to these story-ready program pages.",
    "programs.garden.title": "Learning Garden",
    "programs.garden.desc":
      "Hands-on education in regenerative growing, nutrition, and family wellness.",
    "programs.studio.title": "Arts Studio",
    "programs.studio.desc":
      "Creative labs for youth media, oral history, and intergenerational storytelling.",
    "programs.habitat.title": "Habitat Zone",
    "programs.habitat.desc":
      "Volunteer restoration projects focused on pollinators, native plants, and watershed care.",
    "programs.center.title": "Community Center",
    "programs.center.desc":
      "A flexible space for orientation, donor briefings, and community gatherings.",
    "programs.visitTitle": "Plan a visit or partnership",
    "programs.visitDesc":
      "This section can be connected to booking, event RSVPs, and collaboration requests.",
    "programs.visitBtn": "Open contact workflow",

    "footer.copy":
      "© 2026 Aurora Foundation — Demo skeleton for planning and iteration.",
    "footer.top": "Back to top",

    "common.placeholderEmail": "name@example.org",
    "common.placeholderPassword": "Enter your password",
    "common.placeholderName": "Your full name",
    "common.placeholderAmount": "e.g. 100",
  },
  es: {
    "brand.name": "Fundación Aurora",
    "nav.home": "Inicio",
    "nav.membership": "Membresía",
    "nav.donate": "Donar",
    "nav.media": "Medios",
    "nav.programs": "Programas",

    "hero.eyebrow": "Demo de organización sin fines de lucro 501(c)(3)",
    "hero.title":
      "Impulsando impacto mediante comunidad, cuidado y sostenibilidad.",
    "hero.subtitle":
      "Este borrador muestra la estructura para inicios de sesión, canales de donación, gestión multimedia, contenido multilingüe y diseño responsivo.",
    "hero.ctaDonate": "Apoyar la misión",
    "hero.ctaMember": "Ingreso de miembros",

    "features.title": "Módulos principales de la plataforma",
    "features.subtitle":
      "Una base mínima y elegante, lista para integrar backend en la siguiente etapa.",
    "features.card1.kicker": "Membresía",
    "features.card1.title": "Acceso, perfiles y permisos por rol",
    "features.card1.desc":
      "Puntos de acceso seguros para donantes, voluntarios y equipo interno.",
    "features.card1.link": "Ver estructura",
    "features.card2.kicker": "Donaciones",
    "features.card2.title": "Flujos de aportes en múltiples canales",
    "features.card2.desc":
      "Rutas de ejemplo para donaciones únicas, recurrentes y patrocinios.",
    "features.card2.link": "Ver estructura",
    "features.card3.kicker": "Medios",
    "features.card3.title": "Gestión de activos y publicación",
    "features.card3.desc":
      "Organiza fotos, videos y materiales de campaña en una biblioteca central.",
    "features.card3.link": "Ver estructura",

    "map.title": "Mapa interactivo de historias",
    "map.subtitle":
      "Inspirado en cartografía dibujada a mano: pasa el cursor para previsualizar y haz clic para abrir la página.",
    "map.pin1.title": "Jardín de Aprendizaje",
    "map.pin1.desc":
      "Talleres semanales sobre alimentación, ecología y bienestar familiar.",
    "map.pin2.title": "Estudio de Artes",
    "map.pin2.desc":
      "Narrativa comunitaria, medios juveniles y preservación cultural.",
    "map.pin3.title": "Zona de Hábitat",
    "map.pin3.desc":
      "Restauración de biodiversidad e iniciativas de ciencia ciudadana.",
    "map.pin4.title": "Centro Comunitario",
    "map.pin4.desc": "Orientación de voluntarios, eventos y reportes de impacto.",

    "roadmap.eyebrow": "Base lista para construir",
    "roadmap.title": "Qué demuestra este demo",
    "roadmap.body":
      "Identidad visual coherente, composición responsiva, soporte multilingüe y arquitectura modular para escalar funciones.",
    "roadmap.item1": "Diseño responsivo para escritorio, tablet y móvil.",
    "roadmap.item2": "Sistema visual reutilizable con navegación clara.",
    "roadmap.item3": "Selector trilingüe con diccionario compartido.",
    "roadmap.item4":
      "Experiencias de ejemplo para login, donaciones y medios.",

    "membership.eyebrow": "Portal de Membresía",
    "membership.title": "Ingresar y gestionar cuentas de apoyo",
    "membership.subtitle":
      "Wireframe para autenticación, roles de usuario y paneles personalizados.",
    "membership.loginTitle": "Ingreso de miembros",
    "membership.emailLabel": "Correo electrónico",
    "membership.passwordLabel": "Contraseña",
    "membership.remember": "Mantener sesión iniciada",
    "membership.loginBtn": "Entrar (Demo)",
    "membership.portalTitle": "Capacidades del portal en este borrador",
    "membership.portalDesc":
      "Estos módulos están listos para conectarse con tu backend y CRM.",
    "membership.portalItem1Title": "Perfil del miembro",
    "membership.portalItem1Desc":
      "Datos de contacto, preferencias, horas de voluntariado y comunicación.",
    "membership.portalItem2Title": "Acceso por rol",
    "membership.portalItem2Desc":
      "Experiencias separadas para donantes, coordinadores y administradores.",
    "membership.portalItem3Title": "Línea de tiempo de participación",
    "membership.portalItem3Desc":
      "Historial claro de eventos, donaciones e interacción con programas.",
    "membership.joinTitle": "¿Necesitas una cuenta?",
    "membership.joinDesc":
      "Crea un flujo de incorporación para miembros, voluntarios o aliados.",
    "membership.joinBtn": "Crear flujo de registro",

    "donate.eyebrow": "Plataforma de Donaciones",
    "donate.title": "Canales flexibles para aportar",
    "donate.subtitle":
      "Espacios de diseño listos para integrar pagos y reportes transparentes.",
    "donate.metricsTitle": "Métricas de impacto (muestra)",
    "donate.metric1Label": "Donantes mensuales",
    "donate.metric2Label": "Aportes recurrentes",
    "donate.metric3Label": "Proyectos financiados",
    "donate.channelsTitle": "Canales de donación disponibles",
    "donate.channel1Title": "Pago con tarjeta",
    "donate.channel1Desc":
      "Integra proveedores como Stripe, Square o herramientas de grants.",
    "donate.channel2Title": "Transferencia bancaria",
    "donate.channel2Desc":
      "Flujo para donaciones mayores, fondos patrimoniales y patrocinios.",
    "donate.channel3Title": "Billeteras digitales",
    "donate.channel3Desc":
      "Donaciones móviles para campañas y recaudaciones por evento.",
    "donate.formTitle": "Formulario rápido de donación (demo)",
    "donate.amountLabel": "Monto de donación",
    "donate.frequencyLabel": "Frecuencia",
    "donate.frequencyOnce": "Una vez",
    "donate.frequencyMonthly": "Mensual",
    "donate.frequencyAnnual": "Anual",
    "donate.methodLabel": "Método de pago",
    "donate.methodCard": "Tarjeta",
    "donate.methodBank": "Transferencia",
    "donate.methodWallet": "Billetera digital",
    "donate.nameLabel": "Nombre completo",
    "donate.emailLabel": "Correo electrónico",
    "donate.submit": "Continuar a pago seguro",

    "media.eyebrow": "Biblioteca de Medios",
    "media.title": "Gestión de activos multimedia",
    "media.subtitle":
      "Espacio de ejemplo para fotos, videos, campañas y flujo de publicación.",
    "media.libraryTitle": "Filtros de activos",
    "media.libraryDesc":
      "Usa etiquetas y permisos para mantener el archivo ordenado y seguro.",
    "media.filterAll": "Todos los activos",
    "media.filterPhoto": "Fotos",
    "media.filterVideo": "Videos",
    "media.filterCampaign": "Archivos de campaña",
    "media.uploadTitle": "Panel de carga",
    "media.uploadDesc":
      "Conecta esta zona con almacenamiento en nube y exportaciones por canal.",
    "media.uploadBtn": "Subir activo (Demo)",
    "media.tableTitle": "Entradas recientes",
    "media.row1.name": "Video del Día de Voluntariado",
    "media.row1.type": "Video",
    "media.row1.status": "Listo",
    "media.row2.name": "Retratos del Jardín Comunitario",
    "media.row2.type": "Foto",
    "media.row2.status": "En revisión",
    "media.row3.name": "Infografías del Reporte Anual",
    "media.row3.type": "Campaña",
    "media.row3.status": "Borrador",
    "media.portalTipTitle": "Flujo de publicación",
    "media.portalTipDesc":
      "Las próximas versiones pueden incluir aprobación, calendario y subtítulos multilingües.",
    "media.step1.kicker": "Paso 01",
    "media.step1.title": "Carga",
    "media.step1.desc":
      "El activo llega con metadatos, etiquetas y configuración de idioma.",
    "media.step2.kicker": "Paso 02",
    "media.step2.title": "Revisión",
    "media.step2.desc":
      "Aprobación interna legal, editorial y de alineación de campaña.",
    "media.step3.kicker": "Paso 03",
    "media.step3.title": "Publicación",
    "media.step3.desc":
      "Publicación en web, redes sociales y comunicaciones para donantes.",

    "programs.eyebrow": "Destinos del Mapa de Programas",
    "programs.title": "Explora cada ubicación destacada",
    "programs.subtitle":
      "Cada punto del mapa en inicio enlaza con estas páginas narrativas.",
    "programs.garden.title": "Jardín de Aprendizaje",
    "programs.garden.desc":
      "Educación práctica sobre cultivo regenerativo, nutrición y bienestar.",
    "programs.studio.title": "Estudio de Artes",
    "programs.studio.desc":
      "Laboratorios creativos para medios juveniles e historias comunitarias.",
    "programs.habitat.title": "Zona de Hábitat",
    "programs.habitat.desc":
      "Restauración voluntaria para polinizadores, plantas nativas y cuencas.",
    "programs.center.title": "Centro Comunitario",
    "programs.center.desc":
      "Espacio flexible para orientación, informes a donantes y reuniones.",
    "programs.visitTitle": "Planificar visita o colaboración",
    "programs.visitDesc":
      "Este bloque puede conectarse con reservas, RSVP y solicitudes.",
    "programs.visitBtn": "Abrir flujo de contacto",

    "footer.copy":
      "© 2026 Fundación Aurora — Borrador de estructura para planificación e iteración.",
    "footer.top": "Volver arriba",

    "common.placeholderEmail": "nombre@ejemplo.org",
    "common.placeholderPassword": "Ingresa tu contraseña",
    "common.placeholderName": "Tu nombre completo",
    "common.placeholderAmount": "ej. 100",
  },
  zh: {
    "brand.name": "曙光基金会",
    "nav.home": "首页",
    "nav.membership": "会员",
    "nav.donate": "捐赠",
    "nav.media": "媒体",
    "nav.programs": "项目",

    "hero.eyebrow": "501(c)(3) 非营利网站演示",
    "hero.title": "以社区、守护与关怀，持续创造影响力。",
    "hero.subtitle":
      "此草稿展示会员登录、捐赠通道、媒体资产管理、多语言内容与响应式叙事结构。",
    "hero.ctaDonate": "支持我们的使命",
    "hero.ctaMember": "会员登录",

    "features.title": "核心平台模块",
    "features.subtitle": "简洁优雅的基础架构，便于后续接入后端系统。",
    "features.card1.kicker": "会员系统",
    "features.card1.title": "登录、档案与角色权限",
    "features.card1.desc": "为捐赠者、志愿者与团队提供安全入口和账户面板。",
    "features.card1.link": "查看框架",
    "features.card2.kicker": "捐赠系统",
    "features.card2.title": "多渠道捐赠流程",
    "features.card2.desc": "支持单次、周期性与机构赞助的流程占位。",
    "features.card2.link": "查看框架",
    "features.card3.kicker": "媒体系统",
    "features.card3.title": "资产管理与发布",
    "features.card3.desc": "集中管理照片、视频与活动素材。",
    "features.card3.link": "查看框架",

    "map.title": "互动故事地图",
    "map.subtitle": "手绘地图风格：悬停可预览简介，点击进入对应页面。",
    "map.pin1.title": "学习花园",
    "map.pin1.desc": "每周开展食育、生态与家庭健康工作坊。",
    "map.pin2.title": "艺术工作室",
    "map.pin2.desc": "社区叙事、青少年媒体与文化传承项目。",
    "map.pin3.title": "生态栖息区",
    "map.pin3.desc": "生物多样性修复与公民科学行动。",
    "map.pin4.title": "社区中心",
    "map.pin4.desc": "志愿者培训、活动与影响力简报。",

    "roadmap.eyebrow": "可持续扩展的基础",
    "roadmap.title": "这个演示已验证的能力",
    "roadmap.body":
      "统一视觉风格、响应式布局、多语言切换与模块化页面结构。",
    "roadmap.item1": "适配桌面、平板与手机的响应式设计。",
    "roadmap.item2": "可复用的设计系统与清晰导航结构。",
    "roadmap.item3": "三语切换与共享翻译字典。",
    "roadmap.item4": "会员、捐赠、媒体模块的占位流程。",

    "membership.eyebrow": "会员门户",
    "membership.title": "登录并管理支持者账户",
    "membership.subtitle": "用于认证、用户角色与个性化面板的演示线框。",
    "membership.loginTitle": "会员登录",
    "membership.emailLabel": "邮箱地址",
    "membership.passwordLabel": "密码",
    "membership.remember": "保持登录状态",
    "membership.loginBtn": "登录（演示）",
    "membership.portalTitle": "当前框架可扩展能力",
    "membership.portalDesc": "这些模块可后续接入后端与 CRM 系统。",
    "membership.portalItem1Title": "会员档案",
    "membership.portalItem1Desc": "联系方式、偏好设置、志愿时长与沟通记录。",
    "membership.portalItem2Title": "角色权限",
    "membership.portalItem2Desc": "为支持者、协调员与管理员提供不同界面体验。",
    "membership.portalItem3Title": "参与时间轴",
    "membership.portalItem3Desc": "清晰展示活动参与、捐赠与项目互动历史。",
    "membership.joinTitle": "还没有账户？",
    "membership.joinDesc": "可扩展新会员、志愿者或合作伙伴注册流程。",
    "membership.joinBtn": "创建注册流程",

    "donate.eyebrow": "捐赠平台",
    "donate.title": "灵活的捐赠通道",
    "donate.subtitle": "已预留支付接入与透明化影响力回报的设计位置。",
    "donate.metricsTitle": "实时影响指标（示例）",
    "donate.metric1Label": "本月支持者",
    "donate.metric2Label": "周期性捐赠",
    "donate.metric3Label": "已资助项目",
    "donate.channelsTitle": "可用捐赠渠道",
    "donate.channel1Title": "银行卡支付",
    "donate.channel1Desc": "可接入 Stripe、Square 等支付服务。",
    "donate.channel2Title": "银行转账",
    "donate.channel2Desc": "适用于大额捐赠、基金与机构赞助。",
    "donate.channel3Title": "数字钱包",
    "donate.channel3Desc": "适合移动端募款与活动场景快速捐赠。",
    "donate.formTitle": "快速捐赠表单（演示）",
    "donate.amountLabel": "捐赠金额",
    "donate.frequencyLabel": "频率",
    "donate.frequencyOnce": "单次",
    "donate.frequencyMonthly": "每月",
    "donate.frequencyAnnual": "每年",
    "donate.methodLabel": "支付方式",
    "donate.methodCard": "银行卡",
    "donate.methodBank": "银行转账",
    "donate.methodWallet": "数字钱包",
    "donate.nameLabel": "姓名",
    "donate.emailLabel": "邮箱地址",
    "donate.submit": "前往安全支付",

    "media.eyebrow": "媒体资源库",
    "media.title": "多媒体资产管理",
    "media.subtitle": "用于照片、视频、活动素材与发布流程的演示工作区。",
    "media.libraryTitle": "资产筛选",
    "media.libraryDesc": "通过标签与权限管理，保持素材库有序且安全。",
    "media.filterAll": "全部素材",
    "media.filterPhoto": "照片",
    "media.filterVideo": "视频",
    "media.filterCampaign": "活动文件",
    "media.uploadTitle": "上传面板",
    "media.uploadDesc": "可后续接入云存储，并输出网页/社媒/新闻版本。",
    "media.uploadBtn": "上传素材（演示）",
    "media.tableTitle": "最近媒体条目",
    "media.row1.name": "春季志愿者活动短片",
    "media.row1.type": "视频",
    "media.row1.status": "可发布",
    "media.row2.name": "社区花园人物组图",
    "media.row2.type": "照片集",
    "media.row2.status": "审核中",
    "media.row3.name": "年度报告信息图",
    "media.row3.type": "活动素材",
    "media.row3.status": "草稿",
    "media.portalTipTitle": "发布流程",
    "media.portalTipDesc": "后续可加入审批、定时发布与多语言字幕能力。",
    "media.step1.kicker": "步骤 01",
    "media.step1.title": "上传",
    "media.step1.desc": "素材进入系统后附带元数据、标签与语言信息。",
    "media.step2.kicker": "步骤 02",
    "media.step2.title": "审核",
    "media.step2.desc": "进行法务、编辑与活动一致性内部审核。",
    "media.step3.kicker": "步骤 03",
    "media.step3.title": "发布",
    "media.step3.desc": "发布到网站页面、社交媒体与捐赠者沟通渠道。",

    "programs.eyebrow": "地图项目地点",
    "programs.title": "浏览每个标注地点",
    "programs.subtitle": "首页地图的每个点都可跳转到这些项目页面。",
    "programs.garden.title": "学习花园",
    "programs.garden.desc": "围绕再生种植、营养与家庭健康的实践课程。",
    "programs.studio.title": "艺术工作室",
    "programs.studio.desc": "青少年媒体、口述历史与代际叙事创作空间。",
    "programs.habitat.title": "生态栖息区",
    "programs.habitat.desc": "聚焦传粉者、本土植物与流域保护的志愿修复行动。",
    "programs.center.title": "社区中心",
    "programs.center.desc": "用于培训、捐赠者简报与社区聚会的多功能空间。",
    "programs.visitTitle": "预约参访或合作",
    "programs.visitDesc": "此区域可连接预约、活动报名与合作申请流程。",
    "programs.visitBtn": "打开联系流程",

    "footer.copy": "© 2026 曙光基金会 — 用于规划与迭代的演示框架。",
    "footer.top": "回到顶部",

    "common.placeholderEmail": "name@example.org",
    "common.placeholderPassword": "请输入密码",
    "common.placeholderName": "请输入姓名",
    "common.placeholderAmount": "例如 100",
  },
};

function getStoredLanguage() {
  try {
    return window.localStorage.getItem(storageKey);
  } catch (error) {
    return null;
  }
}

function setStoredLanguage(lang) {
  try {
    window.localStorage.setItem(storageKey, lang);
  } catch (error) {
    // Ignore storage errors in restricted environments.
  }
}

function t(lang, key) {
  return translations[lang]?.[key] ?? translations[DEFAULT_LANG]?.[key] ?? "";
}

function applyLanguage(lang) {
  const resolved = translations[lang] ? lang : DEFAULT_LANG;
  document.documentElement.lang = resolved === "zh" ? "zh-Hans" : resolved;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.getAttribute("data-i18n");
    if (!key) {
      return;
    }
    const translated = t(resolved, key);
    if (translated) {
      element.textContent = translated;
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.getAttribute("data-i18n-placeholder");
    if (!key) {
      return;
    }
    const translated = t(resolved, key);
    if (translated) {
      element.setAttribute("placeholder", translated);
    }
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const key = element.getAttribute("data-i18n-aria");
    if (!key) {
      return;
    }
    const translated = t(resolved, key);
    if (translated) {
      element.setAttribute("aria-label", translated);
    }
  });

  document.querySelectorAll("[data-lang]").forEach((button) => {
    const selected = button.getAttribute("data-lang") === resolved;
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-pressed", selected ? "true" : "false");
  });

  setStoredLanguage(resolved);
}

function activateNav() {
  const page = document.body.getAttribute("data-page");
  if (!page) {
    return;
  }
  document.querySelectorAll(".site-nav [data-nav]").forEach((link) => {
    const active = link.getAttribute("data-nav") === page;
    link.classList.toggle("active", active);
  });
}

function attachLanguageEvents() {
  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.addEventListener("click", () => {
      const lang = button.getAttribute("data-lang");
      if (lang) {
        applyLanguage(lang);
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  activateNav();
  attachLanguageEvents();
  const stored = getStoredLanguage();
  const initial = translations[stored] ? stored : DEFAULT_LANG;
  applyLanguage(initial);
});
