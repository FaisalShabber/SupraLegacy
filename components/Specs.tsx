
import React from 'react';
import { SupraSpec } from '../types';

export const Specs: React.FC = () => {
  const engineSpecs: SupraSpec[] = [
    { label: "Engine Code", value: "4M-E / 5M-E (I6)" },
    { label: "Displacement", value: "2.6L / 2.8L" },
    { label: "Horsepower", value: "110 hp @ 4800 rpm" },
    { label: "Torque", value: "136 lb-ft @ 2400 rpm" },
    { label: "Fuel System", value: "Electronic Fuel Injection" },
  ];

  const chassisSpecs: SupraSpec[] = [
    { label: "Chassis Code", value: "A40 / A50" },
    { label: "Wheelbase", value: "103.5 in (2630 mm)" },
    { label: "Curb Weight", value: "2,800 lbs approx." },
    { label: "Transmission", value: "5-speed Manual / 4-speed Auto" },
    { label: "Brakes", value: "4-wheel Disc (Standard)" },
  ];

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-gray-800 pb-6 gap-4">
        <h2 className="text-3xl md:text-5xl font-brand font-bold text-white uppercase tracking-tighter">
          Technical <span className="text-red-600">Manifest</span>
        </h2>
        <p className="text-gray-500 font-brand text-sm tracking-widest">MA70 ORIGINS | 1978 - 1981</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-6">
          <h3 className="text-red-600 font-brand text-xs uppercase tracking-[0.3em] font-bold">Powertrain Detail</h3>
          <div className="space-y-4">
            {engineSpecs.map(spec => (
              <div key={spec.label} className="flex justify-between items-center py-4 border-b border-white/5">
                <span className="text-gray-400 text-sm font-medium">{spec.label}</span>
                <span className="text-white text-sm font-brand font-bold uppercase">{spec.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-red-600 font-brand text-xs uppercase tracking-[0.3em] font-bold">Chassis & Architecture</h3>
          <div className="space-y-4">
            {chassisSpecs.map(spec => (
              <div key={spec.label} className="flex justify-between items-center py-4 border-b border-white/5">
                <span className="text-gray-400 text-sm font-medium">{spec.label}</span>
                <span className="text-white text-sm font-brand font-bold uppercase">{spec.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-red-600 to-red-800 rounded-xl p-8 text-white">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div>
            <h4 className="font-brand font-bold text-lg mb-2 uppercase">Innovation</h4>
            <p className="text-red-100 text-sm opacity-90 leading-relaxed">
              The A40 was one of the first Toyotas to feature Electronic Fuel Injection, 
              signaling a shift toward precision engineering.
            </p>
          </div>
          <div>
            <h4 className="font-brand font-bold text-lg mb-2 uppercase">Performance</h4>
            <p className="text-red-100 text-sm opacity-90 leading-relaxed">
              Standard 4-wheel disc brakes and a focus on grand touring comfort separated 
              it from the standard Celica line.
            </p>
          </div>
          <div>
            <h4 className="font-brand font-bold text-lg mb-2 uppercase">Heritage</h4>
            <p className="text-red-100 text-sm opacity-90 leading-relaxed">
              Designed as a response to the Datsun Z-cars, it established the Supra 
              as a premiere grand touring competitor.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
