import React from 'react';
import { Users, Calendar, MapPin, Star, Handshake, Megaphone, Camera, Aperture, Focus, Zap } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      role: "Drama Club Sub Lead",
      organization: "IIIT Kottayam",
      period: "2023 - Present",
      location: "Kottayam, Kerala",
      description: "Leading creative initiatives and coordinating drama productions while mentoring junior members in performance arts.",
      responsibilities: [
        "Coordinate and direct theatrical productions from concept to stage",
        "Mentor junior club members in acting techniques and stage presence",
        "Collaborate with technical teams for lighting, sound, and set design",
        "Organize workshops and masterclasses with visiting artists",
        "Manage production budgets and resource allocation"
      ],
      icon: <Users className="w-6 h-6" />,
      gradient: "from-film-purple to-film-blue"
    },
    {
      role: "TEDx Volunteer",  
      organization: "TEDx Events",
      period: "2022 - 2023",
      location: "Kerala, India",
      description: "Contributed to successful TEDx events through logistics coordination and strategic partnerships management.",
      responsibilities: [
        "Coordinated event logistics including venue setup and attendee management",
        "Managed partnerships with local businesses and educational institutions",
        "Assisted in speaker coordination and technical support",
        "Facilitated networking sessions and attendee engagement activities",
        "Contributed to post-event analysis and improvement planning"
      ],
      icon: <Megaphone className="w-6 h-6" />,
      gradient: "from-film-red to-film-orange"
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gradient-to-b from-film-blue via-film-gray to-black relative overflow-hidden">
      {/* Film grain overlay */}
      <div className="absolute inset-0 opacity-[0.06] bg-film-grain animate-film-flicker"></div>

      {/* Cinematic lighting - Over-the-shoulder shot with enhanced effects */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-radial from-film-red/20 via-film-red/5 to-transparent rounded-full blur-3xl animate-spotlight"></div>
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-radial from-film-blue/25 via-film-blue/10 to-transparent rounded-full blur-2xl animate-camera-pan"></div>
      <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-gradient-radial from-film-purple/15 via-transparent to-transparent rounded-full blur-xl animate-dolly-zoom"></div>

      {/* Camera frame indicators */}
      <div className="absolute top-4 left-4 text-film-red/60 font-mono text-xs animate-fade-in">
        <div className="flex items-center space-x-2">
          <Focus className="w-3 h-3 animate-focus-pull" />
          <span>SCENE 05 / OVER-SHOULDER</span>
        </div>
      </div>
      <div className="absolute top-4 right-4 flex items-center space-x-2 text-film-red/60 animate-slide-left">
        <Camera className="w-4 h-4 animate-aperture" />
        <span className="font-mono text-xs">EXPERIENCE</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 animate-zoom-in">
            Experience & <span className="text-film-red animate-spotlight">Leadership</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-film-red to-film-orange mx-auto mb-6 animate-parallax-fast"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.3s' }}>
            Building leadership skills through creative direction and community engagement
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="group relative animate-slide-up hover:animate-dolly-zoom" style={{ animationDelay: `${index * 0.3}s` }}>
              {/* Timeline line with animation */}
              <div className="absolute left-8 top-20 bottom-0 w-0.5 bg-gradient-to-b from-film-red via-film-red/50 to-transparent hidden md:block animate-parallax-slow"></div>

              <div className="relative">
                {/* Timeline dot with enhanced animation */}
                <div className="absolute left-6 top-6 w-4 h-4 bg-film-red rounded-full border-4 border-black z-10 hidden md:block group-hover:scale-125 transition-transform duration-300 animate-pulse"></div>

                <div className="md:ml-20 bg-white/5 backdrop-blur-film rounded-xl border border-film-red/20 hover:border-film-red/40 transition-all duration-500 overflow-hidden animate-film-roll hover:animate-tracking-shot">
                  {/* Header */}
                  <div className={`bg-gradient-to-r ${exp.gradient} p-1 animate-crane-shot`}>
                    <div className="bg-black/50 backdrop-blur-sm p-6 rounded-t-xl">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
                        <div className="flex items-start space-x-4 animate-slide-right">
                          <div className="p-3 bg-white/20 rounded-lg backdrop-blur-sm flex-shrink-0 animate-aperture">
                            {exp.icon}
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold text-white mb-1 animate-rack-focus">{exp.role}</h3>
                            <p className="text-white/80 font-medium animate-fade-in-slow">{exp.organization}</p>
                          </div>
                        </div>
                        
                        <div className="flex flex-col md:items-end space-y-1 animate-slide-left">
                          <div className="flex items-center space-x-2 text-white/80">
                            <Calendar className="w-4 h-4 animate-camera-shake" />
                            <span className="text-sm font-mono animate-focus-pull">{exp.period}</span>
                          </div>
                          <div className="flex items-center space-x-2 text-white/60">
                            <MapPin className="w-4 h-4 animate-camera-shake" />
                            <span className="text-sm animate-rack-focus">{exp.location}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-6">
                    <p className="text-gray-300 leading-relaxed text-lg animate-fade-in-slow">
                      {exp.description}
                    </p>

                    <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
                      <h4 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2 animate-slide-right">
                        <Star className="w-5 h-5 text-film-red animate-spotlight" />
                        <span>Key Responsibilities</span>
                      </h4>
                      <div className="grid md:grid-cols-2 gap-3">
                        {exp.responsibilities.map((responsibility, respIndex) => (
                          <div key={respIndex} className="flex items-start space-x-3 p-3 bg-white/5 rounded-lg border border-white/10 hover:border-film-red/30 transition-colors animate-zoom-in hover:animate-camera-shake" style={{ animationDelay: `${respIndex * 0.1}s` }}>
                            <div className="w-2 h-2 bg-film-red rounded-full mt-2 flex-shrink-0 animate-aperture"></div>
                            <span className="text-gray-400 text-sm leading-relaxed animate-rack-focus">{responsibility}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Leadership qualities with enhanced animations */}
        <div className="mt-16 bg-white/5 backdrop-blur-film rounded-xl p-8 border border-film-red/20 animate-zoom-in hover:animate-dolly-zoom">
          <h3 className="text-2xl font-bold text-white mb-6 text-center animate-slide-down">
            Leadership <span className="text-film-red animate-spotlight">Qualities</span>
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <Users className="w-8 h-8 text-film-cyan" />,
                title: "Team Coordination",
                description: "Successfully managing diverse teams and fostering collaborative environments"
              },
              {
                icon: <Handshake className="w-8 h-8 text-film-green" />,
                title: "Partnership Building",
                description: "Establishing strategic partnerships and maintaining stakeholder relationships"
              },
              {
                icon: <Star className="w-8 h-8 text-film-purple" />,
                title: "Creative Direction",
                description: "Leading creative processes from ideation to execution with attention to detail"
              }
            ].map((quality, index) => (
              <div key={index} className="text-center space-y-3 p-4 rounded-lg bg-white/5 border border-white/10 hover:border-film-red/30 transition-colors group animate-zoom-in hover:animate-whip-pan" style={{ animationDelay: `${index * 0.2}s` }}>
                <div className="flex justify-center group-hover:scale-110 transition-transform animate-aperture">{quality.icon}</div>
                <h4 className="text-lg font-semibold text-white animate-rack-focus">{quality.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed animate-fade-in-slow">{quality.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Film countdown with enhanced animation */}
      <div className="absolute bottom-4 right-4 text-film-red/60 font-mono text-sm animate-fade-in">
        <div className="flex items-center space-x-2">
          <Zap className="w-3 h-3 animate-camera-shake" />
          <span>04:12 / 05:47</span>
        </div>
      </div>

      {/* Additional lens flare effects */}
      <div className="absolute top-1/4 right-1/4 w-20 h-20 bg-gradient-radial from-film-red/30 via-transparent to-transparent rounded-full blur-sm animate-lens-flare"></div>
      <div className="absolute bottom-1/4 left-1/4 w-16 h-16 bg-gradient-radial from-film-blue/40 via-transparent to-transparent rounded-full blur-sm animate-lens-flare" style={{ animationDelay: '2.5s' }}></div>

      {/* Camera settings overlay */}
      <div className="absolute bottom-4 left-4 text-film-red/40 font-mono text-xs animate-fade-in">
        <div className="flex items-center space-x-2">
          <Aperture className="w-3 h-3 animate-focus-pull" />
          <span>f/2.8 | 1/60s | ISO 1600</span>
        </div>
      </div>

      {/* Film strip decoration */}
      <div className="absolute left-0 top-0 w-8 h-full bg-gradient-to-b from-film-red/10 via-film-orange/10 to-film-red/10 opacity-30 animate-parallax-slow">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="w-full h-12 border-b border-film-red/20 relative animate-film-roll" style={{ animationDelay: `${i * 0.1}s` }}>
            <div className="absolute left-1 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-film-red/40 rounded-full animate-aperture"></div>
            <div className="absolute right-1 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-film-red/40 rounded-full animate-aperture" style={{ animationDelay: '0.5s' }}></div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;