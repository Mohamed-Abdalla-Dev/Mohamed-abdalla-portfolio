export type Locale = "en" | "ar";

export interface LocalizedText {
  en: string;
  ar: string;
}

export type ProjectCategory = "next-ts" | "react-ts";

export interface ProjectCaseStudy {
  role: LocalizedText;
  type: LocalizedText;
  year: string;
  problem: LocalizedText;
  solution: LocalizedText;
  highlights: { en: string[]; ar: string[] };
  architecture: { en: string[]; ar: string[] };
  challenge: LocalizedText;
  outcome: LocalizedText;
}

export interface ProjectScreen {
  id: string;
  label: LocalizedText;
  image: string;
  caption: LocalizedText;
  isAdmin?: boolean;
}

export interface Project {
  slug: string;
  title: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  /** Concise, client-friendly value highlights shown directly on the project card */
  valueBadges?: { en: string[]; ar: string[] };
  category: ProjectCategory;
  featured: boolean;
  tech: string[];
  image: string;
  /** Optional multi-view screens (e.g., Customer Storefront + Admin Dashboard) */
  screens?: ProjectScreen[];
  github: string;
  liveUrl: string;
  caseStudy: ProjectCaseStudy;
}

export interface ServiceItem {
  id: string;
  icon: "app" | "dashboard" | "auth" | "database";
  title: LocalizedText;
  description: LocalizedText;
  deliverables: LocalizedText[];
}

export interface ProcessStep {
  step: string;
  title: LocalizedText;
  description: LocalizedText;
}

export type SkillIconKey =
  | "nextjs"
  | "react"
  | "typescript"
  | "javascript"
  | "tailwind"
  | "html"
  | "responsive"
  | "seo"
  | "postgres"
  | "cloudDb"
  | "serverActions"
  | "api"
  | "auth"
  | "schema"
  | "payments"
  | "whatsapp"
  | "git"
  | "vercel"
  | "storage"
  | "vscode"
  | "packages"
  | "design"
  | "i18n"
  | "devtools";

export interface SkillBadge {
  label: LocalizedText;
  icon: SkillIconKey;
}

export interface SkillGroup {
  id: "frontend" | "backend" | "tooling";
  title: LocalizedText;
  subtitle: LocalizedText;
  accent: "cyan" | "emerald" | "sky";
  items: SkillBadge[];
}

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://mohamed-abdalla.vercel.app";

export const personalInfo = {
  brand: "Mohamed",
  brandAccent: ".Dev",
  name: {
    en: "Mohamed Abdalla",
    ar: "محمد عبدالله",
  },
  role: {
    en: "Full-Stack Web Systems & E-Commerce Developer",
    ar: "مطوّر متاجر إلكترونية وأنظمة عيادات ومنصات ويب",
  },
  bio: {
    en: "I help retail brands, medical clinics, and founders replace manual spreadsheets and scattered messages with fast, bilingual web platforms—uniting effortless customer journeys, live dashboards, and WhatsApp workflows.",
    ar: "أساعد أصحاب المتاجر والعيادات وروّاد الأعمال على الانتقال من الفوضى اليدوية والمكالمات المتكررة إلى منصات ويب سريعة وآمنة — بواجهة فاخرة لعملائك، لوحة إدارة واضحة لفريقك، وتواصل فوري عبر واتساب.",
  },
  email: "mohamadabdalla6818@gmail.com",
  phone: "+218 93-0226395",
  location: {
    en: "Benghazi, Libya • Available Remote Worldwide",
    ar: "بنغازي، ليبيا • متاح للعمل عن بُعد حول العالم",
  },
  responseTime: {
    en: "Usually replies within 24 hours",
    ar: "عادةً أرد خلال أقل من 24 ساعة",
  },
  avatar: "/images/mohamed-abdalla.jpg",
  social: {
    github: "https://github.com/Mohamed-Abdalla-Dev",
    linkedin: "https://www.linkedin.com/in/mohamed-abdalla-113311410/",
    facebook:
      "https://www.facebook.com/profile.php?id=61580575997116&locale=ar_AR",
    whatsapp: "https://wa.me/218930226395",
  },
};

export const coreValueStrip: LocalizedText[] = [
  { en: "Luxury E-Commerce Stores", ar: "متاجر إلكترونية فاخرة" },
  { en: "Clinic & Booking Systems", ar: "أنظمة عيادات وحجوزات" },
  { en: "Live Revenue Dashboards", ar: "لوحات إدارة وتقارير حية" },
  { en: "WhatsApp Workflows", ar: "تكامل وإشعارات واتساب" },
  { en: "COD & Bank Transfers", ar: "دفع عند الاستلام وتحويل بنكي" },
  { en: "Bilingual AR / EN", ar: "عربي RTL وإنجليزي LTR" },
];

