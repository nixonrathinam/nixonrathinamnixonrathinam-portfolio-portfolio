import { useState } from "react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { motion, AnimatePresence } from "framer-motion";
import { 
  SiHtml5, SiCss, SiJavascript, SiTypescript, SiReact, SiNextdotjs, SiTailwindcss,
  SiNodedotjs, SiExpress, SiMongodb, SiFirebase,
  SiPython, SiMysql, SiPandas, SiNumpy,
  SiGit, SiGithub, SiFigma, SiPostman, SiVercel
} from "react-icons/si";
import { BarChart3, Code2 } from "lucide-react";

const SKILL_CATEGORIES = ["All", "Frontend", "Backend", "Data Analytics", "Tools"];

const SKILLS = [
  { name: "HTML", category: "Frontend", level: "Advanced", icon: SiHtml5, color: "#E34F26" },
  { name: "CSS", category: "Frontend", level: "Advanced", icon: SiCss, color: "#1572B6" },
  { name: "JavaScript", category: "Frontend", level: "Advanced", icon: SiJavascript, color: "#F7DF1E" },
  { name: "TypeScript", category: "Frontend", level: "Intermediate", icon: SiTypescript, color: "#3178C6" },
  { name: "React", category: "Frontend", level: "Advanced", icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", category: "Frontend", level: "Intermediate", icon: SiNextdotjs, color: "#ffffff" },
  { name: "Tailwind CSS", category: "Frontend", level: "Advanced", icon: SiTailwindcss, color: "#06B6D4" },
  
  { name: "Node.js", category: "Backend", level: "Intermediate", icon: SiNodedotjs, color: "#339933" },
  { name: "Express.js", category: "Backend", level: "Intermediate", icon: SiExpress, color: "#ffffff" },
  { name: "MongoDB", category: "Backend", level: "Intermediate", icon: SiMongodb, color: "#47A248" },
  { name: "Firebase", category: "Backend", level: "Intermediate", icon: SiFirebase, color: "#FFCA28" },
  
  { name: "Python", category: "Data Analytics", level: "Advanced", icon: SiPython, color: "#3776AB" },
  { name: "Power BI", category: "Data Analytics", level: "Advanced", icon: BarChart3, color: "#F2C811" },
  { name: "SQL", category: "Data Analytics", level: "Intermediate", icon: SiMysql, color: "#4479A1" },
  { name: "Pandas", category: "Data Analytics", level: "Intermediate", icon: SiPandas, color: "#150458" },
  { name: "NumPy", category: "Data Analytics", level: "Intermediate", icon: SiNumpy, color: "#013243" },
  
  { name: "Git", category: "Tools", level: "Advanced", icon: SiGit, color: "#F05032" },
  { name: "GitHub", category: "Tools", level: "Advanced", icon: SiGithub, color: "#ffffff" },
  { name: "VS Code", category: "Tools", level: "Advanced", icon: Code2, color: "#007ACC" },
  { name: "Figma", category: "Tools", level: "Intermediate", icon: SiFigma, color: "#F24E1E" },
  { name: "Postman", category: "Tools", level: "Intermediate", icon: SiPostman, color: "#FF6C37" },
  { name: "Vercel", category: "Tools", level: "Intermediate", icon: SiVercel, color: "#ffffff" },
];

export function Skills() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredSkills = activeTab === "All" 
    ? SKILLS 
    : SKILLS.filter(skill => skill.category === activeTab);

  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-4 md:px-6">
        <AnimatedSection>
          <div className="flex flex-col items-center text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Skills & <span className="gradient-text">Technologies</span>
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full mb-8" />
            
            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {SKILL_CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveTab(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    activeTab === category 
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" 
                      : "glass text-muted-foreground hover:text-foreground hover:bg-white/5"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </AnimatedSection>

        <motion.div 
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="group relative"
                >
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" style={{ backgroundColor: `${skill.color}30` }} />
                  <div className="glass h-full p-6 rounded-2xl border-border/50 flex flex-col items-center justify-center gap-4 hover:border-white/20 transition-colors relative z-10">
                    <Icon className="w-12 h-12 transition-transform duration-300 group-hover:scale-110" style={{ color: skill.color }} />
                    <div className="text-center">
                      <div className="font-semibold text-sm mb-1">{skill.name}</div>
                      <div className="text-[10px] text-muted-foreground uppercase tracking-wider bg-white/5 px-2 py-0.5 rounded-full inline-block">
                        {skill.level}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
