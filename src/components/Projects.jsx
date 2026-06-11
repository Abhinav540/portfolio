import { ExternalLink, Github } from 'lucide-react';
import ethicalAI from "../assets/EthicalAI.png";
import expenseTracker from "../assets/Expensetracker.png";
import movieWatchlist from "../assets/Moviewatchlist.png";
import dressCode from "../assets/Dresscode.png";
import todoList from "../assets/Todo.png";
import portfolio from "../assets/Portfolio.png";
import fresherAssist from "../assets/FresherAssist.png";
export default function Projects() {
  const projects = [
    {
      title: 'Fresher Assist',
      description: 'A career launch platform with focused workspaces for students, companies, and colleges to discover internships, post openings, and coordinate applications.',
      tech: ['React', 'Vite', 'Tailwind CSS', 'Responsive UI'],
      image: fresherAssist,
      github: 'https://github.com/Abhinav540/Fresher-Assistant',
      live: 'https://fresherassist.com/'
    },
    {
      title: 'Ethical AI for Recruitment',
      description: 'AI-powered recruitment system with resume screening, face/voice recognition, and sentiment analysis to reduce biases and improve candidate selection.',
      tech: ['Python', 'Django', 'Flutter', 'MySQL', 'NLP'],
      image: ethicalAI,
      github: 'https://github.com/Abhinav540/Ethical-AI-for-Recruitment',
     
    },
    {
      title: 'Expense Tracker',
      description: 'An expense tracker system helps users monitor, categorize, and analyze expenses efficiently, enabling better financial management, budgeting, and insights into spending patterns to support informed financial decisions.',
      tech: ['Python', 'Django', 'MySQL', 'NLP'],
      image: expenseTracker,
     
    },
    {
      title: 'Movie Watchlist',
      description: 'A modern, responsive movie browsing and watchlist web application built with React, Vite, Tailwind CSS, and The Movie Database (TMDB) API.',
      tech: ['React', 'Vite', 'Tailwind CSS', 'The Movie Database (TMDB) API'],
      image: movieWatchlist,
      github: 'https://github.com/Abhinav540/movie-watchlist',
      live: 'https://movie-watchlist-henna-seven.vercel.app/'
    },
    {
      title: 'DRESS CODE – Fashion E-Commerce Web App',
      description: 'A stylish and modern React-based e-commerce website for exploring, viewing, and purchasing fashion products.This project demonstrates a complete fashion shopping experience from browsing items to managing user profiles — built with React, modern CSS animations, and REST API integration',
      tech: ['React', 'CSS', 'JavaScript', 'REST API'],
      image: dressCode,
      github: 'https://github.com/Abhinav540/Fashion-E-Commerce-App',
      live: 'fashion-e-commerce-app-rop6-fk8ccnmbl-abhinav-ps-projects.vercel.app'
    },
    {
    title: 'To Do List',
      description: 'A simple To-Do List application built with React, CSS, and JavaScript with spotify color theme and dark mode and a galaxy animation',
      tech: ['React', 'CSS', 'JavaScript'],
      image: todoList,
      github: 'https://github.com/Abhinav540/To-Do-List',
      live: 'https://abhinav540.github.io/TO-DO-LIST/'
  },
  {
    title: 'Personal Portfolio',
      description: 'A personal portfolio website built with React, Vite, Tailwind CSS, and Framer Motion with a smooth scroll effect and a responsive design',
      tech: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
      image: portfolio,
      github: 'https://github.com/Abhinav540/portfolio',
     
  }
  ];
  

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-7xl mx-auto w-full">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">My <span className="text-yellow-400">Projects</span></h2>
        <div className="h-1 w-32 bg-yellow-400 mx-auto mb-12"></div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-yellow-400 transition-all group">
              <div className="relative overflow-hidden">
                <img src={project.image} alt={project.title} className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-yellow-400 group-hover:text-yellow-300 transition-colors">{project.title}</h3>
                <p className="text-gray-400 mb-4 leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="px-3 py-1 bg-gray-800 text-yellow-400 text-sm rounded-full border border-gray-700">{tech}</span>
                  ))}
                </div>

                <div className="flex space-x-4">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center space-x-2 bg-gray-800 hover:bg-gray-700 px-4 py-3 rounded-lg transition-all flex-1 border border-gray-700 hover:border-yellow-400">
                      <Github size={20} />
                      <span>Code</span>
                    </a>
                  )}
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center space-x-2 bg-yellow-400 hover:bg-yellow-300 text-black px-4 py-3 rounded-lg transition-all flex-1 font-semibold">
                      <ExternalLink size={20} />
                      <span>Live</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


