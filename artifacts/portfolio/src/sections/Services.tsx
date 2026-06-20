import { AnimatedSection } from "@/components/AnimatedSection";
import { Code, BrainCircuit, Palette, Globe, BarChart, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

const SERVICES = [
  {
    title: "Full Stack Development",
    description: "Building end-to-end web apps with modern frameworks and robust backends.",
    icon: Code,
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    title: "AI Solutions",
    description: "Developing intelligent systems and ML-powered features for modern applications.",
    icon: BrainCircuit,
    gradient: "from-purple-500 to-pink-500"
  },
  {
    title: "UI/UX Design",
    description: "Crafting beautiful, user-centered interfaces that provide seamless experiences.",
    icon: Palette,
    gradient: "from-orange-500 to-red-500"
  },
  {
    title: "Web App Development",
    description: "Creating fast, responsive, and scalable web applications for any device.",
    icon: Globe,
    gradient: "from-emerald-500 to-teal-500"
  },
  {
    title: "Dashboard Development",
    description: "Building interactive data dashboards with Power BI and React for clear insights.",
    icon: BarChart,
    gradient: "from-yellow-500 to-orange-500"
  },
  {
    title: "Data Analytics",
    description: "Turning raw data into actionable insights using advanced analytical tools.",
    icon: TrendingUp,
    gradient: "from-indigo-500 to-violet-500"
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 relative bg-background/50">
      <div className="container mx-auto px-4 md:px-6">
        <AnimatedSection>
          <div className="flex flex-col items-center text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">What I Do</h2>
            <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full" />
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <AnimatedSection key={service.title} delay={index * 0.1}>
                <motion.div 
                  whileHover={{ y: -8, rotateX: 2, rotateY: 2 }}
                  className="h-full"
                  style={{ transformPerspective: 1000 }}
                >
                  <div className="glass p-8 rounded-2xl h-full border border-border/50 hover:border-white/20 transition-all duration-300 relative overflow-hidden group">
                    <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 blur-3xl rounded-full transition-opacity duration-500`} />
                    
                    <div className={`w-14 h-14 rounded-xl mb-6 flex items-center justify-center bg-gradient-to-br ${service.gradient} bg-opacity-10`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    
                    <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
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
