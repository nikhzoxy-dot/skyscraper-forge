import { Target, Heart, Lightbulb, CheckCircle2, ArrowRight } from "lucide-react";
import aboutImage from "@/assets/about-team.jpg";

const steps = [
  { number: "01", title: "Fix Budget", description: "Transparent pricing from day one" },
  { number: "02", title: "Clarity on Price", description: "No hidden costs or surprises" },
  { number: "03", title: "Project Duration", description: "Clear timelines and milestones" },
  { number: "04", title: "Innovative Design", description: "Modern architectural solutions" },
  { number: "05", title: "Tailored Solutions", description: "Customized to your needs" },
  { number: "06", title: "Timely Delivery", description: "On-schedule completion" },
];

const values = [
  { icon: Target, title: "Integrity", description: "Honest and transparent in all our dealings and commitments" },
  { icon: Heart, title: "Creativity", description: "Innovative solutions that push boundaries of design" },
  { icon: Lightbulb, title: "Passion", description: "Dedicated to building excellence in every project" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-28 lg:py-36 relative overflow-hidden">
      {/* Background decorations */}
      <div className="glow-orb w-[500px] h-[500px] -top-64 -left-64 opacity-30" />
      <div className="glow-orb w-72 h-72 bottom-32 right-10 opacity-20" />
      
      <div className="container mx-auto px-8 lg:px-16 relative">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center mb-28">
          <div>
            <div className="section-label mb-6">
              <span>About Us</span>
            </div>
            <h2 className="section-title mb-8">
              Who <span className="text-gradient">We Are</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Welcome to Skyscraper Construction, where architectural dreams rise to new heights.
              We specialize in residential and commercial construction with a focus on quality,
              timely delivery, and innovative design.
            </p>
            <div className="glass-card-gold p-8 rounded-2xl">
              <h3 className="font-heading font-semibold text-xl mb-3 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                  <Target className="w-5 h-5 text-primary" />
                </div>
                Our Mission
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                To design and build sustainable, innovative spaces that improve how people live and work, 
                creating lasting value for communities.
              </p>
            </div>
          </div>
          
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden group">
              <img
                src={aboutImage}
                alt="Construction team meeting"
                className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            </div>
            
            {/* Floating stat card */}
            <div className="absolute -bottom-8 -left-8 glass-card p-6 rounded-2xl animate-float">
              <p className="text-4xl font-heading font-bold text-gradient mb-1">15+</p>
              <p className="text-sm text-muted-foreground">Years of Excellence</p>
            </div>
            
            {/* Decorative frame */}
            <div className="absolute -top-4 -right-4 w-32 h-32 border-t-2 border-r-2 border-primary/30 rounded-tr-3xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 border-b-2 border-l-2 border-primary/30 rounded-bl-3xl" />
          </div>
        </div>

        {/* Values */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-28">
          {values.map((value, index) => (
            <div 
              key={value.title}
              className="glass-card p-8 lg:p-10 rounded-2xl hover-lift hover-glow group"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                <value.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-xl mb-4">{value.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              <ArrowRight className="w-5 h-5 text-primary mt-6 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
            </div>
          ))}
        </div>

        {/* Stress-Free Steps */}
        <div className="section-header">
          <div className="section-label mb-6">
            <span>Our Process</span>
          </div>
          <h3 className="section-title mb-6">
            Stress-Free <span className="text-gradient">Construction</span>
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Our streamlined process ensures a smooth journey from concept to completion
          </p>
          <div className="divider-gold mt-8" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-16">
          {steps.map((step, index) => (
            <div 
              key={step.number}
              className="flex items-start gap-5 p-6 rounded-2xl bg-secondary/30 hover:bg-secondary/50 border border-transparent hover:border-primary/20 transition-all duration-500 group cursor-pointer"
            >
              <span className="text-4xl font-heading font-bold text-primary/20 group-hover:text-primary transition-colors duration-300">
                {step.number}
              </span>
              <div className="flex-1">
                <h4 className="font-heading font-semibold text-lg mb-2 group-hover:text-primary transition-colors">{step.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
              </div>
              <CheckCircle2 className="w-5 h-5 text-primary mt-1 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;