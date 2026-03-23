import { motion } from "framer-motion";
import { Scissors, Bath, Sparkles } from "lucide-react";

const services = [
  {
    icon: Scissors,
    title: "תספורת כלבים",
    desc: "תספורות מקצועיות בסגנונות מגוונים, מותאמות לגזע ולאופי של חיית המחמד שלך. צוות מעצבים מנוסה עם ציוד מתקדם.",
  },
  {
    icon: Bath,
    title: "רחצה וטיפול פרווה",
    desc: "שמפו ומרכך פרימיום, ייבוש מקצועי, וטיפול עמוק בפרווה. הכלב שלך ייצא רך, נקי ומבריק.",
  },
  {
    icon: Sparkles,
    title: "ספא ומסאז'",
    desc: "חוויית פינוק מלאה הכוללת מסאז' מרגיע, ארומתרפיה וטיפולי עור. כי גם הכלב שלך מגיע לו יום ספא.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function ServicesSection() {
  return (
    <section id="services" className="section-padding">
      <div className="container mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-14 text-foreground"
        >
          השירותים <span className="text-gradient-gold">שלנו</span>
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6"
        >
          {services.map((s) => (
            <motion.div
              key={s.title}
              variants={cardVariants}
              className="glass-card-strong rounded-2xl p-8 text-center group
                         transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6
                              group-hover:bg-primary/20 transition-colors duration-300">
                <s.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">{s.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">{s.desc}</p>
              <button className="btn-outline-luxury text-sm">למד עוד</button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
