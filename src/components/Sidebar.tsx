import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Home, Users, Building2, Calendar, Gift, Mail, Menu, X } from "lucide-react";

const navItems = [
  { id: "home", path: "/", icon: Home, label: "Home" },
  { id: "about", path: "/about", icon: Users, label: "About Us" },
  { id: "projects", path: "/projects", icon: Building2, label: "Projects" },
  { id: "booking", path: "/booking", icon: Calendar, label: "Book Site Visit" },
  { id: "offers", path: "/offers", icon: Gift, label: "Special Offers" },
  { id: "contact", path: "/contact", icon: Mail, label: "Contact Us" },
];

const Sidebar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavClick = (path: string) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-20 bg-sidebar border-r border-sidebar-border hidden md:flex flex-col items-center py-8 z-50">
        <div className="mb-8">
          <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center animate-pulse-glow">
            <Building2 className="w-6 h-6 text-primary-foreground" />
          </div>
        </div>
        
        <nav className="flex-1 flex flex-col items-center gap-2">
          {navItems.map((item, index) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.path)}
              className={`nav-icon animate-slide-in group relative`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <item.icon 
                className={`w-5 h-5 transition-colors ${
                  isActive(item.path) ? "text-primary" : ""
                }`} 
              />
              <span className="absolute left-full ml-3 px-3 py-1.5 bg-card text-foreground text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-border">
                {item.label}
              </span>
            </button>
          ))}
        </nav>

        <div className="mt-auto">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-sidebar/95 backdrop-blur-lg border-b border-sidebar-border flex md:hidden items-center justify-between px-4 z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
            <Building2 className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <p className="font-heading font-bold text-sm">SKY-SCRAPER</p>
            <p className="text-xs text-muted-foreground">Constructions</p>
          </div>
        </div>
        
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-background/95 backdrop-blur-lg z-40 md:hidden pt-16">
          <nav className="flex flex-col items-center justify-center h-full gap-4">
            {navItems.map((item, index) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.path)}
                className={`flex items-center gap-4 px-8 py-4 rounded-xl transition-all duration-300 animate-fade-in ${
                  isActive(item.path) 
                    ? "bg-primary text-primary-foreground" 
                    : "bg-secondary/50 text-foreground hover:bg-secondary"
                }`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
      )}
    </>
  );
};

export default Sidebar;
