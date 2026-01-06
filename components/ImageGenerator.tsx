
import React, { useState } from 'react';
import { generateSupraImage } from '../services/gemini';
import { GenerationConfig } from '../types';

interface Props {
  onImageGenerated: (url: string) => void;
}

export const ImageGenerator: React.FC<Props> = ({ onImageGenerated }) => {
  const [config, setConfig] = useState<GenerationConfig>({
    color: 'Deep Red Metallic',
    environment: 'Tokyo at dusk',
    angle: 'front three-quarter'
  });
  const [loading, setLoading] = useState(false);
  const [currentImage, setCurrentImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const colors = [
    'Deep Red Metallic',
    'Diamond White',
    'Sapphire Blue',
    'Midnight Black',
    'Golden Sun Yellow',
    'British Racing Green'
  ];

  const environments = [
    'Tokyo at dusk',
    'A misty mountain pass',
    'Professional photo studio',
    'Coastal highway',
    'Vintage garage'
  ];

  const angles = [
    'front three-quarter',
    'low angle profile',
    'rear three-quarter',
    'cinematic top-down'
  ];

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    try {
      const url = await generateSupraImage(config);
      setCurrentImage(url);
      onImageGenerated(url);
    } catch (err) {
      setError("Unable to generate image. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#111] border border-gray-800 rounded-xl overflow-hidden shadow-2xl">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Controls */}
        <div className="p-8 space-y-8 border-r border-gray-800">
          <div>
            <label className="block text-xs font-brand text-gray-500 uppercase tracking-widest mb-4">Body Color</label>
            <div className="grid grid-cols-2 gap-3">
              {colors.map(color => (
                <button
                  key={color}
                  onClick={() => setConfig({ ...config, color })}
                  className={`px-4 py-3 text-xs font-brand uppercase tracking-tighter border transition-all ${
                    config.color === color 
                    ? 'bg-red-600 border-red-600 text-white' 
                    : 'bg-black border-gray-800 text-gray-400 hover:border-gray-600'
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-brand text-gray-500 uppercase tracking-widest mb-4">Environment</label>
            <select
              value={config.environment}
              onChange={(e) => setConfig({ ...config, environment: e.target.value })}
              className="w-full bg-black border border-gray-800 text-gray-300 p-4 rounded-sm focus:outline-none focus:border-red-600 appearance-none"
            >
              {environments.map(env => (
                <option key={env} value={env}>{env}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-brand text-gray-500 uppercase tracking-widest mb-4">Perspective</label>
            <select
              value={config.angle}
              onChange={(e) => setConfig({ ...config, angle: e.target.value })}
              className="w-full bg-black border border-gray-800 text-gray-300 p-4 rounded-sm focus:outline-none focus:border-red-600 appearance-none"
            >
              {angles.map(angle => (
                <option key={angle} value={angle}>{angle}</option>
              ))}
            </select>
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className={`w-full py-5 font-brand text-sm uppercase tracking-widest rounded transition-all ${
              loading 
              ? 'bg-gray-800 text-gray-500 cursor-not-allowed' 
              : 'bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-900/20'
            }`}
          >
            {loading ? 'Processing Frame...' : 'Generate Visualization'}
          </button>
          
          {error && <p className="text-red-500 text-xs text-center font-brand">{error}</p>}
        </div>

        {/* Display */}
        <div className="relative bg-black min-h-[400px] flex items-center justify-center p-4">
          {!currentImage && !loading && (
            <div className="text-center space-y-4">
              <div className="w-16 h-16 border-2 border-dashed border-gray-800 rounded-full flex items-center justify-center mx-auto">
                <div className="w-8 h-8 bg-gray-900 rounded-full"></div>
              </div>
              <p className="text-gray-600 font-brand text-xs uppercase tracking-widest">Awaiting Simulation Parameters</p>
            </div>
          )}
          
          {loading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 z-10">
              <div className="w-12 h-12 border-2 border-red-600 border-t-transparent rounded-full animate-spin mb-4"></div>
              <p className="text-red-500 font-brand text-xs uppercase tracking-[0.4em] animate-pulse">Rendering Pixel Detail</p>
            </div>
          )}

          {currentImage && !loading && (
            <div className="w-full h-full relative group">
              <img 
                src={currentImage} 
                alt="Generated Supra" 
                className="w-full h-full object-contain rounded-lg shadow-2xl transition-transform duration-700 group-hover:scale-[1.02]" 
              />
              <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md p-3 border border-white/10 rounded">
                <p className="text-[10px] text-gray-400 font-brand uppercase tracking-widest">Configuration</p>
                <p className="text-xs text-white font-brand">{config.color} | {config.environment}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
