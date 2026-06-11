import { Download, Mail, Code, Server, Database, BarChart3, Linkedin, Github, Instagram } from 'lucide-react';
import { useRouter } from '../routerContext.js';
import Cubes from "./Cubes";
import Shuffle from "./Shuffletext";
import TextType from "./TextType";

export default function Home() {
  const { navigate } = useRouter();

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/AbhinavResume.pdf';
    link.download = 'AbhinavResume.pdf';
    link.click();
  };

  const SkillSvg = ({ path, viewBox = '0 0 384 512', size = 40, className = '' }) => (
    <svg
      width={size}
      height={size}
      viewBox={viewBox}
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d={path}></path>
    </svg>
  );

  const SkillImg = ({ src, size = 40, className = '', alt = '' }) => (
    <img
      src={src}
      width={size}
      height={size}
      alt={alt}
      className={`object-contain ${className}`}
      style={{
        filter: 'brightness(0) saturate(100%) invert(84%) sepia(55%) saturate(3000%) hue-rotate(0deg) brightness(102%) contrast(102%)',
        willChange: 'filter',
      }}
      loading="lazy"
      referrerPolicy="no-referrer"
    />
  );

  const skills = [
    {
      name: 'HTML5',
      svg: {
        viewBox: '0 0 384 512',
        path: 'M0 32l34.9 395.8L191.5 480l157.6-52.2L384 32H0zm308.2 127.9H124.4l4.1 49.4h175.6l-13.6 148.4-97.9 27v.3h-1.1l-98.7-27.3-6-75.8h47.7L138 320l53.5 14.5 53.7-14.5 6-62.2H84.3L71.5 112.2h241.1l-4.4 47.7z'
      }
    },
    {
      name: 'CSS3',
      svg: {
        viewBox: '0 0 384 512',
        path: 'M0 32l34.9 395.8L192 480l157.1-52.2L384 32H0zm313.1 80l-4.8 47.3L193 208.6l-.3.1h111.5l-12.8 146.6-98.2 28.7-98.8-29.2-6.4-73.9h48.9l3.2 38.3 52.6 13.3 54.7-15.4 3.7-61.6-166.3-.5v-.1l-.2.1-3.6-46.3L193.1 162l6.5-2.7H76.7L70.9 112h242.2z'
      }
    },
    {
      name: 'JavaScript',
      svg: {
        viewBox: '0 0 448 512',
        path: 'M0 32v448h448V32H0zm243.8 349.4c0 43.6-25.6 63.5-62.9 63.5-33.7 0-53.2-17.4-63.2-38.5l34.3-20.7c6.6 11.7 12.6 21.6 27.1 21.6 13.8 0 22.6-5.4 22.6-26.5V237.7h42.1v143.7zm99.6 63.5c-39.1 0-64.4-18.6-76.7-43l34.3-19.8c9 14.7 20.8 25.6 41.5 25.6 17.4 0 28.6-8.7 28.6-20.8 0-14.4-11.4-19.5-30.7-28l-10.5-4.5c-30.4-12.9-50.5-29.2-50.5-63.5 0-31.6 24.1-55.6 61.6-55.6 26.8 0 46 9.3 59.8 33.7L368 290c-7.2-12.9-15-18-27.1-18-12.3 0-20.1 7.8-20.1 18 0 12.6 7.8 17.7 25.9 25.6l10.5 4.5c35.8 15.3 55.9 31 55.9 66.2 0 37.8-29.8 58.6-69.7 58.6z'
      }
    },
    {
      name: 'React',
      svg: {
        viewBox: '0 0 384 512',
        path: 'M0 32l34.9 395.8L192 480l157.1-52.2L384 32H0zm313.1 80l-4.8 47.3L193 208.6l-.3.1h111.5l-12.8 146.6-98.2 28.7-98.8-29.2-6.4-73.9h48.9l3.2 38.3 52.6 13.3 54.7-15.4 3.7-61.6-166.3-.5v-.1l-.2.1-3.6-46.3L193.1 162l6.5-2.7H76.7L70.9 112h242.2z'
      }
    },
    {
      name: 'Tailwind',
      svg: {
        viewBox: '0 0 24 24',
        path: 'M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z'
      }
    },
    { name: 'Vite', img: 'https://logospng.org/download/vite-js/vite-js-4096-logo.png' },
    { name: 'Python', img: 'https://brandslogos.com/wp-content/uploads/images/large/python-logo.png' },
    { name: 'Django', img: 'https://cdn.freebiesupply.com/logos/large/2x/django-logo-png-transparent.png' },
    { name: 'SQL', icon: Database },
    { name: 'MySQL', img: 'https://cdn.freebiesupply.com/logos/large/2x/mysql-5-logo-png-transparent.png' },
    { name: 'Power BI', icon: BarChart3 },
  ];

  return (
    <section className="min-h-screen flex items-center justify-center px-4 pt-20">
      <div className="max-w-6xl mx-auto w-full">
      <div className="grid md:grid-cols-2 gap-12 items-center">

{/* LEFT SIDE TEXT */}
<div className="order-2 md:order-1">
  <div className="mb-6">
    <div className="text-yellow-400 text-xl mb-4 font-medium leading-relaxed">
    <TextType
  text={["Hello, I'm"]}
  typingSpeed={75}
  showCursor
  cursorCharacter="_"
  deletingSpeed={0}
  pauseDuration={0}
  loop={false}
/></div>
    {/* <p className="text-yellow-400 text-xl mb-4 font-medium">Hello, I'm</p> */}
    <Shuffle
  text="Abhinav P"
  tag="h1"
  className="font-inter text-6xl md:text-7xl font-light tracking-wide mb-2"
  shuffleDirection="right"
  duration={0.35}
  animationMode="evenodd"
  shuffleTimes={1}
  ease="power3.out"
  stagger={0.03}
  threshold={0.1}
  triggerOnce={true}
  triggerOnHover
/>

<div className="text-xl text-yellow-400 leading-relaxed mb-6">
  <TextType 
    text={["Software Engineer | Full Stack Developer | AI Enthusiast"]}
    typingSpeed={75}
    pauseDuration={1500}
    showCursor
    cursorCharacter="_"
  />
</div>

<p className="text-gray-400 text-lg leading-relaxed max-w-xl">
  Passionate about building scalable web applications with expertise in Python,
  Django, React, and modern web technologies. Creating innovative solutions
  with AI, data analytics, and full-stack development.
</p></div>

  <div className="flex space-x-4 mb-8">
    <a href="mailto:abhinavputhenveetil@gmail.com" className="p-4 bg-gray-900 rounded-lg hover:bg-yellow-400 hover:text-black transition-all border border-gray-800 hover:border-yellow-400"><Mail size={24} /></a>
    <a href="https://www.linkedin.com/in/abhinav-p-2400072bb" target="_blank" rel="noopener noreferrer" className="p-4 bg-gray-900 rounded-lg hover:bg-yellow-400 hover:text-black transition-all border border-gray-800 hover:border-yellow-400"><Linkedin size={24} /></a>
    <a href="https://github.com/Abhinav540" target="_blank" rel="noopener noreferrer" className="p-4 bg-gray-900 rounded-lg hover:bg-yellow-400 hover:text-black transition-all border border-gray-800 hover:border-yellow-400"><Github size={24} /></a>
    <a href="https://www.instagram.com/abhiiiinav__?igsh=N2x6dzJsaTVoN2M5&utm_source=qr" target="_blank" rel="noopener noreferrer" className="p-4 bg-gray-900 rounded-lg hover:bg-yellow-400 hover:text-black transition-all border border-gray-800 hover:border-yellow-400"><Instagram size={24} /></a>
  </div>

  <div className="flex flex-wrap gap-4">
    <button onClick={handleDownloadResume} className="flex items-center space-x-2 bg-yellow-400 hover:bg-yellow-300 text-black px-8 py-4 rounded-lg transition-all font-semibold text-lg shadow-lg shadow-yellow-500/30">
      <Download size={22} />
      <span>Download Resume</span>
    </button>

    <button onClick={() => navigate('/contact')} className="flex items-center space-x-2 bg-transparent border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black px-8 py-4 rounded-lg transition-all font-semibold text-lg">
      <Mail size={22} />
      <span>Contact Me</span>
    </button>
  </div>
</div>

{/* RIGHT SIDE CUBES */}
<div className="order-1 md:order-2 hidden md:flex justify-center items-center ">
  <Cubes
    gridSize={8}
    maxAngle={45}
    radius={3}
    borderStyle="1px solid #facc15 "
    faceColor="#020617"
    rippleColor="#facc15"
    rippleSpeed={1.5}
    autoAnimate
  />
</div>

</div>

        <div className="mt-20">
          <h3 className="text-3xl font-bold text-center mb-12"><span className="text-yellow-400">Skills &</span> Technologies</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {skills.map((skill) => {
              return (
                <div key={skill.name} className="flex flex-col items-center space-y-3 p-6 bg-gray-900 rounded-xl hover:bg-gray-800 transition-all border border-gray-800 hover:border-yellow-400 hover:scale-105 group">
                  {skill.svg ? (
                    <SkillSvg
                      path={skill.svg.path}
                      viewBox={skill.svg.viewBox}
                      className="text-yellow-400 group-hover:scale-110 transition-transform"
                    />
                  ) : skill.img ? (
                    <SkillImg
                      src={skill.img}
                      alt={`${skill.name} logo`}
                      className="h-10 w-10 group-hover:scale-110 transition-transform"
                    />
                  ) : (
                    (() => {
                      const Icon = skill.icon || Code;
                      return <Icon size={40} className="text-yellow-400 group-hover:scale-110 transition-transform" />;
                    })()
                  )}
                  <span className="text-sm text-gray-300 font-medium">{skill.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
