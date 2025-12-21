import { ArrowRight, Phone } from "lucide-react";
import heroImage from "@/assets/hero-construction.jpg";

interface HeroSectionProps {
  onNavigate: (section: string) => void;
}

const HeroSection = ({ onNavigate }: HeroSectionProps) => {
  return (
    <section id="home" className="relative min-h-screen flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Construction site at golden hour"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-8 lg:px-16">
        <div className="max-w-2xl">
          <p className="text-primary font-medium mb-4 animate-fade-in tracking-widest uppercase text-sm">
            Building Dreams into Reality
          </p>
          
          <h1 className="font-heading text-5xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="block animate-fade-in">The Result of</span>
            <span className="block text-gradient animate-fade-in delay-200">Our Passion</span>
          </h1>
          
          <p className="text-xl text-muted-foreground mb-4 animate-fade-in delay-300 font-heading">
            Unveiling the Masterpiece of Our Labor
          </p>
          
          <p className="text-lg text-muted-foreground mb-8 animate-fade-in delay-400 leading-relaxed">
            Explore our construction projects and witness how visionary designs 
            are transformed into strong, sustainable realities.
          </p>

          <div className="flex flex-wrap gap-4 animate-fade-in delay-500">
            <button 
              onClick={() => onNavigate("projects")}
              className="btn-primary flex items-center gap-2 group"
            >
              View Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button 
              onClick={() => onNavigate("booking")}
              className="btn-outline flex items-center gap-2"
            >
              <Phone className="w-4 h-4" />
              Book Site Visit
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 animate-fade-in delay-500">
            <div>
              <p className="text-4xl font-heading font-bold text-gradient">15+</p>
              <p className="text-muted-foreground text-sm mt-1">Years Experience</p>
            </div>
            <div>
              <p className="text-4xl font-heading font-bold text-gradient">200+</p>
              <p className="text-muted-foreground text-sm mt-1">Projects Delivered</p>
            </div>
            <div>
              <p className="text-4xl font-heading font-bold text-gradient">50+</p>
              <p className="text-muted-foreground text-sm mt-1">Expert Engineers</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
