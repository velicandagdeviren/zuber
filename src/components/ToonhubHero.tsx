import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import morImg from "@/assets/can-mor.png";
import turuncuImg from "@/assets/can-turuncu.png";
import yesilImg from "@/assets/can-yesil.png";

const IMAGES = [
  { src: morImg, bg: "#7B5BA8", panel: "#9B7BC4" },
  { src: turuncuImg, bg: "#E87A3E", panel: "#F0935A" },
  { src: yesilImg, bg: "#6BA84F", panel: "#85C266" },
  { src: morImg, bg: "#5E3F8C", panel: "#7B5BA8" },
];

const EASE = "cubic-bezier(0.4,0,0.2,1)";
const DUR = 650;

const GRAIN_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.08'/></svg>`
)}`;

export default function ToonhubHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const isAnimating = useRef(false);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 640);
    onResize();
    window.addEventListener("resize", onResize);
    IMAGES.forEach((i) => {
      const img = new Image();
      img.src = i.src;
    });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const navigate = (dir: "next" | "prev") => {
    if (isAnimating.current) return;
    isAnimating.current = true;
    setActiveIndex((p) => (dir === "next" ? (p + 1) % 4 : (p + 3) % 4));
    setTimeout(() => {
      isAnimating.current = false;
    }, DUR);
  };

  useEffect(() => {
    const id = setInterval(() => navigate("next"), 2400);
    return () => clearInterval(id);
  }, []);

  const roleFor = (i: number): "center" | "left" | "right" | "back" => {
    if (i === activeIndex) return "center";
    if (i === (activeIndex + 3) % 4) return "left";
    if (i === (activeIndex + 1) % 4) return "right";
    return "back";
  };

  const getStyle = (role: "center" | "left" | "right" | "back"): React.CSSProperties => {
    const base: React.CSSProperties = {
      position: "absolute",
      aspectRatio: "0.6 / 1",
      transition: `transform ${DUR}ms ${EASE}, filter ${DUR}ms ${EASE}, opacity ${DUR}ms ${EASE}, left ${DUR}ms ${EASE}, bottom ${DUR}ms ${EASE}, height ${DUR}ms ${EASE}`,
      willChange: "transform, filter, opacity",
    };
    if (role === "center") {
      return {
        ...base,
        left: "50%",
        bottom: isMobile ? "20%" : "8%",
        height: isMobile ? "55%" : "78%",
        transform: `translateX(-50%) scale(1)`,
        filter: "blur(0px)",
        opacity: 1,
        zIndex: 20,
      };
    }
    if (role === "left") {
      return {
        ...base,
        left: isMobile ? "20%" : "30%",
        bottom: isMobile ? "32%" : "12%",
        height: isMobile ? "16%" : "28%",
        transform: "translateX(-50%) scale(1)",
        filter: "blur(2px)",
        opacity: 0.85,
        zIndex: 10,
      };
    }
    if (role === "right") {
      return {
        ...base,
        left: isMobile ? "80%" : "70%",
        bottom: isMobile ? "32%" : "12%",
        height: isMobile ? "16%" : "28%",
        transform: "translateX(-50%) scale(1)",
        filter: "blur(2px)",
        opacity: 0.85,
        zIndex: 10,
      };
    }
    return {
      ...base,
      left: "50%",
      bottom: isMobile ? "32%" : "12%",
      height: isMobile ? "13%" : "22%",
      transform: "translateX(-50%) scale(1)",
      filter: "blur(4px)",
      opacity: 1,
      zIndex: 5,
    };
  };

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{
        backgroundColor: IMAGES[activeIndex].bg,
        transition: `background-color ${DUR}ms ${EASE}`,
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <div className="relative w-full" style={{ height: "100vh", overflow: "hidden" }}>
        {/* Grain */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            zIndex: 50,
            backgroundImage: `url("${GRAIN_SVG}")`,
            backgroundSize: "200px 200px",
            backgroundRepeat: "repeat",
            opacity: 0.4,
          }}
        />

        {/* Ghost text */}
        <div
          className="absolute inset-x-0 flex items-center justify-center pointer-events-none select-none"
          style={{ zIndex: 2, top: "18%" }}
        >
          <span
            style={{
              fontFamily: "'Anton', sans-serif",
              fontSize: "clamp(90px, 28vw, 380px)",
              fontWeight: 900,
              color: "#fff",
              opacity: 1,
              lineHeight: 1,
              textTransform: "uppercase",
              letterSpacing: "0.04em",
              whiteSpace: "nowrap",
              transform: "scaleX(1.45)",
              transformOrigin: "center",
            }}
          >
            ZÜBER
          </span>
        </div>

        {/* Brand */}
        <div
          className="absolute top-6 left-4 sm:top-7 sm:left-8"
          style={{
            zIndex: 60,
            color: "#fff",
            fontFamily: "'Inter', sans-serif",
            fontWeight: 900,
            fontSize: 26,
            letterSpacing: "0.01em",
            lineHeight: 1,
            WebkitTextStroke: "1px #fff",
            textShadow: "0 1px 0 rgba(0,0,0,0.05)",
          }}
        >
          ZÜBER
        </div>

        {/* Carousel */}
        <div className="absolute inset-0" style={{ zIndex: 3 }}>
          {IMAGES.map((img, i) => {
            const role = roleFor(i);
            return (
              <div key={i} style={getStyle(role)}>
                <img
                  src={img.src}
                  alt=""
                  draggable={false}
                  style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "bottom center" }}
                />
              </div>
            );
          })}
        </div>

        {/* Bottom-left */}
        <div
          className="absolute bottom-6 left-4 sm:bottom-20 sm:left-24"
          style={{ zIndex: 60, maxWidth: 320 }}
        >
          <p
            className="mb-2 sm:mb-3 text-2xl sm:text-[34px] uppercase"
            style={{
              color: "#fff",
              opacity: 0.98,
              letterSpacing: "0.08em",
              fontFamily: "'Bebas Neue', sans-serif",
              lineHeight: 1,
            }}
          >
            İCE TEA
          </p>
          <p
            className="hidden sm:block text-xs sm:text-[13px] mb-4 sm:mb-5"
            style={{
              color: "#fff",
              opacity: 0.9,
              lineHeight: 1.65,
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontWeight: 400,
            }}
          >
            Yaz sıcaklarında serinleten Ice Tea lezzetine Züber dokunuşu! Çok sevdiğin Ice Tea; Şeftali, Limon ve Tropik Meyve lezzetleriyle, şekeri meyveden, koruyucusuz, renklendiricisiz ve tatlandırıcısız içeriğiyle şimdi sizlerle. Züber Ice Tea ile içindekilere bak, için rahat olsun.
          </p>
          <div className="flex gap-3">
            <NavBtn onClick={() => navigate("prev")} aria-label="Previous">
              <ArrowLeft size={26} strokeWidth={2.25} color="#fff" />
            </NavBtn>
            <NavBtn onClick={() => navigate("next")} aria-label="Next">
              <ArrowRight size={26} strokeWidth={2.25} color="#fff" />
            </NavBtn>
          </div>
        </div>

        {/* Bottom-right link */}
        <a
          href="#"
          className="absolute bottom-6 right-4 sm:bottom-20 sm:right-10 flex items-center group"
          style={{
            zIndex: 60,
            fontFamily: "'Anton', sans-serif",
            fontSize: "clamp(20px, 4vw, 56px)",
            fontWeight: 400,
            color: "#fff",
            opacity: 0.95,
            letterSpacing: "-0.02em",
            lineHeight: 1,
            textTransform: "uppercase",
            textDecoration: "none",
            transition: "opacity 200ms",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.95")}
        >
          KEŞFET
          <ArrowRight className="w-5 h-5 sm:w-8 sm:h-8 ml-2" strokeWidth={2.25} />
        </a>
      </div>
    </section>
  );
}

function NavBtn({
  children,
  onClick,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      onClick={onClick}
      {...rest}
      className="w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center"
      style={{
        background: "transparent",
        border: "2px solid #fff",
        transition: "transform 150ms, background-color 150ms",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(1.08)";
        e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.12)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.backgroundColor = "transparent";
      }}
    >
      {children}
    </button>
  );
}
