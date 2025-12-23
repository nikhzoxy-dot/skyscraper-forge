import { useState } from "react";
import { MapPin, Maximize, Building, ArrowUpRight } from "lucide-react";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import projectDelivered1 from "@/assets/project-delivered-1.jpg";
import projectHospital from "@/assets/project-hospital.jpg";
import projectRenovation from "@/assets/project-renovation.jpg";

const underConstructionProjects = [
  {
    id: 1,
    name: "XU-2 Residential Project",
    location: "XU-2 Greater Noida, U.P. 201310",
    details: "3 Floors Construction",
    totalArea: "3500 Sqft",
    propertySize: "120 Sqmt",
    image: project1,
  },
  {
    id: 2,
    name: "Swarn Nagri Housing Project",
    location: "Swarn Nagri, Greater Noida",
    details: "Stilt + 3 Floors",
    totalArea: "7200 Sqft",
    propertySize: "200 Sqmt",
    image: project2,
  },
  {
    id: 3,
    name: "Zeta-1 Housing Project",
    location: "Zeta-1, Greater Noida",
    details: "Residential Building",
    totalArea: "2500 Sqft",
    propertySize: "90 Sqmt",
    image: project3,
  },
];

const deliveredProjects = [
  {
    id: 1,
    name: "Aligarh Residential Project",
    location: "Jattari, Aligarh U.P.",
    details: "Completed Residence",
    totalArea: "4500 Sqft",
    propertySize: "250 Sqmt",
    image: projectDelivered1,
  },
  {
    id: 2,
    name: "NCR Medical College",
    location: "Hapur, Uttar Pradesh",
    details: "Texture paint, 5-floor hospital",
    totalArea: "76000 Sqft",
    propertySize: "",
    image: projectHospital,
  },
  {
    id: 3,
    name: "UPSIDC Housing Project",
    location: "Site C, Greater Noida",
    details: "Residential Complex",
    totalArea: "6500 Sqft",
    propertySize: "300 Sqmt",
    image: projectDelivered1,
  },
  {
    id: 4,
    name: "Renovation Project",
    location: "Jalvayu Vihar, Greater Noida",
    details: "Complete Renovation",
    totalArea: "2000 Sqft",
    propertySize: "",
    image: projectRenovation,
  },
];

const ProjectsSection = () => {
  const [activeTab, setActiveTab] = useState<"construction" | "delivered">("construction");
  const projects = activeTab === "construction" ? underConstructionProjects : deliveredProjects;

  return (
    <section id="projects" className="py-28 lg:py-36 relative overflow-hidden">
      {/* Background decorations */}
      <div className="glow-orb w-96 h-96 top-20 -right-48 opacity-25" />
      
      <div className="container mx-auto px-8 lg:px-16 relative">
        {/* Header */}
        <div className="section-header">
          <div className="section-label mb-6">
            <span>Our Portfolio</span>
          </div>
          <h2 className="section-title mb-6">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Explore our portfolio of residential and commercial projects that showcase our commitment to quality and innovation
          </p>
          <div className="divider-gold mt-8" />
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-3 mt-14 mb-14">
          <button
            onClick={() => setActiveTab("construction")}
            className={`px-8 py-4 rounded-xl font-semibold transition-all duration-500 relative overflow-hidden ${
              activeTab === "construction"
                ? "bg-primary text-primary-foreground shadow-lg"
                : "bg-secondary/50 text-secondary-foreground hover:bg-secondary border border-border/50"
            }`}
            style={activeTab === "construction" ? { boxShadow: 'var(--shadow-gold)' } : {}}
          >
            <span className="relative z-10">Under Construction</span>
          </button>
          <button
            onClick={() => setActiveTab("delivered")}
            className={`px-8 py-4 rounded-xl font-semibold transition-all duration-500 relative overflow-hidden ${
              activeTab === "delivered"
                ? "bg-primary text-primary-foreground shadow-lg"
                : "bg-secondary/50 text-secondary-foreground hover:bg-secondary border border-border/50"
            }`}
            style={activeTab === "delivered" ? { boxShadow: 'var(--shadow-gold)' } : {}}
          >
            <span className="relative z-10">Delivered Projects</span>
          </button>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={`${activeTab}-${project.id}`}
              className="glass-card rounded-3xl overflow-hidden hover-lift group cursor-pointer animate-scale-up opacity-0"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                
                {/* Status badge */}
                <div className="absolute top-5 right-5">
                  <span className={`px-4 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md ${
                    activeTab === "construction" 
                      ? "bg-primary/20 text-primary border border-primary/30" 
                      : "bg-green-500/20 text-green-400 border border-green-500/30"
                  }`}>
                    {activeTab === "construction" ? "In Progress" : "Completed"}
                  </span>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-primary/90 flex items-center justify-center transform scale-0 group-hover:scale-100 transition-transform duration-500 delay-100">
                    <ArrowUpRight className="w-6 h-6 text-primary-foreground" />
                  </div>
                </div>
              </div>
              
              <div className="p-7">
                <h3 className="font-heading font-semibold text-xl mb-4 group-hover:text-primary transition-colors">{project.name}</h3>
                
                <div className="space-y-3 text-sm text-muted-foreground">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-4 h-4 text-primary" />
                    </div>
                    <span>{project.location}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Building className="w-4 h-4 text-primary" />
                    </div>
                    <span>{project.details}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Maximize className="w-4 h-4 text-primary" />
                    </div>
                    <span>
                      Area: {project.totalArea}
                      {project.propertySize && <span className="text-muted-foreground/60"> | Plot: {project.propertySize}</span>}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;