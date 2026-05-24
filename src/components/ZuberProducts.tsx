import { useEffect, useRef, useState } from "react";
import { ArrowRight, Leaf, Droplets, Sparkles } from "lucide-react";
import morImg from "@/assets/can-mor.png";
import turuncuImg from "@/assets/can-turuncu.png";
import yesilImg from "@/assets/can-yesil.png";

function Product3DImage({
  src,
  alt,
  fromTop,
}: {
  src: string;
  alt: string;
  fromTop: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => setVisible(e.isIntersecting));
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const hidden = fromTop
    ? "translate3d(0,-80%,-320px) rotateX(55deg) rotateZ(-12deg) scale(0.85)"
    : "translate3d(0,80%,-320px) rotateX(-55deg) rotateZ(8deg) scale(0.85)";
  const shown = "translate3d(0,0,0) rotateX(0deg) rotateZ(-4deg) scale(1)";

  return (
    <div
      ref={ref}
      className="flex-1 flex justify-center items-end relative w-full"
      style={{ perspective: "1400px", perspectiveOrigin: "50% 50%" }}
    >
      <div
        className="absolute bottom-0 w-[80%] h-10 rounded-[50%]"
        style={{
          background: "rgba(0,0,0,0.35)",
          filter: "blur(28px)",
          opacity: visible ? 1 : 0,
          transition: "opacity 900ms ease-out",
        }}
      />
      <img
        src={src}
        alt={alt}
        draggable={false}
        className="relative w-[260px] sm:w-[360px] md:w-[420px]"
        style={{
          filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.45))",
          transform: visible ? shown : hidden,
          opacity: visible ? 1 : 0,
          transformStyle: "preserve-3d",
          transition:
            "transform 1100ms cubic-bezier(0.22, 1, 0.36, 1), opacity 700ms ease-out",
          willChange: "transform, opacity",
        }}
      />
    </div>
  );
}

const PRODUCTS = [
  {
    id: "seftali",
    name: "Seftali",
    tagline: "Olgun şeftalinin yumuşak tatlılığı",
    desc: "Güneşte olgunlaşmış şeftalilerin doğal aromasıyla buluşan ferah bir Ice Tea. Şekeri meyveden gelen, koruyucusuz ve tatlandırıcısız tarifiyle her yudumda saf bir tazelik.",
    img: turuncuImg,
    bg: "#E87A3E",
    panel: "#F0935A",
    accent: "#FFD7A8",
  },
  {
    id: "limon",
    name: "Limon",
    tagline: "Keskin limonun canlandıran ferahlığı",
    desc: "Akdeniz limonlarının canlı keskinliğiyle hazırlanan, sıcak günlerin en sade ve en serin cevabı. Renklendirici yok, katkı yok; yalnızca demlenmiş çay ve gerçek limon.",
    img: yesilImg,
    bg: "#6BA84F",
    panel: "#85C266",
    accent: "#D6F0BB",
  },
  {
    id: "tropik",
    name: "Tropik Meyve",
    tagline: "Egzotik meyvelerin renkli bir karışımı",
    desc: "Mango, ananas ve passion fruit notalarıyla harmanlanan tropik bir kaçış. Şekeri meyveden, içindekiler temiz; her yudumda uzak bir adaya ışınlanma hissi.",
    img: morImg,
    bg: "#7B5BA8",
    panel: "#9B7BC4",
    accent: "#E5D4F5",
  },
];

const FEATURES = [
  { icon: Leaf, label: "Şekeri meyveden" },
  { icon: Droplets, label: "Koruyucusuz" },
  { icon: Sparkles, label: "Renklendirici & tatlandırıcı yok" },
];

