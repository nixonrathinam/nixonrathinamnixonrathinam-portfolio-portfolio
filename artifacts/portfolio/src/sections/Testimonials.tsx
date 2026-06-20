import { AnimatedSection } from "@/components/AnimatedSection";
import { Quote } from "lucide-react";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const TESTIMONIALS = [
  {
    quote: "Nixon is an incredibly talented developer who brings creativity and precision to every project. His ability to grasp complex concepts quickly is outstanding.",
    name: "Prof. S. Kumar",
    role: "HOD, AI & Data Science",
    initials: "SK",
    color: "from-blue-500 to-cyan-500"
  },
  {
    quote: "His AI Virtual Try-On project showcased exceptional problem-solving skills. He doesn't just write code; he builds solutions that matter.",
    name: "Rahul M.",
    role: "Project Colleague",
    initials: "RM",
    color: "from-purple-500 to-pink-500"
  },
  {
    quote: "A dedicated learner who consistently delivers high-quality work. Nixon's passion for frontend development and AI integration is truly inspiring.",
    name: "Dr. A. Sharma",
    role: "Academic Mentor",
    initials: "AS",
    color: "from-orange-500 to-red-500"
  },
  // Duplicate for seamless infinite scroll
  {
    quote: "Nixon is an incredibly talented developer who brings creativity and precision to every project. His ability to grasp complex concepts quickly is outstanding.",
    name: "Prof. S. Kumar",
    role: "HOD, AI & Data Science",
    initials: "SK",
    color: "from-blue-500 to-cyan-500"
  },
];

export function Testimonials() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 mb-12">
        <AnimatedSection>
          <div className="flex flex-col items-center text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">What People Say</h2>
            <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full" />
          </div>
        </AnimatedSection>
      </div>

      <div className="relative max-w-[100vw] overflow-hidden flex"
           onMouseEnter={() => setIsHovered(true)}
           onMouseLeave={() => setIsHovered(false)}>
        
        {/* Left/Right Fades */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <motion.div 
          className="flex gap-6 px-4"
          animate={{ x: isHovered ? undefined : ["0%", "-50%"] }}
          transition={{ duration: 40, ease: "linear", repeat: Infinity }}
        >
          {TESTIMONIALS.map((testimonial, idx) => (
            <div key={idx} className="w-[350px] md:w-[450px] shrink-0">
              <div className="glass p-8 rounded-2xl h-full border border-border/50 relative">
                <Quote className="w-10 h-10 text-primary/20 absolute top-6 right-6" />
                
                <p className="text-lg text-foreground/90 italic mb-8 relative z-10 leading-relaxed">
                  "{testimonial.quote}"
                </p>
                
                <div className="flex items-center gap-4 mt-auto">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${testimonial.color} flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                    {testimonial.initials}
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
