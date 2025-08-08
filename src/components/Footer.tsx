import React from 'react';
import { Github, Linkedin, Code, Heart, Film, Camera, Aperture } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-film-cyan/20 relative overflow-hidden">
      {/* Film grain overlay */}
      <div className="absolute inset-0 opacity-[0.05] bg-film-grain animate-film-flicker"></div>
      
      {/* Film strip decoration with enhanced animation */}
      <div className="absolute top-0 left-0 w-full h-4 opacity-30 animate-parallax-fast">
        <div className="flex h-full">
          {[...Array(40)].map((_, i) => (
            <div key={i} className="flex-1 border-r border-film-cyan/30 relative animate-film-roll" style={{ animationDelay: `${i * 0.02}s` }}>
              <div className="absolute top-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-film-cyan/50 rounded-full animate-aperture"></div>
              <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-film-cyan/50 rounded-full animate-aperture" style={{ animationDelay: '0.5s' }}></div>
            </div>
          ))}
        </div>
      </div>

      {/* Credits roll effect */}
      <div className="absolute top-4 right-4 flex items-center space-x-2 text-film-cyan/40 animate-fade-in">
        <Film className="w-4 h-4 animate-focus-pull" />
        <span className="font-mono text-xs">CREDITS</span>
      </div>

      {/* Cinematic lighting for footer */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-96 h-32 bg-gradient-radial from-film-cyan/10 via-transparent to-transparent rounded-full blur-2xl animate-spotlight"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-16 relative z-10">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Brand */}
          <div className="text-center md:text-left animate-slide-up">
            <div className="flex items-center justify-center md:justify-start space-x-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-film-cyan to-film-teal flex items-center justify-center shadow-lg animate-aperture">
                <span className="text-black font-bold animate-rack-focus">P</span>
              </div>
              <div>
                <h3 className="text-white font-bold text-lg animate-fade-in-slow">P Sai Praneeth Kumar</h3>
                <p className="text-gray-400 text-sm animate-fade-in-slow" style={{ animationDelay: '0.2s' }}>Full-Stack Developer</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm max-w-xs mx-auto md:mx-0 animate-fade-in-slow" style={{ animationDelay: '0.4s' }}>
              Building the future with code, creativity, and passion for innovation.
            </p>
          </div>

          {/* Social Links */}
          <div className="text-center animate-zoom-in" style={{ animationDelay: '0.3s' }}>
            <h4 className="text-white font-semibold mb-4 animate-slide-down">Connect With Me</h4>
            <div className="flex items-center justify-center space-x-6">
              {[
                { href: "https://github.com/pspk2004", icon: Github, label: "GitHub" },
                { href: "https://linkedin.com/in/praneeth-kumar", icon: Linkedin, label: "LinkedIn" },
                { href: "https://leetcode.com/u/pspk2004/", icon: Code, label: "LeetCode" }
              ].map(({ href, icon: Icon, label }, index) => (
                <a 
                  key={index}
                  href={href} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-film-cyan transition-colors p-2 rounded-lg hover:bg-white/10 group animate-zoom-in hover:animate-camera-shake"
                  aria-label={label}
                  style={{ animationDelay: `${0.5 + index * 0.1}s` }}
                >
                  <Icon className="w-6 h-6 group-hover:scale-110 transition-transform animate-focus-pull" />
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="text-center md:text-right animate-slide-up" style={{ animationDelay: '0.6s' }}>
            <h4 className="text-white font-semibold mb-4 animate-slide-left">Get In Touch</h4>
            <a 
              href="mailto:psaipraneethkumar15@gmail.com"
              className="text-gray-400 hover:text-film-cyan transition-colors text-sm animate-rack-focus hover:animate-camera-shake"
            >
              psaipraneethkumar15@gmail.com
            </a>
            <p className="text-gray-500 text-xs mt-2 animate-fade-in-slow" style={{ animationDelay: '0.8s' }}>Kerala, India</p>
          </div>
        </div>

        {/* Divider with animation */}
        <div className="my-8 h-px bg-gradient-to-r from-transparent via-film-cyan/20 to-transparent animate-parallax-fast"></div>

        {/* Bottom section */}
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2 text-gray-400 text-sm animate-fade-in" style={{ animationDelay: '1s' }}>
            <span>© {currentYear} P Sai Praneeth Kumar.</span>
            <span>All rights reserved.</span>
          </div>
          
          <div className="flex items-center space-x-2 text-gray-400 text-sm animate-fade-in" style={{ animationDelay: '1.2s' }}>
            <span>Made with</span>
            <Heart className="w-4 h-4 text-film-red fill-current animate-pulse" />
            <span>and lots of coffee</span>
          </div>
        </div>

        {/* Final accent with animation */}
        <div className="mt-8 flex justify-center animate-zoom-in" style={{ animationDelay: '1.4s' }}>
          <div className="w-16 h-1 bg-gradient-to-r from-film-cyan via-film-teal to-film-cyan rounded-full animate-parallax-fast"></div>
        </div>

        {/* Film end marker */}
        <div className="text-center mt-4 animate-fade-in" style={{ animationDelay: '1.6s' }}>
          <div className="flex items-center justify-center space-x-2">
            <Camera className="w-4 h-4 text-film-cyan/40 animate-aperture" />
            <span className="text-film-cyan/40 font-mono text-xs animate-rack-focus">~ END OF FILM ~</span>
            <Aperture className="w-4 h-4 text-film-cyan/40 animate-focus-pull" />
          </div>
        </div>
      </div>

      {/* Final lens flare */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-32 h-8 bg-gradient-radial from-film-cyan/20 via-transparent to-transparent rounded-full blur-lg animate-lens-flare"></div>
    </footer>
  );
};

export default Footer;