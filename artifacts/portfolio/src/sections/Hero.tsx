import { motion } from "framer-motion";
import { Download, ArrowRight } from "lucide-react";
import { ParticleBackground } from "@/components/ParticleBackground";
import nixonPhoto from "@assets/IMG_20260620_232125_1781977907342.jpg";

const STATS = [
  { value: "1.5+", label: "Years Experience" },
  { value: "3+",   label: "Projects Done" },
  { value: "100%", label: "Commitment" },
];

export function Hero() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center pt-20 pb-10 overflow-hidden">
      <ParticleBackground />

      {/* Background blobs */}
      <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-violet-600/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-5 relative z-10 max-w-2xl lg:max-w-3xl">

        {/* Role pills */}
        <motion.div
          className="flex flex-wrap gap-3 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <span className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-foreground/80">
            <span className="w-2 h-2 rounded-full bg-violet-500" />
            AI Student
          </span>
          <span className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-foreground/80">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            Full Stack Developer
          </span>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight tracking-tight mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          Turning Vision{" "}
          <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">Into</span>
          <br />
          <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">Reality</span>{" "}
          With Code And
          <br />
          Design.
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-base sm:text-lg text-muted-foreground max-w-xl mb-8 leading-relaxed text-center sm:text-left"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
        >
          I am a passionate AI & Data Science student who enjoys building modern web applications and solving real world problems.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-wrap gap-4 mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
        >
          <a
            href="#"
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-blue-500 text-white font-semibold text-sm shadow-lg shadow-violet-500/30 hover:opacity-90 transition-opacity"
            data-testid="button-download-resume"
          >
            <Download className="w-4 h-4" />
            Download Resume
          </a>
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); scrollTo("#contact"); }}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-transparent border border-white/20 text-foreground font-semibold text-sm hover:bg-white/5 transition-colors"
            data-testid="button-contact"
          >
            Contact Me
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          className="flex flex-wrap gap-8 sm:gap-12 mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
        >
          {STATS.map((stat, i) => (
            <div key={i} className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-black text-foreground tracking-tight">{stat.value}</span>
              <span className="text-xs sm:text-sm text-muted-foreground mt-0.5">{stat.label}</span>
            </div>
          ))}
        </motion.div>

        {/* Profile card */}
        <motion.div
          className="rounded-3xl overflow-hidden"
          style={{ background: "linear-gradient(145deg, #2d1b69 0%, #1a103d 60%, #0f0a2a 100%)" }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7, ease: "easeOut" }}
        >
          {/* Photo */}
          <div className="flex justify-center pt-8 pb-4">
            <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-violet-400/40 shadow-xl shadow-violet-500/30">
              <img src={nixonPhoto} alt="Nixon Rathinam" className="w-full h-full object-cover object-top" />
            </div>
          </div>

          {/* Code snippet */}
          <div className="mx-5 mb-5 rounded-2xl bg-[#111827]/80 border border-white/5 p-5">
            <pre className="text-sm leading-7 font-mono">
              <span className="text-blue-400">const</span>
              <span className="text-white"> developer </span>
              <span className="text-blue-400">=</span>
              <span className="text-white"> {"{"}</span>
              {"\n"}
              <span className="text-white">  </span>
              <span className="text-violet-400">name</span>
              <span className="text-white">: </span>
              <span className="text-green-400">"Nixon Rathinam"</span>
              <span className="text-white">,</span>
              {"\n"}
              <span className="text-white">  </span>
              <span className="text-violet-400">role</span>
              <span className="text-white">: </span>
              <span className="text-green-400">"AI & Full Stack Dev"</span>
              <span className="text-white">,</span>
              {"\n"}
              <span className="text-white">  </span>
              <span className="text-violet-400">passion</span>
              <span className="text-white">: </span>
              <span className="text-green-400">"Building"</span>
              {"\n"}
              <span className="text-white">{"}"}</span>
            </pre>
          </div>

          {/* Available badge */}
          <div className="flex justify-center pb-6">
            <span className="flex items-center gap-2 text-sm text-foreground/80 font-medium">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
              </span>
              Available for work
            </span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
