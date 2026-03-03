export type Locale = "en" | "es" | "zh";

export const locales: Locale[] = ["en", "es", "zh"];

export const localeNames: Record<Locale, string> = {
  en: "English",
  es: "Español",
  zh: "中文",
};

const translations: Record<Locale, Record<string, string>> = {
  en: {
    "nav.home": "Home",
    "nav.about": "About",
    "nav.programs": "Programs",
    "nav.donate": "Donate",
    "nav.media": "Media",
    "nav.login": "Log In",
    "nav.signup": "Sign Up",
    "nav.member": "My Account",

    "hero.tagline": "Restoring Land. Rebuilding Community.",
    "hero.subtitle":
      "A 501(c)(3) non-profit foundation dedicated to regenerative agriculture, wildlife conservation, and community empowerment.",
    "hero.cta": "Explore Our Mission",
    "hero.donate": "Make a Donation",

    "map.title": "Explore Our Grounds",
    "map.subtitle":
      "Hover over each location to learn more. Click to visit the full page.",

    "map.farm.name": "The Farm",
    "map.farm.desc":
      "Our regenerative farm spans 200 acres of diverse crops, cover fields, and orchards using sustainable, chemical-free practices.",
    "map.wildlife.name": "Wildlife Sanctuary",
    "map.wildlife.desc":
      "Home to over 100 species of birds, mammals, and insects thriving in restored native habitats.",
    "map.education.name": "Education Center",
    "map.education.desc":
      "Workshops, field trips, and immersive learning programs for all ages on ecology and farming.",
    "map.community.name": "Community Hub",
    "map.community.desc":
      "A gathering space for markets, events, volunteer coordination, and local partnerships.",

    "mission.label": "Our Mission",
    "mission.title": "Healing the Land, One Acre at a Time",
    "mission.body":
      "We believe in the power of working with nature — not against it. Through regenerative agriculture, wildlife conservation, and community-driven education, we are creating a model for a more harmonious relationship between people and the planet.",
    "mission.cta": "Learn More About Us",

    "donate.label": "Support Our Work",
    "donate.title": "Every Dollar Plants a Seed",
    "donate.body":
      "Your tax-deductible donation directly funds habitat restoration, educational programs, and sustainable farming initiatives. Join our community of changemakers.",
    "donate.cta": "Donate Now",
    "donate.monthly": "Monthly Giving",
    "donate.one_time": "One-Time Gift",

    "footer.tagline":
      "Restoring ecosystems, empowering communities, cultivating hope.",
    "footer.links": "Quick Links",
    "footer.contact": "Contact",
    "footer.follow": "Follow Us",
    "footer.rights": "All rights reserved.",
    "footer.nonprofit": "A 501(c)(3) non-profit organization. EIN: XX-XXXXXXX",

    "about.title": "About Our Foundation",
    "about.intro":
      "Founded with the vision of demonstrating that farming in harmony with nature is not only possible — it is essential. Our story began with a simple idea: heal the land and the community will follow.",
    "about.history.title": "Our Story",
    "about.history.body":
      "What started as a barren piece of land has transformed into a thriving ecosystem of biodiversity, sustainable agriculture, and community engagement. Over the years, we have welcomed thousands of visitors, educated hundreds of students, and restored acres of damaged habitat.",
    "about.values.title": "Our Values",
    "about.values.1": "Regeneration over extraction",
    "about.values.2": "Community over isolation",
    "about.values.3": "Education over ignorance",
    "about.values.4": "Biodiversity over monoculture",
    "about.team.title": "Our Team",
    "about.team.body":
      "Our team is a passionate group of farmers, ecologists, educators, and community organizers dedicated to making a lasting impact.",

    "programs.title": "Our Programs",
    "programs.subtitle":
      "Explore the diverse initiatives driving our mission forward.",
    "programs.farm.title": "Regenerative Farm",
    "programs.farm.desc":
      "200+ acres of diverse crops grown using cover cropping, composting, and zero synthetic inputs.",
    "programs.wildlife.title": "Wildlife Sanctuary",
    "programs.wildlife.desc":
      "Native habitat restoration supporting 100+ species of birds, mammals, reptiles, and pollinators.",
    "programs.education.title": "Education Center",
    "programs.education.desc":
      "Hands-on workshops, school field trips, and certification programs in sustainable agriculture.",
    "programs.community.title": "Community Hub",
    "programs.community.desc":
      "Farmers markets, volunteer days, community events, and local partnership programs.",
    "programs.cta": "Learn More",

    "donate.page.title": "Support Our Mission",
    "donate.page.subtitle":
      "Your generosity makes our work possible. All donations are tax-deductible.",
    "donate.page.amount": "Choose an Amount",
    "donate.page.custom": "Custom Amount",
    "donate.page.frequency": "Giving Frequency",
    "donate.page.submit": "Complete Donation",
    "donate.page.secure": "Secure, encrypted payment processing",
    "donate.page.impact.title": "Your Impact",
    "donate.page.impact.1": "$25 plants 10 native trees",
    "donate.page.impact.2": "$50 feeds a rescued animal for a month",
    "donate.page.impact.3": "$100 sponsors a student field trip",
    "donate.page.impact.4": "$500 restores an acre of habitat",

    "login.title": "Welcome Back",
    "login.subtitle": "Log in to your member account",
    "login.email": "Email Address",
    "login.password": "Password",
    "login.submit": "Log In",
    "login.forgot": "Forgot password?",
    "login.no_account": "Don't have an account?",
    "login.signup_link": "Sign up here",

    "signup.title": "Join Our Community",
    "signup.subtitle": "Create your member account",
    "signup.name": "Full Name",
    "signup.email": "Email Address",
    "signup.password": "Password",
    "signup.confirm": "Confirm Password",
    "signup.submit": "Create Account",
    "signup.has_account": "Already have an account?",
    "signup.login_link": "Log in here",
    "signup.terms": "By signing up, you agree to our Terms of Service and Privacy Policy.",

    "media.title": "Media Gallery",
    "media.subtitle":
      "Explore photos, videos, and stories from across the foundation.",
    "media.filter.all": "All",
    "media.filter.photos": "Photos",
    "media.filter.videos": "Videos",
    "media.filter.stories": "Stories",
  },

  es: {
    "nav.home": "Inicio",
    "nav.about": "Nosotros",
    "nav.programs": "Programas",
    "nav.donate": "Donar",
    "nav.media": "Medios",
    "nav.login": "Iniciar Sesión",
    "nav.signup": "Registrarse",
    "nav.member": "Mi Cuenta",

    "hero.tagline": "Restaurando la Tierra. Reconstruyendo la Comunidad.",
    "hero.subtitle":
      "Una fundación sin fines de lucro 501(c)(3) dedicada a la agricultura regenerativa, conservación de vida silvestre y empoderamiento comunitario.",
    "hero.cta": "Explorar Nuestra Misión",
    "hero.donate": "Hacer una Donación",

    "map.title": "Explora Nuestros Terrenos",
    "map.subtitle":
      "Pasa el cursor sobre cada ubicación para saber más. Haz clic para visitar la página completa.",

    "map.farm.name": "La Granja",
    "map.farm.desc":
      "Nuestra granja regenerativa abarca 200 acres de cultivos diversos, campos de cobertura y huertos con prácticas sostenibles.",
    "map.wildlife.name": "Santuario de Vida Silvestre",
    "map.wildlife.desc":
      "Hogar de más de 100 especies de aves, mamíferos e insectos que prosperan en hábitats nativos restaurados.",
    "map.education.name": "Centro Educativo",
    "map.education.desc":
      "Talleres, excursiones e programas de aprendizaje inmersivo para todas las edades sobre ecología y agricultura.",
    "map.community.name": "Centro Comunitario",
    "map.community.desc":
      "Un espacio de encuentro para mercados, eventos, coordinación de voluntarios y alianzas locales.",

    "mission.label": "Nuestra Misión",
    "mission.title": "Sanando la Tierra, Un Acre a la Vez",
    "mission.body":
      "Creemos en el poder de trabajar con la naturaleza, no en contra de ella. A través de la agricultura regenerativa, la conservación de vida silvestre y la educación comunitaria, estamos creando un modelo para una relación más armoniosa entre las personas y el planeta.",
    "mission.cta": "Conoce Más Sobre Nosotros",

    "donate.label": "Apoya Nuestro Trabajo",
    "donate.title": "Cada Dólar Planta una Semilla",
    "donate.body":
      "Tu donación deducible de impuestos financia directamente la restauración de hábitats, programas educativos e iniciativas de agricultura sostenible.",
    "donate.cta": "Donar Ahora",
    "donate.monthly": "Donación Mensual",
    "donate.one_time": "Donación Única",

    "footer.tagline":
      "Restaurando ecosistemas, empoderando comunidades, cultivando esperanza.",
    "footer.links": "Enlaces Rápidos",
    "footer.contact": "Contacto",
    "footer.follow": "Síguenos",
    "footer.rights": "Todos los derechos reservados.",
    "footer.nonprofit":
      "Una organización sin fines de lucro 501(c)(3). EIN: XX-XXXXXXX",

    "about.title": "Sobre Nuestra Fundación",
    "about.intro":
      "Fundada con la visión de demostrar que cultivar en armonía con la naturaleza no solo es posible, es esencial.",
    "about.history.title": "Nuestra Historia",
    "about.history.body":
      "Lo que comenzó como un terreno baldío se ha transformado en un ecosistema próspero de biodiversidad, agricultura sostenible y participación comunitaria.",
    "about.values.title": "Nuestros Valores",
    "about.values.1": "Regeneración sobre extracción",
    "about.values.2": "Comunidad sobre aislamiento",
    "about.values.3": "Educación sobre ignorancia",
    "about.values.4": "Biodiversidad sobre monocultivo",
    "about.team.title": "Nuestro Equipo",
    "about.team.body":
      "Nuestro equipo es un grupo apasionado de agricultores, ecólogos, educadores y organizadores comunitarios.",

    "programs.title": "Nuestros Programas",
    "programs.subtitle":
      "Explora las diversas iniciativas que impulsan nuestra misión.",
    "programs.farm.title": "Granja Regenerativa",
    "programs.farm.desc":
      "200+ acres de cultivos diversos con cobertura, compostaje y sin insumos sintéticos.",
    "programs.wildlife.title": "Santuario de Vida Silvestre",
    "programs.wildlife.desc":
      "Restauración de hábitats nativos que apoya 100+ especies de aves, mamíferos y polinizadores.",
    "programs.education.title": "Centro Educativo",
    "programs.education.desc":
      "Talleres prácticos, excursiones escolares y programas de certificación en agricultura sostenible.",
    "programs.community.title": "Centro Comunitario",
    "programs.community.desc":
      "Mercados, días de voluntariado, eventos comunitarios y programas de asociación local.",
    "programs.cta": "Saber Más",

    "donate.page.title": "Apoya Nuestra Misión",
    "donate.page.subtitle":
      "Tu generosidad hace posible nuestro trabajo. Todas las donaciones son deducibles de impuestos.",
    "donate.page.amount": "Elige un Monto",
    "donate.page.custom": "Monto Personalizado",
    "donate.page.frequency": "Frecuencia de Donación",
    "donate.page.submit": "Completar Donación",
    "donate.page.secure": "Procesamiento de pago seguro y encriptado",
    "donate.page.impact.title": "Tu Impacto",
    "donate.page.impact.1": "$25 planta 10 árboles nativos",
    "donate.page.impact.2": "$50 alimenta un animal rescatado por un mes",
    "donate.page.impact.3": "$100 patrocina una excursión estudiantil",
    "donate.page.impact.4": "$500 restaura un acre de hábitat",

    "login.title": "Bienvenido de Nuevo",
    "login.subtitle": "Inicia sesión en tu cuenta de miembro",
    "login.email": "Correo Electrónico",
    "login.password": "Contraseña",
    "login.submit": "Iniciar Sesión",
    "login.forgot": "¿Olvidaste tu contraseña?",
    "login.no_account": "¿No tienes una cuenta?",
    "login.signup_link": "Regístrate aquí",

    "signup.title": "Únete a Nuestra Comunidad",
    "signup.subtitle": "Crea tu cuenta de miembro",
    "signup.name": "Nombre Completo",
    "signup.email": "Correo Electrónico",
    "signup.password": "Contraseña",
    "signup.confirm": "Confirmar Contraseña",
    "signup.submit": "Crear Cuenta",
    "signup.has_account": "¿Ya tienes una cuenta?",
    "signup.login_link": "Inicia sesión aquí",
    "signup.terms":
      "Al registrarte, aceptas nuestros Términos de Servicio y Política de Privacidad.",

    "media.title": "Galería de Medios",
    "media.subtitle":
      "Explora fotos, videos e historias de toda la fundación.",
    "media.filter.all": "Todo",
    "media.filter.photos": "Fotos",
    "media.filter.videos": "Videos",
    "media.filter.stories": "Historias",
  },

  zh: {
    "nav.home": "首页",
    "nav.about": "关于我们",
    "nav.programs": "项目",
    "nav.donate": "捐赠",
    "nav.media": "媒体",
    "nav.login": "登录",
    "nav.signup": "注册",
    "nav.member": "我的账户",

    "hero.tagline": "修复土地，重建社区",
    "hero.subtitle":
      "一家致力于再生农业、野生动物保护和社区赋能的501(c)(3)非营利基金会。",
    "hero.cta": "探索我们的使命",
    "hero.donate": "立即捐赠",

    "map.title": "探索我们的园区",
    "map.subtitle": "将鼠标悬停在每个位置上以了解更多信息。点击访问完整页面。",

    "map.farm.name": "农场",
    "map.farm.desc":
      "我们的再生农场占地200英亩，种植多样化作物、覆盖作物和果园，采用可持续的无化学品做法。",
    "map.wildlife.name": "野生动物保护区",
    "map.wildlife.desc":
      "超过100种鸟类、哺乳动物和昆虫在恢复的原生栖息地中繁衍生息。",
    "map.education.name": "教育中心",
    "map.education.desc":
      "面向各年龄段的生态学和农业工作坊、实地考察和沉浸式学习项目。",
    "map.community.name": "社区中心",
    "map.community.desc": "集市、活动、志愿者协调和地方合作的聚会空间。",

    "mission.label": "我们的使命",
    "mission.title": "一亩一亩地修复大地",
    "mission.body":
      "我们相信与自然合作而非对抗自然的力量。通过再生农业、野生动物保护和社区驱动的教育，我们正在为人与地球之间更和谐的关系创造典范。",
    "mission.cta": "了解更多",

    "donate.label": "支持我们的工作",
    "donate.title": "每一美元都是一颗种子",
    "donate.body":
      "您的免税捐赠直接资助栖息地恢复、教育项目和可持续农业计划。加入我们的变革者社区。",
    "donate.cta": "立即捐赠",
    "donate.monthly": "月度捐赠",
    "donate.one_time": "一次性捐赠",

    "footer.tagline": "恢复生态系统，赋能社区，播种希望。",
    "footer.links": "快速链接",
    "footer.contact": "联系方式",
    "footer.follow": "关注我们",
    "footer.rights": "版权所有。",
    "footer.nonprofit": "501(c)(3) 非营利组织。EIN: XX-XXXXXXX",

    "about.title": "关于我们的基金会",
    "about.intro":
      "我们的愿景是证明与自然和谐共处的农业不仅是可能的——而且是必要的。",
    "about.history.title": "我们的故事",
    "about.history.body":
      "从一片荒芜的土地开始，如今已转变为一个充满生物多样性、可持续农业和社区参与的繁荣生态系统。",
    "about.values.title": "我们的价值观",
    "about.values.1": "再生优于索取",
    "about.values.2": "社区优于孤立",
    "about.values.3": "教育优于无知",
    "about.values.4": "生物多样性优于单一种植",
    "about.team.title": "我们的团队",
    "about.team.body":
      "我们的团队由一群充满热情的农民、生态学家、教育工作者和社区组织者组成。",

    "programs.title": "我们的项目",
    "programs.subtitle": "探索推动我们使命前进的多元化倡议。",
    "programs.farm.title": "再生农场",
    "programs.farm.desc":
      "200多英亩多样化作物，采用覆盖种植、堆肥和零合成投入品。",
    "programs.wildlife.title": "野生动物保护区",
    "programs.wildlife.desc":
      "原生栖息地恢复，支持100多种鸟类、哺乳动物和传粉者。",
    "programs.education.title": "教育中心",
    "programs.education.desc":
      "实践工作坊、学校实地考察和可持续农业认证项目。",
    "programs.community.title": "社区中心",
    "programs.community.desc": "农贸市场、志愿者日、社区活动和地方合作项目。",
    "programs.cta": "了解更多",

    "donate.page.title": "支持我们的使命",
    "donate.page.subtitle": "您的慷慨使我们的工作成为可能。所有捐赠均可免税。",
    "donate.page.amount": "选择金额",
    "donate.page.custom": "自定义金额",
    "donate.page.frequency": "捐赠频率",
    "donate.page.submit": "完成捐赠",
    "donate.page.secure": "安全加密的支付处理",
    "donate.page.impact.title": "您的影响",
    "donate.page.impact.1": "$25 种植10棵原生树木",
    "donate.page.impact.2": "$50 喂养一只获救动物一个月",
    "donate.page.impact.3": "$100 赞助一次学生实地考察",
    "donate.page.impact.4": "$500 恢复一英亩栖息地",

    "login.title": "欢迎回来",
    "login.subtitle": "登录您的会员账户",
    "login.email": "电子邮箱",
    "login.password": "密码",
    "login.submit": "登录",
    "login.forgot": "忘记密码？",
    "login.no_account": "还没有账户？",
    "login.signup_link": "在此注册",

    "signup.title": "加入我们的社区",
    "signup.subtitle": "创建您的会员账户",
    "signup.name": "姓名",
    "signup.email": "电子邮箱",
    "signup.password": "密码",
    "signup.confirm": "确认密码",
    "signup.submit": "创建账户",
    "signup.has_account": "已有账户？",
    "signup.login_link": "在此登录",
    "signup.terms": "注册即表示您同意我们的服务条款和隐私政策。",

    "media.title": "媒体库",
    "media.subtitle": "探索来自基金会各处的照片、视频和故事。",
    "media.filter.all": "全部",
    "media.filter.photos": "照片",
    "media.filter.videos": "视频",
    "media.filter.stories": "故事",
  },
};

export function t(key: string, locale: Locale): string {
  return translations[locale]?.[key] ?? translations.en[key] ?? key;
}
