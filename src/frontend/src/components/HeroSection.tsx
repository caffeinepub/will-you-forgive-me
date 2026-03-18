import { Heart } from "lucide-react";
import { motion } from "motion/react";

export function HeroSection() {
  return (
    <section
      id="apology"
      className="relative z-10 py-20 px-4 text-center"
      data-ocid="hero.section"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="max-w-2xl mx-auto"
      >
        {/* Monogram */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="flex items-center justify-center mb-6"
        >
          <div className="w-16 h-16 rounded-full bg-primary/10 border-2 border-primary/30 flex items-center justify-center">
            <Heart className="w-8 h-8 text-primary fill-primary/60 animate-pulse-heart" />
          </div>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="heading-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 leading-tight"
        >
          To My Dearest Love,
          <br />
          <span className="shimmer-text">I Am Truly Sorry</span>
        </motion.h1>

        {/* Rose divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex items-center justify-center gap-3 my-6"
        >
          <div className="h-px w-20 bg-gradient-to-r from-transparent to-primary/50" />
          <span className="text-primary text-xl">🌹</span>
          <div className="h-px w-20 bg-gradient-to-l from-transparent to-primary/50" />
        </motion.div>

        {/* Apology text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="space-y-4 text-lg text-foreground/80 leading-relaxed font-light"
        >
          <p>
            My love, I know that I have hurt you, and I am deeply, sincerely
            sorry. Every moment I spend knowing you are upset with me feels like
            a weight on my heart that I cannot bear.
          </p>
          <p>
            You are the most beautiful, kind, and wonderful person in my world.
            The thought of causing you pain is something I never intended, and I
            take full responsibility for my actions. You deserve so much better,
            and I promise with every beat of my heart to do better.
          </p>
          <p>
            I love you more than words can ever express — more than every star
            in the sky, more than every grain of sand on every shore. Please
            forgive me, my darling. You are my everything. ❤
          </p>
        </motion.div>

        {/* Romantic quote */}
        <motion.blockquote
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-8 mx-auto max-w-lg heading-serif italic text-primary/80 text-lg border-l-4 border-primary/30 pl-4 text-left"
        >
          "The best love is the kind that awakens the soul and makes us reach
          for more."
          <footer className="text-sm text-foreground/50 mt-1 not-italic">
            — Nicholas Sparks
          </footer>
        </motion.blockquote>
      </motion.div>
    </section>
  );
}
