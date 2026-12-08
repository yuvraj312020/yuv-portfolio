import { useEffect, useState } from 'react';
import PageLoader from './components/PageLoader';
import CustomCursor from './components/CustomCursor';
import BackgroundField from './components/BackgroundField';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TerminalIntro from './components/TerminalIntro';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import BeyondCoding from './components/BeyondCoding';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('yuvraj-theme');
    return saved ? saved === 'dark' : true;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('yuvraj-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('yuvraj-theme', 'light');
    }
  }, [isDark]);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 700);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen text-slate-900 dark:text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <PageLoader isLoading={isLoading} onSkip={() => setIsLoading(false)} />
      <CustomCursor />
      <BackgroundField isDark={isDark} />

      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main id="main-content">
        <Hero isDark={isDark} onOpenResume={() => setResumeOpen(true)} />
        <TerminalIntro />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Achievements />
        <BeyondCoding />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
