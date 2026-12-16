import Navbar from "./components/Navbar.jsx";
import HomeSection from "./components/HomeSection.jsx";
import AboutSection from "./components/AboutSection.jsx";
import ProjectSection from "./components/ProjectSection.jsx";
import JourneySection from "./components/JourneySection.jsx";
import SkillSection from "./components/SkillSection.jsx";
import ContactSection from "./components/ContactSection.jsx";
import "./App.css";

function App() {
  return (
    <div className="relative w-full min-h-screen overflow-x-hidden bg-slate-950 text-slate-100">
      {/* Ambient Background Effects */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-0 bg-grid-pattern opacity-60" />
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-teal-500/15 blur-[120px]" />
        <div className="absolute top-1/3 -right-40 h-[28rem] w-[28rem] rounded-full bg-cyan-500/10 blur-[140px]" />
        <div className="absolute bottom-0 left-1/4 h-96 w-96 rounded-full bg-indigo-500/10 blur-[130px]" />
      </div>

      <Navbar />

      {/* Main Content */}
      <main className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <HomeSection />
        <AboutSection />
        <ProjectSection />
        <JourneySection />
        <SkillSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-slate-950/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="text-slate-200 font-semibold">Ahmad Rozaq Ubaidillah</span>. All rights reserved.
          </p>
          <p className="font-mono-code text-xs text-slate-500">
            Built with React, Tailwind CSS & Framer Motion
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
