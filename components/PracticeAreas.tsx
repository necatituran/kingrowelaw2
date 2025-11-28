import React from 'react';
import { PRACTICE_AREAS } from '../constants';

const PracticeAreas: React.FC = () => {
  return (
    <section id="practice" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-bold tracking-widest uppercase text-sm">Our Expertise</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-serif font-bold text-slate-900">Comprehensive Legal Solutions</h2>
          <div className="w-20 h-1 bg-primary mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRACTICE_AREAS.map((area, index) => (
            <div 
              key={index} 
              className="group relative overflow-hidden h-80 rounded-lg shadow-lg cursor-pointer bg-slate-900"
              style={{ clipPath: 'polygon(0 0, 100% 0, 100% 85%, 85% 100%, 0 100%)' }}
            >
              {/* Image Background */}
              <div className="absolute inset-0">
                <img 
                  src={area.image} 
                  alt={area.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-slate-900/30 transition-colors duration-300 mix-blend-multiply"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90"></div>
              </div>

              {/* Decorative Corner Element (The white cut-out look is achieved by the clip-path on the container above, 
                  revealing the white background of the section behind it. 
                  We can also add a small decorative corner detail if needed, but clip-path is cleaner) */}

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 leading-tight drop-shadow-md transform transition-transform duration-300 group-hover:-translate-y-2">
                  {area.title}
                </h3>
                
                <div className="h-1 w-12 bg-red-500 mb-4 transform scale-0 group-hover:scale-100 origin-left transition-transform duration-300 delay-100"></div>
                
                <p className="text-slate-200 text-sm opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-75 line-clamp-2">
                  {area.description}
                </p>
              </div>

              {/* Optional: White corner triangle overlay if clip-path isn't sufficient or if background isn't white */}
              {/* <div className="absolute bottom-0 right-0 w-0 h-0 border-l-[60px] border-l-transparent border-b-[60px] border-b-white z-20"></div> */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PracticeAreas;