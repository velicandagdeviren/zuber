import hikayeImg from "@/assets/hikayemiz.jpg";

export default function ZuberStory() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{
        backgroundColor: "#0E0E10",
        fontFamily: "'Inter', sans-serif",
        borderTop: "1px solid rgba(255,255,255,0.06)",
      }}
    >

      {/* Giant ghost background text */}
      <div
        className="absolute inset-x-0 flex items-center justify-center pointer-events-none select-none"
        style={{ top: "10%", zIndex: 1 }}
      >
        <span
          style={{
            fontFamily: "'Anton', sans-serif",
            fontSize: "clamp(80px, 22vw, 320px)",
            color: "#fff",
            opacity: 0.04,
            lineHeight: 1,
            textTransform: "uppercase",
            letterSpacing: "-0.02em",
            whiteSpace: "nowrap",
          }}
        >
          HİKAYEMİZ
        </span>
      </div>

      <div
        className="relative max-w-6xl mx-auto px-6 sm:px-10 py-24 sm:py-32 grid md:grid-cols-2 gap-12 md:gap-16 items-center"
        style={{ zIndex: 2 }}
      >
        {/* Image */}
        <div className="relative">
          <div
            className="absolute -inset-3 rounded-2xl"
            style={{
              background:
                "linear-gradient(135deg, rgba(232,122,62,0.35), rgba(123,91,168,0.35))",
              filter: "blur(40px)",
              opacity: 0.6,
            }}
          />
          <img
            src={hikayeImg}
            alt="Züber Ice Tea ailesi - Şeftali, Limon ve Tropik Meyve"
            className="relative w-full h-auto rounded-2xl"
            style={{
              boxShadow: "0 40px 80px -20px rgba(0,0,0,0.6)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          />
        </div>

        {/* Copy */}
        <div className="text-white">
          <div
            className="inline-block px-3 py-1 rounded-full text-[11px] uppercase mb-5"
            style={{
              border: "1px solid rgba(255,255,255,0.25)",
              letterSpacing: "0.22em",
              opacity: 0.85,
            }}
          >
            HİKAYEMİZ
          </div>
          <h2
            style={{
              fontFamily: "'Anton', sans-serif",
              fontSize: "clamp(48px, 7vw, 96px)",
              lineHeight: 0.9,
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
              marginBottom: "1.5rem",
            }}
          >
            Doğal lezzetin <br /> peşinde.
          </h2>

          <div
            className="space-y-5"
            style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontWeight: 400,
              fontSize: "0.98rem",
              lineHeight: 1.8,
              opacity: 0.88,
            }}
          >
            <p>
              Dünya, her an yeni bir hikayeye ev sahipliği yapmaya hazır bir
              sahne gibi. Bu sahnede iyiyi üretmek bizim elimizde. Dünyaya
              yayılan yolculuğumuz, doğal lezzetlerin peşinden gitme
              arzusundan doğdu.
            </p>
            <p>
              Heyecan verici zamanlarda yaşıyoruz. Fakat hayatlarımız, her gün
              karşımıza çıkan yeni fırsatlarla birlikte, yapay gerçekliklerin
              büyülü dünyasına, filtreli görselliklere ve sanal ilişkilere
              doğru sürükleniyor. Gerçekten sevdiğimiz bütün lezzetler,
              ilişkiler ve tecrübelerin hemen hepsinin <em>"-mış gibi"</em>leri
              muazzam bir hızla tüketimimize sunuluyor.
            </p>
            <p>
              Biz ise bunun aksine, kendi özgün ve yenilikçi bakış açımızla,
              doğal lezzetlerin izini sürme cesaretini gösterdik. Temiz,
              katkısız ve koruyucusuz içeriklerle dolu doğal lezzetleri,
              sevdiğimiz formlara dönüştürdük.
            </p>
            <p
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontWeight: 600,
                opacity: 1,
              }}
            >
              "Züber," sadece bir marka değil; doğanın bize sunduğu lezzetleri
              keşfetme serüvenidir. Siz de bu maceraya katılın — unutulmaz bir
              yolculuk sizi bekliyor.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
