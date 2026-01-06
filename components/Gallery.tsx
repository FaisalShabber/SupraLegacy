
import React from 'react';
import { GeneratedImage } from '../types';

interface Props {
  images: GeneratedImage[];
}

export const Gallery: React.FC<Props> = ({ images }) => {
  return (
    <div className="space-y-12">
      <div className="flex justify-between items-center border-b border-gray-800 pb-6">
        <h2 className="text-3xl font-brand font-bold text-white uppercase tracking-tighter">
          Your <span className="text-red-600">Collection</span>
        </h2>
        <span className="text-gray-500 font-brand text-xs uppercase tracking-widest">{images.length} Visualizations</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map((img) => (
          <div key={img.timestamp} className="group relative aspect-video bg-gray-900 overflow-hidden rounded-lg border border-gray-800">
            <img 
              src={img.url} 
              alt="Generated Gallery Item" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <a 
                href={img.url} 
                download={`supra-gen-${img.timestamp}.png`}
                className="bg-white text-black px-4 py-2 rounded-sm font-brand text-[10px] uppercase tracking-widest"
              >
                Download Master
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
