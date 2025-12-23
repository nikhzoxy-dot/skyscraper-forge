import { ArrowRight, Phone, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroImage from "@/assets/hero-construction.jpg";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with enhanced overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Construction site at golden hour"
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
      </div>

      {/* Decorative Elements */}
      <div className="glow-orb w-96 h-96 -top-48 -right-48 opacity-40" />
      <div className="glow-orb w-64 h-64 bottom-20 left-10 opacity-20" />
      
      {/* Floating geometric shapes */}
      <div className="floating-element top-32 right-1/4 w-2 h-2 bg-primary/40 rounded-full" style={{ animationDelay: '0s' }} />
      <div className="floating-element top-48 right-1/3 w-3 h-3 border border-primary/30 rotate-45" style={{ animationDelay: '1s' }} />
      <div className="floating-element bottom-40 right-20 w-4 h-4 bg-primary/20 rounded-full" style={{ animationDelay: '2s' }} />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-8 lg:px-16">
        <div className="max-w-2xl xl:max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-primary font-medium text-sm tracking-wide">Building Dreams into Reality</span>
          </div>
          
          <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold mb-8 leading-[0.95] tracking-tight">
            <span className="block text-foreground animate-fade-in opacity-0" style={{ animationDelay: '100ms' }}>
              The Result of
            </span>
            <span className="block text-gradient animate-fade-in opacity-0" style={{ animationDelay: '250ms' }}>
              Our Passion
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-3 animate-fade-in opacity-0 font-heading font-light" style={{ animationDelay: '350ms' }}>
            Unveiling the Masterpiece of Our Labor
          </p>
          
          <p className="text-lg text-muted-foreground/80 mb-10 animate-fade-in opacity-0 leading-relaxed max-w-xl" style={{ animationDelay: '450ms' }}>
            Explore our construction projects and witness how visionary designs 
            are transformed into strong, sustainable realities.
          </p>

          <div className="flex flex-wrap gap-4 animate-fade-in opacity-0" style={{ animationDelay: '550ms' }}>
            <button 
              onClick={() => navigate("/projects")}
              className="btn-primary flex items-center gap-3 group"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
            
            <button 
              onClick={() => navigate("/booking")}
              className="btn-outline flex items-center gap-3"
            >
              <Phone className="w-4 h-4" />
              <span>Book Site Visit</span>
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 lg:gap-10 mt-20 animate-fade-in opacity-0" style={{ animationDelay: '650ms' }}>
            {[
              { value: "15+", label: "Years Experience" },
              { value: "200+", label: "Projects Delivered" },
              { value: "50+", label: "Expert Engineers" },
            ].map((stat, index) => (
              <div key={stat.label} className="stat-card animate-scale-up opacity-0" style={{ animationDelay: `${700 + index * 100}ms` }}>
                <p className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-gradient mb-2">{stat.value}</p>
                <p className="text-muted-foreground text-xs sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 animate-fade-in opacity-0" style={{ animationDelay: '1000ms' }}>
        <span className="text-xs text-muted-foreground/60 tracking-widest uppercase">Scroll</span>
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/20 flex items-start justify-center p-2 relative overflow-hidden">
          <div className="w-1.5 h-3 bg-primary rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;