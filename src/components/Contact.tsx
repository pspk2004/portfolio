import React, { useState } from 'react';
import { Mail, Send, User, MessageSquare, CheckCircle, AlertCircle, Phone, Aperture, Focus, Zap } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    
    // Simulate form submission
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    }, 1000);
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-black via-film-teal to-film-blue relative overflow-hidden">
      {/* Film grain overlay */}
      <div className="absolute inset-0 opacity-[0.08] bg-film-grain animate-film-flicker"></div>
      
      {/* Cinematic lighting - Final shot with enhanced effects */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-radial from-film-cyan/25 via-film-cyan/10 to-transparent rounded-full blur-3xl animate-spotlight"></div>
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-radial from-film-teal/20 via-film-teal/5 to-transparent rounded-full blur-2xl animate-camera-pan"></div>
      <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-gradient-radial from-film-blue/15 via-transparent to-transparent rounded-full blur-xl animate-dolly-zoom"></div>

      {/* Camera frame indicators */}
      <div className="absolute top-4 left-4 text-film-cyan/60 font-mono text-xs animate-fade-in">
        <div className="flex items-center space-x-2">
          <Focus className="w-3 h-3 animate-focus-pull" />
          <span>SCENE 06 / FINAL SHOT</span>
        </div>
      </div>
      <div className="absolute top-4 right-4 flex items-center space-x-2 text-film-cyan/60 animate-slide-left">
        <Phone className="w-4 h-4 animate-aperture" />
        <span className="font-mono text-xs">CONTACT</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 animate-zoom-in">
            Get In <span className="text-film-cyan animate-spotlight">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-film-cyan to-film-teal mx-auto mb-6 animate-parallax-fast"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.3s' }}>
            Let's discuss opportunities, collaborations, or just have a conversation about technology and innovation
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <div className="space-y-8 animate-slide-up">
            <div className="bg-white/5 backdrop-blur-film rounded-xl p-8 border border-film-cyan/20 hover:border-film-cyan/40 transition-all duration-500 animate-film-roll hover:animate-tracking-shot">
              <h3 className="text-2xl font-semibold text-white mb-6 animate-slide-right">Let's Connect</h3>
              <p className="text-gray-300 leading-relaxed mb-6 animate-fade-in-slow">
                I'm always interested in discussing new opportunities, innovative projects, and connecting with fellow developers and creators. 
                Whether you have a project in mind, want to collaborate, or just want to chat about technology, feel free to reach out!
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-4 group animate-zoom-in" style={{ animationDelay: '0.2s' }}>
                  <div className="p-3 bg-film-cyan/20 rounded-lg group-hover:bg-film-cyan/30 transition-colors animate-aperture">
                    <Mail className="w-6 h-6 text-film-cyan animate-focus-pull" />
                  </div>
                  <div>
                    <p className="text-white font-medium animate-rack-focus">Email</p>
                    <a href="mailto:psaipraneethkumar15@gmail.com" className="text-gray-400 hover:text-film-cyan transition-colors animate-camera-shake">
                      psaipraneethkumar15@gmail.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 group animate-zoom-in" style={{ animationDelay: '0.4s' }}>
                  <div className="p-3 bg-film-teal/20 rounded-lg group-hover:bg-film-teal/30 transition-colors animate-aperture">
                    <Phone className="w-6 h-6 text-film-teal animate-focus-pull" />
                  </div>
                  <div>
                    <p className="text-white font-medium animate-rack-focus">Phone</p>
                    <a href="tel:+918555980114" className="text-gray-400 hover:text-film-teal transition-colors animate-camera-shake">
                      +91 85559 80114
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4 group animate-zoom-in" style={{ animationDelay: '0.6s' }}>
                  <div className="p-3 bg-film-green/20 rounded-lg group-hover:bg-film-green/30 transition-colors animate-aperture">
                    <CheckCircle className="w-6 h-6 text-film-green animate-focus-pull" />
                  </div>
                  <div>
                    <p className="text-white font-medium animate-rack-focus">Response Time</p>
                    <p className="text-gray-400 animate-fade-in-slow">Usually within 24 hours</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div className="bg-white/5 backdrop-blur-film rounded-xl p-6 border border-film-cyan/20 hover:border-film-cyan/40 transition-all duration-500 animate-zoom-out hover:animate-dolly-zoom">
              <h4 className="text-lg font-semibold text-white mb-4 animate-slide-right">Connect on Social Media</h4>
              <div className="flex space-x-4">
                {[
                  { href: "https://github.com/pspk2004", label: "GitHub" },
                  { href: "https://linkedin.com/in/praneeth-kumar", label: "LinkedIn" },
                  { href: "https://leetcode.com/u/pspk2004/", label: "LeetCode" }
                ].map(({ href, label }, index) => (
                  <a 
                    key={index}
                    href={href} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="p-3 bg-white/10 hover:bg-film-cyan/20 rounded-lg transition-all duration-300 group animate-zoom-in hover:animate-whip-pan"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <span className="text-gray-300 hover:text-white group-hover:scale-105 transition-all animate-rack-focus">{label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white/5 backdrop-blur-film rounded-xl p-8 border border-film-cyan/20 hover:border-film-cyan/40 transition-all duration-500 animate-zoom-in hover:animate-tracking-shot">
            <h3 className="text-2xl font-semibold text-white mb-6 animate-slide-left">Send a Message</h3>
            
            {status === 'success' && (
              <div className="mb-6 p-4 bg-film-green/20 border border-film-green/30 rounded-lg flex items-center space-x-3 animate-fade-in">
                <CheckCircle className="w-5 h-5 text-film-green animate-spotlight" />
                <span className="text-film-green animate-rack-focus">Message sent successfully! I'll get back to you soon.</span>
              </div>
            )}

            {status === 'error' && (
              <div className="mb-6 p-4 bg-film-red/20 border border-film-red/30 rounded-lg flex items-center space-x-3 animate-fade-in">
                <AlertCircle className="w-5 h-5 text-film-red animate-camera-shake" />
                <span className="text-film-red animate-rack-focus">Failed to send message. Please try again.</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
                  <label htmlFor="name" className="block text-white font-medium mb-2 animate-fade-in-slow">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-film-cyan focus:outline-none focus:ring-2 focus:ring-film-cyan/20 transition-colors backdrop-blur-sm animate-focus-pull"
                    placeholder="Your name"
                  />
                </div>
                <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
                  <label htmlFor="email" className="block text-white font-medium mb-2 animate-fade-in-slow">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-film-cyan focus:outline-none focus:ring-2 focus:ring-film-cyan/20 transition-colors backdrop-blur-sm animate-focus-pull"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
                <label htmlFor="subject" className="block text-white font-medium mb-2 animate-fade-in-slow">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-film-cyan focus:outline-none focus:ring-2 focus:ring-film-cyan/20 transition-colors backdrop-blur-sm animate-focus-pull"
                  placeholder="What's this about?"
                />
              </div>

              <div className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
                <label htmlFor="message" className="block text-white font-medium mb-2 animate-fade-in-slow">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-film-cyan focus:outline-none focus:ring-2 focus:ring-film-cyan/20 transition-colors resize-none backdrop-blur-sm animate-focus-pull"
                  placeholder="Tell me about your project or just say hello..."
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full bg-gradient-to-r from-film-cyan to-film-teal hover:from-film-teal hover:to-film-cyan text-black font-semibold py-4 px-6 rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 group animate-zoom-in hover:animate-whip-pan"
                style={{ animationDelay: '0.5s' }}
              >
                {status === 'sending' ? (
                  <>
                    <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin"></div>
                    <span className="animate-rack-focus">Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5 group-hover:scale-110 transition-transform animate-aperture" />
                    <span className="animate-rack-focus">Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Film end marker with enhanced animation */}
      <div className="absolute bottom-4 right-4 text-film-cyan/60 font-mono text-sm animate-fade-in">
        <div className="flex items-center space-x-2">
          <Zap className="w-3 h-3 animate-camera-shake" />
          <span>05:47 / 05:47 - END</span>
        </div>
      </div>

      {/* Additional lens flare effects */}
      <div className="absolute top-1/3 left-1/4 w-24 h-24 bg-gradient-radial from-film-cyan/30 via-transparent to-transparent rounded-full blur-sm animate-lens-flare"></div>
      <div className="absolute bottom-1/3 right-1/3 w-20 h-20 bg-gradient-radial from-film-teal/40 via-transparent to-transparent rounded-full blur-sm animate-lens-flare" style={{ animationDelay: '3s' }}></div>

      {/* Camera settings overlay */}
      <div className="absolute bottom-4 left-4 text-film-cyan/40 font-mono text-xs animate-fade-in">
        <div className="flex items-center space-x-2">
          <Aperture className="w-3 h-3 animate-focus-pull" />
          <span>f/1.8 | 1/30s | ISO 3200</span>
        </div>
      </div>

      {/* Final film strip decoration */}
      <div className="absolute right-0 top-0 w-8 h-full bg-gradient-to-b from-film-cyan/10 via-film-teal/10 to-film-blue/10 opacity-30 animate-parallax-slow">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="w-full h-12 border-b border-film-cyan/20 relative animate-film-roll" style={{ animationDelay: `${i * 0.1}s` }}>
            <div className="absolute left-1 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-film-cyan/40 rounded-full animate-aperture"></div>
            <div className="absolute right-1 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-film-cyan/40 rounded-full animate-aperture" style={{ animationDelay: '0.5s' }}></div>
          </div>
        ))}
      </div>

      {/* Final shot indicator */}
      <div className="absolute top-1/2 right-4 transform -translate-y-1/2 text-film-cyan/40 font-mono text-xs rotate-90 animate-slide-left">
        FINAL SHOT
      </div>
    </section>
  );
};

export default Contact;