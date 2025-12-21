import { useState } from "react";
import { MapPin, Maximize, Building } from "lucide-react";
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
    <section id="projects" className="py-24 bg-background">
      <div className="container mx-auto px-8 lg:px-16">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-primary font-medium mb-4 tracking-widest uppercase text-sm">
            Our Portfolio
          </p>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold mb-6">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our portfolio of residential and commercial projects that showcase our commitment to quality and innovation
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-4 mb-12">
          <button
            onClick={() => setActiveTab("construction")}
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
              activeTab === "construction"
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            }`}
          >
            Under Construction
          </button>
          <button
            onClick={() => setActiveTab("delivered")}
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
              activeTab === "delivered"
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            }`}
          >
            Delivered Projects
          </button>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="glass-card rounded-2xl overflow-hidden hover-lift group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60" />
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    activeTab === "construction" 
                      ? "bg-primary/20 text-primary border border-primary/30" 
                      : "bg-green-500/20 text-green-400 border border-green-500/30"
                  }`}>
                    {activeTab === "construction" ? "In Progress" : "Completed"}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="font-heading font-semibold text-xl mb-3">{project.name}</h3>
                
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span>{project.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Building className="w-4 h-4 text-primary" />
                    <span>{project.details}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Maximize className="w-4 h-4 text-primary" />
                    <span>Area: {project.totalArea}</span>
                    {project.propertySize && <span>| Plot: {project.propertySize}</span>}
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
