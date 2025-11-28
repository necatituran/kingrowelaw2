import React from 'react';
import { ATTORNEYS } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-16 mb-32">
          
          {/* Text Column */}
          <div className="lg:w-1/2">
            <span className="text-primary font-bold tracking-widest uppercase text-sm">Our Story</span>
            <h2 className="mt-2 text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6">Rooted in Catawba</h2>
            
            <div className="prose prose-lg text-slate-600">
              <p className="mb-4">
                King & Rowe Law was founded on a simple principle: people facing difficult legal challenges deserve 
                local advocates who understand the community, the courts, and the people of Catawba County.
              </p>
              <p className="mb-6">
                Founding attorneys <strong className="text-slate-900">Alexander J. King</strong> and <strong className="text-slate-900">Evan R. Rowe</strong> 
                have dedicated their careers to providing aggressive legal representation while maintaining the personal 
                touch of a small-town firm. We believe in being accessible to our clients when they need us most.
              </p>
            </div>

            <div className="bg-white p-6 border-l-4 border-primary shadow-sm mt-8">
              <p className="text-lg font-serif italic text-slate-800 mb-2">
                "Prompt, personal service and skilled, aggressive legal representation is not just our motto—it's our promise to every client who walks through our doors."
              </p>
            </div>
          </div>

          {/* Image Column */}
          <div className="lg:w-1/2">
            <div className="relative">
              <div className="absolute top-4 -right-4 w-full h-full border-2 border-primary z-0 hidden md:block"></div>
              <img 
                src="https://static.wixstatic.com/media/2542b9_0590e761759c44a6aa8295ed0a4cf10f~mv2.jpg/v1/fill/w_980,h_377,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/2542b9_0590e761759c44a6aa8295ed0a4cf10f~mv2.jpg" 
                alt="Catawba County Justice Center" 
                className="relative z-10 w-full h-auto rounded-sm shadow-xl"
                loading="lazy"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 shadow-lg z-20 hidden md:block">
                 <p className="text-4xl font-serif font-bold text-primary">10+</p>
                 <p className="text-sm text-slate-500 uppercase tracking-wide">Years of Experience</p>
              </div>
            </div>
          </div>
        </div>

        {/* Attorneys High End Section */}
        <div className="relative">
          <div className="text-center mb-16">
             <span className="text-primary font-bold tracking-widest uppercase text-xs">Leadership</span>
             <h3 className="text-4xl font-serif font-bold text-slate-900 mt-2">Meet The Partners</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
            {ATTORNEYS.map((attorney, index) => (
              <div key={index} className="group relative">
                 {/* Image Container with Notch */}
                 <div 
                   className="relative h-[500px] overflow-hidden bg-slate-200 mb-8 shadow-2xl transition-all duration-300 group-hover:shadow-red-900/10"
                   style={{ clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 40px), calc(100% - 40px) 100%, 0 100%)' }}
                 >
                    <img 
                      src={attorney.image} 
                      alt={attorney.name} 
                      className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale group-hover:grayscale-0 ${index === 0 ? 'object-top' : 'object-center'}`}
                      loading="lazy"
                    />
                    {/* Dark gradient overlay for depth */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity"></div>
                 </div>

                 {/* Text Content */}
                 <div className="text-center md:text-left pl-2">
                    <h4 className="text-3xl font-serif font-bold text-slate-900 mb-2">{attorney.name}</h4>
                    <div className="h-1 w-12 bg-primary mb-4 mx-auto md:mx-0"></div>
                    <p className="text-primary uppercase tracking-widest text-xs font-bold mb-4">{attorney.role}</p>
                    <p className="text-slate-600 leading-relaxed max-w-md mx-auto md:mx-0">
                       Specializing in <span className="font-semibold text-slate-800">{attorney.specialties}</span>, 
                       bringing a decade of courtroom excellence to every case.
                    </p>
                 </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;