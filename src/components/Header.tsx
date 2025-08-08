import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Code } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      scrolled 
        ? 'bg-black/95 backdrop-blur-film border-b border-film-cyan/20' 
        : 'bg-transparent'
    }`}>
      {/* Film strip decoration */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-film-cyan via-film-teal to-film-blue opacity-60"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-2 animate-fade-in">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-film-cyan to-film-teal flex items-center justify-center shadow-lg">
              <span className="text-black font-bold text-sm">P</span>
            </div>
            <span className="text-white font-semibold text-lg">Praneeth Kumar</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {['about', 'projects', 'achievements', 'experience', 'contact'].map((section) => (
              <button 
                key={section}
                onClick={() => scrollToSection(section)} 
                className="text-gray-300 hover:text-film-cyan transition-all duration-300 capitalize relative group"
              >
                {section}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-film-cyan transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}
          </nav>

          {/* Social Links */}
          <div className="hidden md:flex items-center space-x-4">
            {[
              { href: "https://github.com/pspk2004", icon: Github },
              { href: "https://linkedin.com/in/praneeth-kumar", icon: Linkedin },
              { href: "https://leetcode.com/u/pspk2004/", icon: Code }
            ].map(({ href, icon: Icon }, index) => (
              <a 
                key={index}
                href={href} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-gray-300 hover:text-film-cyan transition-all duration-300 p-2 rounded-lg hover:bg-film-cyan/10"
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white p-2 rounded-lg hover:bg-film-cyan/10 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-film-cyan/20 animate-slide-up">
            <nav className="flex flex-col space-y-4">
              {['about', 'projects', 'achievements', 'experience', 'contact'].map((section) => (
                <button 
                  key={section}
                  onClick={() => scrollToSection(section)} 
                  className="text-gray-300 hover:text-film-cyan transition-colors text-left capitalize"
                >
                  {section}
                </button>
              ))}
              <div className="flex items-center space-x-4 pt-4">
                {[
                  { href: "https://github.com/pspk2004", icon: Github },
                  { href: "https://linkedin.com/in/praneeth-kumar", icon: Linkedin },
                  { href: "https://leetcode.com/u/pspk2004/", icon: Code }
                ].map(({ href, icon: Icon }, index) => (
                  <a 
                    key={index}
                    href={href} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-film-cyan transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;