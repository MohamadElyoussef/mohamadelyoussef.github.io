import { X } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import SkillIcon, { networking, programmingAI, securityTools, platforms, webTools, devTools } from "../components/SkillIcon";
import CertCarousel from "../components/CertCarousel";
import SectionReveal from "../components/SectionReveal";
import { useLang } from "@/context/LanguageContext";

/* ── project screenshots ───────────────────────────── */
import cybersecLabsImg from "@assets/image_1776184060375.png";
import ragPipelineImg from "@assets/rag-pipeline.svg";
import technovaImg from "@assets/image_1776185726315.png";
import netguardOverviewImg from "@assets/netguard-overview.png";
import dscdLogo from "@assets/dscd-logo.svg";
import mediumLogo from "@assets/medium-logo.png";
import etisalatLogo from "@assets/etisalat_logo.png";
import ajmanUniversityLogo from "@assets/ajman_university_logo.png";
import gitexLogo from "@assets/gitex_logo.png";
import digitalDubaiLogo from "@assets/digital_dubai_logo.png";

/* ─────────────────────────────────────────────
   SWIPE HOOK
───────────────────────────────────────────── */
function useSwipe(onLeft: () => void, onRight: () => void) {
  const startX = useRef<number | null>(null);
  return {
    onTouchStart: (e: React.TouchEvent) => { startX.current = e.touches[0].clientX; },
    onTouchEnd: (e: React.TouchEvent) => {
      if (startX.current === null) return;
      const diff = startX.current - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) { diff > 0 ? onLeft() : onRight(); }
      startX.current = null;
    },
  };
}

/* ─────────────────────────────────────────────
   CONTACT CONFIGURATION
───────────────────────────────────────────── */
const emailService = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const emailTemplate = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const emailKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const hasEmail = Boolean(emailService && emailTemplate && emailKey);

/* ─────────────────────────────────────────────
   PROJECTS
───────────────────────────────────────────── */
interface Project {
  title: string; titleAr: string;
  description: string; descriptionAr: string;
  tags: string[];
  tagColor: "green" | "orange" | "purple" | "blue";
  icon: string;
  skills: string[];
  gradient: string; iconBg: string;
  screenshot: string;
  bullets: string[];
  bulletsAr: string[];
  date?: string;
  dateAr?: string;
  award?: string;
  awardAr?: string;
  repository?: string;
  link?: { url: string; label: string; labelAr: string };
}

