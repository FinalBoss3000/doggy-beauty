import { motion } from "framer-motion";

const pairs = [
  { id: 1, label: "לוקה" },
  { id: 2, label: "מקס" },
  { id: 3, label: "בלה" },
];

export default function BeforeAfterSection() {
  return (
    <section id="before-after" className="section-padding bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-14 text-foreground"
        >
          לפני <span className="text-gradient-gold">ואחרי</span>
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {pairs.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="glass-card rounded-2xl overflow-hidden group"
            >
              <div className="grid grid-cols-2 h-48 md:h-56">
                {/* Before */}
                <div className="relative bg-muted flex items-center justify-center">
                  <div className="text-center p-4">
                    <div className="w-16 h-16 rounded-full bg-muted-foreground/10 mx-auto mb-2 flex items-center justify-center">
                      <span className="text-2xl">🐕</span>
                    </div>
                    <span className="text-xs text-muted-foreground font-medium">לפני</span>
                  </div>
                </div>
                {/* After */}
                <div className="relative bg-gradient-to-bl from-blush-light to-secondary flex items-center justify-center">
                  <div className="text-center p-4">
                    <div className="w-16 h-16 rounded-full bg-primary/10 mx-auto mb-2 flex items-center justify-center">
                      <span className="text-2xl">✨🐩</span>
                    </div>
                    <span className="text-xs text-primary font-medium">אחרי</span>
                  </div>
                </div>
              </div>
              <div className="p-4 text-center">
                <p className="font-semibold text-foreground">{p.label}</p>
                <p className="text-sm text-muted-foreground">שינוי מדהים</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
