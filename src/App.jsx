import { useEffect, useRef } from 'react';
import Navbar from './components/Navbar.jsx';
import Home from './components/Home.jsx';
import About from './components/About.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import { Router } from './router.jsx';
import { useRouter } from './routerContext.js';

export default function App() {
  return (
    <Router>
      <Page />
    </Router>
  );
}

function Page() {
  const { currentPath, navigate } = useRouter();
  const programmaticScrollRef = useRef(false);
  const debounceRef = useRef(0);

  // Smooth scroll when route changes (programmatic)
  useEffect(() => {
    const pathToId = { '/': 'home', '/about': 'about', '/projects': 'projects', '/contact': 'contact' };
    const targetId = pathToId[currentPath] || 'home';
    const el = document.getElementById(targetId);
    if (!el) return;

    programmaticScrollRef.current = true;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    const t = setTimeout(() => { programmaticScrollRef.current = false; }, 700);
    return () => clearTimeout(t);
  }, [currentPath]);

  // Scroll spy – updates navbar active item while user scrolls
  useEffect(() => {
    const sections = [
      { id: 'home', path: '/' },
      { id: 'about', path: '/about' },
      { id: 'projects', path: '/projects' },
      { id: 'contact', path: '/contact' },
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        if (programmaticScrollRef.current) return;
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const now = Date.now();
        if (now - debounceRef.current < 200) return;
        debounceRef.current = now;
        const match = sections.find((s) => s.id === visible.target.id);
        if (match) navigate(match.path);
      },
      { root: null, rootMargin: '-45% 0px -45% 0px', threshold: [0.25, 0.5, 0.75] }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [navigate]);

  return (
    <div className="bg-black text-white min-h-screen">
      <Navbar />

      {/* Snap scrolling layout, no extra flex wrappers */}
      <main className="pt-20 snap-y snap-mandatory">
        <section id="home" className="scroll-mt-24 snap-start min-h-screen w-full">
          <Home />
        </section>
        <section id="about" className="scroll-mt-24 snap-start min-h-screen w-full">
          <About />
        </section>
        <section id="projects" className="scroll-mt-24 snap-start min-h-screen w-full">
          <Projects />
        </section>
        <section id="contact" className="scroll-mt-24 snap-start min-h-screen w-full">
          <Contact />
        </section>
      </main>

      <Footer />
    </div>
  );
}
