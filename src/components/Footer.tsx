import { Building2, Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

interface FooterProps {
  onNavigate: (section: string) => void;
}

const Footer = ({ onNavigate }: FooterProps) => {
  const currentYear = new Date().getFullYear();

  const links = [
    { label: "Home", section: "home" },
    { label: "Projects", section: "projects" },
    { label: "About Us", section: "about" },
    { label: "Contact Us", section: "contact" },
  ];

  return (
    <footer className="bg-sidebar border-t border-sidebar-border py-16">
      <div className="container mx-auto px-8 lg:px-16">
        <div className="grid lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
                <Building2 className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg">SKY-SCRAPER</h3>
                <p className="text-sm text-muted-foreground">Constructions & Engineers</p>
              </div>
            </div>
            <p className="text-muted-foreground max-w-md leading-relaxed">
              Our top-tier architects and construction professionals deliver 
              exceptional residential and commercial spaces. Building dreams into reality.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6">Useful Links</h4>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link.section}>
                  <button
                    onClick={() => onNavigate(link.section)}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6">Follow Us</h4>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © {currentYear} SKY-SCRAPER Constructions. All rights reserved.
          </p>
          <p className="text-muted-foreground text-sm">
            Designed and Developed By <span className="text-primary">#include&lt;coders.h&gt;</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
