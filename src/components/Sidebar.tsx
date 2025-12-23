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
      <aside className="fixed left-0 top-0 h-full w-22 bg-sidebar/80 backdrop-blur-2xl border-r border-sidebar-border/50 hidden md:flex flex-col items-center py-8 z-50">
        {/* Logo */}
        <div className="mb-10">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center animate-pulse-glow relative">
            <Building2 className="w-7 h-7 text-primary-foreground" />
            <div className="absolute inset-0 rounded-2xl bg-primary/20 blur-xl" />
          </div>
        </div>
        
        {/* Navigation */}
        <nav className="flex-1 flex flex-col items-center gap-3">
          {navItems.map((item, index) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.path)}
              className={`nav-icon animate-slide-in group ${isActive(item.path) ? "active" : ""}`}
              style={{ animationDelay: `${index * 80}ms`, opacity: 0 }}
            >
              <item.icon 
                className={`w-5 h-5 transition-all duration-300 ${
                  isActive(item.path) ? "text-primary scale-110" : "group-hover:scale-110"
                }`} 
              />
              
              {/* Tooltip */}
              <span className="absolute left-full ml-4 px-4 py-2 bg-card/95 backdrop-blur-xl text-foreground text-sm rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap pointer-events-none border border-border/50 shadow-xl translate-x-2 group-hover:translate-x-0">
                {item.label}
                <span className="absolute left-0 top-1/2 -translate-x-1 -translate-y-1/2 w-2 h-2 bg-card rotate-45 border-l border-b border-border/50" />
              </span>

              {/* Active indicator */}
              {isActive(item.path) && (
                <span className="absolute -right-[1px] w-0.5 h-8 bg-primary rounded-l-full" />
              )}
            </button>
          ))}
        </nav>

        {/* Bottom indicator */}
        <div className="mt-auto flex flex-col items-center gap-2">
          <div className="w-1 h-12 rounded-full bg-gradient-to-b from-primary/50 to-transparent" />
          <div className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse shadow-lg" style={{ boxShadow: '0 0 15px hsl(var(--primary) / 0.5)' }} />
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="fixed top-0 left-0 right-0 h-18 bg-sidebar/90 backdrop-blur-2xl border-b border-sidebar-border/50 flex md:hidden items-center justify-between px-5 z-50">
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg" style={{ boxShadow: 'var(--shadow-gold)' }}>
            <Building2 className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <p className="font-heading font-bold text-sm tracking-wide">SKY-SCRAPER</p>
            <p className="text-xs text-muted-foreground">Constructions</p>
          </div>
        </div>
        
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="w-11 h-11 rounded-xl bg-secondary/80 flex items-center justify-center border border-border/50 transition-all duration-300 hover:bg-secondary"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-background/98 backdrop-blur-2xl z-40 md:hidden pt-20">
          <nav className="flex flex-col items-center justify-center h-full gap-4 px-6">
            {navItems.map((item, index) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.path)}
                className={`w-full flex items-center gap-5 px-8 py-5 rounded-2xl transition-all duration-500 animate-fade-in border ${
                  isActive(item.path) 
                    ? "bg-primary text-primary-foreground border-primary/50 shadow-lg" 
                    : "bg-secondary/40 text-foreground hover:bg-secondary border-border/30"
                }`}
                style={{ 
                  animationDelay: `${index * 60}ms`, 
                  opacity: 0,
                  boxShadow: isActive(item.path) ? 'var(--shadow-gold)' : undefined
                }}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  isActive(item.path) ? "bg-primary-foreground/20" : "bg-primary/10"
                }`}>
                  <item.icon className={`w-5 h-5 ${isActive(item.path) ? "" : "text-primary"}`} />
                </div>
                <span className="font-semibold text-lg">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
      )}
    </>
  );
};

export default Sidebar;