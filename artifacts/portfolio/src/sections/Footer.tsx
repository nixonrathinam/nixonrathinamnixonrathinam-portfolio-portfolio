import { SiGithub, SiInstagram } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-background pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <span className="text-3xl font-bold font-mono gradient-text tracking-tighter w-fit">NR.</span>
            <p className="text-muted-foreground text-sm max-w-xs">
              Building intelligent web applications and solving real-world problems through clean code and creative design.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#home" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-primary transition-colors">About</a></li>
              <li><a href="#skills" className="hover:text-primary transition-colors">Skills</a></li>
              <li><a href="#projects" className="hover:text-primary transition-colors">Projects</a></li>
              <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-bold text-foreground mb-4">Connect</h4>
            <div className="flex gap-4">
              <a href="https://github.com/nixonrathinam" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground transition-colors p-2 rounded-full bg-white/5 hover:bg-white/10">
                <SiGithub className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com/in/nixonrathinam" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground transition-colors p-2 rounded-full bg-white/5 hover:bg-white/10">
                <FaLinkedin className="w-5 h-5" />
              </a>
              <a href="https://instagram.com/nixonrathinam" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground transition-colors p-2 rounded-full bg-white/5 hover:bg-white/10">
                <SiInstagram className="w-5 h-5" />
              </a>
              <a href="mailto:nixonrathinam@gmail.com" className="text-muted-foreground hover:text-foreground transition-colors p-2 rounded-full bg-white/5 hover:bg-white/10">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Nixon Rathinam. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with <span className="text-primary">React</span> & <span className="text-secondary">Framer Motion</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
