import React from 'react';
import { GraduationCap, MapPin, Clapperboard, Focus, Aperture } from 'lucide-react';

const About = () => {
  const skills = {
    Languages: ['Python', 'Java', 'C', 'C++', 'JavaScript', 'SQL'],
    Web: ['HTML', 'CSS', 'Django', 'Flask', 'Node.js', 'React', 'Tailwind CSS', 'Express', 'Vite'],
    Databases: ['MySQL', 'MongoDB'],
    Tools: ['Git', 'GitHub', 'VS Code', 'PyCharm'],
    Others: ['REST APIs', 'JWT', 'Axios', 'ApexCharts'],
    Concepts: ['DSA', 'OOP', 'DBMS', 'OS', 'CN']
  };

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-black via-film-blue to-film-teal relative overflow-hidden">
      {/* Film grain overlay */}
      <div className="absolute inset-0 opacity-[0.08] bg-film-grain animate-film-flicker"></div>
      
      {/* Cinematic lighting - Close-up shot with enhanced effects */}
      <div className="absolute top-0 left-0 w-full h-full animate-dolly-zoom">
        <div className="absolute top-20 left-20 w-80 h-80 bg-gradient-radial from-film-cyan/20 via-film-cyan/5 to-transparent rounded-full blur-3xl animate-spotlight"></div>
        <div className="absolute bottom-20 right-20 w-64 h-64 bg-gradient-radial from-film-orange/15 via-film-orange/5 to-transparent rounded-full blur-2xl animate-camera-pan"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-radial from-film-teal/10 via-transparent to-transparent rounded-full blur-3xl animate-crane-shot"></div>
      </div>

      {/* Camera frame indicators with animation */}
      <div className="absolute top-4 left-4 text-film-cyan/60 font-mono text-xs animate-fade-in">
        <div className="flex items-center space-x-2">
          <Focus className="w-3 h-3 animate-focus-pull" />
          <span>SCENE 02 / CLOSE-UP</span>
        </div>
      </div>
      <div className="absolute top-4 right-4 flex items-center space-x-2 text-film-cyan/60 animate-slide-left">
        <Clapperboard className="w-4 h-4 animate-aperture" />
        <span className="font-mono text-xs">ABOUT</span>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 animate-zoom-in">
            About <span className="text-film-cyan animate-spotlight">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-film-cyan to-film-teal mx-auto animate-parallax-fast"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Bio Section */}
          <div className="space-y-8 animate-slide-up">
            <div className="bg-white/5 backdrop-blur-film rounded-xl p-8 border border-film-cyan/20 hover:border-film-cyan/40 transition-all duration-500 group animate-film-roll hover:animate-whip-pan">
              <div className="flex items-center space-x-3 mb-6 animate-slide-right">
                <div className="p-2 bg-film-cyan/20 rounded-lg animate-aperture">
                  <GraduationCap className="w-6 h-6 text-film-cyan animate-focus-pull" />
                </div>
                <h3 className="text-2xl font-semibold text-white animate-rack-focus">Education</h3>
              </div>
              
              <div className="space-y-4">
                <div className="animate-fade-in-slow">
                  <h4 className="text-lg font-medium text-white animate-slide-up">Bachelor of Technology in Computer Science</h4>
                  <div className="flex items-center space-x-2 text-gray-400 mt-1 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                    <MapPin className="w-4 h-4 text-film-cyan animate-camera-shake" />
                    <span>Indian Institute of Information Technology Kottayam</span>
                  </div>
                  <p className="text-gray-400 mt-2 animate-fade-in" style={{ animationDelay: '0.4s' }}>Currently pursuing with strong foundations in Data Structures, Algorithms, and Software Engineering principles.</p>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-film rounded-xl p-8 border border-film-cyan/20 hover:border-film-cyan/40 transition-all duration-500 animate-zoom-out hover:animate-dolly-zoom">
              <h3 className="text-2xl font-semibold text-white mb-6 animate-slide-down">My Journey</h3>
              <p className="text-gray-300 leading-relaxed mb-4 animate-fade-in" style={{ animationDelay: '0.3s' }}>
                I'm a passionate Computer Science undergraduate at IIIT Kottayam with a strong foundation in Data Structures and Algorithms. 
                My journey in technology is driven by curiosity and a desire to build solutions that make a difference.
              </p>
              <p className="text-gray-300 leading-relaxed animate-fade-in" style={{ animationDelay: '0.6s' }}>
                With experience in full-stack web development, I enjoy creating scalable applications and exploring new technologies. 
                Beyond coding, I bring leadership experience from drama club activities and volunteer work, which has honed my collaboration and project management skills.
              </p>
            </div>
          </div>

          {/* Skills Section */}
          <div className="space-y-6 animate-zoom-in">
            <h3 className="text-2xl font-semibold text-white mb-8 animate-slide-left">Technical Skills</h3>
            
            {Object.entries(skills).map(([category, skillList], index) => (
              <div 
                key={category} 
                className="bg-white/5 backdrop-blur-film rounded-xl p-6 border border-film-cyan/20 hover:border-film-cyan/40 transition-all duration-500 group animate-film-roll hover:animate-tracking-shot"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h4 className="text-lg font-medium text-film-cyan mb-4 animate-slide-right">{category}</h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {skillList.map((skill, skillIndex) => (
                    <div 
                      key={skillIndex} 
                      className="bg-white/10 rounded-lg px-3 py-2 text-sm text-gray-300 text-center border border-white/20 hover:border-film-cyan/50 hover:bg-film-cyan/10 transition-all duration-300 hover:scale-105 animate-fade-in hover:animate-camera-shake"
                      style={{ animationDelay: `${skillIndex * 0.05}s` }}
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Film strip decoration with enhanced animation */}
      <div className="absolute right-0 top-0 w-12 h-full bg-gradient-to-b from-film-cyan/10 via-film-teal/10 to-film-blue/10 opacity-30 animate-parallax-slow">
        {[...Array(15)].map((_, i) => (
          <div key={i} className="w-full h-16 border-b border-film-cyan/20 relative animate-film-roll" style={{ animationDelay: `${i * 0.1}s` }}>
            <div className="absolute left-1 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-film-cyan/40 rounded-full animate-aperture"></div>
            <div className="absolute right-1 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-film-cyan/40 rounded-full animate-aperture" style={{ animationDelay: '0.5s' }}></div>
          </div>
        ))}
      </div>

      {/* Additional cinematic elements */}
      <div className="absolute bottom-4 left-4 text-film-cyan/40 font-mono text-xs animate-fade-in">
        <div className="flex items-center space-x-2">
          <Aperture className="w-3 h-3 animate-focus-pull" />
          <span>f/2.8 | 1/60s | ISO 800</span>
        </div>
      </div>

      {/* Lens flare effect */}
      <div className="absolute top-1/4 right-1/4 w-16 h-16 bg-gradient-radial from-film-cyan/30 via-transparent to-transparent rounded-full blur-sm animate-lens-flare"></div>
    </section>
  );
};

export default About;