import { createContext, useContext, useState, useEffect, ReactNode, ReactElement } from "react";

export type Lang = "en" | "ar";

const en = {
  nav: { about: "About", skills: "Skills", projects: "Projects", experience: "Experience", education: "Education", activities: "Activities", certs: "Certifications", contact: "Contact" },
  badge: "IT Graduate · Available Immediately",
  typewriter: [
    "Networking & Security",
    "AI Applications",
    "Network Automation",
  ],
  heroPara: "IT Networking & Security graduate from Ajman University. Built an AI-based network intrusion detection system during my internship at e&. Open to full-time roles across the UAE.",
  downloadCV: "Download CV",
  getInTouch: "Get In Touch",
  aboutTitle: "About Me",
  aboutP1: (bold: (t: string) => ReactElement) => <>I'm an {bold("IT Networking & Security graduate")} of Ajman University. I completed all degree requirements in August 2026 and have already submitted my Graduate Clearance Request to the university; I expect the final graduation document in the coming days. I'm available immediately.</>,
  aboutP2: "During a 12-week internship at e& in the Network Automation & Orchestration department, I built NetGuard, an AI-based network intrusion detection system, and presented it to the department Director. I'm now working as a field researcher for the Government of Sharjah.",
  aboutP3: "I work across networking, security and AI, and I'm currently preparing for the Cisco CCNA.",
  stats: { projects: "Projects", showcase: "Place — Senior Design Showcase", internship: "Internship at e&", events: "Events Attended" },
  skillsTitle: "Skills & Tools",
  skillsHint: "Tap or hover any icon to see its name",
  skillsCat1: "Networking",
  skillsCat2: "Cybersecurity",
  skillsCat3: "Programming & AI",
  skillsCat4: "Platforms & Tools",
  projectsTitle: "Projects",
  experienceTitle: "Experience",
  educationTitle: "Education",
  activitiesTitle: "Activities & Publications",
  eduAU: { title: "Ajman University", deg: "BSc Information Technology, Networking & Security", desc: "Degree requirements completed August 2026. Graduate Clearance Request submitted to Ajman University; final graduation document expected in the coming days. Coursework: Networking, Cybersecurity, Ethical Hacking, Cloud Computing, Database Systems." },
  certsTitle: "Certifications & Courses",
  contactTitle: "Get In Touch",
  contactSubtitle: "Open to full-time roles in networking, security and AI across the UAE — reach out via the form or the links below. I reply within 24 hours.",
  formName: "Name", formEmail: "Email", formMessage: "Message",
  formPlaceholderName: "Your name", formPlaceholderEmail: "your@email.com", formPlaceholderMessage: "Write your message...",
  sendBtn: "Send Message", sentBtn: "Message Sent!",
  sendingBtn: "Sending...",
  invalidEmail: "Please enter a valid email address (e.g. name@example.com).",
  sendFailed: "Failed to send — please try again or reach out on LinkedIn.",
  otherProjects: "Other projects",
  publishedArticles: "Published Articles (2026)",
  footer: (year: number) => `© ${year} Mohamad Elyoussef`,
};