export const services: ServiceItem[] = [
  {
    id: "ecommerce-stores",
    icon: "app",
    title: {
      en: "High-Converting Online Stores",
      ar: "متاجر إلكترونية فاخرة تبيع فعلياً",
    },
    description: {
      en: "Complete bilingual storefronts designed for regional & global markets—with smart carts, discount coupons, Cash on Delivery, verified bank transfer receipts, and automated stock protection.",
      ar: "متاجر كاملة باللغتين العربية والإنجليزية تناسب واقع السوق — سلة وكوبونات ذكية، دفع عند الاستلام وتحويل بنكي بإيصال محمي، وتتبع فوري للمخزون والطلبات.",
    },
    deliverables: [
      { en: "Guest Checkout & Coupons", ar: "شراء سريع وكوبونات خصم" },
      { en: "COD & Bank Receipts", ar: "دفع عند الاستلام وتحويل بنكي" },
      { en: "Zero Overselling Stock", ar: "حماية تلقائية للمخزون" },
      { en: "WhatsApp Order Alerts", ar: "إشعارات واتساب للعملاء" },
    ],
  },
  {
    id: "booking-clinics",
    icon: "dashboard",
    title: {
      en: "Clinic & Appointment Booking Platforms",
      ar: "أنظمة حجوزات وإدارة العيادات",
    },
    description: {
      en: "Turn phone chaos and missed appointments into a 30-second self-booking journey—complete with custom doctor schedules, QR check-in tickets, walk-in queue management, and WhatsApp reminders.",
      ar: "حوّل فوضى المكالمات والمواعيد المتضاربة إلى حجز إلكتروني في 30 ثانية — مع جداول مرنة للأطباء، تذاكر QR، طابور استقبال وحجز حضوري، وتذكيرات واتساب.",
    },
    deliverables: [
      { en: "Zero Double-Booking", ar: "منع تضارب المواعيد تلقائياً" },
      { en: "QR Tickets & Calendar", ar: "تذاكر QR وحفظ بالتقويم" },
      { en: "Walk-In Queue & Billing", ar: "طابور الاستقبال والتحصيل" },
      { en: "Patient Visit History", ar: "سجل وتاريخ المرضى" },
    ],
  },
  {
    id: "operations-dashboards",
    icon: "auth",
    title: {
      en: "Operations Dashboards & Team Portals",
      ar: "لوحات تحكم وتقارير تشغيلية",
    },
    description: {
      en: "Give your team one clean, protected console to monitor daily sales, revenue charts, low-stock alerts, and customer records—with clear role permissions separating admins from staff.",
      ar: "امنح فريقك لوحة تحكم واحدة واضحة ومحمية لمتابعة المبيعات اليومية، الرسوم البيانية للإيرادات، تنبيهات المخزون، وملفات العملاء بصلاحيات منفصلة للمدير والموظفين.",
    },
    deliverables: [
      { en: "Live Revenue Analytics", ar: "إحصائيات ورسوم بيانية حية" },
      { en: "Admin & Staff Roles", ar: "صلاحيات مدير وموظفين" },
      { en: "Private File Security", ar: "حماية كاملة للوثائق والصور" },
      { en: "Mobile-Ready RTL/LTR", ar: "عمل سلس على الهاتف والكمبيوتر" },
    ],
  },
  {
    id: "custom-saas",
    icon: "database",
    title: {
      en: "Custom Business Web Apps & SaaS",
      ar: "تطبيقات أعمال مخصصة ومنصات SaaS",
    },
    description: {
      en: "Have a unique operational workflow that off-the-shelf templates can’t fit? I architect tailored web platforms engineered for speed, SEO visibility, and clean future expansion.",
      ar: "لديك فكرة نظام أو سير عمل خاص لا تناسبه القوالب الجاهزة؟ أبني لك منصة ويب مخصصة من الصفر بسرعة فائقة وتهيئة لمحركات البحث وقابلية سهلة للتوسع مستقبلاً.",
    },
    deliverables: [
      { en: "Tailored Workflows", ar: "مصمم على مقاس عملك" },
      { en: "Fast Loading & SEO", ar: "سرعة فائقة وتصدر بالبحث" },
      { en: "Cloud Storage & DB", ar: "بنية سحابية مستقرة واقتصادية" },
      { en: "Clean Handover", ar: "تسليم منظم ودعم للإطلاق" },
    ],
  },
];

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: {
      en: "Understand Your Business",
      ar: "فهم عملك وأهدافك أولاً",
    },
    description: {
      en: "We clarify how your customers buy or book, what slows your team down today, and the exact scope & timeline before building.",
      ar: "نفهم طريقة شراء أو حجز عملائك، والمشاكل التي تستهلك وقت فريقك اليوم، ونحدد النطاق والجدول الزمني بوضوح قبل البدء.",
    },
  },
  {
    step: "02",
    title: {
      en: "Blueprint & User Flows",
      ar: "تخطيط التجربة وهيكل النظام",
    },
    description: {
      en: "I structure the customer journey, admin dashboard screens, data integrity rules, and privacy boundaries so nothing breaks as you grow.",
      ar: "أخطط رحلة العميل وشاشات لوحة التحكم وقواعد حماية البيانات والمخزون ليكون النظام متيناً وقابلاً للتوسع بدون تعقيد.",
    },
  },
  {
    step: "03",
    title: {
      en: "Build with Live Previews",
      ar: "البناء التدريجي بمعاينات حية",
    },
    description: {
      en: "You test real live links at every milestone—reviewing mobile polish, Arabic/English alignment, and daily workflows early.",
      ar: "تجرّب روابط حية في كل مرحلة لتراجع الشكل على الجوال، دقة العربي والإنجليزي، وسلاسة الاستخدام بنفسك قبل التسليم.",
    },
  },
  {
    step: "04",
    title: {
      en: "Launch & Smooth Handover",
      ar: "الإطلاق الفعلي والتسليم الكامل",
    },
    description: {
      en: "Full production deployment with speed optimization, SEO setup, and a clean, well-documented system your business owns 100%.",
      ar: "نشر فعلي مستقر بأفضل سرعة وتهيئة لمحركات البحث مع تسليم كامل لنظام تملكه بنسبة 100% بدون قيود اشتراكات شهرية.",
    },
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: {
      en: "Frontend",
      ar: "الواجهات الأمامية",
    },
    subtitle: {
      en: "Fast, responsive interfaces built cleanly for Arabic & English.",
      ar: "واجهات سريعة ومتجاوبة مصممة بدقة للعربية والإنجليزية.",
    },
    accent: "cyan",
    items: [
      { label: { en: "HTML5 & CSS3", ar: "HTML5 & CSS3" }, icon: "html" },
      { label: { en: "JavaScript", ar: "JavaScript" }, icon: "javascript" },
      { label: { en: "TypeScript", ar: "TypeScript" }, icon: "typescript" },
      { label: { en: "React", ar: "React" }, icon: "react" },
      { label: { en: "Next.js", ar: "Next.js" }, icon: "nextjs" },
      { label: { en: "Tailwind CSS", ar: "Tailwind CSS" }, icon: "tailwind" },
      {
        label: { en: "Responsive RTL/LTR", ar: "تصميم متجاوب RTL" },
        icon: "responsive",
      },
      {
        label: { en: "SEO & Performance", ar: "الأداء و SEO" },
        icon: "seo",
      },
    ],
  },
  {
    id: "backend",
    title: {
      en: "Backend & Data",
      ar: "البيانات والخادم",
    },
    subtitle: {
      en: "Server-side business logic, reliable databases & real workflows.",
      ar: "منطق خادم آمن، قواعد بيانات موثوقة، وتكاملات عملية.",
    },
    accent: "emerald",
    items: [
      { label: { en: "PostgreSQL", ar: "PostgreSQL" }, icon: "postgres" },
      {
        label: { en: "Neon & Supabase", ar: "Neon & Supabase" },
        icon: "cloudDb",
      },
      {
        label: { en: "Server Actions", ar: "Server Actions" },
        icon: "serverActions",
      },
      { label: { en: "API Routes", ar: "API Routes" }, icon: "api" },
      {
        label: { en: "Auth & Security", ar: "المصادقة والأمان" },
        icon: "auth",
      },
      {
        label: { en: "Database Design", ar: "تصميم الجداول" },
        icon: "schema",
      },
      {
        label: { en: "Payments & COD", ar: "الدفع والتحويل" },
        icon: "payments",
      },
      {
        label: { en: "WhatsApp Flows", ar: "إشعارات واتساب" },
        icon: "whatsapp",
      },
    ],
  },
  {
    id: "tooling",
    title: {
      en: "Tools & Workflow",
      ar: "الأدوات والنشر",
    },
    subtitle: {
      en: "Clean version control, cloud hosting & polished delivery.",
      ar: "إدارة أكواد منظمة، استضافة سحابية، وتسليم احترافي.",
    },
    accent: "sky",
    items: [
      { label: { en: "Git & GitHub", ar: "Git & GitHub" }, icon: "git" },
      { label: { en: "Vercel", ar: "Vercel" }, icon: "vercel" },
      {
        label: { en: "Cloud Storage", ar: "التخزين السحابي" },
        icon: "storage",
      },
      { label: { en: "VS Code", ar: "VS Code" }, icon: "vscode" },
      { label: { en: "pnpm & npm", ar: "pnpm & npm" }, icon: "packages" },
      {
        label: { en: "UI Systems", ar: "أنظمة الواجهات" },
        icon: "design",
      },
      {
        label: { en: "Multi-Lang (i18n)", ar: "تعدد اللغات i18n" },
        icon: "i18n",
      },
      {
        label: { en: "Chrome DevTools", ar: "أدوات الفحص" },
        icon: "devtools",
      },
    ],
  },
];