const projects: Project[] = [
  {
    title: "NetGuard: AI Network Intrusion Detection", titleAr: "NetGuard: كشف اختراقات الشبكات بالذكاء الاصطناعي",
    description: "AI-based network intrusion detection with live traffic analysis and clearly labelled simulated-attack demos.",
    descriptionAr: "نظام لكشف التسلل إلى الشبكات بالذكاء الاصطناعي، مع تحليل لحركة المرور الحية وعروض واضحة لهجمات محاكاة.",
    tags: ["Python", "Machine Learning", "Wireshark", "Local LLM"], tagColor: "blue", icon: "🛡️",
    skills: ["Scapy", "XGBoost"],
    date: "Summer 2026 · e& internship", dateAr: "صيف 2026 · تدريب e&",
    gradient: "linear-gradient(135deg, rgba(96,165,250,0.15) 0%, rgba(10,15,30,0.95) 100%)",
    iconBg: "rgba(96,165,250,0.18)", screenshot: netguardOverviewImg,
    bullets: [
      "Classifies network traffic as normal or as one of 14 attack types.",
      "Prepared and preprocessed a dataset of 2.8 million network-flow records for training.",
      "Captures live traffic and analyses Wireshark PCAP files, grouping packets into flows.",
      "AI assistant writes incident reports based on MITRE ATT&CK and NIST guidance.",
      "Web dashboard with live alerts. Presented to the e& department Director and team leader.",
    ],
    bulletsAr: [
      "يصنّف حركة مرور الشبكة إلى طبيعية أو واحدة من 14 نوعاً من الهجمات.",
      "جهّزتُ وعالجتُ مسبقاً مجموعة بيانات تضم 2.8 مليون سجل لتدفقات الشبكة لاستخدامها في التدريب.",
      "يلتقط حركة المرور الحية ويحلل ملفات Wireshark PCAP، مع تجميع الحزم في تدفقات.",
      "يُعدّ مساعد الذكاء الاصطناعي تقارير الحوادث استناداً إلى MITRE ATT&CK وإرشادات NIST.",
      "لوحة ويب تعرض التنبيهات الحية. قدّمتُ النظام إلى مدير قسم e& وقائد الفريق.",
    ],
    link: { url: "https://github.com/MohamadElyoussef/NetGuard", label: "View on GitHub", labelAr: "عرض على GitHub" },
  },
  {
    title: "PLOT", titleAr: "PLOT",
    description: "A browser game where you create a persona and live through a social feed. Posts and private messages shape your relationships and reputation.",
    descriptionAr: "لعبة محاكاة حياة في المتصفح. أنشئ شخصيتك واتخذ قرارات تؤثر في علاقاتك وسمعتك من خلال المنشورات والرسائل.",
    tags: ["TypeScript", "React"], tagColor: "purple", icon: "P",
    gradient: "linear-gradient(140deg,#1d1c28,#09090c)", iconBg: "#ccc",
    screenshot: "/covers/plot.jpg", skills: ["Zustand", "Vite", "Hono"],
    bullets: ["Choose a world and build a profile for your character.", "Publish posts and see how other characters react over time.", "Track changes in followers, relationships and skills as the story unfolds."],
    bulletsAr: ["اختر عالماً وأنشئ ملفاً لشخصيتك.", "انشر وتابع ردود الشخصيات الأخرى بمرور الوقت.", "تابع التغيرات في عدد المتابعين والعلاقات والمهارات مع تقدم القصة."],
    repository: "https://github.com/playplot/plot",
    link: { url: "https://playplot.github.io/plot/", label: "Play PLOT", labelAr: "العب PLOT" },
  },
  {
    title: "Multi-Target Penetration Test", titleAr: "اختبار اختراق متعدد الأهداف",
    description: "Penetration test on three lab machines, 6 critical vulnerabilities documented.",
    descriptionAr: "اختبار اختراق لثلاثة أجهزة مختبرية، مع توثيق 6 ثغرات حرجة.",
    tags: ["Kali Linux", "Nmap", "Metasploit", "Burp Suite", "Wireshark"], tagColor: "orange", icon: "🔓",
    skills: [],
    date: "Spring 2026", dateAr: "ربيع 2026",
    gradient: "linear-gradient(135deg, rgba(251,146,60,0.12) 0%, rgba(10,15,30,0.95) 100%)",
    iconBg: "rgba(251,146,60,0.15)", screenshot: cybersecLabsImg,
    bullets: [
      "Tested three lab machines: Metasploitable Linux, Windows XP and Windows 7.",
      "Gained SYSTEM-level access through unpatched Windows SMB using MS08-067 and EternalBlue.",
      "Exploited the VSFTPD 2.3.4 backdoor for root access and confirmed weak SSH credentials.",
      "Captured password hashes with LLMNR poisoning, cracked them and moved to another machine.",
      "Documented everything in a full penetration test report with fixes.",
    ],
    bulletsAr: [
      "اختبرت ثلاثة أجهزة مختبرية: Metasploitable Linux وWindows XP وWindows 7.",
      "حصلت على صلاحيات SYSTEM عبر خدمة SMB غير محدّثة في Windows باستخدام MS08-067 وEternalBlue.",
      "استغلتُ الباب الخلفي في VSFTPD 2.3.4 للحصول على صلاحيات root، وتحققت من ضعف بيانات اعتماد SSH.",
      "التقطتُ تجزئات كلمات المرور عبر تسميم LLMNR، وفككتها ثم انتقلت إلى جهاز آخر.",
      "وثّقتُ جميع النتائج في تقرير اختبار اختراق كامل يتضمن المعالجات.",
    ],
    link: { url: `${import.meta.env.BASE_URL}RedTeam_Pentest_Report.pdf`, label: "Full report", labelAr: "التقرير الكامل" },
  },
  {
    title: "TechNova Solutions: Network Design (Ajman University)", titleAr: "TechNova Solutions: تصميم الشبكة (جامعة عجمان)",
    description: "LAN/WAN network design for a company with 3 UAE branches and 150 users.",
    descriptionAr: "تصميم شبكة LAN/WAN لشركة لديها 3 فروع في الإمارات و150 مستخدماً.",
    tags: ["Cisco Packet Tracer", "VLANs", "VLSM", "HSRP", "QoS", "Firewalls"], tagColor: "blue", icon: "🌐",
    skills: [],
    gradient: "linear-gradient(135deg, rgba(99,179,237,0.12) 0%, rgba(10,15,30,0.95) 100%)",
    iconBg: "rgba(99,179,237,0.15)", screenshot: technovaImg,
    bullets: [
      "Three-tier design (core, distribution, access) for three branches and up to 150 users.",
      "High availability with two internet providers, redundant devices and HSRP gateway backup.",
      "Departments separated with VLANs and IP addressing planned with VLSM.",
      "Perimeter firewalls, and QoS to prioritise voice and video traffic.",
    ],
    bulletsAr: [
      "تصميم من ثلاث طبقات (النواة والتوزيع والوصول) لثلاثة فروع وما يصل إلى 150 مستخدماً.",
      "توافرية عالية عبر مزوّدَي إنترنت وأجهزة احتياطية ونسخة احتياطية للبوابة باستخدام HSRP.",
      "فصل الأقسام باستخدام VLANs وتخطيط عناوين IP باستخدام VLSM.",
      "جدران حماية محيطية وQoS لإعطاء أولوية لحركة الصوت والفيديو.",
    ],
  },
  {
    title: "Uniclass Scheduler", titleAr: "يونيكلاس شيدولر",
    description: "Web system that automatically builds conflict-free university timetables.",
    descriptionAr: "نظام ويب يُنشئ جداول جامعية خالية من التعارضات تلقائياً.",
    tags: ["Python", "FastAPI", "React", "PostgreSQL"], tagColor: "blue", icon: "🗓️",
    skills: ["SQLite"],
    date: "Spring 2026", dateAr: "ربيع 2026",
    award: "1st Place", awardAr: "المركز الأول",
    gradient: "linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(10,15,30,0.95) 100%)",
    iconBg: "rgba(99,102,241,0.18)", screenshot: "/covers/uniclass.jpg",
    repository: "https://github.com/MohamadElyoussef/capstone_project",
    bullets: [
      "1st place at the 6th CEIT Senior Design Showcase, Ajman University.",
      "Automatically generates conflict-free timetables in seconds.",
      "Secure logins for different user roles (admin, staff).",
      "Export schedules to PDF, Word and Excel.",
    ],
    bulletsAr: [
      "المركز الأول في معرض CEIT السادس لمشاريع التخرج بجامعة عجمان.",
      "إنشاء جداول دراسية خالية من التعارضات تلقائياً خلال ثوانٍ.",
      "تسجيل دخول آمن لأدوار مستخدمين مختلفة (المسؤول والموظفون).",
      "تصدير الجداول بصيغ PDF وWord وExcel.",
    ],
    link: { url: "https://capstone-project-frontend-nine.vercel.app/", label: "Live demo", labelAr: "عرض مباشر" },
  },
  {
    title: "Local AI Chatbot (RAG)", titleAr: "روبوت محادثة محلي بالذكاء الاصطناعي (RAG)",
    description: "Chatbot that answers questions from documents using a local AI model.",
    descriptionAr: "روبوت محادثة يجيب عن الأسئلة من المستندات باستخدام نموذج ذكاء اصطناعي محلي.",
    tags: ["Python", "LangChain", "ChromaDB", "Ollama"], tagColor: "purple", icon: "🤖",
    skills: ["Embeddings", "BM25"],
    date: "2026",
    dateAr: "2026",
    gradient: "linear-gradient(135deg, rgba(167,139,250,0.12) 0%, rgba(10,15,30,0.95) 100%)",
    iconBg: "rgba(167,139,250,0.15)", screenshot: ragPipelineImg,
    bullets: [
      "Runs fully locally with no external AI service.",
      "Combines keyword search with meaning-based search to find exact names and codes.",
      "Two versions: a simple baseline and an improved version with re-ranking.",
    ],
    bulletsAr: [
      "يعمل بالكامل محلياً دون أي خدمة ذكاء اصطناعي خارجية.",
      "يجمع بين البحث بالكلمات المفتاحية والبحث الدلالي للعثور على الأسماء والرموز بدقة.",
      "يتضمن إصدارين: إصداراً أساسياً بسيطاً وآخر محسّناً بإعادة ترتيب النتائج.",
    ],
    link: { url: "https://github.com/MohamadElyoussef/RAG-Chatbot", label: "View on GitHub", labelAr: "عرض على GitHub" },
  },
  {
    repository: "https://github.com/MohamadElyoussef/CarCare",
    title: "CarCare", titleAr: "كير كار",
    description: "Mobile-first web app for UAE drivers to manage vehicles and stay on top of car maintenance. Book inspections, build custom checklists by car zone, and run them live with a real-time diagram.",
    descriptionAr: "تطبيق ويب للهواتف مخصص لسائقي الإمارات لإدارة سياراتهم ومتابعة صيانتها. احجز فحوصات، وأنشئ قوائم تفتيش مخصصة حسب منطقة السيارة، وشغّلها مباشرة مع مخطط تفاعلي.",
    tags: ["Mobile Web", "UAE"], tagColor: "green", icon: "🚗",
    skills: ["Kotlin/JS", "React 18", "Webpack", "GitHub"],
    gradient: "linear-gradient(135deg, rgba(74,222,128,0.12) 0%, rgba(10,15,30,0.95) 100%)",
    iconBg: "rgba(74,222,128,0.15)", screenshot: "/covers/carcare.jpg",
    bullets: [
      "Built a mobile-first web app for UAE drivers to save vehicle details, book inspection appointments, and manage maintenance schedules.",
      "Implemented custom inspection checklists organized by car zone (hood, brakes, lights, wheels) with a live car diagram that highlights zones green or red based on pass/fail results.",
      "Added full Arabic/English bilingual support with automatic RTL layout switching, and made the app fully offline using browser-only storage — no backend or login required.",
      "Compiled Kotlin to JavaScript using Kotlin/JS, bundled with Webpack, and deployed via GitHub Actions to GitHub Pages.",
    ],
    bulletsAr: [
      "بنيت تطبيق ويب للهواتف لسائقي الإمارات لحفظ تفاصيل السيارة وحجز مواعيد الفحص وإدارة جداول الصيانة.",
      "نفّذت قوائم فحص مخصصة مقسّمة حسب منطقة السيارة مع مخطط تفاعلي يُلوّن المناطق باللون الأخضر أو الأحمر.",
      "أضفت دعماً كاملاً للغتين العربية والإنجليزية مع تبديل تلقائي لتخطيط RTL، والتطبيق يعمل بالكامل دون إنترنت.",
      "تم تجميع Kotlin إلى JavaScript باستخدام Kotlin/JS والحزم بـ Webpack والنشر عبر GitHub Actions إلى GitHub Pages.",
    ],
    link: { url: "https://mohamadelyoussef.github.io/CarCare/", label: "View App", labelAr: "عرض التطبيق" },
  },
  {
    title: "Email Spam Classifier", titleAr: "تصنيف البريد المزعج",
    description: "A command-line tool that scores an email as spam or legitimate based on the words in the message.",
    descriptionAr: "أداة تعمل من سطر الأوامر لتصنيف الرسائل الإلكترونية إلى مزعجة أو عادية بناءً على كلماتها.",
    tags: ["Python", "NLP"], tagColor: "blue", icon: "✉", screenshot: "/covers/email.jpg",
    gradient: "linear-gradient(140deg, #154678, #071427)", iconBg: "#97d5ff",
    skills: ["NLTK", "TF-IDF", "Naive Bayes"],
    bullets: ["Clean and lemmatize each message with NLTK.", "Convert the text into TF-IDF features and train a multinomial Naive Bayes classifier.", "Display both class scores for each new message."],
    bulletsAr: ["تنظيف الرسائل ورد الكلمات إلى صيغتها الأساسية باستخدام NLTK.", "تحويل النصوص إلى سمات TF-IDF وتدريب مصنف Naive Bayes متعدد الحدود.", "عرض درجتي التصنيف لكل رسالة جديدة."],
    repository: "https://github.com/MohamadElyoussef/NLP-classifier",
  },
  {
    link: { url: "https://gym-mohamad14.vercel.app/", label: "Open Monolith", labelAr: "فتح مونوليث" },
    title: "Monolith 2.0", titleAr: "مونوليث ٢",
    description: "A personal training log for comparing weights and reps across sessions and tracking meals alongside workouts.",
    descriptionAr: "سجل شخصي لمقارنة الأوزان والتكرارات بين الحصص ومتابعة الوجبات إلى جانب التمارين.",
    tags: ["React", "JavaScript"], tagColor: "purple", icon: "🏋", screenshot: "/covers/monolith.jpg",
    gradient: "linear-gradient(140deg, #363a44, #090b12)", iconBg: "#eff3ff",
    skills: ["Claude API", "Vite"],
    bullets: ["Review the last recorded sets while training.", "Track meals and review nutrition estimates.", "Export a portable backup of the training log."],
    bulletsAr: ["مراجعة آخر المجموعات المسجلة أثناء التمرين.", "تسجيل الوجبات ومراجعة القيم الغذائية التقديرية.", "تصدير نسخة احتياطية من سجل التمارين."],
  },
  {
    title: "Noor", titleAr: "نور",
    description: "An Arabic and English prayer companion with prayer times, a qibla finder and Qur’an audio.",
    descriptionAr: "تطبيق بالعربية والإنجليزية لمتابعة مواقيت الصلاة وتحديد القبلة والاستماع إلى القرآن.",
    tags: ["Next.js", "RTL"], tagColor: "green", icon: "☾", screenshot: "/covers/noor.jpg",
    gradient: "linear-gradient(140deg, #11514d, #06141e)", iconBg: "#99f6df",
    skills: ["Leaflet", "TypeScript"],
    bullets: ["Check prayer times and find the direction of the qibla.", "Read or listen to the Qur’an and browse daily remembrances.", "Switch between Arabic and English layouts."],
    bulletsAr: ["متابعة مواقيت الصلاة وتحديد اتجاه القبلة.", "قراءة القرآن أو الاستماع إليه وتصفح الأذكار اليومية.", "التبديل بين الواجهتين العربية والإنجليزية."],
    link: { url: "https://noor-ashy.vercel.app/", label: "View app", labelAr: "عرض التطبيق" },
  },
];

