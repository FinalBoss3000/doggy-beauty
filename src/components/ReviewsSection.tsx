import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const reviews = [
  {
    name: "רונית כהן",
    text: "חוויה מדהימה! הכלב שלי נראה מדהים. הצוות התייחס אליו כמו למלך.",
    stars: 5,
  },
  {
    name: "דוד לוי",
    text: "צוות מקצועי ואוהב. הכלבה שלנו תמיד שמחה לחזור!",
    stars: 5,
  },
  {
    name: "מיכל אברהם",
    text: "המקום הכי טוב בעיר. שירות ברמה גבוהה ותוצאות מדהימות.",
    stars: 5,
  },
  {
    name: "יוסי שמעון",
    text: "מומלץ בחום! הכלב שלי יצא נראה כמו כוכב קולנוע.",
    stars: 4,
  },
];

export default function ReviewsSection() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % reviews.length);
  const prev = () => setCurrent((c) => (c - 1 + reviews.length) % reviews.length);

  return (
    <section id="reviews" className="section-padding bg-secondary/30">
      <div className="container mx-auto max-w-4xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground"
        >
          לקוחות <span className="text-gradient-gold">מרוצים</span>
        </motion.h2>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="glass-card-strong rounded-2xl p-8 md:p-12 text-center"
            >
              <div className="flex justify-center gap-1 mb-4">
                {Array.from({ length: reviews[current].stars }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                ))}
              </div>
              <p className="text-lg md:text-xl leading-relaxed mb-6 text-foreground">
                "{reviews[current].text}"
              </p>
              <p className="font-semibold text-primary">
                — {reviews[current].name}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full glass-card flex items-center justify-center
                         transition-all duration-300 hover:scale-110 hover:shadow-lg"
            >
              <ChevronRight className="w-5 h-5 text-foreground" />
            </button>
            <div className="flex items-center gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    i === current ? "bg-primary scale-125" : "bg-muted-foreground/30"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full glass-card flex items-center justify-center
                         transition-all duration-300 hover:scale-110 hover:shadow-lg"
            >
              <ChevronLeft className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
