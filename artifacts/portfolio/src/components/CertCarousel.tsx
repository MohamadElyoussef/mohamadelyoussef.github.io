import { FaMicrosoft } from "react-icons/fa";
import { ExternalLink } from "lucide-react";
import { useState, useRef } from "react";
import isc2Logo from "@assets/image_1776186885035.png";
import googleLogo from "@assets/image_1776186911030.png";
import awsLogo from "@assets/image_1776186946154.png";
import ciscoLogo from "@assets/image_1776178352842.png";
import { useLang } from "@/context/LanguageContext";

interface Cert {
  title: string;
  titleAr: string;
  issuer?: string;
  issuerAr?: string;
  id?: string;
  accentColor: string;
  logo: string;
  logoBg?: string;
  logoFilter?: string;
  year?: string;
  status?: string;
  statusAr?: string;
}

const certs: Cert[] = [
  {
    title: "Cisco CCNA 200-301",
    titleAr: "Cisco CCNA 200-301",
    accentColor: "#84cc16",
    logoBg: "linear-gradient(135deg, #facc15 0%, #22c55e 100%)",
    logoFilter: "brightness(0) invert(1)",
    logo: ciscoLogo,
    status: "In progress",
    statusAr: "قيد الدراسة",
  },
  { title: "Google Cybersecurity Professional Certificate", titleAr: "شهادة Google الاحترافية في الأمن السيبراني", issuer: "Google / Coursera", issuerAr: "Google / Coursera", id: "0HVUQ3HGHMMB", accentColor: "#4285f4", logo: googleLogo, year: "Dec 2025" },
  { title: "ISC2 Certified in Cybersecurity (CC) Course", titleAr: "دورة ISC2 المعتمدة في الأمن السيبراني (CC)", issuer: "Coursera", issuerAr: "Coursera", accentColor: "#4a9f5c", logo: isc2Logo },
  { title: "AWS Academy Graduate — Cloud Foundations & Cloud Operations", titleAr: "خريج أكاديمية AWS — أساسيات السحابة وعملياتها", issuer: "AWS Academy", issuerAr: "أكاديمية AWS", accentColor: "#f90", logo: awsLogo, year: "2025" },
];

