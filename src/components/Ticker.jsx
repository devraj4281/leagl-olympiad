import React from 'react';
import { Megaphone } from 'lucide-react';

const Ticker = () => {
  const updates = [
    "National Law University, Delhi just joined!",
    "500+ students registered today!",
    "New Webinar: Legal Tech in 2026 starts soon",
    "Yale Law Society confirmed participation",
    "Top Prize Pool increased to $50,000",
    "Registration closes in 5 days!",
  ];

  // Duplicate items to ensure smooth infinite scroll
  const duplicatedUpdates = [...updates, ...updates];

  return (
    <div className="w-full bg-[#111] dark:bg-[#000] text-white border-y border-[#333] py-3 overflow-hidden relative flex items-center">
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#111] dark:from-[#000] to-transparent z-10"></div>
      
      <div className="flex animate-ticker whitespace-nowrap">
        {duplicatedUpdates.map((text, index) => (
          <div key={index} className="flex items-center mx-8 text-sm md:text-base font-medium tracking-wide">
            <Megaphone className="w-4 h-4 mr-2 text-[var(--gold)]" />
            <span className="text-gray-200">{text}</span>
          </div>
        ))}
      </div>
      
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#111] dark:from-[#000] to-transparent z-10"></div>
    </div>
  );
};

export default Ticker;
