import { Camera, Heart } from "lucide-react";
import { motion } from "motion/react";

export function CouplePhoto() {
  return (
    <section
      id="photo"
      className="relative z-10 py-16 px-4"
      data-ocid="photo.section"
    >
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="heading-serif text-3xl md:text-4xl font-bold text-foreground mb-2">
            Us ♥
          </h2>
          <p className="text-foreground/60 mb-8">
            A reminder of what we have together
          </p>

          {/* Photo card */}
          <div className="relative mx-auto max-w-lg">
            <div
              className="rounded-2xl overflow-hidden shadow-romantic border-4 border-primary/20"
              style={{ background: "oklch(0.94 0.02 18)" }}
            >
              <img
                src="/assets/uploads/IMG_3414-1.jpeg"
                alt="Us together"
                className="w-full h-auto object-cover"
              />
            </div>

            {/* Decorative overlay card */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
              className="absolute -top-4 -right-4 bg-white rounded-full w-12 h-12 flex items-center justify-center shadow-romantic"
            >
              <Heart className="w-6 h-6 text-primary fill-primary" />
            </motion.div>

            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{
                duration: 2.5,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                delay: 0.5,
              }}
              className="absolute -bottom-4 -left-4 bg-white rounded-full w-10 h-10 flex items-center justify-center shadow-romantic"
            >
              <span className="text-lg">💕</span>
            </motion.div>

            {/* Caption */}
            <div className="mt-6 flex items-center justify-center gap-2 text-foreground/60">
              <Camera className="w-4 h-4" />
              <span className="text-sm italic">You &amp; Me, Always</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