/* ─────────────────────────────────────────────
   PROJECT DETAIL MODAL
───────────────────────────────────────────── */
function ProjectCover({ project }: { project: Project }) {
  return <img src={project.screenshot} alt="" loading="lazy" decoding="async"
    className="w-full h-full object-contain bg-[#070b13]" />;
}

function DetailDialog({ title, onClose, children }: {
  title: string; onClose: () => void; children: React.ReactNode;
}) {
  const { lang } = useLang();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    const previous = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previous;
    };
  }, []);

  return (
    <dialog ref={ref} className="detail-dialog" aria-label={title}
      onCancel={onClose} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <button type="button" className="detail-close" onClick={onClose}
        aria-label={lang === "ar" ? "إغلاق" : "Close"}>
        <X size={24} aria-hidden="true" />
      </button>
      <div className="detail-scroll">{children}</div>
    </dialog>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const { lang } = useLang();
  const bullets = lang === "ar" ? project.bulletsAr : project.bullets;
  const title = lang === "ar" ? project.titleAr : project.title;

  return (
    <DetailDialog title={title} onClose={onClose}>
        {/* Image */}
        <div style={{ position: "relative", height: 260 }}>
          <ProjectCover project={project} />
        </div>
        <div className="p-6">
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((t) => (<span key={t} className={`tag tag-${project.tagColor}`}>{t}</span>))}
          </div>
          <h2 style={{ color: "white", fontWeight: 700, fontSize: "1.35rem", marginBottom: project.date ? "0.35rem" : "1.5rem", lineHeight: 1.3 }}>{title}</h2>
          {project.date && (
            <p style={{ color: "hsl(215 20% 55%)", fontSize: "0.82rem", marginBottom: "1.25rem" }}>
              {lang === "ar" ? project.dateAr : project.date}
              {project.award && <span style={{ marginInlineStart: 10, color: "#fbbf24", fontWeight: 700 }}>{lang === "ar" ? project.awardAr : project.award}</span>}
            </p>
          )}

          {/* Skills */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: "1.5rem" }}>
            {project.skills.map((s) => (
              <span key={s} style={{ fontSize: "0.75rem", padding: "4px 12px", borderRadius: 8, fontFamily: "monospace",
                background: "rgba(255,255,255,0.07)", color: "hsl(215 20% 70%)", border: "1px solid rgba(255,255,255,0.1)" }}>{s}</span>
            ))}
          </div>

          {/* Bullet points */}
          <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 12, marginBottom: "1.5rem" }}>
            {bullets.map((b, i) => (
              <li key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <span style={{ color: "#60a5fa", fontWeight: 700, marginTop: 2, flexShrink: 0 }}>→</span>
                <span style={{ color: "hsl(215 20% 65%)", fontSize: "0.875rem", lineHeight: 1.65 }}>{b}</span>
              </li>
            ))}
          </ul>

          {/* Link button */}
          {project.repository && (
            <a className="btn-ghost me-3 mb-3" href={project.repository} target="_blank" rel="noopener noreferrer">
              {lang === "ar" ? "عرض على GitHub" : "View on GitHub"}
            </a>
          )}
          {project.link && (
            <a href={project.link.url} target="_blank" rel="noopener noreferrer"
              className="btn-primary"
              style={{ display: "inline-flex", textDecoration: "none", borderRadius: 12 }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
              </svg>
              <span>{lang === "ar" ? project.link.labelAr : project.link.label}</span>
            </a>
          )}
        </div>
    </DetailDialog>
  );
}

/* ─────────────────────────────────────────────
   TYPEWRITER
───────────────────────────────────────────── */
function TypewriterText({ texts }: { texts: string[] }) {
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [display, setDisplay] = useState("");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(texts[0]);
      return;
    }
    const current = texts[textIndex % texts.length];
    let timeout: ReturnType<typeof setTimeout>;
    if (!deleting) {
      if (charIndex < current.length) {
        timeout = setTimeout(() => { setDisplay(current.slice(0, charIndex + 1)); setCharIndex((c) => c + 1); }, 60);
      } else {
        timeout = setTimeout(() => setDeleting(true), 2400);
      }
    } else {
      if (charIndex > 0) {
        timeout = setTimeout(() => { setDisplay(current.slice(0, charIndex - 1)); setCharIndex((c) => c - 1); }, 32);
      } else {
        setDeleting(false);
        setTextIndex((i) => (i + 1) % texts.length);
      }
    }
    return () => clearTimeout(timeout);
  }, [charIndex, deleting, textIndex, texts]);

  return (
    <span>
      {display}
      <span className="inline-block w-0.5 h-[0.9em] ml-1 align-middle"
        style={{ background: "#60a5fa", animation: "glow-pulse 0.8s ease-in-out infinite", borderRadius: "1px" }} />
    </span>
  );
}

