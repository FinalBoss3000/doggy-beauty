import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";

export default function BookingSection() {
  const [form, setForm] = useState({ name: "", email: "", service: "", date: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("הפגישה נקבעה בהצלחה! ניצור איתך קשר בקרוב.", {
      duration: 4000,
    });
    setForm({ name: "", email: "", service: "", date: "" });
  };

  return (
    <section id="booking" className="section-padding">
      <div className="container mx-auto max-w-2xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-4 text-foreground"
        >
          קביעת <span className="text-gradient-gold">פגישה</span>
        </motion.h2>
        <p className="text-center text-muted-foreground mb-10">
          מלא את הפרטים ונחזור אליך בהקדם
        </p>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="glass-card-strong rounded-2xl p-8 md:p-10 space-y-5"
        >
          <div>
            <label className="block text-sm font-medium mb-1.5 text-foreground">שם מלא</label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-background border border-border
                         focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all text-foreground"
              placeholder="הכנס שם מלא"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5 text-foreground">אימייל</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-background border border-border
                         focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all text-foreground"
              placeholder="your@email.com"
              dir="ltr"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5 text-foreground">שירות</label>
            <select
              required
              value={form.service}
              onChange={(e) => setForm({ ...form, service: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-background border border-border
                         focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all text-foreground"
            >
              <option value="">בחר שירות</option>
              <option value="haircut">תספורת כלבים</option>
              <option value="wash">רחצה וטיפול פרווה</option>
              <option value="spa">ספא ומסאז'</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5 text-foreground">תאריך מועדף</label>
            <input
              type="date"
              required
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-background border border-border
                         focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all text-foreground"
            />
          </div>
          <button type="submit" className="btn-luxury w-full text-lg mt-4">
            קבע פגישה 🐾
          </button>
        </motion.form>

        {/* Decorative paw prints */}
        <div className="flex justify-center gap-6 mt-8 opacity-20">
          <span className="text-3xl">🐾</span>
          <span className="text-2xl mt-2">🦴</span>
          <span className="text-3xl">🐾</span>
        </div>
      </div>
    </section>
  );
}