export default function CertCarousel() {
  const { lang } = useLang();
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [dir, setDir] = useState<"left" | "right">("right");
  const touchStartX = useRef<number | null>(null);

  const go = (d: "left" | "right") => {
    if (animating) return;
    setDir(d);
    setAnimating(true);
    setTimeout(() => {
      setCurrent((c) => d === "right" ? (c + 1) % certs.length : (c - 1 + certs.length) % certs.length);
      setAnimating(false);
    }, 280);
  };

  const onTouchStart = (e: React.TouchEvent) => { touchStartX.current = e.touches[0].clientX; };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) go(diff > 0 ? "right" : "left");
    touchStartX.current = null;
  };

  const cert = certs[current];
  const prev = certs[(current - 1 + certs.length) % certs.length];
  const next = certs[(current + 1) % certs.length];
  const certTitle = (c: Cert) => lang === "ar" ? c.titleAr : c.title;

  return (
    <div className="flex flex-col items-center gap-8">
      <article className="azure-credential">
        <FaMicrosoft size={38} aria-hidden="true" color="#66bdff" />
        <div>
          <p className="text-sm text-sky-300 font-medium">
            <bdi>AZ-900</bdi> / <time dateTime="2026-12-20">{lang === "ar" ? "٢٠ ديسمبر ٢٠٢٦" : "20 December 2026"}</time>
          </p>
          <h3 className="mt-2 text-xl font-semibold text-white">
            <bdi dir="ltr">Microsoft Certified: Azure Fundamentals</bdi>
          </h3>
        </div>
        <a href="https://learn.microsoft.com/en-us/users/mohamadahmadelyoussef/credentials/certification/azure-fundamentals?tab=credentials-tab"
          target="_blank" rel="noopener noreferrer">
          {lang === "ar" ? "عرض الشهادة على Microsoft Learn" : "View on Microsoft Learn"}
          <ExternalLink size={16} aria-hidden="true" />
        </a>
      </article>
      <div className="flex items-center justify-between w-full max-w-xl">
        <span className="text-sm font-mono" style={{ color: "#a3b2cc" }}>
          {String(current + 1).padStart(2, "0")} / {String(certs.length).padStart(2, "0")}
        </span>
        <div className="flex gap-2">
          {certs.map((_, i) => (
            <button key={i} disabled={animating} aria-label={certTitle(certs[i])} aria-current={i === current} onClick={() => { setDir(i > current ? "right" : "left"); setCurrent(i); }}
              style={{ width: i === current ? 22 : 8, height: 8, borderRadius: 4,
                background: i === current ? certs[current].accentColor : "rgba(255,255,255,0.18)", border: "none", cursor: "pointer",
                transition: "all 0.3s" }} />
          ))}
        </div>
      </div>

      <div className="flex gap-5 items-stretch justify-center w-full max-w-4xl"
        onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        {/* prev ghost */}
        <div className="hidden lg:flex w-48 flex-shrink-0 flex-col items-center justify-center opacity-25 scale-90 origin-right cursor-pointer rounded-2xl p-6 transition-all duration-300"
          style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
          onClick={() => go("left")}>
          <img src={prev.logo} alt={prev.issuer} style={{ width: 44, height: 44, objectFit: "contain", borderRadius: 8, marginBottom: 10 }} />
          <p className="text-white text-xs font-semibold text-center line-clamp-2">{certTitle(prev)}</p>
        </div>

        {/* main */}
        <div className={`min-w-0 flex-1 max-w-md rounded-2xl overflow-hidden transition-all duration-280 ${
          animating ? (dir === "right" ? "opacity-0 translate-x-8" : "opacity-0 -translate-x-8") : "opacity-100 translate-x-0"
        }`}
          style={{ background: "rgba(10,15,30,0.95)", border: `1px solid ${cert.accentColor}30`, boxShadow: `0 0 40px ${cert.accentColor}10` }}>
          <div style={{ height: 4, background: cert.accentColor, width: "100%" }} />
          <div className="p-5 sm:p-8" aria-live="polite">
            <div className="flex items-start gap-3 mb-6">
              <div className="flex-shrink-0 w-16 h-16 rounded-xl flex items-center justify-center"
                style={{ background: cert.logoBg ?? "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)" }}>
                <img src={cert.logo} alt={cert.issuer ?? cert.title} style={{ width: 44, height: 44, objectFit: "contain", borderRadius: 6, filter: cert.logoFilter }} />
              </div>
              <div>
                <p className="text-white font-bold text-base leading-snug mb-1">{certTitle(cert)}</p>
                {(cert.issuer || cert.status) && (
                  <p className="text-sm font-medium" style={{ color: cert.accentColor }}>
                    {lang === "ar" ? (cert.issuerAr ?? cert.statusAr) : (cert.issuer ?? cert.status)}
                  </p>
                )}
              </div>
            </div>
            <div className="flex flex-wrap gap-2 items-center justify-between">
              {cert.id && <span className="tag tag-blue text-xs font-mono">ID: {cert.id}</span>}
              {cert.year && <span className="text-xs font-mono px-3 py-1 rounded-full"
                style={{ background: "rgba(255,255,255,0.05)", color: "#a3b2cc" }}>{cert.year}</span>}
            </div>
          </div>
        </div>

        {/* next ghost */}
        <div className="hidden lg:flex w-48 flex-shrink-0 flex-col items-center justify-center opacity-25 scale-90 origin-left cursor-pointer rounded-2xl p-6 transition-all duration-300"
          style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
          onClick={() => go("right")}>
          <img src={next.logo} alt={next.issuer} style={{ width: 44, height: 44, objectFit: "contain", borderRadius: 8, marginBottom: 10 }} />
          <p className="text-white text-xs font-semibold text-center line-clamp-2">{certTitle(next)}</p>
        </div>
      </div>

      <div className="flex gap-4" dir="ltr">
        <button className="carousel-btn" aria-label={lang === "ar" ? "المؤهل السابق" : "Previous credential"} onClick={() => go("left")}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="15 18 9 12 15 6" /></svg>
        </button>
        <button className="carousel-btn" aria-label={lang === "ar" ? "المؤهل التالي" : "Next credential"} onClick={() => go("right")}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="9 18 15 12 9 6" /></svg>
        </button>
      </div>
    </div>
  );
}