/* ─────────────────────────────────────────────
   PROJECT CAROUSEL
───────────────────────────────────────────── */
function ProjectCarousel({ onReadMore }: { onReadMore: (p: Project) => void }) {
  const { lang } = useLang();
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState<"left" | "right">("right");
  const [animating, setAnimating] = useState(false);

  const go = (dir: "left" | "right") => {
    if (animating) return;
    setDirection(dir);
    setAnimating(true);
    setTimeout(() => {
      setCurrent((c) => dir === "right" ? (c + 1) % projects.length : (c - 1 + projects.length) % projects.length);
      setAnimating(false);
    }, 320);
  };

  const swipe = useSwipe(() => go("right"), () => go("left"));
  const p = projects[current];
  const action = p.link ?? (p.repository && {
    url: p.repository, label: "View on GitHub", labelAr: "عرض على GitHub",
  });
  const prev = projects[(current - 1 + projects.length) % projects.length];
  const next = projects[(current + 1) % projects.length];
  const ptitle = (proj: Project) => lang === "ar" ? proj.titleAr : proj.title;
  const pdesc = (proj: Project) => lang === "ar" ? proj.descriptionAr : proj.description;
  const readMoreLabel = lang === "ar" ? "اقرأ أكثر" : "Read More";

  return (
    <div className="relative">
      <div className="flex items-center justify-between mb-8">
        <span className="text-sm font-mono" style={{ color: "hsl(215 20% 45%)" }}>
          {String(current + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
        </span>
        <div className="flex gap-2">
          {projects.map((_, i) => (
            <button key={i} aria-label={ptitle(projects[i])} aria-current={i === current} onClick={() => { setDirection(i > current ? "right" : "left"); setCurrent(i); }}
              className="transition-all duration-300"
              style={{ width: i === current ? "24px" : "8px", height: "8px", borderRadius: "4px",
                background: i === current ? "#60a5fa" : "rgba(255,255,255,0.18)", border: "none", cursor: "pointer" }} />
          ))}
        </div>
      </div>

      <div className="relative flex gap-5 items-stretch justify-center" {...swipe}>
        <button onClick={() => go("left")} aria-label="Previous"
          className="hidden lg:flex absolute -left-16 top-1/2 -translate-y-1/2 z-10 w-12 h-12 items-center justify-center rounded-full transition-all duration-200"
          style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.7)", cursor: "pointer" }}
          onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.background = "rgba(96,165,250,0.15)"; el.style.borderColor = "rgba(96,165,250,0.5)"; el.style.color = "#60a5fa"; }}
          onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.background = "rgba(255,255,255,0.05)"; el.style.borderColor = "rgba(255,255,255,0.12)"; el.style.color = "rgba(255,255,255,0.7)"; }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="15 18 9 12 15 6" /></svg>
        </button>

        {/* prev ghost */}
        <div className="hidden lg:block w-52 flex-shrink-0 opacity-30 scale-95 origin-right transition-all duration-300 rounded-2xl overflow-hidden cursor-pointer"
          onClick={() => go("left")} style={{ background: prev.gradient, border: "1px solid rgba(255,255,255,0.06)", minHeight: 320 }}>
          <div style={{ height: 160, overflow: "hidden" }}><ProjectCover project={prev} /></div>
          <div className="p-4"><p className="text-white font-semibold text-sm line-clamp-2">{ptitle(prev)}</p></div>
        </div>

        {/* main card */}
        <div className={`flex-1 max-w-xl project-card transition-all duration-300 ${animating ? (direction === "right" ? "opacity-0 translate-x-8" : "opacity-0 -translate-x-8") : "opacity-100 translate-x-0"}`}>
          <div className="relative overflow-hidden" style={{ height: 255 }}>
            <ProjectCover project={p} />
          </div>
          <div className="p-5 sm:p-7">
            <div className="flex flex-wrap gap-2 mb-4">
              {p.tags.map((t) => (<span key={t} className={`tag tag-${p.tagColor}`}>{t}</span>))}
            </div>
            <h3 className="text-white font-bold text-xl mb-3">{ptitle(p)}</h3>
            {(p.date || p.award) && (
              <div className="flex flex-wrap items-center gap-2 mb-3">
                {p.date && <span className="text-xs font-mono" style={{ color: "hsl(215 20% 48%)" }}>{lang === "ar" ? p.dateAr : p.date}</span>}
                {p.award && <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: "rgba(251,191,36,0.13)", color: "#fbbf24", border: "1px solid rgba(251,191,36,0.3)" }}>🏆 {lang === "ar" ? p.awardAr : p.award}</span>}
              </div>
            )}
            <p className="text-sm leading-relaxed mb-5" style={{ color: "hsl(215 20% 60%)" }}>{pdesc(p)}</p>
            <div className="flex flex-wrap gap-2 mb-5">
              {p.skills.map((s) => (
                <span key={s} className="text-xs px-2.5 py-1 rounded-lg font-mono"
                  style={{ background: "rgba(255,255,255,0.07)", color: "hsl(215 20% 70%)", border: "1px solid rgba(255,255,255,0.08)" }}>{s}</span>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-3">
            {action && <a href={action.url} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center min-h-11 gap-2 text-sm font-semibold text-sky-300 hover:underline">
              {lang === "ar" ? action.labelAr : action.label} ↗
            </a>}
            <button onClick={() => onReadMore(p)}
              className="btn-ghost text-sm py-2 px-4"
              style={{ borderRadius: 10, display: "inline-flex", alignItems: "center", gap: 6 }}>
              <span>{readMoreLabel}</span>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="9 18 15 12 9 6" /></svg>
            </button>
            </div>
          </div>
        </div>

        {/* next ghost */}
        <div className="hidden lg:block w-52 flex-shrink-0 opacity-30 scale-95 origin-left transition-all duration-300 rounded-2xl overflow-hidden cursor-pointer"
          onClick={() => go("right")} style={{ background: next.gradient, border: "1px solid rgba(255,255,255,0.06)", minHeight: 320 }}>
          <div style={{ height: 160, overflow: "hidden" }}><ProjectCover project={next} /></div>
          <div className="p-4"><p className="text-white font-semibold text-sm line-clamp-2">{ptitle(next)}</p></div>
        </div>

        <button onClick={() => go("right")} aria-label={lang === "ar" ? "المشروع التالي" : "Next project"}
          className="hidden lg:flex absolute -right-16 top-1/2 -translate-y-1/2 z-10 w-12 h-12 items-center justify-center rounded-full transition-all duration-200"
          style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.7)", cursor: "pointer" }}
          onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.background = "rgba(96,165,250,0.15)"; el.style.borderColor = "rgba(96,165,250,0.5)"; el.style.color = "#60a5fa"; }}
          onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.background = "rgba(255,255,255,0.05)"; el.style.borderColor = "rgba(255,255,255,0.12)"; el.style.color = "rgba(255,255,255,0.7)"; }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="9 18 15 12 9 6" /></svg>
        </button>
      </div>

      <div className="flex gap-3 justify-center mt-6 lg:hidden">
        <button className="carousel-btn" onClick={() => go("left")} aria-label={lang === "ar" ? "المشروع السابق" : "Previous project"}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="15 18 9 12 15 6" /></svg>
        </button>
        <button className="carousel-btn" onClick={() => go("right")} aria-label={lang === "ar" ? "المشروع التالي" : "Next project"}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="9 18 15 12 9 6" /></svg>
        </button>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   EXPERIENCE CAROUSEL
───────────────────────────────────────────── */
interface Experience {
  title: string;
  titleAr: string;
  org: string;
  orgAr: string;
  date: string;
  dateAr: string;
  summary: string;
  summaryAr: string;
  bullets: string[];
  bulletsAr: string[];
  color: string;
  icon: string;
  logo?: string;
  logoBackground?: string;
  logoFilter?: string;
  lightHeader?: boolean;
  contract?: string;
  contractAr?: string;
}

