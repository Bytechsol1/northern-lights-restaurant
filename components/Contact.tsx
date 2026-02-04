import React from 'react';
import { Phone, MapPin, Clock, Facebook, Navigation } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-aurora-dark to-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-white/10 flex flex-col lg:flex-row">
            
            {/* Contact Info */}
            <div className="lg:w-1/2 p-10 lg:p-16">
                <h3 className="text-3xl font-serif font-bold text-white mb-8">Visit Us</h3>
                
                <div className="space-y-8">
                    <div className="flex items-start gap-4">
                        <div className="bg-aurora-green/10 p-3 rounded-lg text-aurora-green">
                            <MapPin size={24} />
                        </div>
                        <div>
                            <p className="text-gray-400 text-sm uppercase tracking-wider mb-1">Address</p>
                            <p className="text-xl text-white font-medium">{BUSINESS_INFO.address}</p>
                            <p className="text-lg text-gray-400">{BUSINESS_INFO.cityStateZip}</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <div className="bg-aurora-blue/10 p-3 rounded-lg text-aurora-blue">
                            <Phone size={24} />
                        </div>
                        <div>
                            <p className="text-gray-400 text-sm uppercase tracking-wider mb-1">Phone</p>
                            <a href={`tel:${BUSINESS_INFO.phone}`} className="text-xl text-white font-medium hover:text-aurora-blue transition-colors">
                                {BUSINESS_INFO.phone}
                            </a>
                            <p className="text-sm text-gray-500 mt-1">Call for takeout orders</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <div className="bg-aurora-purple/10 p-3 rounded-lg text-aurora-purple">
                            <Clock size={24} />
                        </div>
                        <div>
                            <p className="text-gray-400 text-sm uppercase tracking-wider mb-1">Opening Hours</p>
                            <div className="space-y-1">
                                <div className="flex justify-between w-full max-w-xs text-gray-300">
                                    <span>Mon - Fri</span>
                                    <span>{BUSINESS_INFO.hours.weekdays}</span>
                                </div>
                                <div className="flex justify-between w-full max-w-xs text-gray-300">
                                    <span>Saturday</span>
                                    <span>{BUSINESS_INFO.hours.saturday}</span>
                                </div>
                                <div className="flex justify-between w-full max-w-xs text-gray-500">
                                    <span>Sunday</span>
                                    <span>Closed</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-12 flex gap-4">
                    <a 
                        href={BUSINESS_INFO.facebookUrl} 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex-1 bg-[#1877F2] hover:bg-[#1864c9] text-white py-3 px-6 rounded-lg font-bold flex items-center justify-center gap-2 transition-colors"
                    >
                        <Facebook size={20} />
                        Facebook
                    </a>
                    <a 
                        href={`https://maps.google.com/?q=${BUSINESS_INFO.address} ${BUSINESS_INFO.cityStateZip}`}
                        target="_blank" 
                        rel="noreferrer"
                        className="flex-1 bg-white/10 hover:bg-white/20 text-white py-3 px-6 rounded-lg font-bold flex items-center justify-center gap-2 transition-colors border border-white/10"
                    >
                        <Navigation size={20} />
                        Directions
                    </a>
                </div>
            </div>

            {/* Map Placeholder - Using a static image or iframe simulation */}
            <div className="lg:w-1/2 min-h-[400px] bg-slate-800 relative">
                 <img 
                    src="https://picsum.photos/id/10/800/800" 
                    alt="Map Location" 
                    className="w-full h-full object-cover opacity-50 grayscale hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                     <div className="bg-aurora-dark/90 p-6 rounded-xl border border-aurora-green/30 backdrop-blur-md text-center">
                        <MapPin size={48} className="text-aurora-green mx-auto mb-4" />
                        <h4 className="text-white font-bold text-xl">Find us in Utqiagvik</h4>
                        <p className="text-gray-400 text-sm mt-2">Click 'Directions' to navigate</p>
                     </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;