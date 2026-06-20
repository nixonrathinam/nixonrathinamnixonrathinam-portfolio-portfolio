import { AnimatedSection } from "@/components/AnimatedSection";
import { Briefcase, Trophy, Terminal, Award } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const EXPERIENCE_DATA = {
  internships: [
    {
      title: "Frontend Development Intern",
      company: "Tech Solutions Inc.",
      date: "May 2024 - Aug 2024",
      description: "Developed responsive web interfaces using React and Tailwind CSS. Collaborated with the design team to implement pixel-perfect UI components.",
    },
    {
      title: "Data Science Intern",
      company: "DataCorp",
      date: "Jan 2024 - Apr 2024",
      description: "Assisted in cleaning and analyzing large datasets using Python and Pandas. Created interactive dashboards in Power BI.",
    }
  ],
  workshops: [
    {
      title: "Advanced Web Development Bootcamp",
      company: "CodeAcademy",
      date: "2024",
      description: "Intensive 4-week bootcamp covering advanced React patterns, state management, and full-stack integration.",
    },
    {
      title: "AI & Machine Learning Workshop",
      company: "Google Developers Group",
      date: "2023",
      description: "Hands-on workshop building neural networks using TensorFlow and deploying ML models via APIs.",
    }
  ],
  hackathons: [
    {
      title: "Smart India Hackathon",
      company: "Govt of India",
      date: "2024",
      description: "Developed an AI-powered solution for urban traffic management. Reached the final stages of the national competition.",
    },
    {
      title: "College Tech Fest Hackathon",
      company: "CARE College of Engineering",
      date: "2023",
      description: "Winner. Built a student management dashboard with real-time analytics and attendance tracking.",
    }
  ]
};

export function Experience() {
  return (
    <section id="experience" className="py-24 relative bg-background/50">
      <div className="container mx-auto px-4 md:px-6">
        <AnimatedSection>
          <div className="flex flex-col items-center text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Experience</h2>
            <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full" />
          </div>
        </AnimatedSection>

        <div className="max-w-4xl mx-auto">
          <Tabs defaultValue="internships" className="w-full">
            <AnimatedSection delay={0.1}>
              <TabsList className="grid w-full grid-cols-3 h-auto p-1 bg-black/20 border border-white/5 rounded-xl mb-8">
                <TabsTrigger value="internships" className="py-3 rounded-lg data-[state=active]:bg-primary/20 data-[state=active]:text-primary flex items-center justify-center gap-1 sm:gap-2">
                  <Briefcase className="w-4 h-4 shrink-0" />
                  <span className="hidden sm:inline text-sm">Internships</span>
                </TabsTrigger>
                <TabsTrigger value="workshops" className="py-3 rounded-lg data-[state=active]:bg-primary/20 data-[state=active]:text-primary flex items-center justify-center gap-1 sm:gap-2">
                  <Terminal className="w-4 h-4 shrink-0" />
                  <span className="hidden sm:inline text-sm">Workshops</span>
                </TabsTrigger>
                <TabsTrigger value="hackathons" className="py-3 rounded-lg data-[state=active]:bg-primary/20 data-[state=active]:text-primary flex items-center justify-center gap-1 sm:gap-2">
                  <Trophy className="w-4 h-4 shrink-0" />
                  <span className="hidden sm:inline text-sm">Hackathons</span>
                </TabsTrigger>
              </TabsList>
            </AnimatedSection>

            {Object.entries(EXPERIENCE_DATA).map(([key, items]) => (
              <TabsContent key={key} value={key} className="mt-0">
                <div className="space-y-6">
                  {items.map((item, index) => (
                    <AnimatedSection key={index} delay={index * 0.1 + 0.2}>
                      <div className="glass p-6 rounded-2xl border-border/50 hover:border-primary/30 transition-colors">
                        <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                          <div>
                            <h3 className="text-xl font-bold text-foreground">{item.title}</h3>
                            <p className="text-primary font-medium">{item.company}</p>
                          </div>
                          <span className="inline-block px-3 py-1 bg-white/5 text-sm font-medium rounded-full w-fit">
                            {item.date}
                          </span>
                        </div>
                        <p className="text-muted-foreground leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </AnimatedSection>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </section>
  );
}