export default function ZuberProducts() {
  return (
    <div style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Feature strip */}
      <section
        className="w-full py-10 sm:py-16"
        style={{
          backgroundColor: "#0E0E10",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-10">
          {FEATURES.map(({ icon: Icon, label }, idx) => (
            <div
              key={label}
              className="flex items-center gap-4 sm:flex-1 sm:justify-center"
            >
              <div
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shrink-0"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.14)",
                }}
              >
                <Icon size={20} color="#fff" strokeWidth={1.7} />
              </div>
              <span
                className="uppercase text-[13px] sm:text-sm text-white"
                style={{
                  letterSpacing: "0.18em",
                  opacity: 0.9,
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                }}
              >
                {label}
              </span>
              {idx < FEATURES.length - 1 && (
                <div
                  className="hidden sm:block h-8 w-px ml-auto"
                  style={{ background: "rgba(255,255,255,0.1)" }}
                />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Product showcases */}
      {PRODUCTS.map((p, i) => {
        const reverse = i % 2 === 1;
        return (
          <section
            key={p.id}
            className="relative w-full overflow-hidden"
            style={{ backgroundColor: p.bg, minHeight: "100vh" }}
          >
            {/* Giant ghost name */}
            <div
              className="absolute inset-x-0 flex items-center justify-center pointer-events-none select-none"
              style={{ top: "8%", zIndex: 1 }}
            >
              <span
                style={{
                  fontFamily: "'Anton', sans-serif",
                  fontSize: "clamp(80px, 22vw, 320px)",
                  color: "#fff",
                  opacity: 0.12,
                  lineHeight: 1,
                  textTransform: "uppercase",
                  letterSpacing: "-0.03em",
                  whiteSpace: "nowrap",
                }}
              >
                {p.name}
              </span>
            </div>

            {/* Soft radial glow */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: `radial-gradient(circle at 50% 60%, ${p.panel}55 0%, transparent 55%)`,
                zIndex: 1,
              }}
            />

            <div
              className={`relative max-w-6xl mx-auto px-6 sm:px-10 py-20 sm:py-28 flex flex-col ${
                reverse ? "md:flex-row-reverse" : "md:flex-row"
              } items-center gap-10 md:gap-16`}
              style={{ zIndex: 2, minHeight: "100vh" }}
            >
              {/* Image */}
              <Product3DImage
                src={p.img}
                alt={`Züber Ice Tea ${p.name}`}
                fromTop={i % 2 === 0}
              />

              {/* Copy */}
              <div className="flex-1 text-white">
                <div
                  className="inline-block px-3 py-1 rounded-full text-[11px] uppercase mb-5"
                  style={{
                    border: "1px solid rgba(255,255,255,0.4)",
                    letterSpacing: "0.22em",
                    opacity: 0.9,
                  }}
                >
                  Züber Ice Tea
                </div>
                <h2
                  style={{
                    fontFamily: "'Anton', sans-serif",
                    fontSize: "clamp(56px, 9vw, 120px)",
                    lineHeight: 0.9,
                    letterSpacing: "-0.02em",
                    textTransform: "uppercase",
                    marginBottom: "1rem",
                  }}
                >
                  {p.name}
                </h2>
                <p
                  className="text-lg sm:text-xl mb-6"
                  style={{
                    opacity: 0.95,
                    fontFamily: "'Bricolage Grotesque', sans-serif",
                    fontWeight: 500,
                  }}
                >
                  {p.tagline}
                </p>
                <p
                  className="text-sm sm:text-base mb-8"
                  style={{
                    opacity: 0.9,
                    lineHeight: 1.75,
                    maxWidth: 520,
                    fontFamily: "'Bricolage Grotesque', sans-serif",
                    fontWeight: 400,
                  }}
                >
                  {p.desc}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {["250 ml", "12'li koli", "Doğal"].map((t) => (
                    <span
                      key={t}
                      className="text-xs uppercase px-3 py-1.5 rounded-full"
                      style={{
                        background: "rgba(255,255,255,0.14)",
                        border: "1px solid rgba(255,255,255,0.2)",
                        letterSpacing: "0.16em",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  href="#"
                  className="inline-flex items-center gap-3 group"
                  style={{
                    fontFamily: "'Anton', sans-serif",
                    fontSize: "clamp(20px, 2.5vw, 32px)",
                    textTransform: "uppercase",
                    letterSpacing: "-0.01em",
                    textDecoration: "none",
                    color: "#fff",
                    borderBottom: "2px solid rgba(255,255,255,0.6)",
                    paddingBottom: 4,
                  }}
                >
                  Keşfet
                  <ArrowRight className="w-5 h-5 sm:w-7 sm:h-7 transition-transform group-hover:translate-x-1" strokeWidth={2.25} />
                </a>
              </div>
            </div>
          </section>
        );
      })}

      {/* Closing CTA */}
      <section
        className="w-full py-24 sm:py-32 text-center"
        style={{ backgroundColor: "#0E0E10", color: "#fff" }}
      >
        <div className="max-w-3xl mx-auto px-6">
          <p
            className="text-xs uppercase mb-6"
            style={{ letterSpacing: "0.3em", opacity: 0.7 }}
          >
            İçindekilere bak, için rahat olsun
          </p>
          <h3
            style={{
              fontFamily: "'Anton', sans-serif",
              fontSize: "clamp(48px, 8vw, 110px)",
              lineHeight: 0.95,
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
              marginBottom: "1.5rem",
            }}
          >
            Saf lezzet, <br /> temiz içerik.
          </h3>
          <p className="text-base sm:text-lg mb-10" style={{ opacity: 0.8, lineHeight: 1.7 }}>
            Züber Ice Tea, her yudumda doğanın sadeliğini sofralarınıza taşır. Şeftali, Limon ve Tropik Meyve — üçü de katkısız, üçü de gerçek.
          </p>
          <a
            href="https://www.instagram.com/zuber_tr/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full hover:scale-105 transition-transform"
            style={{
              background: "#fff",
              color: "#0E0E10",
              fontFamily: "'Anton', sans-serif",
              fontSize: "1.25rem",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              textDecoration: "none",
            }}
          >
            Instagram'da Takip Et
            <ArrowRight size={22} strokeWidth={2.25} />
          </a>
        </div>
      </section>

    </div>
  );
}
