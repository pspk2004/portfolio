/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Cinematic color palette
        'film-blue': '#1a2332',
        'film-teal': '#2d4a5a',
        'film-cyan': '#4a90a4',
        'film-orange': '#d4621a',
        'film-amber': '#e67e22',
        'film-red': '#c0392b',
        'film-green': '#27ae60',
        'film-purple': '#8e44ad',
        'film-gray': '#34495e',
        'film-light': '#ecf0f1',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'film-grain': "url('data:image/svg+xml,%3Csvg width=%22200%22 height=%22200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cdefs%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence baseFrequency=%220.9%22 numOctaves=%224%22/%3E%3CfeColorMatrix values=%220 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0%22/%3E%3C/filter%3E%3C/defs%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E')",
      },
      animation: {
        'fade-in': 'fadeIn 2s ease-out',
        'fade-in-slow': 'fadeIn 3s ease-out',
        'slide-up': 'slideUp 1.5s ease-out',
        'slide-down': 'slideDown 1.5s ease-out',
        'slide-left': 'slideLeft 1.5s ease-out',
        'slide-right': 'slideRight 1.5s ease-out',
        'zoom-in': 'zoomIn 2s ease-out',
        'zoom-out': 'zoomOut 2s ease-out',
        'film-flicker': 'filmFlicker 0.15s infinite alternate',
        'camera-pan': 'cameraPan 25s linear infinite',
        'camera-tilt': 'cameraTilt 30s ease-in-out infinite',
        'spotlight': 'spotlight 4s ease-in-out infinite alternate',
        'spotlight-fast': 'spotlight 2s ease-in-out infinite alternate',
        'vignette': 'vignette 3s ease-in-out infinite alternate',
        'dolly-zoom': 'dollyZoom 8s ease-in-out infinite',
        'rack-focus': 'rackFocus 6s ease-in-out infinite alternate',
        'film-burn': 'filmBurn 0.3s ease-in-out infinite alternate',
        'lens-flare': 'lensFlare 5s ease-in-out infinite',
        'camera-shake': 'cameraShake 0.5s ease-in-out infinite',
        'depth-of-field': 'depthOfField 4s ease-in-out infinite alternate',
        'parallax-slow': 'parallax 20s linear infinite',
        'parallax-fast': 'parallax 10s linear infinite',
        'film-roll': 'filmRoll 1s ease-out',
        'aperture': 'aperture 3s ease-in-out infinite',
        'tracking-shot': 'trackingShot 15s linear infinite',
        'crane-shot': 'craneShot 12s ease-in-out infinite',
        'whip-pan': 'whipPan 0.8s ease-in-out',
        'focus-pull': 'focusPull 2s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(80px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-80px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideLeft: {
          '0%': { opacity: '0', transform: 'translateX(80px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(-80px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        zoomIn: {
          '0%': { opacity: '0', transform: 'scale(0.8)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        zoomOut: {
          '0%': { opacity: '0', transform: 'scale(1.2)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        filmFlicker: {
          '0%': { opacity: '0.95', filter: 'brightness(0.98)' },
          '100%': { opacity: '1', filter: 'brightness(1.02)' },
        },
        cameraPan: {
          '0%': { transform: 'translateX(-3px) rotate(-0.1deg)' },
          '25%': { transform: 'translateX(2px) rotate(0.1deg)' },
          '50%': { transform: 'translateX(3px) rotate(-0.05deg)' },
          '75%': { transform: 'translateX(-1px) rotate(0.05deg)' },
          '100%': { transform: 'translateX(-3px) rotate(-0.1deg)' },
        },
        cameraTilt: {
          '0%': { transform: 'rotate(-0.2deg)' },
          '50%': { transform: 'rotate(0.2deg)' },
          '100%': { transform: 'rotate(-0.2deg)' },
        },
        spotlight: {
          '0%': { opacity: '0.2', transform: 'scale(0.8)' },
          '100%': { opacity: '0.8', transform: 'scale(1.2)' },
        },
        vignette: {
          '0%': { opacity: '0.3' },
          '100%': { opacity: '0.9' },
        },
        dollyZoom: {
          '0%': { transform: 'scale(1) perspective(1000px) translateZ(0)' },
          '50%': { transform: 'scale(1.05) perspective(800px) translateZ(20px)' },
          '100%': { transform: 'scale(1) perspective(1000px) translateZ(0)' },
        },
        rackFocus: {
          '0%': { filter: 'blur(0px)' },
          '50%': { filter: 'blur(2px)' },
          '100%': { filter: 'blur(0px)' },
        },
        filmBurn: {
          '0%': { filter: 'sepia(0) contrast(1)' },
          '100%': { filter: 'sepia(0.1) contrast(1.1)' },
        },
        lensFlare: {
          '0%': { opacity: '0', transform: 'translateX(-100px) scale(0.5)' },
          '20%': { opacity: '0.8', transform: 'translateX(0px) scale(1)' },
          '80%': { opacity: '0.8', transform: 'translateX(100px) scale(1)' },
          '100%': { opacity: '0', transform: 'translateX(200px) scale(0.5)' },
        },
        cameraShake: {
          '0%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-1px) translateY(1px)' },
          '50%': { transform: 'translateX(1px) translateY(-1px)' },
          '75%': { transform: 'translateX(-1px) translateY(-1px)' },
          '100%': { transform: 'translateX(0)' },
        },
        depthOfField: {
          '0%': { filter: 'blur(0px) brightness(1)' },
          '100%': { filter: 'blur(1px) brightness(1.1)' },
        },
        parallax: {
          '0%': { transform: 'translateX(-10px)' },
          '100%': { transform: 'translateX(10px)' },
        },
        filmRoll: {
          '0%': { transform: 'translateY(100%) rotateX(90deg)' },
          '100%': { transform: 'translateY(0) rotateX(0deg)' },
        },
        aperture: {
          '0%': { transform: 'scale(1)', filter: 'brightness(1)' },
          '50%': { transform: 'scale(1.02)', filter: 'brightness(1.1)' },
          '100%': { transform: 'scale(1)', filter: 'brightness(1)' },
        },
        trackingShot: {
          '0%': { transform: 'translateX(-20px)' },
          '100%': { transform: 'translateX(20px)' },
        },
        craneShot: {
          '0%': { transform: 'translateY(10px) scale(0.98)' },
          '50%': { transform: 'translateY(-10px) scale(1.02)' },
          '100%': { transform: 'translateY(10px) scale(0.98)' },
        },
        whipPan: {
          '0%': { transform: 'translateX(0) skewX(0deg)', filter: 'blur(0px)' },
          '50%': { transform: 'translateX(20px) skewX(5deg)', filter: 'blur(2px)' },
          '100%': { transform: 'translateX(0) skewX(0deg)', filter: 'blur(0px)' },
        },
        focusPull: {
          '0%': { filter: 'blur(0px) contrast(1)' },
          '100%': { filter: 'blur(0.5px) contrast(1.1)' },
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backdropBlur: {
        'film': '12px',
      },
      perspective: {
        '1000': '1000px',
        '1500': '1500px',
        '2000': '2000px',
      },
    },
  },
  plugins: [],
};