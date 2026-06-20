import React, { useState } from 'react';
import { BENGALI_QUOTES } from '../data';
import { Quote as QuoteIcon, RefreshCw } from 'lucide-react';

export const QuoteGenerator: React.FC = () => {
  const [quoteIndex, setQuoteIndex] = useState<number>(0);
  const [animating, setAnimating] = useState<boolean>(false);

  const handleNextQuote = () => {
    setAnimating(true);
    setTimeout(() => {
      setQuoteIndex((prev) => (prev + 1) % BENGALI_QUOTES.length);
      setAnimating(false);
    }, 250);
  };

  const currentQuote = BENGALI_QUOTES[quoteIndex];

  return (
    <section className="py-16 bg-[#2B1B17] text-[#F7F1E5] relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#7A1F1F] border border-[#C89B3C]/50 text-[#C89B3C] text-xs uppercase tracking-widest font-bold mb-8">
          <QuoteIcon size={14} />
          <span>BENGALI QUOTE GENERATOR</span>
        </div>

        {/* Quote Card */}
        <div className="bg-[#F7F1E5] text-[#2B1B17] p-8 sm:p-12 rounded-3xl shadow-2xl border-4 border-[#C89B3C] relative overflow-hidden max-w-3xl mx-auto">
          
          <div className="absolute top-4 left-6 text-[#7A1F1F]/20 font-heading text-8xl pointer-events-none select-none hidden sm:block">
            “
          </div>
          <div className="absolute bottom-4 right-6 text-[#7A1F1F]/20 font-heading text-8xl pointer-events-none select-none hidden sm:block">
            ”
          </div>

          <div className={`transition-all duration-300 ${animating ? 'opacity-0 scale-98' : 'opacity-100 scale-100'}`}>
            <p className="font-bengali text-2xl sm:text-4xl font-bold text-[#7A1F1F] mb-4 leading-normal tracking-wide drop-shadow-sm">
              {currentQuote.bengali}
            </p>

            <p className="font-body text-sm sm:text-base text-[#2B1B17]/70 italic mb-6">
              Pronunciation: "{currentQuote.pronunciation}"
            </p>

            <div className="h-0.5 w-24 bg-[#C89B3C] mx-auto mb-6" />

            <p className="font-heading text-xl sm:text-2xl font-semibold text-[#2B1B17] mb-4 leading-relaxed">
              "{currentQuote.english}"
            </p>

            <span className="text-xs font-bold uppercase tracking-widest text-[#7A1F1F] bg-[#7A1F1F]/10 px-4 py-1 rounded-full border border-[#7A1F1F]/20 inline-block">
              {currentQuote.authorOrContext}
            </span>
          </div>

          {/* Action Button */}
          <div className="mt-10">
            <button
              onClick={handleNextQuote}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#7A1F1F] hover:bg-[#7A1F1F]/90 text-[#F7F1E5] border-2 border-[#C89B3C] font-bold text-sm shadow-xl hover:scale-105 transition-all active:rotate-12 duration-200"
            >
              <RefreshCw size={16} className="text-[#C89B3C]" />
              <span>Generate Next Bengali Proverb</span>
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
