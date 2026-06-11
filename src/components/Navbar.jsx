import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { useRouter } from '../routerContext.js';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { currentPath, navigate } = useRouter();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/AbhinavResume.pdf';
    link.download = 'AbhinavResume.pdf';
    link.click();
  };

  const isActive = (path) => currentPath === path;

  const NavLink = ({ to, children }) => (
    <button
      onClick={() => { navigate(to); setIsMenuOpen(false); }}
      className={`capitalize transition-all text-lg ${
        isActive(to) ? 'text-yellow-400 font-semibold' : 'text-gray-300 hover:text-yellow-400'
      }`}
    >
      {children}
    </button>
  );

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/95 backdrop-blur-md shadow-lg shadow-yellow-500/10' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <button onClick={() => navigate('/')} className="text-3xl font-bold">
            <span className="text-yellow-400 text-xl">&lt;</span>
            <span className="text-white font-inter text-xl font-light tracking-wide">Portfolio</span>
            <span className="text-yellow-400 text-xl">&gt;</span>
          </button>

          <div className="hidden md:flex space-x-8 items-center">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/projects">Projects</NavLink>
            <NavLink to="/contact">Contact</NavLink>
            <button
              onClick={handleDownloadResume}
              className="flex items-center space-x-2 bg-yellow-400 hover:bg-yellow-300 text-black px-6 py-3 rounded-lg transition-all font-semibold shadow-lg shadow-yellow-500/30 hover:shadow-yellow-500/50"
            >
              <Download size={20} />
              <span>Resume</span>
            </button>
          </div>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-yellow-400">
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-gray-900/98 backdrop-blur-md border-t border-yellow-500/20">
          <div className="px-4 py-6 space-y-4">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/projects">Projects</NavLink>
            <NavLink to="/contact">Contact</NavLink>
            <button
              onClick={handleDownloadResume}
              className="flex items-center space-x-2 bg-yellow-400 hover:bg-yellow-300 text-black px-6 py-3 rounded-lg transition-all w-full justify-center font-semibold"
            >
              <Download size={20} />
              <span>Download Resume</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}


