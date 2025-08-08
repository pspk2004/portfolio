import React from 'react';
import { ExternalLink, Github, Server, BarChart3, Film, Camera, Zap } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "ServeSmarter",
      description: "A comprehensive mess management system featuring QR-based meal tracking, real-time inventory management, and automated billing. Built with modern web technologies to streamline dining operations for educational institutions.",
      features: [
        "QR code-based meal tracking and authentication",
        "Real-time inventory management with low-stock alerts",
        "Automated billing and payment processing",
        "Admin dashboard with analytics and reporting",
        "Student portal for meal history and preferences"
      ],
      technologies: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "QR Code API"],
      github: "https://github.com/pspk2004/ServeSmarter",
      demo: "#",
      icon: <Server className="w-6 h-6" />,
      gradient: "from-film-blue to-film-cyan"
    },
    {
      title: "Budget-buddy",
      description: "A personal finance management application with secure JWT authentication, expense tracking, budget planning, and comprehensive analytics. Helps users take control of their financial health with intuitive visualizations.",
      features: [
        "Secure user authentication with JWT tokens",
        "Expense tracking with category management",
        "Budget planning and goal setting",
        "Interactive charts and financial analytics",
        "Monthly/yearly financial reports",
        "Data export functionality"
      ],
      technologies: ["React", "Node.js", "Express.js", "PostgreSQL", "JWT", "Chart.js"],
      github: "https://github.com/pspk2004/Budget-buddy",
      demo: "#",
      icon: <BarChart3 className="w-6 h-6" />,
      gradient: "from-film-teal to-film-green"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gradient-to-b from-film-teal via-film-gray to-black relative overflow-hidden">
      {/* Film grain overlay */}
      <div className="absolute inset-0 opacity-[0.06] bg-film-grain animate-film-flicker"></div>
      
      {/* Cinematic lighting - Medium shot with enhanced effects */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-radial from-film-orange/15 via-film-orange/5 to-transparent rounded-full blur-3xl animate-spotlight"></div>
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-radial from-film-cyan/20 via-film-cyan/5 to-transparent rounded-full blur-2xl animate-camera-pan"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-gradient-radial from-film-purple/10 via-transparent to-transparent rounded-full blur-2xl animate-dolly-zoom"></div>

      {/* Camera frame indicators */}
      <div className="absolute top-4 left-4 text-film-orange/60 font-mono text-xs animate-fade-in">
        <div className="flex items-center space-x-2">
          <Camera className="w-3 h-3 animate-focus-pull" />
          <span>SCENE 03 / MEDIUM SHOT</span>
        </div>
      </div>
      <div className="absolute top-4 right-4 flex items-center space-x-2 text-film-orange/60 animate-slide-left">
        <Film className="w-4 h-4 animate-aperture" />
        <span className="font-mono text-xs">PROJECTS</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 animate-zoom-in">
            Featured <span className="text-film-orange animate-spotlight">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-film-orange to-film-amber mx-auto mb-6 animate-parallax-fast"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.3s' }}>
            Showcasing my passion for building scalable, user-centric applications with modern technologies
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="group relative animate-zoom-in hover:animate-dolly-zoom" style={{ animationDelay: `${index * 0.2}s` }}>
              {/* Film frame border with enhanced effects */}
              <div className="absolute -inset-3 bg-gradient-to-r from-film-orange/30 via-transparent to-film-orange/30 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-lens-flare"></div>
              
              <div className="relative bg-white/5 backdrop-blur-film rounded-xl border border-film-orange/20 hover:border-film-orange/40 transition-all duration-500 overflow-hidden animate-film-roll hover:animate-tracking-shot">
                {/* Project header */}
                <div className={`bg-gradient-to-r ${project.gradient} p-6 relative animate-crane-shot`}>
                  {/* Film perforations with animation */}
                  <div className="absolute left-0 top-0 h-full w-4 flex flex-col justify-evenly">
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="w-2 h-2 bg-black/30 rounded-full ml-1 animate-aperture" style={{ animationDelay: `${i * 0.1}s` }}></div>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between ml-6">
                    <div className="flex items-center space-x-3 animate-slide-right">
                      <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm animate-focus-pull">
                        {project.icon}
                      </div>
                      <h3 className="text-2xl font-bold text-white animate-rack-focus">{project.title}</h3>
                    </div>
                    <div className="flex space-x-3 animate-slide-left">
                      <a 
                        href={project.github} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors backdrop-blur-sm group animate-camera-shake hover:animate-whip-pan"
                      >
                        <Github className="w-5 h-5 text-white group-hover:scale-110 transition-transform animate-depth-of-field" />
                      </a>
                      <a 
                        href={project.demo}
                        className="p-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors backdrop-blur-sm group animate-camera-shake hover:animate-whip-pan"
                      >
                        <ExternalLink className="w-5 h-5 text-white group-hover:scale-110 transition-transform animate-depth-of-field" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Project content */}
                <div className="p-6 space-y-6">
                  <p className="text-gray-300 leading-relaxed animate-fade-in-slow">
                    {project.description}
                  </p>

                  {/* Features */}
                  <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
                    <h4 className="text-lg font-semibold text-white mb-3 animate-slide-right">Key Features</h4>
                    <ul className="space-y-2">
                      {project.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start space-x-2 animate-fade-in" style={{ animationDelay: `${featureIndex * 0.1}s` }}>
                          <div className="w-1.5 h-1.5 bg-film-orange rounded-full mt-2 flex-shrink-0 animate-aperture"></div>
                          <span className="text-gray-400 text-sm animate-rack-focus">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
                    <h4 className="text-lg font-semibold text-white mb-3 animate-slide-right">Technologies Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <span 
                          key={techIndex}
                          className="px-3 py-1 bg-white/10 rounded-full text-sm text-gray-300 border border-white/20 hover:border-film-orange/50 hover:bg-film-orange/10 transition-all duration-300 hover:scale-105 animate-zoom-in hover:animate-camera-shake"
                          style={{ animationDelay: `${techIndex * 0.05}s` }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Film strip bottom with animation */}
                <div className="h-2 bg-gradient-to-r from-film-orange/50 via-film-amber/50 to-film-orange/50 animate-parallax-fast"></div>
              </div>
            </div>
          ))}
        </div>

        {/* View more projects link */}
        <div className="text-center mt-12 animate-fade-in" style={{ animationDelay: '1s' }}>
          <a 
            href="https://github.com/pspk2004" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 text-film-orange hover:text-white transition-colors font-medium group animate-slide-up hover:animate-whip-pan"
          >
            <span>View More Projects on GitHub</span>
            <ExternalLink className="w-4 h-4 group-hover:scale-110 transition-transform animate-focus-pull" />
          </a>
        </div>
      </div>

      {/* Film countdown with enhanced animation */}
      <div className="absolute bottom-4 right-4 text-film-orange/60 font-mono text-sm animate-fade-in">
        <div className="flex items-center space-x-2">
          <Zap className="w-3 h-3 animate-camera-shake" />
          <span>02:34 / 05:47</span>
        </div>
      </div>

      {/* Additional lens flare effects */}
      <div className="absolute top-1/3 left-1/4 w-12 h-12 bg-gradient-radial from-film-orange/40 via-transparent to-transparent rounded-full blur-sm animate-lens-flare"></div>
      <div className="absolute bottom-1/3 right-1/4 w-8 h-8 bg-gradient-radial from-film-cyan/50 via-transparent to-transparent rounded-full blur-sm animate-lens-flare" style={{ animationDelay: '2s' }}></div>
    </section>
  );
};

export default Projects;