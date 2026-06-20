import { AnimatedSection } from "@/components/AnimatedSection";
import { ExternalLink, Github } from "lucide-react";
import { motion } from "framer-motion";

const PROJECTS = [
  {
    title: "AI Virtual Try-On",
    description: "Upload a photo and outfit image to generate AI-powered outfit previews using advanced computer vision.",
    tech: ["Python", "TensorFlow", "React", "FastAPI"],
    tags: ["AI", "Computer Vision", "React"],
    gradient: "from-blue-500 to-indigo-600",
    initials: "AI",
    github: "#",
    demo: "#"
  },
  {
    title: "Portfolio Website",
    description: "Modern, responsive personal portfolio with dark theme, animations, and glassmorphism design.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    tags: ["React", "TypeScript", "Framer Motion"],
    gradient: "from-purple-500 to-pink-600",
    initials: "PR",
    github: "#",
    demo: "#"
  },
  {
    title: "Power BI Sales Dashboard",
    description: "Interactive analytics dashboard visualizing sales performance, regional trends, and KPIs.",
    tech: ["Power BI", "SQL", "Excel", "DAX"],
    tags: ["Power BI", "Data Analytics", "SQL"],
    gradient: "from-yellow-400 to-orange-500",
    initials: "PB",
    github: "#",
    demo: "#"
  },
  {
    title: "AI Chatbot",
    description: "Intelligent chatbot powered by AI APIs with natural language understanding and contextual responses.",
    tech: ["Python", "OpenAI API", "React", "FastAPI"],
    tags: ["AI", "Python", "React", "API"],
    gradient: "from-emerald-400 to-teal-500",
    initials: "CB",
    github: "#",
    demo: "#"
  },
  {
    title: "Student Management System",
    description: "Full-featured system for managing student records, attendance, and performance tracking.",
    tech: ["React", "Node.js", "MongoDB", "Express.js"],
    tags: ["Full Stack", "MongoDB", "Node.js"],
    gradient: "from-cyan-400 to-blue-500",
    initials: "SM",
    github: "#",
    demo: "#"
  },
  {
    title: "E-Commerce Website",
    description: "Full-stack e-commerce platform with product catalog, cart, authentication, and payment integration.",
    tech: ["React", "Node.js", "MongoDB", "Stripe"],
    tags: ["E-Commerce", "React", "Node.js"],
    gradient: "from-rose-400 to-red-500",
    initials: "EC",
    github: "#",
    demo: "#"
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-4 md:px-6">
        <AnimatedSection>
          <div className="flex flex-col items-center text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full" />
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, index) => (
            <AnimatedSection key={project.title} delay={index * 0.1}>
              <motion.div 
                className="glass rounded-2xl overflow-hidden border border-border/50 h-full flex flex-col group hover:border-primary/50 transition-colors"
                whileHover={{ y: -5 }}
              >
                {/* Image Placeholder Area */}
                <div className="relative h-48 w-full overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-80 group-hover:scale-105 transition-transform duration-500`} />
                  <div className="absolute inset-0 bg-black/20" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-5xl font-black text-white/50 tracking-tighter drop-shadow-md">
                      {project.initials}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4 flex-grow leading-relaxed">
                    {project.description}
                  </p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-2.5 py-1 text-[10px] uppercase tracking-wider font-semibold rounded-full bg-white/5 border border-white/10 text-foreground/80">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-4 mt-auto pt-4 border-t border-border/50">
                    <a href={project.github} className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                      <Github className="w-4 h-4" />
                      Code
                    </a>
                    <a href={project.demo} className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors ml-auto">
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
