import React from "react";
import ReactDOM from "react-dom/client";
import "./styles.css";
import ToonhubHero from "./components/ToonhubHero";
import ZuberProducts from "./components/ZuberProducts";
import ZuberStory from "./components/ZuberStory";

function App() {
  return (
    <>
      <ToonhubHero />
      <ZuberProducts />
      <ZuberStory />
      {/* Footer */}
      <footer
        className="w-full py-8 text-center"
        style={{
          backgroundColor: "#070708",
          color: "rgba(255,255,255,0.6)",
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <a
          href="https://www.instagram.com/zuber_tr/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm uppercase hover:text-white transition-colors"
          style={{
            letterSpacing: "0.2em",
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "1rem",
          }}
        >
          @zuber_tr · Instagram
        </a>
        <p className="text-xs mt-3" style={{ opacity: 0.5 }}>
          © {new Date().getFullYear()} Züber. Tüm hakları saklıdır.
        </p>
      </footer>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
