import React from 'react';
import { Code, Trophy, Award, Target, Video, Aperture, Focus } from 'lucide-react';

const Achievements = () => {
  const achievements = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "LeetCode Problem Solver",
      description: "Successfully solved 160+ coding problems across various difficulty levels",
      details: [
        "Strong foundation in Data Structures & Algorithms",
        "Consistent problem-solving practice",
        "Focus on optimal solutions and time complexity"
      ],
      stats: "160+ Problems",
      color: "from-film-orange to-film-red"
    },
    {
      icon: <Trophy className="w-8 h-8" />,
      title: "Scriptwriting Excellence",
      description: "Awarded for outstanding scriptwriting and creative storytelling",
      details: [
        "Recognition for innovative narrative techniques",
        "Excellence in character development",
        "Creative problem-solving in storytelling"
      ],
      stats: "Multiple Awards",
      color: "from-film-purple to-film-blue"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Acting Recognition",
      description: "Honored for exceptional acting performances and stage presence",
      details: [
        "Outstanding performance in dramatic roles",
        "Recognition for versatility and range",
        "Commitment to artistic excellence"
      ],
      stats: "Performance Awards",
      color: "from-film-cyan to-film-teal"
    }
  ];

  return (
    <section id="achievements" className="py-20 bg-gradient-to-b from-black via-film-purple to-film-blue relative overflow-hidden">
      {/* Film grain overlay */}
      <div className="absolute inset-0 opacity-[0.08] bg-film-grain animate-film-flicker"></div>

      {/* Cinematic lighting - Wide shot with enhanced effects */}
      <div className="absolute top-10 right-10 w-72 h-72 bg-gradient-radial from-film-purple/25 via-film-purple/10 to-transparent rounded-full blur-3xl animate-spotlight"></div>
      <div className="absolute bottom-10 left-10 w-64 h-64 bg-gradient-radial from-film-cyan/20 via-film-cyan/5 to-transparent rounded-full blur-2xl animate-camera-pan"></div>
      <div className="absolute top-1/2 right-1/3 w-48 h-48 bg-gradient-radial from-film-orange/15 via-transparent to-transparent rounded-full blur-xl animate-dolly-zoom"></div>

      {/* Camera frame indicators */}
      <div className="absolute top-4 left-4 text-film-purple/60 font-mono text-xs animate-fade-in">
        <div className="flex items-center space-x-2">
          <Focus className="w-3 h-3 animate-focus-pull" />
          <span>SCENE 04 / WIDE SHOT</span>
        </div>
      </div>
      <div className="absolute top-4 right-4 flex items-center space-x-2 text-film-purple/60 animate-slide-left">
        <Video className="w-4 h-4 animate-aperture" />
        <span className="font-mono text-xs">ACHIEVEMENTS</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 animate-zoom-in">
            <span className="text-film-purple animate-spotlight">Achievements</span> & Recognition
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-film-purple to-film-cyan mx-auto mb-6 animate-parallax-fast"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.3s' }}>
            Highlighting key milestones in my technical and creative journey
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {achievements.map((achievement, index) => (
            <div key={index} className="group relative animate-zoom-in hover:animate-dolly-zoom" style={{ animationDelay: `${index * 0.2}s` }}>
              {/* Spotlight effect with enhanced animation */}
              <div className="absolute -inset-4 bg-gradient-radial from-film-purple/20 via-film-purple/5 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl animate-lens-flare"></div>
              
              <div className="relative bg-white/5 backdrop-blur-film rounded-xl border border-film-purple/20 hover:border-film-purple/40 transition-all duration-500 overflow-hidden h-full animate-film-roll hover:animate-tracking-shot">
                {/* Header with gradient */}
                <div className={`bg-gradient-to-r ${achievement.color} p-1 animate-crane-shot`}>
                  <div className="bg-black/50 backdrop-blur-sm p-6 rounded-t-xl">
                    <div className="flex items-center justify-between mb-4 animate-slide-right">
                      <div className="p-3 bg-white/20 rounded-lg backdrop-blur-sm animate-aperture">
                        {achievement.icon}
                      </div>
                      <span className="text-sm font-medium text-white/80 bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm font-mono animate-camera-shake">
                        {achievement.stats}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2 animate-rack-focus">{achievement.title}</h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <p className="text-gray-300 leading-relaxed animate-fade-in-slow">
                    {achievement.description}
                  </p>

                  <div className="space-y-2">
                    {achievement.details.map((detail, detailIndex) => (
                      <div key={detailIndex} className="flex items-start space-x-2 animate-fade-in" style={{ animationDelay: `${detailIndex * 0.1}s` }}>
                        <Target className="w-4 h-4 text-film-purple mt-0.5 flex-shrink-0 animate-focus-pull" />
                        <span className="text-gray-400 text-sm animate-rack-focus">{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom accent with animation */}
                <div className={`h-1 bg-gradient-to-r ${achievement.color} animate-parallax-fast`}></div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional stats with enhanced animations */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 animate-slide-up">
          {[
            { label: "Problems Solved", value: "160+", color: "text-film-orange" },
            { label: "Technologies", value: "15+", color: "text-film-cyan" },
            { label: "Projects", value: "10+", color: "text-film-green" },
            { label: "Awards", value: "5+", color: "text-film-purple" }
          ].map((stat, index) => (
            <div 
              key={index} 
              className="text-center bg-white/5 backdrop-blur-film rounded-lg p-4 border border-film-purple/20 hover:border-film-purple/40 transition-all duration-300 group animate-zoom-in hover:animate-whip-pan"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`text-2xl font-bold ${stat.color} mb-1 group-hover:scale-110 transition-transform font-mono animate-spotlight`}>{stat.value}</div>
              <div className="text-gray-400 text-sm animate-rack-focus">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Film reel decoration with enhanced animation */}
      <div className="absolute bottom-0 left-0 w-full h-16 opacity-20 animate-parallax-slow">
        <div className="flex h-full">
          {[...Array(30)].map((_, i) => (
            <div key={i} className="flex-1 border-r border-film-purple/30 relative animate-film-roll" style={{ animationDelay: `${i * 0.05}s` }}>
              <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-film-purple/50 rounded-full animate-aperture"></div>
              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-film-purple/50 rounded-full animate-aperture" style={{ animationDelay: '0.5s' }}></div>
            </div>
          ))}
        </div>
      </div>

      {/* Additional lens flare effects */}
      <div className="absolute top-1/4 left-1/3 w-16 h-16 bg-gradient-radial from-film-purple/30 via-transparent to-transparent rounded-full blur-sm animate-lens-flare"></div>
      <div className="absolute bottom-1/4 right-1/3 w-12 h-12 bg-gradient-radial from-film-cyan/40 via-transparent to-transparent rounded-full blur-sm animate-lens-flare" style={{ animationDelay: '3s' }}></div>

      {/* Camera settings overlay */}
      <div className="absolute bottom-4 left-4 text-film-purple/40 font-mono text-xs animate-fade-in">
        <div className="flex items-center space-x-2">
          <Aperture className="w-3 h-3 animate-focus-pull" />
          <span>f/1.4 | 1/125s | ISO 400</span>
        </div>
      </div>
    </section>
  );
};

export default Achievements;