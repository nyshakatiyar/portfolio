import React from 'react';
import stackImage from '../assets/about/Hero Image.png';
import { aboutContent } from '../data/portfolioData';

// Tech stack SVG icons rendered inline for crisp rendering
const PythonIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-16 h-16 md:w-20 md:h-20" viewBox="0 0 128 128">
      <path fill="#3776AB" d="M64 4.542c-29.231 0-28.026 12.686-28.026 12.686l.033 13.16h28.53v4.116H34.475C20.301 34.504 15.6 44.57 15.6 60.106c0 16.036 4.965 24.385 18.067 26.68h9.324v-13.12s-1.127-14.735 13.916-14.735h27.424c0 0 13.432-.475 13.432-13.253V29.563s1.258-25.021-33.763-25.021zM51.523 15.225a4.29 4.29 0 1 1-.001 8.58 4.29 4.29 0 0 1 .001-8.58z"/>
      <path fill="#FFD43B" d="M64.717 123.458c29.23 0 28.025-12.686 28.025-12.686l-.033-13.16H64.18v-4.116h30.063c14.174 0 18.874-10.066 18.874-25.602 0-16.036-4.965-24.385-18.067-26.68h-9.324v13.12s1.127 14.735-13.916 14.735H44.385c0 0-13.431.475-13.431 13.253v16.115s-1.259 25.021 33.763 25.021zM77.194 112.775a4.29 4.29 0 1 1 .001-8.58 4.29 4.29 0 0 1-.001 8.58z"/>
    </svg>
    <span className="text-xs font-bold text-white/70 uppercase tracking-wider">Python</span>
  </div>
);

const NodeIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-16 h-16 md:w-20 md:h-20" viewBox="0 0 128 128">
      <path fill="#339933" d="M64 4.3l52 30v60l-52 30-52-30v-60l52-30zm0 13l-39 22.5v45l39 22.5 39-22.5v-45l-39-22.5zm0 17.5l25 14.4v28.8l-25 14.4-25-14.4v-28.8l25-14.4z"/>
    </svg>
    <span className="text-xs font-bold text-white/70 uppercase tracking-wider">Node.js</span>
  </div>
);

const DockerIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-16 h-16 md:w-20 md:h-20" viewBox="0 0 128 128">
      <path fill="#0db7ed" d="M12.986 63.882h12.569v11.75H12.986zm14.35 0h12.569v11.75h-12.57zm14.34 0H54.25v11.75H41.676zM27.336 49.839h12.569v11.75h-12.57zm14.34 0H54.25v11.75H41.676zM56.035 49.839h12.569v11.75H56.035zM41.676 35.795H54.25v11.75H41.676zm14.359 0h12.569v11.75H56.035zM70.385 35.795h12.569v11.75H70.385zm0 14.044h12.569v11.75H70.385zm0 14.043h12.569v11.75H70.385zm-14.35 0h12.569v11.75H56.035z"/>
      <path fill="#0db7ed" d="M117.842 59.846c-2.433-7.55-9.155-13.064-17.159-14.159-2.029-7.25-8.497-12.639-16.149-13.125l-2.016-.129v33.208H10.14c0 14.544 5.926 28.272 16.685 38.647 10.354 9.983 24.321 15.526 39.345 15.602h.674c20.407-.101 39.06-11.238 48.718-29.083.56-.999 1.077-2.02 1.547-3.062 1.144-2.671.954-5.719-.485-8.236-1.579-2.766-4.526-4.492-7.7-4.646-1.554-1.282-3.189-2.47-4.896-3.553-1.859-1.074-3.821-2-5.867-2.772.33-.242.65-.494.966-.757 2.92-2.435 4.316-6.195 3.735-9.935z"/>
    </svg>
    <span className="text-xs font-bold text-white/70 uppercase tracking-wider">Docker</span>
  </div>
);

const About = () => {
  return (
    <section id="about" className="bg-[#111111] pt-20 pb-40 px-6 md:px-12 w-full relative overflow-hidden font-sans">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16 items-start">
        
        {/* Left Side: ID Badge and Skills */}
        <div className="flex flex-col items-center w-full md:w-[350px] shrink-0 mt-12 md:mt-0">
          
          <div data-aos="drop-bounce" className="relative flex justify-center w-full">
            {/* Lanyard string */}
            <div className="absolute -top-32 left-1/2 w-3 h-40 bg-black transform -translate-x-1/2 shadow-inner z-0"></div>
            {/* Lanyard clip */}
            <div className="absolute -top-6 left-1/2 w-6 h-12 bg-gray-300 rounded border border-gray-400 transform -translate-x-1/2 z-10 shadow-[0_2px_10px_rgba(0,0,0,0.3)]"></div>
            
            {/* Badge Card */}
            <div className="bg-gray-900 w-full max-w-[280px] rounded-2xl p-3 shadow-[0_20px_40px_rgba(0,0,0,0.4)] relative z-20 transform -rotate-3 hover:rotate-0 transition-transform duration-500">
              {/* Cutout Hole */}
              <div className="absolute -top-3 left-1/2 w-16 h-6 bg-gray-900 rounded-t-xl transform -translate-x-1/2 flex justify-center items-center">
                <div className="w-8 h-2 bg-black/30 rounded-full shadow-inner"></div>
              </div>
              {/* Image Container */}
              <div className="w-full aspect-[3/4] overflow-hidden rounded-xl bg-gray-800 border-2 border-transparent">
                <img 
                  src={stackImage} 
                  alt="Nysha Katiyar — Software Engineer" 
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Right Side: Info Content */}
        <div data-aos="fade-left" data-aos-delay="200" className="flex-1 text-white mt-8 md:mt-0 relative z-20">
          
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">{aboutContent.heading}</h2>
          <p 
            className="text-lg font-bold mb-12 leading-relaxed max-w-3xl text-gray-300"
            dangerouslySetInnerHTML={{ __html: aboutContent.bio }}
          />

          {/* Horizontal Skills Row */}
          <div className="flex items-center gap-10 mt-8">
            <div data-aos="zoom-in" data-aos-delay="300" className="hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl">
              <PythonIcon />
            </div>
            <div data-aos="zoom-in" data-aos-delay="450" className="hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl">
              <NodeIcon />
            </div>
            <div data-aos="zoom-in" data-aos-delay="600" className="hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl">
              <DockerIcon />
            </div>
          </div>

        </div>
      </div>

      {/* Torn paper divider at bottom */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none z-30 transform translate-y-1">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-[#001e3b]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"></path>
        </svg>
      </div>

      {/* Decorative stars */}
      <div className="absolute top-10 right-10 md:right-20 text-white opacity-10 animate-pulse">
        <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
      <div className="absolute bottom-32 left-4 md:left-20 text-white opacity-10 animate-pulse" style={{ animationDelay: '1s' }}>
        <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
    </section>
  );
};

export default About;
