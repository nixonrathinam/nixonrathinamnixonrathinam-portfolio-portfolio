import { AnimatedSection } from "@/components/AnimatedSection";
import { GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

export function Education() {
  return (
    <section id="education" className="py-24 relative bg-background/50">
      <div className="container mx-auto px-4 md:px-6">
        <AnimatedSection>
          <div className="flex flex-col items-center text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Education</h2>
            <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full" />
          </div>
        </AnimatedSection>

        <div className="max-w-3xl mx-auto relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2 overflow-hidden">
            <motion.div 
              className="w-full bg-gradient-to-b from-primary via-secondary to-transparent"
              initial={{ height: 0 }}
              whileInView={{ height: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
          </div>

          {/* Timeline Item */}
          <AnimatedSection delay={0.2}>
            <div className="relative flex items-center justify-between md:justify-normal w-full mb-8 group">
              <div className="md:w-1/2 flex justify-start md:pr-12 md:justify-end order-1">
                <div className="glass p-6 rounded-2xl border-border/50 w-full ml-16 md:ml-0 hover:border-primary/50 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-2">
                    <h3 className="text-xl font-bold text-foreground">B.Tech Artificial Intelligence & Data Science</h3>
                    <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full w-fit shrink-0">
                      2023 – 2027
                    </span>
                  </div>
                  <p className="text-lg font-medium text-muted-foreground mb-4">CARE College of Engineering</p>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex flex-col">
                      <span className="text-muted-foreground">CGPA</span>
                      <span className="font-bold font-mono">8.5</span>
                    </div>
                    <div className="h-8 w-px bg-border"></div>
                    <span className="px-3 py-1 bg-secondary/10 text-secondary rounded-full font-medium">
                      Currently Pursuing
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="absolute left-8 md:left-1/2 w-12 h-12 rounded-full bg-background border-4 border-primary flex items-center justify-center -translate-x-1/2 z-10 group-hover:scale-110 group-hover:bg-primary/10 transition-transform">
                <GraduationCap className="w-5 h-5 text-primary" />
              </div>
              
              <div className="md:w-1/2 order-2 hidden md:block"></div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
