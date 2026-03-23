import { Instagram, Facebook, Phone, MapPin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-secondary py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🐩</span>
              <span className="text-xl font-bold">דוגי ביוטי</span>
            </div>
            <p className="text-secondary/70 text-sm leading-relaxed">
              סלון טיפוח יוקרתי לכלבים. אנחנו מתייחסים לחיית המחמד שלך כמו למלכות.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-gold">צור קשר</h4>
            <div className="space-y-2 text-sm text-secondary/70">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span dir="ltr">054-123-4567</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>info@doggybeauty.co.il</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>רחוב הרצל 42, תל אביב</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-gold">עקבו אחרינו</h4>
            <div className="flex gap-3">
              {[Instagram, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center
                             transition-all duration-300 hover:bg-primary/30 hover:scale-110
                             hover:shadow-[0_0_15px_hsl(345,40%,75%,0.3)]"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-secondary/10 mt-8 pt-6 text-center text-sm text-secondary/50">
          דוגי ביוטי © 2024. כל הזכויות שמורות.
        </div>
      </div>
    </footer>
  );
}
