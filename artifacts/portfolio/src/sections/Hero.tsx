import { motion } from "framer-motion";
import { Download, Mail } from "lucide-react";
import { SiGithub, SiInstagram } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { useTypingEffect } from "@/hooks/use-typing-effect";
import { Button } from "@/components/ui/button";
import { ParticleBackground } from "@/components/ParticleBackground";
import { AnimatedSection } from "@/components/AnimatedSection";

const TITLES = [
  "AI & Data Science Student",
  "Full Stack Developer",
  "AI Enthusiast",
  "UI/UX Designer",
];

export function Hero() {
  const { text: typedText, typing } = useTypingEffect(TITLES, 100, 50, 2000);

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <ParticleBackground />
      
      {/* Decorative Blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] mix-blend-screen animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[128px] mix-blend-screen animate-pulse delay-1000" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <AnimatedSection delay={0.2} className="flex flex-col gap-6">
            <motion.p 
              className="text-lg md:text-xl text-muted-foreground font-mono"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              Hello, I'm
            </motion.p>
            
            <motion.h1 
              className="text-5xl md:text-7xl font-extrabold tracking-tight"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <span className="gradient-text">Nixon Rathinam</span>
            </motion.h1>

            <motion.div 
              className="text-2xl md:text-4xl font-bold h-12"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              {typedText}
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
                className="inline-block ml-[2px] w-[3px] h-[1em] bg-primary align-middle"
              />
            </motion.div>

            <motion.p 
              className="text-lg text-muted-foreground max-w-xl"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
            >
              Passionate about building intelligent web applications and solving real-world problems through technology.
            </motion.p>

            <motion.div 
              className="flex flex-wrap gap-4 pt-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <Button size="lg" className="rounded-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity text-white border-0">
                <Download className="mr-2 h-5 w-5" />
                Download Resume
              </Button>
              <Button size="lg" variant="outline" className="rounded-full glass hover:bg-white/10">
                Contact Me
              </Button>
            </motion.div>

            <motion.div 
              className="flex items-center gap-6 pt-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <SocialLink href="https://github.com/nixonrathinam" icon={<SiGithub className="h-6 w-6" />} label="GitHub" />
              <SocialLink href="https://linkedin.com/in/nixonrathinam" icon={<FaLinkedin className="h-6 w-6" />} label="LinkedIn" />
              <SocialLink href="https://instagram.com/nixonrathinam" icon={<SiInstagram className="h-6 w-6" />} label="Instagram" />
              <SocialLink href="mailto:nixonrathinam@gmail.com" icon={<Mail className="h-6 w-6" />} label="Email" />
            </motion.div>
          </AnimatedSection>

          <AnimatedSection delay={0.4} className="relative hidden lg:flex justify-center items-center">
            <div className="relative w-80 h-80 md:w-[450px] md:h-[450px] flex items-center justify-center">
              {/* Outer rings */}
              <motion.div 
                className="absolute inset-0 rounded-full border border-primary/20"
                animate={{ rotate: 360, scale: [1, 1.05, 1] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
              <motion.div 
                className="absolute inset-4 rounded-full border border-secondary/20 border-dashed"
                animate={{ rotate: -360, scale: [1, 1.02, 1] }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              />
              <motion.div 
                className="absolute inset-8 rounded-full border border-primary/10"
                animate={{ rotate: 180, scale: [1, 1.08, 1] }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              />
              
              {/* Profile Image Container */}
              <div className="relative w-56 h-56 md:w-80 md:h-80 rounded-full overflow-hidden glass flex items-center justify-center border border-white/20 shadow-[0_0_40px_rgba(59,130,246,0.3)]">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20" />
                <span className="text-8xl font-black gradient-text tracking-tighter drop-shadow-lg relative z-10 font-mono">NR</span>
              </div>

              {/* Floating Badges */}
              <FloatingBadge label="AI" className="top-10 right-10" delay={0} />
              <FloatingBadge label="React" className="bottom-20 right-0" delay={1.5} />
              <FloatingBadge label="Python" className="bottom-10 left-10" delay={0.8} />
              <FloatingBadge label="TS" className="top-20 left-0" delay={2.2} />
            </div>
          </AnimatedSection>

        </div>
      </div>
    </section>
  );
}

function SocialLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-muted-foreground hover:text-primary transition-colors duration-300 hover:scale-110 transform"
      aria-label={label}
    >
      {icon}
    </a>
  );
}

function FloatingBadge({ label, className, delay }: { label: string; className: string; delay: number }) {
  return (
    <motion.div
      className={`absolute ${className} px-4 py-2 rounded-full glass font-mono text-sm font-medium border border-white/10 shadow-lg`}
      animate={{ y: [-10, 10, -10] }}
      transition={{ duration: 4, repeat: Infinity, delay, ease: "easeInOut" }}
    >
      {label}
    </motion.div>
  );
}
