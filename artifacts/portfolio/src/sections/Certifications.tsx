import { AnimatedSection } from "@/components/AnimatedSection";
import { SiGoogle, SiCoursera } from "react-icons/si";
import { Monitor, Cpu } from "lucide-react";
import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

const CERTIFICATIONS = [
  {
    title: "Google Data Analytics Professional",
    issuer: "Google",
    date: "2024",
    icon: SiGoogle,
    color: "#4285F4",
    link: "#"
  },
  {
    title: "Microsoft Power BI Data Analyst",
    issuer: "Microsoft",
    date: "2024",
    icon: Monitor,
    color: "#00A4EF",
    link: "#"
  },
  {
    title: "Python for Everybody",
    issuer: "Coursera",
    date: "2023",
    icon: SiCoursera,
    color: "#0056D2",
    link: "#"
  },
  {
    title: "AI Fundamentals",
    issuer: "IBM",
    date: "2024",
    icon: Cpu,
    color: "#0530AD",
    link: "#"
  }
];

export function Certifications() {
  return (
    <section id="certifications" className="py-24 relative">
      <div className="container mx-auto px-4 md:px-6">
        <AnimatedSection>
          <div className="flex flex-col items-center text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Certifications</h2>
            <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full" />
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CERTIFICATIONS.map((cert, index) => {
            const Icon = cert.icon;
            return (
              <AnimatedSection key={cert.title} delay={index * 0.1}>
                <motion.div 
                  whileHover={{ y: -5, rotate: 1 }}
                  className="glass p-6 rounded-2xl border-border/50 hover:border-white/20 transition-all duration-300 h-full flex flex-col group relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500" style={{ backgroundColor: cert.color }} />
                  
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6">
                    <Icon className="w-6 h-6" style={{ color: cert.color }} />
                  </div>
                  
                  <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">{cert.title}</h3>
                  <div className="flex items-center justify-between mt-auto pt-4">
                    <span className="text-sm text-muted-foreground font-medium">{cert.issuer}</span>
                    <span className="text-xs px-2 py-1 bg-white/5 rounded-md">{cert.date}</span>
                  </div>
                  
                  <div className="absolute inset-0 bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300 rounded-2xl">
                    <a href={cert.link} className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-full font-medium text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      View Certificate <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </motion.div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
