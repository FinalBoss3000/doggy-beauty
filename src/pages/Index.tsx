import { Suspense, lazy, useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import ServicesSection from "@/components/ServicesSection";
import BeforeAfterSection from "@/components/BeforeAfterSection";
import ReviewsSection from "@/components/ReviewsSection";
import BookingSection from "@/components/BookingSection";
import Footer from "@/components/Footer";

const DogScene3D = lazy(() => import("@/components/DogScene3D"));

const Index = () => {
  const [scrollY, setScrollY] = useState(0);
  const [mouseX, setMouseX] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    setMouseX((e.clientX / window.innerWidth - 0.5) * 2);
  }, []);

  return (
    <div onMouseMove={onMouseMove} className="min-h-screen bg-background overflow-x-hidden">
      <Header />

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex flex-col items-center justify-center pt-20 section-padding"
      >
        {/* Decorative gradient orbs */}
        <div className="absolute top-20 left-1/4 w-72 h-72 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 rounded-full bg-gold/5 blur-3xl pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-8 z-10"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-4 text-foreground">
            להפוך את החבר הכי טוב שלך
            <br />
            <span className="text-gradient-gold">ליפה ביותר</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto mb-8">
            טיפוח פרימיום לחיית המחמד שלך
          </p>
          <a href="#booking" className="btn-luxury text-lg inline-block">
            קבע תור עכשיו 🐾
          </a>
        </motion.div>

        {/* 3D Dog Scene */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="w-full max-w-lg z-10"
        >
          <Suspense
            fallback={
              <div className="w-full h-[400px] md:h-[500px] flex items-center justify-center">
                <div className="animate-float text-6xl">🐩</div>
              </div>
            }
          >
            <DogScene3D scrollY={scrollY} mouseX={mouseX} />
          </Suspense>
        </motion.div>
      </section>

      <ServicesSection />
      <BeforeAfterSection />
      <ReviewsSection />
      <BookingSection />
      <Footer />
    </div>
  );
};

export default Index;
