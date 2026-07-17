import React from 'react';
import { education } from '../data/portfolioData';

const Education = () => {
  return (
    <section className="bg-[#0a0a0a] pt-24 pb-32 px-6 md:px-12 w-full relative overflow-hidden font-sans">
      
      {/* Visual background lights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#13314b]-600/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header */}
        <div data-aos="fade-up" className="mb-16 md:mb-20 text-center">
          <div className="inline-block border border-white/20 rounded-full px-5 py-1.5 text-sm text-white/60 font-bold mb-6 shadow-sm bg-white/5 backdrop-blur-sm">
            Academic Background
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4 uppercase">
            Education
          </h2>
        </div>

        {/* Education Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div data-aos="fade-up" data-aos-delay="100" className="md:col-span-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 hover:border-[#13314b]-500/30 hover:shadow-[0_15px_35px_rgba(110,168,217,0.1)] transition-all duration-500">
            <h3 className="text-white text-2xl font-black mb-2 tracking-tight group-hover:text-[#13314b] transition-colors">{education.degree}</h3>
            <p className="text-[#13314b]-400 text-sm font-bold font-mono tracking-wider uppercase mb-4">{education.institution}</p>
            <div className="flex flex-wrap gap-4 mt-4">
              <span className="bg-white/10 text-white text-xs font-bold tracking-widest py-1 px-3 rounded border border-white/15">CGPA: {education.cgpa}</span>
              <span className="bg-white/10 text-white text-xs font-bold tracking-widest py-1 px-3 rounded border border-white/15">Graduation: {education.graduation}</span>
            </div>
          </div>
          <div data-aos="fade-up" data-aos-delay="200" className="md:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:border-[#13314b]-500/30 transition-all duration-500">
              <h4 className="text-white text-lg font-bold mb-2">Senior Secondary</h4>
              <p className="text-white/60 text-sm font-medium">{education.twelfth}</p>
            </div>
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:border-[#13314b]-500/30 transition-all duration-500">
              <h4 className="text-white text-lg font-bold mb-2">Secondary</h4>
              <p className="text-white/60 text-sm font-medium">{education.tenth}</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Education;
