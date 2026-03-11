import { Mail, Linkedin, Github, Instagram } from 'lucide-react';

export default function Contact() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-4xl mx-auto text-center w-full">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Get In <span className="text-yellow-400">Touch</span></h2>
        <div className="h-1 w-32 bg-yellow-400 mx-auto mb-8"></div>

        <p className="text-gray-300 text-xl mb-12 leading-relaxed max-w-2xl mx-auto">
          I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. 
          Whether it's full-stack development, AI solutions, or data analytics - let's connect!
        </p>

        <div className="bg-gray-900 rounded-xl p-12 border border-gray-800 mb-8">
          <a href="mailto:abhinavputhenveetil@gmail.com" className="inline-flex items-center space-x-4 bg-yellow-400 hover:bg-yellow-300 text-black px-12 py-6 rounded-lg transition-all font-bold text-xl shadow-lg shadow-yellow-500/30 hover:shadow-yellow-500/50 hover:scale-105">
            <Mail size={28} />
            <span>Send Me an Email</span>
          </a>

          <div className="mt-12 flex justify-center space-x-6">
            <a href="https://www.linkedin.com/in/abhinav-p-2400072bb" target="_blank" rel="noopener noreferrer" className="p-4 bg-gray-800 rounded-lg text-gray-400 hover:bg-yellow-400 hover:text-black transition-all border border-gray-700 hover:border-yellow-400"><Linkedin size={32} /></a>
            <a href="https://github.com/Abhinav540" target="_blank" rel="noopener noreferrer" className="p-4 bg-gray-800 rounded-lg text-gray-400 hover:bg-yellow-400 hover:text-black transition-all border border-gray-700 hover:border-yellow-400"><Github size={32} /></a>
            <a href="https://instagram.com/abhinavp" target="_blank" rel="noopener noreferrer" className="p-4 bg-gray-800 rounded-lg text-gray-400 hover:bg-yellow-400 hover:text-black transition-all border border-gray-700 hover:border-yellow-400"><Instagram size={32} /></a>
            <a href="mailto:abhinavputhenveetil@gmail.com" className="p-4 bg-gray-800 rounded-lg text-gray-400 hover:bg-yellow-400 hover:text-black transition-all border border-gray-700 hover:border-yellow-400"><Mail size={32} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}