export const projects: Project[] = [
  {
    slug: "athar-luxury-store",
    title: {
      en: "ATHAR | Luxury Perfumes & Gifts Store",
      ar: "متجر «أثر | ATHAR» للعطور والهدايا الفاخرة",
    },
    tagline: {
      en: "Bilingual luxury e-commerce with COD, verified bank receipts & live merchant console",
      ar: "متجر فاخر ثنائي اللغة مع دفع عند الاستلام، مراجعة الإيصالات البنكية، وإشعارات واتساب",
    },
    description: {
      en: "A complete e-commerce platform tailored for real regional retail—letting customers shop fragrances & gift sets effortlessly as guests, pay via COD or bank transfer receipt, track orders live, and giving merchants full inventory, coupon, and WhatsApp control.",
      ar: "منصة تجارة إلكترونية متكاملة مصممة لواقع السوق العربي — يطلب العميل بدون إنشاء حساب مع الدفع عند الاستلام أو التحويل البنكي برفع الإيصال، ويتابع طلبه حياً، بينما يدير التاجر المخزون والكوبونات والإيصالات وإشعارات واتساب من لوحة واحدة.",
    },
    valueBadges: {
      en: ["COD & Bank Receipts", "Auto Stock Protection", "WhatsApp Updates"],
      ar: [
        "دفع عند الاستلام وتحويل بنكي",
        "حماية ذرية للمخزون",
        "إشعارات واتساب",
      ],
    },
    category: "next-ts",
    featured: true,
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Neon PostgreSQL",
      "Drizzle ORM",
      "Better Auth",
      "Vercel Blob",
      "Tailwind CSS",
    ],
    image: "/images/projects/athar-store.jpg",
    screens: [
      {
        id: "storefront",
        label: {
          en: "Customer Storefront",
          ar: "واجهة المتجر (للعملاء)",
        },
        image: "/images/projects/athar-store.jpg",
        caption: {
          en: "Luxury bilingual shopping storefront with multi-size fragrance options, gift boxes, and fast guest checkout.",
          ar: "واجهة تسوق فاخرة ثنائية اللغة تدعم تعدد أحجام العطور وصناديق الهدايا وإتمام الطلب السريع بدون حساب.",
        },
      },
      {
        id: "admin",
        label: {
          en: "Merchant Admin Dashboard",
          ar: "لوحة إدارة المتجر",
        },
        image: "/images/projects/athar-admin.png",
        isAdmin: true,
        caption: {
          en: "Private merchant console tracking total sales, 6-month revenue trends, active orders, and variant-level low-stock alerts.",
          ar: "لوحة التاجر الخاصة لمتابعة إجمالي المبيعات، مخطط الإيرادات لآخر 6 أشهر، الطلبات النشطة، وتنبيهات انخفاض المخزون لكل حجم.",
        },
      },
    ],
    github: "https://github.com/Mohamed-Abdalla-Dev/Athar-Full-Stack-Store-",
    liveUrl: "https://athar-full-stack-store.vercel.app/ar",
    caseStudy: {
      role: {
        en: "Product Architect & Full-Stack Developer",
        ar: "مهندس المنتج ومطوّر Full-Stack",
      },
      type: {
        en: "Full-Stack E-Commerce & Merchant Operations",
        ar: "متجر إلكتروني متكامل ولوحة عمليات للتاجر",
      },
      year: "2026",
      problem: {
        en: "Online brands in MENA often struggle with geo-restricted payment gateways, messy WhatsApp receipt screenshots, overselling popular bottle sizes, and rigid templates that break in Arabic RTL.",
        ar: "تعاني المتاجر في العالم العربي من حظر بوابات الدفع العالمية، فوضى صور إيصالات التحويل البنكي في الرسائل، بيع قطع نفدت من المخزون بالخطأ، وتشوه القوالب الجاهزة عند استخدام اللغة العربية.",
      },
      solution: {
        en: "Built a quiet-luxury bilingual store (AR/EN) featuring multi-variant sizing (50ml / 100ml / gift coffrets), server-verified coupons, guest checkout supporting COD and private bank receipt uploads, phone-verified order tracking, and a complete merchant console with one-click WhatsApp customer updates.",
        ar: "بنيت متجراً فاخراً ثنائي اللغة يدعم تعدد الأحجام وصناديق الهدايا، كوبونات خصم دقيقة، طلباً سريعاً للضيف (دفع عند الاستلام أو تحويل بنكي برفع إيصال محمي)، تتبعاً للطلب برقم الهاتف، ولوحة تاجر شاملة برسوم بيانية وتنبيهات مخزون وأزرار واتساب جاهزة.",
      },
      highlights: {
        en: [
          "Frictionless guest checkout supporting Cash on Delivery & Bank Transfer with protected receipt preview",
          "Atomic inventory deduction on checkout + automatic stock & coupon restoration when orders are cancelled or refunded",
          "Variant-level low-stock alerts & 6-month revenue analytics chart in the merchant dashboard",
          "One-click localized WhatsApp messages for every order stage (confirmed, packed, shipped, delivered)",
          "Privacy-first storage: customer bank receipts stay private to admins only, with automatic cleanup when replaced",
        ],
        ar: [
          "إتمام طلب سلس للضيف بدون حساب مع دعم الدفع عند الاستلام أو التحويل البنكي ومعاينة الإيصال بأمان",
          "خصم فوري وذري للمخزون عند الشراء مع إرجاع تلقائي للمخزون والكوبون عند إلغاء الطلب أو استرداده",
          "تنبيهات انخفاض المخزون لكل حجم على حدة + رسم بياني للإيرادات لآخر 6 أشهر في لوحة التاجر",
          "إشعارات واتساب جاهزة بضغطة زر لكل مرحلة من مراحل الطلب (تأكيد، تجهيز، شحن، تسليم)",
          "حماية تامة لخصوصية إيصالات العملاء بحيث لا يراها إلا الأدمن، مع حذف تلقائي للصورة القديمة عند الاستبدال",
        ],
      },
      architecture: {
        en: [
          "Next.js 16 Cache Components (`use cache` + `updateTag`) for instant storefront updates after admin edits",
          "PostgreSQL transactional stock locks (`stock = stock - qty WHERE stock >= qty`) and immutable order snapshots",
          "Private Vercel Blob streaming proxy separating public catalog caching from admin-gated customer receipts + HMAC-SHA256 cleanup tokens",
          "Decoupled business logic modules (`pricing.ts`, `whatsapp.ts`, `blob.ts`) ready for future payment or Cloud API swaps",
        ],
        ar: [
          "استخدام Next.js 16 Cache Components مع تحديث فوري للكاش لحظة تعديل أي منتج من لوحة التحكم",
          "معاملات PostgreSQL ذرية تمنع البيع الزائد وتحفظ لقطات تاريخية ثابتة لكل فاتورة (Order Snapshots)",
          "بروكسي خاص لتخزين Vercel Blob يفصل صور المتجر العامة عن إيصالات العملاء المحمية مع تواقيع HMAC-SHA256 لمنع الملفات اليتيمة",
          "فصل كامل لمنطق التسعير وواتساب والتخزين في وحدات مستقلة تسهل إضافة بوابات دفع أو تكاملات جديدة لاحقاً",
        ],
      },
      challenge: {
        en: "Preventing race-condition overselling, orphan cloud uploads, and client-server coupon mismatches while keeping monthly operating costs at $0 for launch.",
        ar: "منع البيع الزائد لحظة التزاحم، وحماية الإيصالات الخاصة ومنع تراكم الصور اليتيمة، وتطابق حساب الكوبون 100% بين السلة والسيرفر بتكلفة تشغيل مبدئية صفر.",
      },
      outcome: {
        en: "A flagship, production-ready luxury e-commerce system built for real merchants—combining refined brand aesthetics with bulletproof backend integrity.",
        ar: "متجر فاخر جاهز للعمل التجاري الحقيقي يجمع بين فخامة العرض البصري وصلابة الحسابات والأمان على مستوى الإنتاج.",
      },
    },
  },
  {
    slug: "smart-clinic-system",
    title: {
      en: "Shifa Smart Clinic Pro",
      ar: "عيادة الشفاء الذكية برو",
    },
    tagline: {
      en: "30-second patient booking, QR tickets, reception queue & WhatsApp reminders",
      ar: "حجز طبي في 30 ثانية، تذاكر QR، طابور استقبال، سجل مرضى، وتذكيرات واتساب",
    },
    description: {
      en: "A complete bilingual clinic operations system that eliminates phone congestion and double bookings—giving patients instant QR tickets, calendar invites, and self-service rescheduling while empowering reception with walk-in booking, billing, patient history, and WhatsApp reminders.",
      ar: "نظام متكامل لإدارة حجوزات واستقبال العيادات يقضي على فوضى المكالمات وتضارب المواعيد — يمنح المريض تذكرة QR وحفظاً بالتقويم وتعديلاً ذاتياً، ويمنح الاستقبال طابوراً حياً وحجزاً حضورياً وتحصيلاً مالياً وسجل مرضى وتذكيرات واتساب.",
    },
    valueBadges: {
      en: [
        "30s Booking & QR Ticket",
        "Reception Queue & Walk-In",
        "WhatsApp Reminders",
      ],
      ar: [
        "حجز في 30 ثانية + QR",
        "طابور استقبال وحجز حضوري",
        "تذكيرات واتساب",
      ],
    },
    category: "next-ts",
    featured: true,
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Neon PostgreSQL",
      "Drizzle ORM",
      "Better Auth",
      "Vercel Blob",
      "shadcn/ui",
    ],
    image: "/images/projects/smart-clinic.png",
    screens: [
      {
        id: "portal",
        label: {
          en: "Patient Booking Portal",
          ar: "بوابة حجز المرضى",
        },
        image: "/images/projects/smart-clinic.png",
        caption: {
          en: "Fast 30-second doctor discovery and slot booking with instant QR digital ticket and calendar download.",
          ar: "حجز طبي فوري في أقل من 30 ثانية مع استعراض الأطباء والأوقات المتاحة وإصدار تذكرة QR رقمية.",
        },
      },
      {
        id: "admin",
        label: {
          en: "Clinic Admin & Analytics",
          ar: "لوحة إدارة العيادة والتحليلات",
        },
        image: "/images/projects/shifa-admin.png",
        isAdmin: true,
        caption: {
          en: "Private clinic command center showing today's queue, monthly paid revenue, 7-day revenue chart, and no-show rate tracking.",
          ar: "لوحة إدارة العيادة لمتابعة طابور اليوم، الإيرادات الشهرية المدفوعة، مخطط آخر 7 أيام، ونسبة عدم الحضور لحظياً.",
        },
      },
    ],
    github: "https://github.com/Mohamed-Abdalla-Dev/Shifa-clinic-pro",
    liveUrl: "https://shifa-clinic-pro.vercel.app/ar",
    caseStudy: {
      role: {
        en: "Product Architect & Full-Stack Developer",
        ar: "مهندس المنتج ومطوّر Full-Stack",
      },
      type: {
        en: "Healthcare Booking & Reception Operations Platform",
        ar: "منصة حجوزات وإدارة عمليات العيادات الطبية",
      },
      year: "2026",
      problem: {
        en: "Medical clinics lose hours daily to repetitive phone inquiries, double-booked time slots, high patient no-show rates, and zero visibility into returning patient history or daily cash flow.",
        ar: "تخسر العيادات ساعات يومياً في المكالمات المتكررة، تضارب المواعيد، ارتفاع نسبة عدم حضور المرضى (No-Show)، وصعوبة متابعة سجل المراجعين وإيرادات اليوم والشهر.",
      },
      solution: {
        en: "Engineered a bilingual (Arabic RTL / English LTR) clinic platform with per-doctor flexible schedules & leave blocking, instant QR tickets with `.ics` calendar downloads and phone-verified self-cancellation, paired with a full reception console for check-in queues, walk-in bookings, billing, patient records, and one-click WhatsApp reminders.",
        ar: "طوّرت منصة عيادات ثنائية اللغة بجداول دوام وإجازات مرنة لكل طبيب، تذاكر QR رقمية مع حفظ بالتقويم وإلغاء/تعديل ذاتي محمي برقم الهاتف، مرتبطة بلوحة استقبال كاملة لإدارة طابور الوصول والحجز الحضوري والتحصيل المالي وسجل المرضى وتذكيرات واتساب.",
      },
      highlights: {
        en: [
          "Sub-30-second booking with per-doctor durations (15–60 min), midday breaks, leave-date blocking & smart next-open-day default",
          "Digital QR ticket with one-click `.ics` calendar file, clinic WhatsApp confirm & phone-verified self-reschedule/cancel",
          "7-stage reception queue (`Pending` → `Confirmed` → `Checked In` → `In Room` → `Completed` / `No-Show`) + Quick Walk-In booking",
          "Live analytics tracking today's & monthly paid revenue, 30-day No-Show rate, and auto-indexed patient visit history",
          "Privacy-hardened lookup requiring both booking reference and last 7 phone digits to protect patient records",
        ],
        ar: [
          "حجز في أقل من 30 ثانية بمدة كشف وجدول دوام وإجازات خاصة لكل طبيب مع إخفاء الساعات الفائتة تلقائياً",
          "تذكرة QR رقمية مع زر إضافة لتقويم الجوال (.ics)، تأكيد عبر واتساب، وإلغاء أو تغيير الموعد ذاتياً قبل الزيارة",
          "طابور استقبال واقعي من 7 مراحل (تسجيل وصول بضغطة زر + عند الطبيب + عدم حضور) + حجز سريع حضوري/هاتف",
          "لوحة تحليلات حية لإيرادات اليوم والشهر المدفوعة، نسبة عدم الحضور، وسجل مرضى تلقائي يميّز المراجعين السابقين",
          "استعلام محمي للخصوصية يتطلب الرقم المرجعي مع آخر 7 أرقام من هاتف المريض لمنع كشف بيانات الغير",
        ],
      },
      architecture: {
        en: [
          "PostgreSQL partial unique index locking active slots atomically while releasing cancelled and no-show slots automatically",
          "Collision-resistant Crockford Base32 booking references (`SHF-YYMM-XXXXXX`, 1B+ monthly entropy) with constraint-aware retry",
          "Canonical 24h slot storage + `Africa/Tripoli` clinic timezone resolution ensuring accurate sorting and past-slot checks on UTC servers",
          "Role-separated Better Auth protection (`admin` vs `staff`) with zero-flicker proxy routing and immutable fee snapshots",
        ],
        ar: [
          "فهرس فريد جزئي في PostgreSQL يمنع الحجز المزدوج على مستوى القاعدة ويحرر الموعد تلقائياً عند الإلغاء أو عدم الحضور",
          "أرقام مرجعية مستحيلة التصادم بصيغة Crockford Base32 (`SHF-YYMM-XXXXXX`) مع إعادة محاولة ذكية تفرّق بين نوع التضارب",
          "تخزين معياري للساعات (24 ساعة) وضبط توقيت العيادة (`Africa/Tripoli`) لترتيب زمني دقيق حتى على سيرفرات UTC",
          "صلاحيات مفصولة (`مدير` و `استقبال`) مع توجيه خالٍ من الرجفة ولقطات سعر تاريخية ثابتة (`feeSnapshot`)",
        ],
      },
      challenge: {
        en: "Designing a scheduling engine that handles different doctor durations, timezone differences, walk-ins, and self-rescheduling with zero double-booking or privacy leaks.",
        ar: "تصميم محرك جدولة يستوعب اختلاف مدة الكشف والإجازات وفارق التوقيت والحجز الحضوري والتعديل الذاتي مع استحالة تضارب المواعيد أو تسريب خصوصية المرضى.",
      },
      outcome: {
        en: "A clinic-ready platform that saves reception teams hours every day, cuts missed visits via WhatsApp & calendar reminders, and gives clinic owners real financial visibility.",
        ar: "نظام عيادات عملي يوفّر ساعات من وقت الاستقبال يومياً، يقلل الغياب عبر التذكيرات والتقويم، ويمنح صاحب العيادة رؤية واضحة للأداء والإيرادات.",
      },
    },
  },
  {
    slug: "kanban-task-manager",
    title: {
      en: "Kanban Team Workspace",
      ar: "تطبيق Kanban لإدارة مهام الفرق",
    },
    tagline: {
      en: "Visual drag-and-drop project boards with subtasks & instant theme switching",
      ar: "مساحة عمل بصرية بالسحب والإفلات لتنظيم المشاريع والمهام الفرعية للفرق",
    },
    description: {
      en: "A crisp task management workspace that helps teams organize projects into visual boards, stages, and checklists—with effortless drag-and-drop movement, validated forms, and light/dark modes.",
      ar: "مساحة عمل احترافية تساعد الفرق والمستقلين على تنظيم مشاريعهم في لوحات ومراحل وقوائم مهام فرعية بسحب وإفلات سلس وواجهة مريحة للعمل اليومي.",
    },
    valueBadges: {
      en: ["Drag & Drop Boards", "Subtask Tracking", "Light & Dark Modes"],
      ar: ["لوحات سحب وإفلات", "تتبع المهام الفرعية", "وضع ليلي ونهاري"],
    },
    category: "react-ts",
    featured: true,
    tech: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "dnd-kit",
      "React Hook Form",
      "Zod",
      "TanStack Query",
    ],
    image: "/images/projects/kanban-app.jpg",
    github: "https://github.com/Mohamed-Abdalla-Dev/Kanban-Task-Management-App",
    liveUrl: "https://kanban-task-management-app-azure.vercel.app",
    caseStudy: {
      role: {
        en: "Frontend & Product UI Engineer",
        ar: "مهندس واجهات وتجربة منتج",
      },
      type: {
        en: "Productivity SaaS Workspace",
        ar: "تطبيق إنتاجية وإدارة فرق",
      },
      year: "2025",
      problem: {
        en: "Teams lose track of deliverables across scattered chat threads, while clunky task tools slow down daily status updates.",
        ar: "تضيع تفاصيل المهام والمشاريع بين المحادثات المتفرقة، بينما تجعل أدوات الإدارة المعقدة تحديث حالة العمل اليومي بطيئاً ومملاً.",
      },
      solution: {
        en: "Built a clean, fast Kanban workspace where users organize multiple projects into custom columns, track subtask progress at a glance, and move cards smoothly across stages.",
        ar: "طوّرت مساحة عمل Kanban سريعة وواضحة تتيح تنظيم عدة مشاريع في أعمدة مخصصة، متابعة تقدم المهام الفرعية بنظرة واحدة، ونقل المهام بين المراحل بسلاسة.",
      },
      highlights: {
        en: [
          "Fluid drag-and-drop card movement across customizable workflow stages",
          "Multi-board project organization with interactive subtask checklists",
          "Collapsible sidebar and instant Light / Dark theme switching",
          "Clean validated modals preventing incomplete or broken task entries",
        ],
        ar: [
          "سحب وإفلات سلس للمهام بين مراحل العمل المختلفة",
          "إدارة عدة لوحات عمل وأعمدة مخصصة مع متابعة تقدم المهام الفرعية",
          "شريط جانبي قابل للطي وتبديل فوري بين الوضع الليلي والنهاري",
          "نماذج ذكية تمنع الأخطاء وتحافظ على تنظيم المهام بوضوح",
        ],
      },
      architecture: {
        en: [
          "Strict TypeScript domain models for boards, columns, tasks, and subtasks",
          "dnd-kit pointer and keyboard sensors for accessible drag-and-drop",
          "TanStack React Query for smooth state synchronization and caching",
          "Reusable form architecture validated with React Hook Form + Zod",
        ],
        ar: [
          "نماذج بيانات دقيقة بـ TypeScript للوحات والأعمدة والمهام الفرعية",
          "تهيئة مكتبة dnd-kit لدعم السحب والإفلات بالماوس ولوحة المفاتيح",
          "TanStack React Query لمزامنة الحالة والتحديث السريع للواجهة",
          "نماذج قابلة لإعادة الاستخدام مع تحقق صارم عبر Zod",
        ],
      },
      challenge: {
        en: "Maintaining fluid drag-and-drop visual feedback and accurate ordering when moving tasks between different columns simultaneously.",
        ar: "الحفاظ على سلاسة الحركة البصرية ودقة ترتيب المهام عند نقلها بين أعمدة مختلفة دون أي تضارب في الحالة.",
      },
      outcome: {
        en: "A SaaS-grade interactive workspace demonstrating strong craft in complex UI flows and responsive productivity design.",
        ar: "مساحة عمل تفاعلية بمستوى تطبيقات SaaS تبرز القدرة على بناء واجهات عمل معقدة بسلاسة عالية.",
      },
    },
  },
  {
    slug: "invoice-management-app",
    title: {
      en: "Client Billing & Invoice Manager",
      ar: "نظام فواتير العملاء والتحصيل",
    },
    tagline: {
      en: "Create itemized invoices, filter payment statuses & track due dates effortlessly",
      ar: "إنشاء فواتير احترافية، تصفية حالات السداد، ومتابعة المستحقات من مكان واحد",
    },
    description: {
      en: "A clean billing workspace helping freelancers and small businesses create itemized client invoices, filter by status (Paid, Pending, Draft), and eliminate manual calculation mistakes.",
      ar: "أداة فواتير منظمة تساعد المستقلين والشركات الصغيرة على إصدار فواتير مفصّلة وتصفيتها حسب الحالة (مدفوعة، معلقة، مسودة) ومنع أخطاء الحساب اليدوي.",
    },
    valueBadges: {
      en: ["Itemized Totals", "Draft & Paid States", "Zero Calc Errors"],
      ar: ["حساب تلقائي للبنود", "مسودات وحالات سداد", "تنظيم المستحقات"],
    },
    category: "react-ts",
    featured: false,
    tech: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "React Hook Form",
      "Zod",
      "TanStack Query",
    ],
    image: "/images/projects/invoice-app.png",
    github: "https://github.com/Mohamed-Abdalla-Dev/Invoice-App",
    liveUrl: "https://invoice-app-beige-eight.vercel.app",
    caseStudy: {
      role: {
        en: "Frontend & Product Developer",
        ar: "مطوّر واجهات وتطبيقات أعمال",
      },
      type: {
        en: "Financial & Billing Web App",
        ar: "تطبيق إدارة مالية وفواتير",
      },
      year: "2025",
      problem: {
        en: "Managing multi-line client invoices manually leads to calculation errors, missed due dates, and disorganized billing records.",
        ar: "إدارة فواتير العملاء يدوياً تؤدي لأخطاء في الحسابات ونسيان مواعيد الاستحقاق وتشتت السجلات المالية.",
      },
      solution: {
        en: "Built a structured invoice lifecycle app supporting dynamic line items, draft saving, status filtering, and automatic total calculation.",
        ar: "بنيت تطبيقاً منظماً لدورة حياة الفاتورة يدعم البنود المتعددة، حفظ المسودات، التصفية حسب الحالة، والحساب التلقائي الدقيق للإجماليات.",
      },
      highlights: {
        en: [
          "Instant filtering across Paid, Pending, and Draft invoice statuses",
          "Dynamic itemized invoice builder with automatic totals calculation",
          "Full billing workflow: save drafts, edit details, mark as paid, or archive",
          "Clean, readable financial hierarchy with light and dark theme support",
        ],
        ar: [
          "تصفية فورية للفواتير حسب الحالة (مدفوعة، معلقة، مسودة)",
          "منشئ فواتير ببنود متعددة مع حساب تلقائي للمبالغ والإجماليات",
          "دورة إدارة كاملة: حفظ كمسودة، تعديل، تأكيد الدفع، أو حذف",
          "تصميم واضح ومريح للأرقام مع دعم الوضعين الليلي والنهاري",
        ],
      },
      architecture: {
        en: [
          "Multi-view flow separating invoice overview from itemized detail pages",
          "Dynamic field arrays with dual-mode validation (Draft vs Published)",
          "Query caching for instant status updates across the list",
          "Strict TypeScript models guarding financial totals",
        ],
        ar: [
          "فصل نظيف بين قائمة الفواتير وشاشة تفاصيل كل فاتورة",
          "دعم وضعين للتحقق بين المسودات والفواتير الرسمية",
          "تحديث فوري لقائمة الفواتير عند تغيير حالة الدفع",
          "أنواع TypeScript دقيقة لحماية الحسابات المالية",
        ],
      },
      challenge: {
        en: "Supporting flexible draft saving while enforcing strict complete validation before publishing an official invoice.",
        ar: "دعم مرونة حفظ المسودات غير المكتملة مع فرض تحقق كامل عند إصدار الفاتورة رسمياً.",
      },
      outcome: {
        en: "A refined billing app that makes freelance and small-team invoicing fast, clear, and error-free.",
        ar: "تطبيق فواتير عملي يجعل إصدار ومتابعة مستحقات العملاء أسرع وأكثر دقة.",
      },
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
