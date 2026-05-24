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
            style={{
              display: "inline-block",
              marginBottom: "0.75rem",
              background: "rgba(0,0,0,0.55)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "12px",
              padding: "10px 22px",
              boxShadow: "0 4px 24px rgba(0,0,0,0.4)",
            }}
          >
            <h3
              style={{
                fontFamily: "'Anton', sans-serif",
                fontSize: "clamp(32px, 5vw, 64px)",
                lineHeight: 1,
                letterSpacing: "-0.01em",
                textTransform: "uppercase",
                margin: 0,
                opacity: 0.85,
              }}
            >
              Hikayemiz
            </h3>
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
