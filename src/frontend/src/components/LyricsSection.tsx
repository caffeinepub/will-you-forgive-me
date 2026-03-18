import { Music } from "lucide-react";
import { motion } from "motion/react";

const LYRICS = [
  {
    id: "v1",
    type: "verse",
    lines: [
      {
        id: "v1-l1",
        text: "When your legs don't work like they used to before",
      },
      { id: "v1-l2", text: "And I can't sweep you off of your feet" },
      {
        id: "v1-l3",
        text: "Will your mouth still remember the taste of my love?",
      },
      { id: "v1-l4", text: "Will your eyes still smile from your cheeks?" },
    ],
  },
  {
    id: "v2",
    type: "verse",
    lines: [
      { id: "v2-l1", text: "And, darling, I will be loving you 'til we're 70" },
      {
        id: "v2-l2",
        text: "And, baby, my heart could still fall as hard at 23",
      },
      {
        id: "v2-l3",
        text: "And I'm thinking 'bout how people fall in love in mysterious ways",
      },
      { id: "v2-l4", text: "Maybe just the touch of a hand" },
    ],
  },
  {
    id: "v3",
    type: "verse",
    lines: [
      {
        id: "v3-l1",
        text: "Well, me, I fall in love with you every single day",
      },
      { id: "v3-l2", text: "And I just wanna tell you I am" },
    ],
  },
  {
    id: "c1",
    type: "chorus",
    lines: [
      { id: "c1-l1", text: "So honey now" },
      { id: "c1-l2", text: "Take me into your loving arms" },
      { id: "c1-l3", text: "Kiss me under the light of a thousand stars" },
      { id: "c1-l4", text: "Place your head on my beating heart" },
      { id: "c1-l5", text: "I'm thinking out loud" },
      { id: "c1-l6", text: "That maybe we found love right where we are" },
    ],
  },
  {
    id: "v4",
    type: "verse",
    lines: [
      { id: "v4-l1", text: "When my hair's all but gone and my memory fades" },
      { id: "v4-l2", text: "And the crowds don't remember my name" },
      {
        id: "v4-l3",
        text: "When my hands don't play the strings the same way",
      },
      { id: "v4-l4", text: "I know you will still love me the same" },
    ],
  },
  {
    id: "v5",
    type: "verse",
    lines: [
      {
        id: "v5-l1",
        text: "'Cause honey your soul could never grow old, it's evergreen",
      },
      {
        id: "v5-l2",
        text: "And, baby, your smile's forever in my mind and memory",
      },
      {
        id: "v5-l3",
        text: "I'm thinking 'bout how people fall in love in mysterious ways",
      },
      { id: "v5-l4", text: "Maybe it's all part of a plan" },
    ],
  },
  {
    id: "v6",
    type: "verse",
    lines: [
      { id: "v6-l1", text: "Well, I'll just keep on making the same mistakes" },
      { id: "v6-l2", text: "Hoping that you'll understand" },
    ],
  },
  {
    id: "c2",
    type: "chorus",
    lines: [
      { id: "c2-l1", text: "That baby now" },
      { id: "c2-l2", text: "Take me into your loving arms" },
      { id: "c2-l3", text: "Kiss me under the light of a thousand stars" },
      { id: "c2-l4", text: "Place your head on my beating heart" },
      { id: "c2-l5", text: "I'm thinking out loud" },
      { id: "c2-l6", text: "That maybe we found love right where we are" },
    ],
  },
  {
    id: "b1",
    type: "bridge",
    lines: [
      { id: "b1-l1", text: "(La, la, la, la, la, la, la, la)" },
      { id: "b1-l2", text: "Take me into your loving arms" },
      { id: "b1-l3", text: "Kiss me under the light of a thousand stars" },
      { id: "b1-l4", text: "Oh, darling, place your head on my beating heart" },
      { id: "b1-l5", text: "I'm thinking out loud" },
      { id: "b1-l6", text: "That maybe we found love right where we are" },
      { id: "b1-l7", text: "Oh, baby, we found love right where we are" },
      { id: "b1-l8", text: "And we found love right where we are" },
    ],
  },
];

export function LyricsSection() {
  return (
    <section
      id="lyrics"
      className="relative z-10 py-20 px-4"
      data-ocid="lyrics.section"
    >
      <div className="max-w-xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <div className="flex items-center justify-center gap-2 mb-3">
            <Music className="w-5 h-5 text-primary" />
            <span className="text-sm text-foreground/60 tracking-widest uppercase font-light">
              Our Song
            </span>
            <Music className="w-5 h-5 text-primary" />
          </div>
          <h2 className="heading-serif text-3xl md:text-4xl font-bold text-foreground mb-1">
            Thinking Out Loud
          </h2>
          <p className="heading-serif italic text-foreground/60 text-lg">
            — Ed Sheeran
          </p>

          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary/40" />
            <span className="text-primary text-sm">♥</span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary/40" />
          </div>
        </motion.div>

        {/* Lyrics */}
        <div
          className="rounded-2xl p-8 md:p-12 shadow-romantic"
          style={{ background: "oklch(0.97 0.012 85 / 0.8)" }}
        >
          {LYRICS.map((stanza) => (
            <motion.div
              key={stanza.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className={`mb-8 last:mb-0 ${
                stanza.type === "chorus"
                  ? "pl-4 border-l-4 border-primary/40"
                  : stanza.type === "bridge"
                    ? "pl-4 border-l-4 border-golden/40"
                    : ""
              }`}
            >
              {stanza.type === "chorus" && (
                <span className="text-xs uppercase tracking-widest text-primary/60 font-sans font-medium block mb-2">
                  Chorus
                </span>
              )}
              {stanza.lines.map((line) => (
                <p
                  key={line.id}
                  className="lyrics-text text-foreground/80 text-base md:text-lg"
                >
                  {line.text}
                </p>
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
