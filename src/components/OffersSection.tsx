import { Check, Sparkles } from "lucide-react";

const offers = [
  {
    title: "Free Site Inspection",
    description: "Comprehensive evaluation of your construction site at no cost",
    features: [
      "Detailed site analysis",
      "Soil testing recommendations",
      "Structural feasibility assessment",
    ],
  },
  {
    title: "Free Cost Estimation",
    description: "Get accurate project cost estimates before you commit",
    features: [
      "Itemized cost breakdown",
      "Material cost analysis",
      "Labor cost estimation",
    ],
  },
  {
    title: "Free Design Consultation",
    description: "Expert architectural guidance for your dream project",
    features: [
      "Initial design concepts",
      "Space planning advice",
      "Sustainable design options",
    ],
  },
];

const OffersSection = () => {
  return (
    <section id="offers" className="py-24 bg-background">
      <div className="container mx-auto px-8 lg:px-16">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-primary text-sm font-medium">Limited Time Offers</span>
          </div>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold mb-6">
            Special <span className="text-gradient">Offers</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Take advantage of our exclusive offers designed to help you start your construction journey with confidence
          </p>
        </div>

        {/* Offers Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {offers.map((offer, index) => (
            <div
              key={offer.title}
              className="glass-card p-8 rounded-2xl hover-lift relative overflow-hidden group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Decorative gradient */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors" />
              
              <div className="relative">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <span className="text-2xl font-heading font-bold text-primary">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                
                <h3 className="font-heading font-bold text-2xl mb-3">{offer.title}</h3>
                <p className="text-muted-foreground mb-6">{offer.description}</p>
                
                <ul className="space-y-3">
                  {offer.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm">
                      <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-primary" />
                      </div>
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className="btn-outline w-full mt-8">
                  Claim Offer
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OffersSection;
