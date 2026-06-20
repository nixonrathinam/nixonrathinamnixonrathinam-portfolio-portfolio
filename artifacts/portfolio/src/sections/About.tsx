import { AnimatedSection } from "@/components/AnimatedSection";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-4 md:px-6">
        <AnimatedSection>
          <div className="flex flex-col items-center text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              About <span className="gradient-text">Me</span>
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full" />
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <AnimatedSection delay={0.2}>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                I'm Nixon Rathinam, a B.Tech Artificial Intelligence and Data Science student passionate about building intelligent web applications and solving real-world problems through technology.
              </p>
              <p>
                I focus on Full Stack Development, Artificial Intelligence, Data Analytics, Power BI, UI/UX Design and Cloud Technologies.
              </p>
              <p className="font-medium text-foreground">
                My goal is to become a highly skilled Software Engineer and AI Developer.
              </p>
            </div>
            
            <div className="mt-10 space-y-6">
              <SkillBar name="Full Stack Development" percentage={85} />
              <SkillBar name="Artificial Intelligence" percentage={80} />
              <SkillBar name="Data Analytics" percentage={75} />
              <SkillBar name="UI/UX Design" percentage={70} />
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <StatCard value="1+" label="Years" subLabel="Experience" delay={0.3} />
            <StatCard value="B.Tech" label="AI & DS" subLabel="CARE College" delay={0.4} />
            <StatCard value="6+" label="Projects" subLabel="Built" delay={0.5} />
            <StatCard value="20+" label="Technologies" subLabel="Mastered" delay={0.6} />
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillBar({ name, percentage }: { name: string; percentage: number }) {
  return (
    <div>
      <div className="flex justify-between mb-2">
        <span className="font-medium">{name}</span>
        <span className="text-muted-foreground">{percentage}%</span>
      </div>
      <div className="h-2 w-full bg-secondary/20 rounded-full overflow-hidden">
        <motion.div 
          className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
          initial={{ width: 0 }}
          whileInView={{ width: `${percentage}%` }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        />
      </div>
    </div>
  );
}

function StatCard({ value, label, subLabel, delay }: { value: string; label: string; subLabel: string; delay: number }) {
  return (
    <AnimatedSection delay={delay}>
      <motion.div whileHover={{ y: -5 }}>
        <Card className="glass border-border/50 text-center h-full flex flex-col justify-center">
          <CardContent className="pt-6 pb-6">
            <div className="text-4xl font-bold gradient-text mb-2 font-mono">{value}</div>
            <div className="font-semibold text-lg">{label}</div>
            <div className="text-sm text-muted-foreground">{subLabel}</div>
          </CardContent>
        </Card>
      </motion.div>
    </AnimatedSection>
  );
}
