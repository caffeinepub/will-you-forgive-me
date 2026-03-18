import { Heart } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useRef, useState } from "react";
import { useActor } from "../hooks/useActor";

const BURST_HEARTS = Array.from({ length: 12 }, (_, i) => i);

export function DateInvitation() {
  const [answered, setAnswered] = useState(false);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const { actor } = useActor();

  const moveNoButton = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const maxX = Math.max(0, rect.width - 120);
    const maxY = Math.max(0, rect.height - 60);
    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;
    setNoPos({ x: newX, y: newY });
  }, []);

  const handleYes = useCallback(async () => {
    setAnswered(true);
    try {
      if (actor) {
        await actor.submitResponse(true);
      }
    } catch (e) {
      console.error("Could not record response", e);
    }
  }, [actor]);

  return (
    <section
      id="date"
      className="relative z-10 py-20 px-4"
      data-ocid="date.section"
    >
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* Blush band background */}
          <div
            className="rounded-3xl p-10 md:p-16 shadow-romantic"
            style={{ background: "oklch(0.90 0.04 18)" }}
          >
            {/* Rose decorations */}
            <div className="flex justify-center gap-2 mb-4 text-2xl">
              <span>🌹</span>
              <span>💕</span>
              <span>🌹</span>
            </div>

            <h2 className="heading-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 leading-tight">
              Will You Go On A Date
              <br />
              <span className="text-primary">With Me This Saturday?</span>
            </h2>

            <p className="text-foreground/70 mb-10 text-lg font-light">
              I promise it will be the most romantic evening you've ever had. ♥
            </p>

            <AnimatePresence mode="wait">
              {!answered ? (
                <motion.div
                  key="buttons"
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="relative"
                  ref={containerRef}
                  style={{ minHeight: "120px" }}
                >
                  {/* YES button */}
                  <div className="flex justify-center mb-4">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={handleYes}
                      data-ocid="date.primary_button"
                      className="px-10 py-4 rounded-full text-white font-semibold text-xl shadow-glow cursor-pointer transition-shadow hover:shadow-romantic focus:outline-none focus:ring-4 focus:ring-primary/40"
                      style={{
                        background:
                          "linear-gradient(135deg, oklch(0.68 0.14 5), oklch(0.55 0.16 10))",
                      }}
                    >
                      💗 Yes, of course! 💗
                    </motion.button>
                  </div>

                  {/* NO button - runs away */}
                  <motion.button
                    animate={{ x: noPos.x, y: noPos.y }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    onMouseEnter={moveNoButton}
                    onClick={moveNoButton}
                    data-ocid="date.secondary_button"
                    className="absolute px-8 py-3 rounded-full text-white font-semibold text-lg cursor-pointer focus:outline-none select-none"
                    style={{
                      background: "oklch(0.55 0.01 0)",
                      left: 0,
                      top: 0,
                    }}
                    aria-label="No (just kidding, you can't click this!)"
                  >
                    No 🙈
                  </motion.button>
                </motion.div>
              ) : (
                <motion.div
                  key="confirmed"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  className="py-6"
                  data-ocid="date.success_state"
                >
                  {/* Heart burst */}
                  <div className="relative flex justify-center mb-6">
                    <div className="relative">
                      {BURST_HEARTS.map((i) => (
                        <motion.span
                          key={i}
                          initial={{ opacity: 1, x: 0, y: 0, scale: 0 }}
                          animate={{
                            opacity: 0,
                            x:
                              Math.cos(
                                (i / BURST_HEARTS.length) * Math.PI * 2,
                              ) * 80,
                            y:
                              Math.sin(
                                (i / BURST_HEARTS.length) * Math.PI * 2,
                              ) * 80,
                            scale: 1.5,
                          }}
                          transition={{ duration: 1.2, delay: i * 0.05 }}
                          className="absolute text-2xl pointer-events-none"
                          style={{
                            left: "50%",
                            top: "50%",
                            transform: "translate(-50%,-50%)",
                          }}
                        >
                          ❤
                        </motion.span>
                      ))}
                      <Heart className="w-20 h-20 text-primary fill-primary animate-pulse-heart relative z-10" />
                    </div>
                  </div>

                  <motion.h3
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                    className="heading-serif text-2xl md:text-3xl font-bold text-foreground"
                  >
                    Yay! I knew you'd say yes! 🎉
                  </motion.h3>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                    className="text-primary text-xl mt-2 heading-serif italic"
                  >
                    See you Saturday ♥
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.1, duration: 0.6 }}
                    className="text-foreground/60 mt-3 text-base"
                  >
                    I'll make it the most magical evening you've ever had, my
                    love. 🌹
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
