import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Button } from "@/components/ui/button";
import { Suspense } from "react";
import ThreeScene from "./ThreeScene";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden gradient-hero"
    >
      {/* Three.js Background */}
      <div className="absolute inset-0 opacity-40">
        <Canvas
          camera={{ position: [0, 0, 8], fov: 50 }}
          gl={{ alpha: true, antialias: true }}
        >
          <Suspense fallback={null}>
            <ThreeScene />
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              autoRotate
              autoRotateSpeed={0.3}
            />
          </Suspense>
        </Canvas>
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 lg:px-8 py-20">
        <div className="max-w-3xl mx-auto text-center lg:text-left lg:mx-0">
          {/* Eyebrow */}
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-medium text-primary bg-primary/10 rounded-full border border-primary/20 animate-fade-in">
            Enterprise AI & Automation
          </span>

          {/* Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-foreground animate-fade-in leading-tight">
            We build intelligent systems that power the future.
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl animate-fade-in">
            From machine learning automation to full-stack engineering, we
            transform ideas into production-ready products.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-in">
            <Button size="lg" className="shadow-glow text-base">
              Talk to an Expert
            </Button>
            <Button size="lg" variant="outline" className="text-base">
              View Projects
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="grid grid-cols-3 gap-6 max-w-2xl pt-8 border-t border-border/40 animate-fade-in">
            <div>
              <div className="text-2xl md:text-3xl font-bold text-primary mb-1">
                99.9%
              </div>
              <div className="text-xs md:text-sm text-muted-foreground">
                Uptime
              </div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold text-primary mb-1">
                92%
              </div>
              <div className="text-xs md:text-sm text-muted-foreground">
                Avg Model Accuracy
              </div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold text-primary mb-1">
                50+
              </div>
              <div className="text-xs md:text-sm text-muted-foreground">
                Enterprise Clients
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default Hero;
