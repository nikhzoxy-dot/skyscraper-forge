import { Target, Heart, Lightbulb, CheckCircle2 } from "lucide-react";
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
  { icon: Target, title: "Integrity", description: "Honest and transparent in all dealings" },
  { icon: Heart, title: "Creativity", description: "Innovative solutions for every project" },
  { icon: Lightbulb, title: "Passion", description: "Dedicated to building excellence" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-background to-card">
      <div className="container mx-auto px-8 lg:px-16">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <p className="text-primary font-medium mb-4 tracking-widest uppercase text-sm">
              About Us
            </p>
            <h2 className="font-heading text-4xl lg:text-5xl font-bold mb-6">
              Who <span className="text-gradient">We Are</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Welcome to Skyscraper Construction, where architectural dreams rise to new heights.
              We specialize in residential and commercial construction with a focus on quality,
              timely delivery, and innovative design.
            </p>
            <div className="glass-card p-6 rounded-xl">
              <h3 className="font-heading font-semibold text-lg mb-2 flex items-center gap-2">
                <Target className="w-5 h-5 text-primary" />
                Our Mission
              </h3>
              <p className="text-muted-foreground">
                To design and build sustainable, innovative spaces that improve how people live and work.
              </p>
            </div>
          </div>
          
          <div className="relative">
            <img
              src={aboutImage}
              alt="Construction team meeting"
              className="rounded-2xl shadow-2xl w-full"
            />
            <div className="absolute -bottom-6 -left-6 glass-card p-6 rounded-xl">
              <p className="text-3xl font-heading font-bold text-gradient">15+</p>
              <p className="text-sm text-muted-foreground">Years of Excellence</p>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {values.map((value, index) => (
            <div 
              key={value.title}
              className="glass-card p-8 rounded-xl hover-lift text-center"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <value.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-xl mb-3">{value.title}</h3>
              <p className="text-muted-foreground">{value.description}</p>
            </div>
          ))}
        </div>

        {/* Stress-Free Steps */}
        <div className="text-center mb-12">
          <h3 className="font-heading text-3xl font-bold mb-4">
            Stress-Free <span className="text-gradient">Construction</span>
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our streamlined process ensures a smooth journey from concept to completion
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, index) => (
            <div 
              key={step.number}
              className="flex items-start gap-4 p-6 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors group"
            >
              <span className="text-3xl font-heading font-bold text-primary/30 group-hover:text-primary transition-colors">
                {step.number}
              </span>
              <div>
                <h4 className="font-heading font-semibold mb-1">{step.title}</h4>
                <p className="text-muted-foreground text-sm">{step.description}</p>
              </div>
              <CheckCircle2 className="w-5 h-5 text-primary ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
