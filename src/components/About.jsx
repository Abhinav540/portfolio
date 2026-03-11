import { Download, Mail, Phone, MapPin } from 'lucide-react';
import { ParticleCard } from "./MagicBento";

export default function About() {
  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/AbhinavResume.pdf';
    link.download = 'AbhinavResume.pdf';
    link.click();
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
          About <span className="text-yellow-400">Me</span>
        </h2>

        <div className="h-1 w-32 bg-yellow-400 mx-auto mb-12"></div>

        <div className="grid md:grid-cols-2 gap-12">

          {/* LEFT COLUMN */}
          <div className="space-y-6">

            {/* EDUCATION CARD */}
            <ParticleCard
              className="bg-gray-900 rounded-xl p-6 border border-gray-800 hover:border-yellow-400 transition-all"
              glowColor="255,204,0"
              particleCount={10}
            >
              <h3 className="text-2xl font-bold text-yellow-400 mb-4">Education</h3>

              <div className="space-y-4">
                <div>
                  <h4 className="text-lg font-semibold text-white">
                    B. Tech Computer Science
                  </h4>
                  <p className="text-gray-400">
                    APJ Abdul Kalam Technological University
                  </p>
                  <p className="text-gray-500 text-sm">
                    2021 - 2025
                  </p>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-white">
                    Higher Secondary Education
                  </h4>
                  <p className="text-gray-400">
                    State Board of Kerala (Computer Science)
                  </p>
                  <p className="text-gray-500 text-sm">
                    2019 - 2021
                  </p>
                </div>
              </div>
            </ParticleCard>


            {/* CONTACT CARD */}
            <ParticleCard
              className="bg-gray-900 rounded-xl p-6 border border-gray-800 hover:border-yellow-400 transition-all"
              glowColor="255,204,0"
            >
              <h3 className="text-2xl font-bold text-yellow-400 mb-4">
                Contact Info
              </h3>

              <div className="space-y-3">

                <div className="flex items-center space-x-3 text-gray-400">
                  <Mail size={20} className="text-yellow-400" />
                  <span className="text-sm">
                    abhinavputhenveetil@gmail.com
                  </span>
                </div>

                <div className="flex items-center space-x-3 text-gray-400">
                  <Phone size={20} className="text-yellow-400" />
                  <span className="text-sm">
                    +91 8086778540
                  </span>
                </div>

                <div className="flex items-center space-x-3 text-gray-400">
                  <MapPin size={20} className="text-yellow-400" />
                  <span className="text-sm">
                    Tirur, Kerala, India
                  </span>
                </div>

              </div>
            </ParticleCard>

          </div>


          {/* RIGHT COLUMN */}
          <div className="space-y-6">

            {/* ABOUT TEXT CARD */}
            <ParticleCard
              className="bg-gray-900 rounded-xl p-8 border border-gray-800"
              glowColor="255,204,0"
            >

<p className="text-gray-300 text-lg leading-relaxed mb-6">
  I am a Computer Science graduate from APJ Abdul Kalam Technological University with a strong interest in full-stack development and data-driven technologies. I have experience building web applications using Python, Django, React, and modern JavaScript.
</p>

<p className="text-gray-300 text-lg leading-relaxed">
  Through internships in Full Stack Development, Machine Learning, and Data Analytics, I have worked with technologies like MySQL, Power BI, and Tableau. I enjoy solving real-world problems and building scalable applications.
</p>
            </ParticleCard>


            {/* RESUME BUTTON */}
            <button
              onClick={handleDownloadResume}
              className="w-full flex items-center justify-center space-x-3 bg-yellow-400 hover:bg-yellow-300 text-black px-8 py-4 rounded-lg transition-all font-semibold text-lg shadow-lg"
            >
              <Download size={24} />
              <span>Download Full Resume</span>
            </button>

          </div>

        </div>
      </div>
    </section>
  );
}