const experiences: Experience[] = [
  {
    title: "Statistical Enumerator / Field Researcher",
    titleAr: "باحث ميداني / باحث إحصائي",
    org: "Department of Statistics and Community Development (DSCD), Government of Sharjah",
    orgAr: "دائرة الإحصاء والتنمية المجتمعية، حكومة الشارقة",
    date: "Sep 2026 – Present",
    dateAr: "سبتمبر 2026 – الآن",
    contract: "3-month project contract",
    contractAr: "عقد مشروع لمدة 3 أشهر",
    summary: "Main contact for a portfolio of companies in the Sharjah Economic Survey.",
    summaryAr: "جهة الاتصال الرئيسية لمجموعة من الشركات ضمن المسح الاقتصادي لإمارة الشارقة.",
    color: "#ffffff",
    icon: "📊",
    logo: dscdLogo,
    logoBackground: "#ffffff",
    logoFilter: "none",
    lightHeader: true,
    bullets: [
      "Act as the main contact for an assigned portfolio of companies across Sharjah, explaining requirements to owners and finance staff until each survey file is closed.",
      "Collect and validate financial and operational data, including employee headcount, salary breakdowns, purchases and operating expenses.",
      "Moved data collection from site visits to WhatsApp and email, enforcing deadlines and issuing formal final notices to non-compliant establishments.",
      "Work with DSCD internal auditors to review, verify and officially close survey files.",
    ],
    bulletsAr: [
      "أعمل جهة الاتصال الرئيسية لمجموعة شركات مكلّف بها في أنحاء الشارقة، وأشرح المتطلبات للمالكين وموظفي الشؤون المالية حتى إغلاق كل ملف للمسح.",
      "أجمع البيانات المالية والتشغيلية وأتحقق منها، بما في ذلك أعداد الموظفين وتفاصيل الرواتب والمشتريات ومصروفات التشغيل.",
      "نقلت جمع البيانات من الزيارات الميدانية إلى واتساب والبريد الإلكتروني، مع متابعة المواعيد النهائية وإصدار إشعارات نهائية رسمية للمنشآت غير الملتزمة.",
      "أعمل مع المدققين الداخليين في الدائرة لمراجعة ملفات المسح والتحقق منها وإغلاقها رسمياً.",
    ],
  },
  {
    title: "e& (Etisalat) — Bidayati Internship",
    titleAr: "e& (اتصالات) — تدريب بدايتي",
    org: "Network Automation & Orchestration Department, Sharjah",
    orgAr: "قسم أتمتة الشبكات والتنسيق، الشارقة",
    date: "May – Aug 2026",
    dateAr: "مايو – أغسطس 2026",
    summary: "Built NetGuard, an AI-based network intrusion detection system.",
    summaryAr: "طوّرت NetGuard، وهو نظام لاكتشاف اختراقات الشبكات بالذكاء الاصطناعي.",
    color: "#e8001c",
    icon: "🏢",
    logo: etisalatLogo,
    bullets: [
      "Built NetGuard and presented it to the department Director and team leader.",
      "Prepared and preprocessed 2.8 million network-flow records for model training.",
      "Analysed live traffic and Wireshark PCAP files.",
      "Added an AI assistant that writes incident reports using MITRE ATT&CK and NIST guidance.",
      "Researched and presented NLP, Transformers and RAG to the team leader.",
    ],
    bulletsAr: [
      "طوّرت NetGuard وقدّمته إلى مدير القسم وقائد الفريق.",
      "جهّزتُ وعالجتُ مسبقاً 2.8 مليون سجل لتدفقات الشبكة لتدريب النموذج.",
      "حلّلت حركة المرور الحية وملفات Wireshark PCAP.",
      "أضفت مساعداً للذكاء الاصطناعي يكتب تقارير الحوادث بالاستناد إلى MITRE ATT&CK وإرشادات NIST.",
      "بحثت في معالجة اللغة الطبيعية وTransformers وRAG وقدّمتها إلى قائد الفريق.",
    ],
  },
];

function ExperienceLogoMark({ experience, size }: { experience: Experience; size: number }) {
  if (!experience.logo) {
    return (
      <span aria-hidden="true" style={{
        width: size, height: size, display: "grid", placeItems: "center",
        fontSize: size * 0.5, background: "rgba(255,255,255,0.15)",
        borderRadius: size * 0.23, flexShrink: 0,
      }}>
        {experience.icon}
      </span>
    );
  }

  const hasLogoBackground = Boolean(experience.logoBackground);
  return (
    <span aria-hidden="true" style={{
      width: hasLogoBackground ? size * 2.3 : size,
      height: size,
      padding: hasLogoBackground ? Math.max(5, size * 0.08) : 0,
      display: "grid",
      placeItems: "center",
      background: experience.logoBackground ?? "transparent",
      borderRadius: size * 0.2,
      flexShrink: 0,
    }}>
      <img src={experience.logo} alt="" style={{
        width: "100%", height: "100%", objectFit: "contain",
        filter: experience.logoFilter ?? "brightness(0) invert(1)",
      }} />
    </span>
  );
}

