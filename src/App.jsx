import "./assets/css/index.css";

import Experience from "./pages/Experience/Experience";
import Contact from "./pages/Contact/Contact";
import Projects from "./pages/Projects/Projects";
import Header from "./pages/Header/Header";
import Hero from "./pages/Hero/Hero";
import Skills from "./pages/Skills/Skills";
import Education from "./pages/Education/Education";

export default function App() {
  return (
    <div className="scroll-smooth bg-black min-h-screen">
      
      <Header />

      {/* ONE PAGE PORTFOLIO */}
      <section id="home" className="scroll-mt-20">
        <Hero />
      </section>

      <section id="skills" className="scroll-mt-20">
        <Skills />
      </section>

      <section id="projects" className="scroll-mt-20">
        <Projects />
      </section>

      <section id="experience" className="scroll-mt-20">
        <Experience />
      </section>

      <section id="education" className="scroll-mt-20">
        <Education />
      </section>

      <section id="contact" className="scroll-mt-20">
        <Contact />
      </section>

    </div>
  );
}