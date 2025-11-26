import React from 'react';
import { SlideData } from '../types';

interface SlideViewerProps {
  slide: SlideData;
  index: number;
  total: number;
}

const SlideViewer: React.FC<SlideViewerProps> = ({ slide, index, total }) => {
  // Generate a deterministic image URL based on the index to act as a placeholder
  const imageUrl = `https://picsum.photos/seed/ai-history-${index}/800/600`;

  return (
    <div className="w-full h-full flex flex-col md:flex-row bg-dark-card rounded-xl overflow-hidden shadow-2xl border border-gray-800 animate-fade-in relative">
      
      {/* Top/Right Badge (Year) */}
      {slide.yearRange && (
        <div className="absolute top-0 right-0 bg-brand-600 text-white px-4 py-2 rounded-bl-xl font-mono text-sm font-bold z-10 shadow-lg">
          {slide.yearRange}
        </div>
      )}

      {/* Content Side */}
      <div className="flex-1 p-8 md:p-12 flex flex-col justify-center order-2 md:order-1 relative z-0">
         {/* Background decoration */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-10">
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-brand-500 rounded-full blur-3xl"></div>
        </div>

        <div className="mb-2 text-brand-500 font-semibold tracking-wider text-sm uppercase">
          第 {index + 1} 页 / 共 {total} 页
        </div>
        
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
          {slide.title}
        </h1>
        
        {slide.subtitle && (
          <h2 className="text-xl text-brand-100 mb-8 font-light italic opacity-90">
            {slide.subtitle}
          </h2>
        )}

        <ul className="space-y-4">
          {slide.contentPoints.map((point, idx) => (
            <li key={idx} className="flex items-start space-x-3 text-lg text-gray-300 animate-slide-up" style={{ animationDelay: `${idx * 100}ms` }}>
              <span className="flex-shrink-0 w-2 h-2 mt-2.5 bg-brand-500 rounded-full"></span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Visual Side */}
      <div className="md:w-5/12 h-64 md:h-auto order-1 md:order-2 relative bg-gray-900 overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-t from-dark-card to-transparent z-10 md:bg-gradient-to-l opacity-80 md:opacity-50"></div>
        <img 
          src={imageUrl} 
          alt={slide.visualDescription} 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80"
        />
        <div className="absolute bottom-4 right-4 left-4 z-20">
          <p className="text-xs text-gray-400 bg-black/50 backdrop-blur-sm p-2 rounded border border-gray-700 inline-block">
             视觉概念：{slide.visualDescription}
          </p>
        </div>
      </div>
    </div>
  );
};

export default SlideViewer;