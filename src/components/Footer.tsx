import { Building2, Facebook, Instagram, Twitter, Linkedin, ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();

  const links = [
    { label: "Home", path: "/" },
    { label: "Projects", path: "/projects" },
    { label: "About Us", path: "/about" },
    { label: "Contact Us", path: "/contact" },
  ];

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-border/30">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-sidebar via-sidebar/95 to-background" />
      <div className="glow-orb w-96 h-96 -bottom-48 -left-48 opacity-20" />
      
      <div className="relative container mx-auto px-8 lg:px-16 py-20">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          {/* Brand */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg" style={{ boxShadow: 'var(--shadow-gold)' }}>
                <Building2 className="w-7 h-7 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-xl tracking-wide">SKY-SCRAPER</h3>
                <p className="text-sm text-muted-foreground">Constructions & Engineers</p>
              </div>
            </div>
            <p className="text-muted-foreground max-w-md leading-relaxed mb-8">
              Our top-tier architects and construction professionals deliver 
              exceptional residential and commercial spaces. Building dreams into reality 
              with passion and precision.
            </p>
            
            {/* Contact info */}
            <div className="space-y-3">
              <a href="tel:+919718394820" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors group">
                <div className="w-9 h-9 rounded-lg bg-secondary/50 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <span>+91-9718394820</span>
              </a>
              <a href="mailto:constructionskyscraper@gmail.com" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors group">
                <div className="w-9 h-9 rounded-lg bg-secondary/50 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <span>constructionskyscraper@gmail.com</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 lg:pl-8">
            <h4 className="font-heading font-semibold text-lg mb-6 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-primary rounded-full" />
              Quick Links
            </h4>
            <ul className="space-y-4">
              {links.map((link) => (
                <li key={link.path}>
                  <button
                    onClick={() => navigate(link.path)}
                    className="text-muted-foreground hover:text-primary transition-all duration-300 flex items-center gap-2 group"
                  >
                    <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Location */}
          <div className="lg:col-span-4">
            <h4 className="font-heading font-semibold text-lg mb-6 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-primary rounded-full" />
              Our Office
            </h4>
            <div className="glass-card p-6 rounded-2xl">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-foreground font-medium mb-1">Greater Noida Office</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    FF-06, Beta Plaza, Block B, Beta I,<br />
                    Greater Noida, Uttar Pradesh 201310
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-8">
              <p className="text-sm text-muted-foreground mb-4">Follow us on social media</p>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a 
                    key={social.label}
                    href={social.href} 
                    aria-label={social.label}
                    className="w-11 h-11 rounded-xl bg-secondary/50 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300 border border-border/30 hover:border-primary/50 hover:scale-110"
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent mb-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © {currentYear} <span className="text-foreground">SKY-SCRAPER Constructions</span>. All rights reserved.
          </p>
          <p className="text-muted-foreground text-sm flex items-center gap-2">
            Designed and Developed By 
            <span className="text-gradient font-semibold">#include&lt;coders.h&gt;</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;