function ExperienceModal({ experience, onClose }: { experience: Experience; onClose: () => void }) {
  const { lang } = useLang();
  const bullets = lang === "ar" ? experience.bulletsAr : experience.bullets;
  const title = lang === "ar" ? experience.titleAr : experience.title;
  const org = lang === "ar" ? experience.orgAr : experience.org;
  const headerTextColor = experience.lightHeader ? "#111827" : "#fff";
  const headerMutedColor = experience.lightHeader ? "#475569" : "rgba(255,255,255,0.82)";
  const pillBackground = experience.lightHeader ? "rgba(15,23,42,0.08)" : "rgba(255,255,255,0.18)";

  return (
    <DetailDialog title={title} onClose={onClose}>
        <div style={{
          background: experience.lightHeader ? "#ffffff" : experience.color,
          borderRadius: "24px 24px 0 0", padding: "2rem",
          position: "relative", overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", inset: 0, opacity: 0.07,
            backgroundImage: "radial-gradient(circle at 80% 20%, #fff 0%, transparent 60%)",
            pointerEvents: "none",
          }} />
          <div className="flex items-start justify-between gap-4 pe-10">
            <div className="flex min-w-0 flex-col items-start sm:flex-row sm:items-center gap-4 [overflow-wrap:anywhere]">
              <ExperienceLogoMark experience={experience} size={64} />
              <div>
                <h2 style={{ color: headerTextColor, fontWeight: 800, fontSize: "1.2rem", lineHeight: 1.3 }}>{title}</h2>
                <p style={{ color: headerMutedColor, fontSize: "0.8rem", marginTop: "4px" }}>{org}</p>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mt-5">
            <span style={{ background: pillBackground, color: headerMutedColor, borderRadius: "999px", padding: "3px 12px", fontSize: "0.72rem", fontWeight: 600 }}>{lang === "ar" ? experience.dateAr : experience.date}</span>
            {experience.contract && <span style={{ background: pillBackground, color: headerMutedColor, borderRadius: "999px", padding: "3px 12px", fontSize: "0.72rem", fontWeight: 600 }}>{lang === "ar" ? experience.contractAr : experience.contract}</span>}
          </div>
        </div>
        <div style={{ padding: "2rem" }}>
          <ul className="flex flex-col gap-5">
            {bullets.map((bullet, i) => (
              <li key={i} className="flex items-start gap-3 text-sm leading-relaxed" style={{ color: "hsl(215 20% 65%)" }}>
                <span style={{ color: experience.color, marginTop: "3px", flexShrink: 0, fontSize: "1rem", fontWeight: 700 }}>▸</span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
    </DetailDialog>
  );
}

function ExperienceCard({ experience }: { experience: Experience }) {
  const { lang } = useLang();
  const [open, setOpen] = useState(false);
  const summary = lang === "ar" ? experience.summaryAr : experience.summary;
  return (
    <>
      {open && <ExperienceModal experience={experience} onClose={() => setOpen(false)} />}
      <div style={{
        borderRadius: "20px", overflow: "hidden",
        border: `1px solid ${experience.color}40`,
        boxShadow: `0 4px 32px ${experience.color}12`,
      }}>
        <div style={{
          background: experience.lightHeader ? "#ffffff" : experience.color, padding: "1.5rem 2rem",
          display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap",
          position: "relative", overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", inset: 0, opacity: 0.08,
            backgroundImage: "radial-gradient(circle at 90% 10%, #fff 0%, transparent 55%)",
            pointerEvents: "none",
          }} />
          <div className="flex min-w-0 flex-col items-start sm:flex-row sm:items-center gap-4 [overflow-wrap:anywhere]">
            <ExperienceLogoMark experience={experience} size={52} />
            <div>
              <h3 style={{ color: experience.lightHeader ? "#111827" : "#fff", fontWeight: 800, fontSize: "1.05rem", lineHeight: 1.3 }}>
                {lang === "ar" ? experience.titleAr : experience.title}
              </h3>
              <p style={{ color: experience.lightHeader ? "#475569" : "rgba(255,255,255,0.8)", fontSize: "0.78rem", marginTop: "2px" }}>
                {lang === "ar" ? experience.orgAr : experience.org}
              </p>
            </div>
          </div>
          <span style={{
            background: experience.lightHeader ? "rgba(15,23,42,0.08)" : "rgba(255,255,255,0.2)",
            color: experience.lightHeader ? "#334155" : "#fff",
            borderRadius: "999px", padding: "4px 14px", fontSize: "0.72rem", fontWeight: 700, whiteSpace: "nowrap",
          }}>
            {lang === "ar" ? experience.dateAr : experience.date}
          </span>
        </div>
        <div style={{ background: "rgba(10,15,30,0.97)", padding: "1.5rem 2rem" }}>
          <p className="text-sm leading-relaxed mb-4" style={{ color: "hsl(215 20% 62%)" }}>
            <span style={{ color: experience.color, fontWeight: 600 }}>▸ </span>{summary}
          </p>
          <button
            onClick={() => setOpen(true)}
            className="text-sm font-semibold flex items-center gap-2 transition-opacity duration-200 hover:opacity-80"
            style={{ color: experience.color, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
            {lang === "ar" ? "اقرأ المزيد" : "Read More"}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="9 18 15 12 9 6" /></svg>
          </button>
        </div>
      </div>
    </>
  );
}

interface Activity {
  title: string;
  titleAr: string;
  org: string;
  orgAr: string;
  date: string;
  desc: string;
  descAr: string;
  color: string;
  icon: string;
  logo: string | null;
  logoBg: string;
  logoFilter?: string;
  logoShape?: "medium";
  link?: { url: string; label: string; labelAr: string };
}

const activities: Activity[] = [
  {
    title: "GISEC Global 2026", titleAr: "جيسيك جلوبال 2026",
    org: "Dubai Exhibition Centre, Expo City Dubai", orgAr: "مركز دبي للمعارض، مدينة إكسبو دبي",
    date: "Sep 2026",
    desc: "Attended GISEC Global in Dubai to explore how cybersecurity teams detect threats and protect networks.",
    descAr: "حضرت معرض جيسيك جلوبال في دبي للتعرف على كيفية اكتشاف فرق الأمن السيبراني للتهديدات وحماية الشبكات.",
    color: "#46d7c1", icon: "", logo: "/covers/gisec.png",
    logoBg: "linear-gradient(135deg, #060b10, #052623)",
  },
  {
    title: "GITEX Global 2025", titleAr: "جيتكس جلوبال 2025",
    org: "World's Largest Tech & Startup Show", orgAr: "أكبر معرض تقني وشركات ناشئة في العالم",
    date: "Oct 2025",
    desc: "Explored AI, cloud, and robotics innovations. Engaged with professionals from e&, Huawei, Cisco, Microsoft, AWS, and NVIDIA.",
    descAr: "استكشفت ابتكارات الذكاء الاصطناعي والسحابة والروبوتات. تواصلت مع متخصصين من e& وHuawei وCisco وMicrosoft وAWS وNVIDIA.",
    color: "#f97316", icon: "🌍",
    logo: gitexLogo, logoBg: "linear-gradient(135deg, #0a0a0a 0%, #1a0a00 100%)", logoFilter: "none",
  },
  {
    title: "Digital Dubai Visit", titleAr: "زيارة Digital Dubai",
    org: "Digital Dubai", orgAr: "Digital Dubai",
    date: "2025",
    desc: "Deep dive into DubaiNow, UAE Pass, and government cybersecurity strategy. Learned about AI in public services and deepfake threat awareness.",
    descAr: "تعمقت في DubaiNow وUAE Pass واستراتيجية الأمن السيبراني الحكومية. تعلمت عن الذكاء الاصطناعي في الخدمات العامة.",
    color: "#0284c7", icon: "🏙️",
    logo: digitalDubaiLogo, logoBg: "#ffffff", logoFilter: "none",
  },
  {
    title: "Ajman University IT Club", titleAr: "نادي تقنية المعلومات بجامعة عجمان",
    org: "Ajman University × Dubai Police Academy", orgAr: "جامعة عجمان × أكاديمية شرطة دبي",
    date: "",
    desc: "Member of the Ajman University IT Club; took part in hackathons, coding battles and CTF competitions with Dubai Police Academy.",
    descAr: "عضو في نادي تقنية المعلومات بجامعة عجمان؛ شاركت في هاكاثونات ومنافسات برمجة وتحديات CTF مع أكاديمية شرطة دبي.",
    color: "#4ade80", icon: "⚔️",
    logo: ajmanUniversityLogo, logoBg: "#ffffff", logoFilter: "none",
  },
  {
    title: "Published Articles (2026)", titleAr: "مقالات منشورة (2026)",
    org: "Medium", orgAr: "Medium",
    date: "2026",
    desc: "Wrote articles explaining Transformers and RAG on LinkedIn and Medium.",
    descAr: "كتبت مقالات تشرح Transformers وRAG ونشرتها على LinkedIn وMedium.",
    color: "#a78bfa", icon: "✍️",
    logo: mediumLogo, logoBg: "#000000", logoFilter: "none", logoShape: "medium",
    link: {
      url: "https://medium.com/@m7mdelyoussef",
      label: "Read articles on Medium",
      labelAr: "اقرأ المقالات على Medium",
    },
  },
];

/* ─────────────────────────────────────────────
   EDUCATION CAROUSEL
───────────────────────────────────────────── */
const eduItems = [
  {
    logo: ajmanUniversityLogo, logoFilter: "none",
    headerBg: "#ffffff",
    dateTagBg: "rgba(0,0,0,0.08)", dateTagColor: "#333",
    accentColor: "#b8860b", date: "Sep 2022 – Aug 2026", dateAr: "سبتمبر 2022 – أغسطس 2026", titleKey: "eduAU" as const,
  },
];

function EducationCarousel() {
  const { lang, t } = useLang();
  const item = eduItems[0];
  const data = t[item.titleKey];

  return (
    <div
      style={{ borderRadius: "20px", overflow: "hidden", border: "1px solid rgba(255,255,255,0.08)", boxShadow: "0 4px 32px rgba(0,0,0,0.3)" }}>
      <div style={{ background: item.headerBg, padding: "1.5rem 2rem", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap", borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
        <img src={item.logo} alt="Ajman University" style={{ height: "56px", maxWidth: "180px", objectFit: "contain", flexShrink: 0 }} />
        <span style={{ background: item.dateTagBg, color: item.dateTagColor, borderRadius: "999px", padding: "4px 14px", fontSize: "0.72rem", fontWeight: 700, whiteSpace: "nowrap" }}>{lang === "ar" ? item.dateAr : item.date}</span>
      </div>
      <div style={{ background: "rgba(10,15,30,0.97)", padding: "1.5rem 2rem" }}>
        <h3 className="text-white font-bold text-lg mb-1">{data.title}</h3>
        <p className="text-sm font-semibold mb-3" style={{ color: item.accentColor }}>{data.deg}</p>
        <p className="text-sm leading-relaxed" style={{ color: "hsl(215 20% 60%)" }}>{data.desc}</p>
      </div>
    </div>
  );
}

function ActivitiesCarousel() {
  const { lang } = useLang();
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [dir, setDir] = useState<"left" | "right">("right");

  const go = (d: "left" | "right") => {
    if (animating) return;
    setDir(d);
    setAnimating(true);
    setTimeout(() => {
      setCurrent((c) => d === "right" ? (c + 1) % activities.length : (c - 1 + activities.length) % activities.length);
      setAnimating(false);
    }, 300);
  };

  const swipe = useSwipe(() => go("right"), () => go("left"));
  const act = activities[current];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <span className="text-sm font-mono" style={{ color: "hsl(215 20% 45%)" }}>
          {String(current + 1).padStart(2, "0")} / {String(activities.length).padStart(2, "0")}
        </span>
        <div className="flex gap-3">
          <button className="carousel-btn" onClick={() => go("left")} aria-label={lang === "ar" ? "النشاط السابق" : "Previous activity"}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="15 18 9 12 15 6" /></svg>
          </button>
          <button className="carousel-btn" onClick={() => go("right")} aria-label={lang === "ar" ? "النشاط التالي" : "Next activity"}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="9 18 15 12 9 6" /></svg>
          </button>
        </div>
      </div>
      <div
        className={`transition-all duration-300 ${animating ? (dir === "right" ? "opacity-0 translate-x-6" : "opacity-0 -translate-x-6") : "opacity-100 translate-x-0"}`}
        style={{ borderRadius: "20px", overflow: "hidden", border: "1px solid rgba(255,255,255,0.08)", boxShadow: "0 4px 32px rgba(0,0,0,0.3)" }}
        {...swipe}>
        {(() => {
          const isLight = act.logoBg === "#ffffff";
          return (
            <div style={{ background: act.logoBg, padding: "1.25rem 2rem", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap", borderBottom: isLight ? "1px solid rgba(0,0,0,0.08)" : "none", position: "relative", overflow: "hidden" }}>
              {!isLight && <div style={{ position: "absolute", inset: 0, opacity: 0.06, backgroundImage: "radial-gradient(circle at 90% 10%, #fff 0%, transparent 55%)", pointerEvents: "none" }} />}
              {act.logo
                ? <img
                    src={act.logo}
                    alt={act.title}
                    className={act.logoShape === "medium" ? "medium-logo-mark" : undefined}
                    style={{
                      height: "44px",
                      width: act.logoShape === "medium" ? "44px" : undefined,
                      maxWidth: "180px",
                      objectFit: "contain",
                      flexShrink: 0,
                      filter: act.logoFilter ?? "none",
                    }}
                  />
                : <div className="flex items-center gap-3"><span style={{ fontSize: "2rem" }}>{act.icon}</span><span style={{ color: "#fff", fontWeight: 700, fontSize: "1rem" }}>{lang === "ar" ? act.titleAr : act.title}</span></div>
              }
              {act.date && <span style={{ background: isLight ? "rgba(0,0,0,0.08)" : "rgba(255,255,255,0.15)", color: isLight ? "#333" : "#fff", borderRadius: "999px", padding: "4px 14px", fontSize: "0.72rem", fontWeight: 700, whiteSpace: "nowrap" }}>{act.date}</span>}
            </div>
          );
        })()}
        <div style={{ background: "rgba(10,15,30,0.97)", padding: "1.5rem 2rem" }}>
          {act.logo && <h3 className="text-white font-bold text-lg mb-1">{lang === "ar" ? act.titleAr : act.title}</h3>}
          <p className="text-sm font-semibold mb-3" style={{ color: act.color }}>{lang === "ar" ? act.orgAr : act.org}</p>
          <p className="text-sm leading-relaxed" style={{ color: "hsl(215 20% 60%)" }}>{lang === "ar" ? act.descAr : act.desc}</p>
          {act.link && (
            <a
              href={act.link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-5 text-sm font-semibold transition-opacity hover:opacity-80"
              style={{ color: act.color }}
            >
              {lang === "ar" ? act.link.labelAr : act.link.label}
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
      <div className="flex gap-2 mt-5 justify-center">
        {activities.map((_, i) => (
          <button key={i} onClick={() => { setDir(i > current ? "right" : "left"); setCurrent(i); }}
            aria-label={lang === "ar" ? `عرض النشاط ${i + 1}` : `Show activity ${i + 1}`}
            aria-current={i === current ? "true" : undefined}
            className="transition-all duration-300"
            style={{ width: i === current ? "24px" : "8px", height: "8px", borderRadius: "4px",
              background: i === current ? "#60a5fa" : "rgba(255,255,255,0.18)", border: "none", cursor: "pointer" }} />
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   MAIN PAGE
───────────────────────────────────────────── */
export default function Home() {
  const { t, lang } = useLang();
  const glow = useRef<HTMLDivElement>(null);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<"email" | "failed" | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    const onMouseMove = (e: MouseEvent) => {
      if (glow.current) glow.current.style.transform =
        `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, []);

  const isValidEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setSent(false);
    setSendError(null);

    if (!isValidEmail(formData.email)) {
      setSendError("email");
      return;
    }

    setSending(true);
    try {
      if (hasEmail) {
        const { default: emailjs } = await import("@emailjs/browser");
        await emailjs.send(emailService, emailTemplate, {
          ...formData, from_name: formData.name, from_email: formData.email, reply_to: formData.email,
        }, { publicKey: emailKey });
      } else {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        if (!res.ok) throw new Error("Server error");
      }
      setSent(true);
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setSent(false), 5000);
    } catch (err) {
      console.error("Contact form error:", err);
      setSendError("failed");
    }
    setSending(false);
  };

  return (
    <>
      <div className="cursor-glow" ref={glow} aria-hidden="true" />
      {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}

      {/* ── HERO ─────────────────────────────── */}
      <section id="hero" className="min-h-screen flex items-center justify-center px-6 pt-24 pb-16 relative">
        <div className="max-w-5xl mx-auto w-full">
          <div className="mb-6" style={{ opacity: 0, animation: "reveal-up 0.7s 0.1s ease forwards" }}>
            <span className="tag tag-blue px-4 py-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-400 inline-block mr-1 animate-pulse" />
              {t.badge}
            </span>
          </div>

          <h1 className="hero-title mb-4" style={{ opacity: 0, animation: "reveal-up 0.8s 0.2s ease forwards" }}>
            <span className="text-gradient-white">Mohamad</span>
            <br />
            <span className="text-shimmer">Elyoussef</span>
          </h1>

          <div className="text-base md:text-lg font-mono mb-7"
            style={{ color: "hsl(215 20% 55%)", opacity: 0, animation: "reveal-up 0.8s 0.4s ease forwards" }}>
            <TypewriterText texts={t.typewriter} />
          </div>

          <p className="text-sm max-w-lg leading-relaxed mb-10"
            style={{ color: "hsl(215 20% 62%)", opacity: 0, animation: "reveal-up 0.8s 0.55s ease forwards" }}>
            {t.heroPara}
          </p>

          <div className="flex flex-wrap gap-4" style={{ opacity: 0, animation: "reveal-up 0.8s 0.7s ease forwards" }}>
            <a
              href={`${import.meta.env.BASE_URL}Mohamad_Elyoussef_CV.pdf`}
              download="Mohamad_Elyoussef_CV.pdf"
              className="btn-primary cv-download-btn"
              style={{ position: "relative", overflow: "hidden", whiteSpace: "nowrap" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="cv-download-icon">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>{t.downloadCV}</span>
            </a>
            <a href="#contact" className="btn-ghost"><span>{t.getInTouch}</span></a>
            <a href="https://www.linkedin.com/in/mohamadelyoussef/" target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" />
              </svg>
              <span>LinkedIn</span>
            </a>
            <a href="https://github.com/MohamadElyoussef" target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.05c-3.1.67-3.75-1.32-3.75-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15.99 1.69 2.6 1.2 3.23.92.1-.72.39-1.2.7-1.48-2.48-.28-5.09-1.24-5.09-5.51 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.06 1.15a10.65 10.65 0 0 1 5.57 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.12 2.96.72.78 1.15 1.78 1.15 3 0 4.28-2.61 5.23-5.1 5.5.4.35.75 1.03.75 2.08V22c0 .29.2.63.77.52A11.1 11.1 0 0 0 12 .9Z" />
              </svg>
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </section>

      {/* ── ABOUT ────────────────────────────── */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <SectionReveal><h2 className="section-title mb-14">{t.aboutTitle}</h2></SectionReveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <SectionReveal delay={80}>
              <div className="space-y-5">
                <p className="text-base leading-relaxed" style={{ color: "hsl(215 20% 65%)" }}>
                  {t.aboutP1((txt) => <span className="text-blue-400 font-semibold">{txt}</span>)}
                </p>
                <p className="text-base leading-relaxed" style={{ color: "hsl(215 20% 65%)" }}>{t.aboutP2}</p>
                <p className="text-base leading-relaxed" style={{ color: "hsl(215 20% 65%)" }}>{t.aboutP3}</p>
              </div>
            </SectionReveal>
            <SectionReveal delay={180}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: t.stats.projects, value: String(projects.length), color: "#a78bfa", icon: "💻" },
                  { label: t.stats.showcase, value: lang === "ar" ? "الأول" : "1st", color: "#fbbf24", icon: "🏆" },
                  { label: t.stats.internship, value: lang === "ar" ? "12 أسبوعاً" : "12-week", color: "#fb923c", icon: "🏢" },
                  { label: t.stats.events, value: "5+", color: "#4ade80", icon: "🎯" },
                ].map((stat) => (
                  <div key={stat.label} className="glass glass-hover rounded-2xl p-6 text-center">
                    <div className="text-3xl mb-2">{stat.icon}</div>
                    <div className="text-4xl font-bold mb-1" style={{ color: stat.color }}>{stat.value}</div>
                    <div className="text-sm" style={{ color: "hsl(215 20% 62%)" }}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* ── SKILLS ───────────────────────────── */}
      <section id="skills" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <SectionReveal>
            <h2 className="section-title mb-12">{t.skillsTitle}</h2>
          </SectionReveal>
          <div className="skills-layout">
            {[
              { title: t.skillsCat1, items: networking },
              { title: t.skillsCat4, items: platforms },
              { title: t.skillsCat2, items: securityTools },
              { title: t.skillsCat3, items: programmingAI },
              { title: lang === "ar" ? "تطوير الويب" : "Web Development", items: webTools },
              { title: lang === "ar" ? "الاختبار والنشر" : "Testing & Deployment", items: devTools },
            ].map(({ title, items }) => (
              <div key={title} className="skill-group">
                <h3>{title}</h3>
                <ul>
                  {items.map(skill => <SkillIcon key={skill[0]} skill={skill} />)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS ─────────────────────────── */}
      <section id="projects" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <SectionReveal><h2 className="section-title mb-14">{t.projectsTitle}</h2></SectionReveal>
          <SectionReveal delay={80}><ProjectCarousel onReadMore={setSelectedProject} /></SectionReveal>
        </div>
      </section>

      {/* ── EXPERIENCE ───────────────────────── */}
      <section id="experience" className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <SectionReveal><h2 className="section-title mb-14">{t.experienceTitle}</h2></SectionReveal>
          <div className="relative ml-3 pl-7 space-y-8" style={{ borderLeft: "1px solid rgba(255,255,255,0.12)" }}>
            {experiences.map((experience, index) => (
              <SectionReveal key={experience.title} delay={80 + index * 100}>
                <div className="relative">
                  <span aria-hidden="true" style={{
                    position: "absolute", left: "-35px", top: "28px", width: "15px", height: "15px",
                    borderRadius: "50%", background: experience.color,
                    border: "3px solid #080c18", boxShadow: `0 0 14px ${experience.color}80`,
                  }} />
                  <ExperienceCard experience={experience} />
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── EDUCATION ────────────────────────── */}
      <section id="education" className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <SectionReveal><h2 className="section-title mb-14">{t.educationTitle}</h2></SectionReveal>
          <SectionReveal delay={80}><EducationCarousel /></SectionReveal>
        </div>
      </section>

      {/* ── EVENTS & ACTIVITIES ───────────────── */}
      <section id="activities" className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <SectionReveal><h2 className="section-title mb-14">{t.activitiesTitle}</h2></SectionReveal>
          <SectionReveal delay={80}><ActivitiesCarousel /></SectionReveal>
        </div>
      </section>

      {/* ── CERTIFICATIONS ───────────────────── */}
      <section id="certifications" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <SectionReveal><h2 className="section-title mb-14">{t.certsTitle}</h2></SectionReveal>
          <SectionReveal delay={80}><CertCarousel /></SectionReveal>
        </div>
      </section>

      {/* ── CONTACT ──────────────────────────── */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <SectionReveal>
            <h2 className="section-title mb-4">{t.contactTitle}</h2>
            <p className="text-sm mb-14" style={{ color: "hsl(215 20% 62%)" }}>{t.contactSubtitle}</p>
          </SectionReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Social icon buttons — desktop bigger */}
            <SectionReveal delay={80}>
              <div className="flex gap-5 items-center">
                {/* LinkedIn */}
                <a href="https://www.linkedin.com/in/mohamadelyoussef/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
                  title="LinkedIn"
                  style={{
                    width: "clamp(64px, 8vw, 88px)", height: "clamp(64px, 8vw, 88px)",
                    borderRadius: "22px", display: "flex", alignItems: "center", justifyContent: "center",
                    background: "rgba(10,102,194,0.12)", border: "1px solid rgba(10,102,194,0.32)",
                    transition: "all 0.22s ease", cursor: "pointer", textDecoration: "none",
                  }}
                  onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.background = "rgba(10,102,194,0.25)"; el.style.borderColor = "rgba(10,102,194,0.65)"; el.style.transform = "translateY(-4px) scale(1.06)"; el.style.boxShadow = "0 12px 32px rgba(10,102,194,0.28)"; }}
                  onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.background = "rgba(10,102,194,0.12)"; el.style.borderColor = "rgba(10,102,194,0.32)"; el.style.transform = "translateY(0) scale(1)"; el.style.boxShadow = "none"; }}>
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="#0a66c2">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" />
                  </svg>
                </a>

                {/* GitHub */}
                <a href="https://github.com/MohamadElyoussef" target="_blank" rel="noopener noreferrer" aria-label="GitHub"
                  title="GitHub"
                  style={{
                    width: "clamp(64px, 8vw, 88px)", height: "clamp(64px, 8vw, 88px)",
                    borderRadius: "22px", display: "flex", alignItems: "center", justifyContent: "center",
                    background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.14)",
                    transition: "all 0.22s ease", cursor: "pointer", textDecoration: "none",
                  }}
                  onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.background = "rgba(255,255,255,0.14)"; el.style.borderColor = "rgba(255,255,255,0.35)"; el.style.transform = "translateY(-4px) scale(1.06)"; el.style.boxShadow = "0 12px 32px rgba(255,255,255,0.08)"; }}
                  onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.background = "rgba(255,255,255,0.06)"; el.style.borderColor = "rgba(255,255,255,0.14)"; el.style.transform = "translateY(0) scale(1)"; el.style.boxShadow = "none"; }}>
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                  </svg>
                </a>
                <a
                  href="https://medium.com/@m7mdelyoussef"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Medium"
                  aria-label="Medium"
                  className="medium-social-link"
                >
                  <img src={mediumLogo} alt="" className="medium-logo-mark" />
                </a>
              </div>
            </SectionReveal>

            {/* Contact form */}
            <SectionReveal delay={160}>
              {!hasEmail && import.meta.env.PROD ? (
                <a className="btn-primary" href="https://www.linkedin.com/in/mohamadelyoussef/"
                  target="_blank" rel="noopener noreferrer">
                  {lang === "ar" ? "تواصل معي عبر LinkedIn" : "Connect on LinkedIn"}
                </a>
              ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium mb-2" style={{ color: "hsl(215 20% 62%)" }}>{t.formName}</label>
                  <input id="contact-name" name="name" type="text" className="contact-input" placeholder={t.formPlaceholderName} required
                    value={formData.name} onChange={(e) => setFormData((f) => ({ ...f, name: e.target.value }))} />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium mb-2" style={{ color: "hsl(215 20% 62%)" }}>{t.formEmail}</label>
                  <input id="contact-email" name="email" type="email" className="contact-input" placeholder={t.formPlaceholderEmail} required
                    value={formData.email}
                    onChange={(e) => { setFormData((f) => ({ ...f, email: e.target.value })); setSendError(null); }}
                    style={{ borderColor: sendError === "email" ? "rgba(248,113,113,0.6)" : undefined }} />
                </div>
                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium mb-2" style={{ color: "hsl(215 20% 62%)" }}>{t.formMessage}</label>
                  <textarea id="contact-message" name="message" className="contact-input resize-none" rows={5} placeholder={t.formPlaceholderMessage} required
                    value={formData.message} onChange={(e) => setFormData((f) => ({ ...f, message: e.target.value }))} />
                </div>
                {sendError === "email" && (
                  <p role="alert" className="text-xs" style={{ color: "#f87171" }}>
                    ⚠ {t.invalidEmail}
                  </p>
                )}
                {sendError === "failed" && (
                  <p role="alert" className="text-xs" style={{ color: "#f87171" }}>
                    {t.sendFailed}
                  </p>
                )}
                <button type="submit" disabled={sending}
                  className="btn-primary w-full justify-center"
                  style={{ borderRadius: "12px", background: sent ? "linear-gradient(135deg,#4ade80,#22c55e)" : undefined, transition: "background 0.4s ease", opacity: sending ? 0.7 : 1 }}>
                  <span>{sending ? t.sendingBtn : sent ? t.sentBtn : t.sendBtn}</span>
                  {sent
                    ? <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12" /></svg>
                    : <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></svg>}
                </button>
              </form>
              )}
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────── */}
      <footer className="py-10 px-6 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
        <div className="max-w-5xl mx-auto flex items-center justify-center">
          <p className="text-sm font-mono" style={{ color: "hsl(215 20% 60%)" }}>{t.footer(new Date().getFullYear())}</p>
        </div>
      </footer>
    </>
  );
}
