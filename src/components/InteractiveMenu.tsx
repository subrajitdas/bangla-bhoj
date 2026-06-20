import React, { useState } from 'react';
import { ALL_MENU_CATEGORIES, EXPANDED_MENU_ITEMS, Dish } from '../data';
import { BookOpen, Sparkles, Plus } from 'lucide-react';

interface MenuProps {
  onOpenReservation: () => void;
}

export const InteractiveMenu: React.FC<MenuProps> = ({ onOpenReservation }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [animating, setAnimating] = useState<boolean>(false);

  const handleCategoryChange = (category: string) => {
    if (category === activeCategory) return;
    setAnimating(true);
    setTimeout(() => {
      setActiveCategory(category);
      setAnimating(false);
    }, 250); // Matches page flip simulation transition
  };

  const filteredItems = activeCategory === 'All' 
    ? EXPANDED_MENU_ITEMS 
    : EXPANDED_MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-20 bg-[#2B1B17] text-[#F7F1E5] relative overflow-hidden">
      
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#C89B3C]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#7A1F1F]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7A1F1F] border border-[#C89B3C]/50 text-[#C89B3C] text-xs uppercase tracking-widest font-bold mb-4">
            <BookOpen size={14} />
            <span>HERITAGE BOOK MENU</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold mb-4 tracking-tight text-[#F7F1E5]">
            The Zamindari Culinary Scripture
          </h2>
          <p className="font-body text-base sm:text-lg text-[#F7F1E5]/80 font-light">
            Flip through our meticulously archived collection of premium Bengali delicacies. Select a bookmark tab below to explore specific courses.
          </p>
        </div>

        {/* Book Container with Bookmark Tabs */}
        <div className="max-w-6xl mx-auto bg-[#F7F1E5] text-[#2B1B17] rounded-3xl overflow-hidden shadow-2xl border-4 border-[#C89B3C] flex flex-col lg:flex-row min-h-[650px]">
          
          {/* Left / Top Navigation Tabs (Simulated Bookmarks) */}
          <div className="w-full lg:w-1/4 bg-[#7A1F1F] text-[#F7F1E5] p-6 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#C89B3C]">
            <div>
              <div className="flex items-center gap-2 mb-8 pb-4 border-b border-[#C89B3C]/40">
                <BookOpen size={24} className="text-[#C89B3C]" />
                <span className="font-heading text-xl font-bold tracking-wider text-[#C89B3C]">
                  Menu Bookmarks
                </span>
              </div>

              {/* Bookmark Buttons */}
              <div className="flex lg:flex-col flex-wrap gap-2 sm:gap-3">
                {ALL_MENU_CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => handleCategoryChange(cat)}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl font-semibold text-sm sm:text-base transition-all duration-200 text-left ${
                        isActive
                          ? 'bg-[#F7F1E5] text-[#7A1F1F] shadow-lg translate-x-2 border-l-4 border-[#C89B3C]'
                          : 'text-[#F7F1E5]/90 hover:bg-[#F7F1E5]/10 hover:text-[#C89B3C]'
                      }`}
                    >
                      <span>{cat}</span>
                      {isActive && <Sparkles size={16} className="text-[#C89B3C] shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Side Call to Action in Bookmark Sidebar */}
            <div className="mt-12 p-4 rounded-2xl bg-[#2B1B17] text-[#F7F1E5] border border-[#C89B3C]/40 hidden lg:block text-center">
              <h4 className="font-heading font-bold text-sm text-[#C89B3C] mb-1">Catering & Special Diets</h4>
              <p className="text-xs text-[#F7F1E5]/80 mb-4 leading-relaxed">
                We accommodate pure vegetarian (no onion/garlic) and Jain requests.
              </p>
              <button
                onClick={onOpenReservation}
                className="w-full py-2 rounded-full bg-[#C89B3C] hover:bg-[#D9B77A] text-[#2B1B17] font-bold text-xs transition-all"
              >
                Inquire Table
              </button>
            </div>
          </div>

          {/* Right Menu Content Area (The Book Page) */}
          <div className={`w-full lg:w-3/4 p-6 sm:p-10 flex flex-col justify-between transition-all duration-300 ${
            animating ? 'opacity-0 scale-98 translate-y-2' : 'opacity-100 scale-100 translate-y-0'
          }`}>
            
            <div>
              {/* Page Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b-2 border-[#7A1F1F]/30 pb-6 mb-8 gap-4">
                <div>
                  <h3 className="font-heading text-2xl sm:text-4xl font-bold text-[#7A1F1F]">
                    {activeCategory === 'All' ? 'Complete Feast Menu' : activeCategory}
                  </h3>
                  <p className="font-body text-sm text-[#2B1B17]/70 mt-1">
                    Displaying authentic Bengali heritage recipes crafted fresh every morning.
                  </p>
                </div>
                <span className="font-bengali text-xl font-bold text-[#C89B3C] bg-[#7A1F1F] text-white px-4 py-1.5 rounded-full border border-[#C89B3C] self-start sm:self-center shadow-md">
                  খাদ্যতালিকা
                </span>
              </div>

              {/* Items List Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                {filteredItems.map((dish: Dish) => (
                  <div 
                    key={dish.id} 
                    className="p-5 rounded-2xl bg-[#F7F1E5] hover:bg-[#C89B3C]/10 border-2 border-[#C89B3C]/30 hover:border-[#7A1F1F] shadow-md hover:shadow-xl transition-all flex flex-col justify-between group"
                  >
                    <div>
                      {/* Dish title & price */}
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div>
                          <h4 className="font-heading text-lg sm:text-xl font-bold text-[#2B1B17] group-hover:text-[#7A1F1F] transition-colors">
                            {dish.name}
                          </h4>
                          <span className="font-bengali text-base font-semibold text-[#7A1F1F] block">
                            {dish.bengaliName}
                          </span>
                        </div>
                        <span className="font-bold text-base bg-[#7A1F1F] text-[#F7F1E5] px-3 py-1 rounded-full border border-[#C89B3C] shrink-0 shadow-sm">
                          {dish.price}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="font-body text-xs sm:text-sm text-[#2B1B17]/80 leading-relaxed mb-4">
                        {dish.description}
                      </p>
                    </div>

                    {/* Bottom row */}
                    <div className="flex items-center justify-between pt-3 border-t border-[#C89B3C]/20 text-xs font-semibold">
                      <span className={`px-2.5 py-0.5 rounded-full ${dish.isVegetarian ? 'bg-green-100 text-green-800 border border-green-300' : 'bg-red-100 text-red-800 border border-red-300'}`}>
                        {dish.isVegetarian ? '● Veg' : '● Non-Veg'}
                      </span>

                      <button
                        onClick={onOpenReservation}
                        className="flex items-center gap-1 text-[#7A1F1F] hover:text-[#C89B3C] font-bold group-hover:underline"
                      >
                        <Plus size={14} />
                        <span>Book for this dish</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Page Footer / Bottom bar */}
            <div className="mt-12 pt-6 border-t-2 border-[#7A1F1F]/20 flex flex-col sm:flex-row items-center justify-between text-xs text-[#2B1B17]/70 gap-4">
              <span>* All prices are subject to applicable government taxes and service charges.</span>
              <div className="flex items-center gap-2 font-semibold text-[#7A1F1F]">
                <span>Page 1 of 1 • The Bangla Bhoj Scripture</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
