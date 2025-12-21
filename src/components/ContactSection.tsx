import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "Thank you for reaching out. We'll respond within 24 hours.",
    });
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-background to-card">
      <div className="container mx-auto px-8 lg:px-16">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-medium mb-4 tracking-widest uppercase text-sm">
            Get in Touch
          </p>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold mb-6">
            Contact <span className="text-gradient">Us</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Have questions about our services? We're here to help you build your dream project
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="glass-card p-6 rounded-xl flex items-start gap-4 hover-lift">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-heading font-semibold mb-2">Office Address</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  FF-06, Beta Plaza, Block B, Beta I,<br />
                  Greater Noida, Uttar Pradesh 201310
                </p>
              </div>
            </div>

            <div className="glass-card p-6 rounded-xl flex items-start gap-4 hover-lift">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-heading font-semibold mb-2">Phone Numbers</h3>
                <p className="text-muted-foreground text-sm">
                  <a href="tel:+919718394820" className="hover:text-primary transition-colors">+91-9718394820</a><br />
                  <a href="tel:+919718054201" className="hover:text-primary transition-colors">+91-9718054201</a>
                </p>
              </div>
            </div>

            <div className="glass-card p-6 rounded-xl flex items-start gap-4 hover-lift">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-heading font-semibold mb-2">Email Address</h3>
                <p className="text-muted-foreground text-sm">
                  <a href="mailto:constructionskyscraper@gmail.com" className="hover:text-primary transition-colors">
                    constructionskyscraper@gmail.com
                  </a>
                </p>
              </div>
            </div>

            <div className="glass-card p-6 rounded-xl flex items-start gap-4 hover-lift">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-heading font-semibold mb-2">Office Timing</h3>
                <p className="text-muted-foreground text-sm">
                  Monday – Saturday<br />
                  9:00 AM – 6:00 PM
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass-card p-8 rounded-2xl">
            <h3 className="font-heading font-semibold text-xl mb-6">Send us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-secondary rounded-lg border border-border focus:border-primary focus:outline-none transition-colors"
                  placeholder="Your Name"
                  required
                />
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-secondary rounded-lg border border-border focus:border-primary focus:outline-none transition-colors"
                  placeholder="Email Address"
                  required
                />
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 bg-secondary rounded-lg border border-border focus:border-primary focus:outline-none transition-colors"
                  placeholder="Phone Number"
                  required
                />
              </div>
              
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 bg-secondary rounded-lg border border-border focus:border-primary focus:outline-none transition-colors min-h-[150px] resize-none"
                placeholder="Your Message"
                required
              />
              
              <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                <Send className="w-5 h-5" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
