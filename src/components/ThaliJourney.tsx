import React from 'react';
import { THALI_JOURNEY_COURSES } from '../data';
import { Sparkles, ArrowRight } from 'lucide-react';

export const ThaliJourney: React.FC = () => {
  return (
    <section id="thali" className="py-20 bg-[#F7F1E5] text-[#2B1B17] relative overflow-hidden">
      
      {/* Background Decorative Accents */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-[#C89B3C]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-[#7A1F1F]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7A1F1F] border border-[#C89B3C]/50 text-[#C89B3C] text-xs uppercase tracking-widest font-bold mb-4">
            <Sparkles size={14} />
            <span>GASTRONOMIC TIMELINE</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold mb-4 tracking-tight text-[#2B1B17]">
            The Bengali Thali Experience
          </h2>
          <p className="font-body text-base sm:text-lg text-[#2B1B17]/80 font-light">
            A traditional Bengali feast is not merely eaten; it is experienced in a precise, centuries-old sequence designed to perfectly harmonize the palate and digestion. Follow the royal progression below.
          </p>
        </div>

        {/* Vertical Timeline Progression */}
        <div className="relative max-w-5xl mx-auto">
          
          {/* Central Vertical Line */}
          <div className="absolute top-0 bottom-0 left-4 sm:left-1/2 w-1 bg-gradient-to-b from-[#7A1F1F] via-[#C89B3C] to-[#7A1F1F] transform -translate-x-1/2 hidden sm:block" />

          <div className="space-y-16 sm:space-y-24">
            {THALI_JOURNEY_COURSES.map((course, index) => {
              const isEven = index % 2 === 0;
              return (
                <div 
                  key={course.step} 
                  className={`flex flex-col sm:flex-row items-center gap-8 sm:gap-12 relative ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Central Badge */}
                  <div className="absolute left-4 sm:left-1/2 transform -translate-x-1/2 z-10 w-12 h-12 rounded-full bg-[#7A1F1F] text-[#C89B3C] font-heading font-bold text-lg flex items-center justify-center border-2 border-[#C89B3C] shadow-xl hidden sm:flex">
                    {course.step}
                  </div>

                  {/* Course Image */}
                  <div className="w-full sm:w-1/2">
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-[#C89B3C]/40 group aspect-[16/10]">
                      <img
                        src={course.image}
                        alt={course.dishName}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#2B1B17]/80 via-transparent to-transparent opacity-70" />
                      <div className="absolute bottom-4 left-4 right-4 text-[#F7F1E5]">
                        <span className="font-bengali text-xl font-bold text-[#C89B3C] drop-shadow">
                          {course.bengaliTitle}
                        </span>
                        <h4 className="font-heading text-lg font-semibold block">
                          {course.dishName}
                        </h4>
                      </div>
                    </div>
                  </div>

                  {/* Course Text Details */}
                  <div className={`w-full sm:w-1/2 flex flex-col ${isEven ? 'sm:text-right sm:items-end' : 'sm:text-left sm:items-start'}`}>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-[#7A1F1F] text-[#F7F1E5] border border-[#C89B3C]/40 sm:hidden">
                        Step {course.step}
                      </span>
                      <span className="text-xs font-bold uppercase tracking-widest text-[#7A1F1F]">
                        Course #{course.step} • {course.courseName}
                      </span>
                    </div>
                    
                    <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#2B1B17] mb-4">
                      {course.dishName}
                    </h3>
                    
                    <p className="font-body text-base text-[#2B1B17]/80 leading-relaxed mb-4">
                      {course.description}
                    </p>

                    <div className="p-4 rounded-xl bg-[#7A1F1F]/10 border border-[#7A1F1F]/20 max-w-lg">
                      <span className="text-xs uppercase tracking-wider font-bold text-[#7A1F1F] block mb-1">
                        Ayurvedic & Cultural Significance
                      </span>
                      <p className="text-sm text-[#2B1B17]/90 italic font-medium">
                        "{course.significance}"
                      </p>
                    </div>

                    {index < THALI_JOURNEY_COURSES.length - 1 && (
                      <div className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#C89B3C] bg-[#2B1B17] px-4 py-2 rounded-full shadow-md">
                        <span>Next Course</span>
                        <ArrowRight size={14} />
                      </div>
                    )}
                  </div>

                </div>
              );
            })}
          </div>

        </div>

        {/* Bottom Banner */}
        <div className="mt-24 p-8 sm:p-12 rounded-3xl bg-[#2B1B17] text-[#F7F1E5] border-4 border-[#C89B3C] shadow-2xl text-center relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-[#7A1F1F]/20 rounded-full blur-2xl pointer-events-none" />
          <h3 className="font-heading text-2xl sm:text-4xl font-bold mb-4 text-[#F7F1E5]">
            Relish the Ultimate Maharaja Mahabhoj Thali
          </h3>
          <p className="font-body text-base sm:text-lg text-[#F7F1E5]/80 max-w-2xl mx-auto mb-8 font-light">
            Served authentically on traditional mirror-polished Kansha (bell metal) dinnerware, accompanied by premium Govindabhog rice and unlimited warm hospitality.
          </p>
          <a
            href="#menu"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-[#C89B3C] hover:bg-[#D9B77A] text-[#2B1B17] font-bold text-base shadow-xl transition-all hover:scale-105 duration-200"
          >
            Explore Thali Variations & Prices
          </a>
        </div>

      </div>
    </section>
  );
};
