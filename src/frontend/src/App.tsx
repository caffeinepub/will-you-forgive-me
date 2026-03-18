import { Heart } from "lucide-react";
import { CouplePhoto } from "./components/CouplePhoto";
import { DateInvitation } from "./components/DateInvitation";
import { FloatingHearts } from "./components/FloatingHearts";
import { HeroSection } from "./components/HeroSection";
import { LyricsSection } from "./components/LyricsSection";

function App() {
  const currentYear = new Date().getFullYear();
  const hostname = encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "",
  );

  return (
    <div
      className="min-h-screen relative"
      style={{ background: "oklch(0.96 0.018 85)" }}
    >
      {/* Floating animated hearts background */}
      <FloatingHearts />

      {/* Nav */}
      <header
        className="relative z-20 py-4 px-6 flex items-center justify-between"
        style={{
          background: "oklch(0.97 0.012 85 / 0.85)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid oklch(0.85 0.025 18)",
        }}
        data-ocid="nav.section"
      >
        <div className="flex items-center gap-2">
          <Heart className="w-5 h-5 text-primary fill-primary" />
          <span className="heading-serif text-lg font-semibold text-foreground">
            For My Love ♥
          </span>
        </div>
        <nav className="hidden sm:flex items-center gap-6 text-sm text-foreground/70">
          <a
            href="#apology"
            className="hover:text-primary transition-colors"
            data-ocid="nav.link"
          >
            Apology
          </a>
          <a
            href="#photo"
            className="hover:text-primary transition-colors"
            data-ocid="nav.link"
          >
            Us
          </a>
          <a
            href="#lyrics"
            className="hover:text-primary transition-colors"
            data-ocid="nav.link"
          >
            Our Song
          </a>
          <a
            href="#date"
            className="hover:text-primary transition-colors"
            data-ocid="nav.link"
          >
            Saturday?
          </a>
        </nav>
      </header>

      {/* Main content */}
      <main className="relative z-10">
        <HeroSection />

        {/* Decorative divider */}
        <div className="max-w-2xl mx-auto px-4 flex items-center gap-4 my-4">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
          <span className="text-primary/60 text-lg">🌸</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        </div>

        <CouplePhoto />

        {/* Decorative divider */}
        <div className="max-w-2xl mx-auto px-4 flex items-center gap-4 my-4">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
          <span className="text-primary/60 text-lg">🌸</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        </div>

        <LyricsSection />

        {/* Decorative divider */}
        <div className="max-w-2xl mx-auto px-4 flex items-center gap-4 my-4">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
          <span className="text-primary/60 text-lg">🌹</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        </div>

        <DateInvitation />
      </main>

      {/* Footer */}
      <footer
        className="relative z-10 text-center py-10 px-4 mt-8"
        style={{ borderTop: "1px solid oklch(0.85 0.025 18)" }}
      >
        <div className="flex items-center justify-center gap-2 text-primary text-2xl mb-3">
          <span>♥</span>
          <span>💕</span>
          <span>♥</span>
        </div>
        <p className="heading-serif italic text-foreground/60 text-base mb-1">
          "You are my sunshine, my only sunshine."
        </p>
        <p className="text-foreground/40 text-sm mt-4">
          © {currentYear}.{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors"
          >
            Built with ❤ using caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
