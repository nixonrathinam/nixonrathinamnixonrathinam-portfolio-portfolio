import { AnimatedSection } from "@/components/AnimatedSection";
import { Trophy, Star, Target, Zap } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const STATS = [
  { value: 10, suffix: "+", label: "Coding Problems Solved", icon: TerminalIcon },
  { value: 6, suffix: "+", label: "Projects Built", icon: Target },
  { value: 3, suffix: "+", label: "Hackathons", icon: Trophy },
  { value: 8.5, suffix: "", label: "CGPA", icon: Star },
];

const NOTABLE_ACHIEVEMENTS = [
  "Winner — College Tech Fest Hackathon 2024",
  "Smart India Hackathon 2024 Participant (Finals)",
  "Published AI Virtual Try-On Project with 100+ views",
  "Completed 4 Professional Industry Certifications",
  "Top 5% in College Coding Competitions"
];

function TerminalIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" x2="20" y1="19" y2="19" />
    </svg>
  );
}

function AnimatedCounter({ value, duration = 2 }: { value: number, duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const totalMiliseconds = duration * 1000;
      const incrementTime = 30; // Update roughly every 30ms (33fps)
      const steps = totalMiliseconds / incrementTime;
      const stepValue = end / steps;

      const timer = setInterval(() => {
        start += stepValue;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(start);
        }
      }, incrementTime);

      return () => clearInterval(timer);
    }
  }, [isInView, value, duration]);

  // Format to 1 decimal place if it's a float, otherwise integer
  const formattedCount = Number.isInteger(value) ? Math.floor(count) : count.toFixed(1);

  return <span ref={ref}>{formattedCount}</span>;
}

export function Achievements() {
  return (
    <section id="achievements" className="py-24 relative bg-background/50">
      <div className="container mx-auto px-4 md:px-6">
        <AnimatedSection>
          <div className="flex flex-col items-center text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Achievements</h2>
            <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full" />
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-16">
          {STATS.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="glass p-6 rounded-2xl border-border/50 text-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <Icon className="w-8 h-8 mx-auto mb-4 text-primary opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                  <div className="text-4xl md:text-5xl font-bold font-mono gradient-text mb-2">
                    <AnimatedCounter value={stat.value} />
                    {stat.suffix}
                  </div>
                  <div className="text-sm font-medium text-muted-foreground">{stat.label}</div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>

        <div className="max-w-3xl mx-auto glass p-8 rounded-2xl border border-border/50 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <Trophy className="w-64 h-64" />
          </div>
          
          <h3 className="text-2xl font-bold mb-8 flex items-center gap-3 relative z-10">
            <Zap className="text-secondary w-6 h-6" /> Notable Highlights
          </h3>
          
          <ul className="space-y-4 relative z-10">
            {NOTABLE_ACHIEVEMENTS.map((achievement, index) => (
              <AnimatedSection key={index} delay={0.2 + index * 0.1}>
                <li className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors group">
                  <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-primary/20 transition-all">
                    <Star className="w-4 h-4 text-primary" />
                  </span>
                  <span className="text-lg font-medium pt-1 text-foreground/90">{achievement}</span>
                </li>
              </AnimatedSection>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
