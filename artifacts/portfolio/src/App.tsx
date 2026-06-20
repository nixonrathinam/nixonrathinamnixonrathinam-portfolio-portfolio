import { ThemeProvider } from "@/components/ThemeProvider";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CustomCursor } from "@/components/CustomCursor";
import { PageLoader } from "@/components/PageLoader";
import { Navbar } from "@/components/Navbar";
import { ScrollToTop } from "@/components/ScrollToTop";

import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Education } from "@/sections/Education";
import { Skills } from "@/sections/Skills";
import { Services } from "@/sections/Services";
import { Projects } from "@/sections/Projects";
import { Experience } from "@/sections/Experience";
import { Certifications } from "@/sections/Certifications";
import { Achievements } from "@/sections/Achievements";
import { Testimonials } from "@/sections/Testimonials";
import { Contact } from "@/sections/Contact";
import { Footer } from "@/sections/Footer";

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} forcedTheme="dark">
      <TooltipProvider>
        <PageLoader />
        <CustomCursor />
        <Navbar />
        
        <main className="min-h-screen bg-background">
          <Hero />
          <About />
          <Education />
          <Skills />
          <Services />
          <Projects />
          <Experience />
          <Certifications />
          <Achievements />
          <Testimonials />
          <Contact />
        </main>
        
        <Footer />
        <ScrollToTop />
        <Toaster />
      </TooltipProvider>
    </ThemeProvider>
  );
}

export default App;