const ar = {
  nav: { about: "من أنا", skills: "المهارات", projects: "المشاريع", experience: "الخبرات", education: "التعليم", activities: "الأنشطة", certs: "الشهادات", contact: "تواصل" },
  badge: "خريج تقنية معلومات · متاح للعمل فوراً",
  typewriter: [
    "الشبكات والأمن",
    "تطبيقات الذكاء الاصطناعي",
    "أتمتة الشبكات",
  ],
  heroPara: "خريج شبكات وأمن تقنية المعلومات من جامعة عجمان. طوّرت نظاماً لاكتشاف اختراقات الشبكات بالذكاء الاصطناعي خلال تدريبي في e&. أبحث عن فرص عمل بدوام كامل في مختلف أنحاء الإمارات.",
  downloadCV: "تحميل السيرة الذاتية",
  getInTouch: "تواصل معي",
  aboutTitle: "من أنا",
  aboutP1: (bold: (t: string) => ReactElement) => <>أنا {bold("خريج شبكات وأمن تقنية المعلومات")} من جامعة عجمان. أتممت جميع متطلبات الدرجة في أغسطس 2026 وقدّمت بالفعل طلب إخلاء طرف الخريجين إلى الجامعة؛ وأتوقع استلام وثيقة التخرج النهائية خلال الأيام المقبلة. أنا متاح للعمل فوراً.</>,
  aboutP2: "خلال تدريب لمدة 12 أسبوعاً في e& بقسم أتمتة الشبكات والتنسيق، طوّرت NetGuard، وهو نظام لاكتشاف اختراقات الشبكات بالذكاء الاصطناعي، وقدّمته إلى مدير القسم. أعمل حالياً باحثاً ميدانياً لدى حكومة الشارقة.",
  aboutP3: "أعمل في مجالات الشبكات والأمن والذكاء الاصطناعي، وأستعد حالياً للحصول على شهادة Cisco CCNA.",
  stats: { projects: "مشاريع", showcase: "المركز — معرض مشاريع التخرج", internship: "تدريب في e&", events: "فعاليات حضرتها" },
  skillsTitle: "المهارات والأدوات",
  skillsHint: "انقر أو مرر المؤشر على أي أيقونة لرؤية اسمها",
  skillsCat1: "الشبكات",
  skillsCat2: "الأمن السيبراني",
  skillsCat3: "البرمجة والذكاء الاصطناعي",
  skillsCat4: "المنصات والأدوات",
  projectsTitle: "المشاريع",
  experienceTitle: "الخبرات",
  educationTitle: "التعليم",
  activitiesTitle: "الأنشطة والمنشورات",
  eduAU: { title: "جامعة عجمان", deg: "بكالوريوس تقنية المعلومات، تخصص الشبكات والأمن", desc: "اكتملت متطلبات الدرجة في أغسطس 2026. قُدّم طلب إخلاء طرف الخريجين إلى جامعة عجمان، ومن المتوقع استلام وثيقة التخرج النهائية خلال الأيام المقبلة. المقررات: الشبكات، الأمن السيبراني، الاختراق الأخلاقي، الحوسبة السحابية، أنظمة قواعد البيانات." },
  certsTitle: "الشهادات والدورات",
  contactTitle: "تواصل معي",
  contactSubtitle: "متاح لفرص العمل بدوام كامل في الشبكات والأمن والذكاء الاصطناعي في مختلف أنحاء الإمارات — تواصل معي عبر النموذج أو الروابط أدناه. أرد خلال 24 ساعة.",
  formName: "الاسم", formEmail: "البريد الإلكتروني", formMessage: "الرسالة",
  formPlaceholderName: "اسمك", formPlaceholderEmail: "بريدك@example.com", formPlaceholderMessage: "اكتب رسالتك...",
  sendBtn: "إرسال الرسالة", sentBtn: "تم إرسال الرسالة!",
  sendingBtn: "جارٍ الإرسال...",
  invalidEmail: "يرجى إدخال عنوان بريد إلكتروني صحيح (مثال: name@example.com).",
  sendFailed: "تعذّر الإرسال — يرجى المحاولة مجدداً أو التواصل معي عبر LinkedIn.",
  otherProjects: "مشاريع أخرى",
  publishedArticles: "مقالات منشورة (2026)",
  footer: (year: number) => `© ${year} محمد اليوسف`,
};

export type Translations = typeof en;

const translations: Record<Lang, Translations> = { en, ar };

interface CtxType { lang: Lang; setLang: (l: Lang) => void; t: Translations; }
const Ctx = createContext<CtxType>({ lang: "en", setLang: () => {}, t: en });

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <Ctx.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </Ctx.Provider>
  );
}

export const useLang = () => useContext(Ctx);
