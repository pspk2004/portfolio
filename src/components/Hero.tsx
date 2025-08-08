import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Code, ChevronDown, Camera, Film } from 'lucide-react';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const fullText = "Full-Stack Developer | CS Undergrad";

  useEffect(() => {
    if (currentIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setDisplayText(prev => prev + fullText[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, fullText]);

  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen relative flex items-center justify-center overflow-hidden pt-24">
      {/* Cinematic Background - Opening Shot */}
      <div className="absolute inset-0 bg-gradient-to-br from-film-blue via-black to-film-teal animate-dolly-zoom">
        {/* Film grain overlay */}
        <div className="absolute inset-0 opacity-[0.15] bg-film-grain animate-film-flicker"></div>
        
        {/* Vignette effect */}
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/60 animate-vignette"></div>
        
        {/* Multiple camera lens flares */}
        <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-radial from-film-cyan/30 via-film-cyan/10 to-transparent rounded-full blur-3xl animate-spotlight"></div>
        <div className="absolute bottom-40 left-40 w-64 h-64 bg-gradient-radial from-film-teal/25 via-film-teal/5 to-transparent rounded-full blur-2xl animate-lens-flare"></div>
        <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-gradient-radial from-film-cyan/40 via-transparent to-transparent rounded-full blur-xl animate-spotlight-fast"></div>
        
        {/* Film strip decoration with animation */}
        <div className="absolute left-0 top-0 w-16 h-full bg-gradient-to-b from-film-teal/20 via-film-cyan/20 to-film-blue/20 opacity-40 animate-parallax-slow">
          {[...Array(20)].map((_, i) => (
            <div key={i} className="w-full h-12 border-b border-film-cyan/30 relative animate-film-roll" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="absolute left-2 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-film-cyan/50 rounded-full animate-aperture"></div>
              <div className="absolute right-2 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-film-cyan/50 rounded-full animate-aperture" style={{ animationDelay: '0.5s' }}></div>
            </div>
          ))}
        </div>

        {/* Camera viewfinder corners with animation */}
        <div className="absolute top-10 left-10 w-8 h-8 border-t-2 border-l-2 border-film-cyan/60 animate-fade-in"></div>
        <div className="absolute top-10 right-10 w-8 h-8 border-t-2 border-r-2 border-film-cyan/60 animate-fade-in" style={{ animationDelay: '0.2s' }}></div>
        <div className="absolute bottom-10 left-10 w-8 h-8 border-b-2 border-l-2 border-film-cyan/60 animate-fade-in" style={{ animationDelay: '0.4s' }}></div>
        <div className="absolute bottom-10 right-10 w-8 h-8 border-b-2 border-r-2 border-film-cyan/60 animate-fade-in" style={{ animationDelay: '0.6s' }}></div>

        {/* Additional cinematic elements */}
        <div className="absolute top-1/3 right-1/3 w-48 h-48 bg-gradient-radial from-film-blue/20 via-transparent to-transparent rounded-full blur-2xl animate-tracking-shot"></div>
        <div className="absolute bottom-1/3 left-1/3 w-40 h-40 bg-gradient-radial from-film-teal/30 via-transparent to-transparent rounded-full blur-xl animate-crane-shot"></div>
      </div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl animate-zoom-in">
        {/* Camera recording indicator with enhanced animation */}
        <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 flex items-center space-x-2 text-film-red animate-pulse">
          <div className="w-3 h-3 bg-film-red rounded-full animate-film-burn"></div>
          <span className="text-sm font-mono animate-camera-shake">REC</span>
          <Camera className="w-4 h-4 animate-focus-pull" />
        </div>

        {/* Film slate/clapperboard */}
        <div className="absolute -top-20 right-0 flex items-center space-x-2 text-film-cyan/70 animate-slide-left">
          <Film className="w-5 h-5" />
          <span className="font-mono text-xs">SCENE 01 / TAKE 01</span>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-8 animate-fade-in-slow">
          P Sai <span className="text-film-cyan animate-spotlight">Praneeth</span> Kumar
        </h1>
        
        <div className="h-12 mb-8">
          <p className="text-xl sm:text-2xl text-gray-300 font-light animate-slide-up">
            {displayText}
            <span className="animate-pulse text-film-cyan">|</span>
          </p>
        </div>

        <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: '0.5s' }}>
          Building reliable backend systems and scalable web applications with a passion for clean code and innovative solutions.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-20 animate-fade-in" style={{ animationDelay: '1s' }}>
          {[
            { href: "https://github.com/pspk2004", icon: Github, label: "GitHub", color: "film-gray" },
            { href: "https://linkedin.com/in/praneeth-kumar", icon: Linkedin, label: "LinkedIn", color: "film-blue" },
            { href: "https://leetcode.com/u/pspk2004/", icon: Code, label: "LeetCode", color: "film-orange" }
          ].map(({ href, icon: Icon, label, color }, index) => (
            <a 
              key={index}
              href={href} 
              target="_blank" 
              rel="noopener noreferrer"
              className={`flex items-center space-x-2 bg-white/10 hover:bg-${color}/20 backdrop-blur-film px-6 py-3 rounded-lg transition-all duration-300 text-white border border-white/20 hover:border-${color}/50 group animate-zoom-in hover:animate-whip-pan`}
              style={{ animationDelay: `${1.2 + index * 0.2}s` }}
            >
              <Icon className="w-5 h-5 group-hover:scale-110 transition-transform animate-depth-of-field" />
              <span className="animate-rack-focus">{label}</span>
            </a>
          ))}
        </div>

        <button 
          onClick={scrollToAbout}
          className="animate-bounce text-film-cyan hover:text-white transition-colors group"
          aria-label="Scroll to about section"
        >
          <ChevronDown className="w-8 h-8 group-hover:scale-110 transition-transform animate-camera-tilt" />
        </button>
      </div>

      {/* Film countdown overlay with animation */}
      <div className="absolute bottom-4 right-4 text-film-cyan/60 font-mono text-sm animate-fade-in" style={{ animationDelay: '2s' }}>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-film-red rounded-full animate-pulse"></div>
          <span>SCENE 01 / TAKE 01</span>
        </div>
      </div>

      {/* Additional film elements */}
      <div className="absolute top-1/2 left-4 transform -translate-y-1/2 text-film-cyan/40 font-mono text-xs rotate-90 animate-slide-right">
        OPENING SHOT
      </div>
      
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-film-cyan/50 to-transparent animate-parallax-fast"></div>
    </section>
  );
};

export default Hero;