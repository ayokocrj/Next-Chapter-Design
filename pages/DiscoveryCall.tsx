import React from 'react';
import { Calendar, Clock, Video } from 'lucide-react';

const DiscoveryCall: React.FC = () => {
  return (
    <div className="pt-20 min-h-screen bg-[#F8F6F2]">
       <section className="py-12 bg-[#2E3144] text-white text-center">
           <h1 className="text-3xl md:text-5xl font-heading font-bold mb-4">Book Your Discovery Call</h1>
           <p className="opacity-90 max-w-xl mx-auto">Let's explore if Next Chapter by Design is the right fit for your journey.</p>
       </section>

       <div className="container mx-auto px-6 py-12">
           <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto">
               
               {/* Info Side */}
               <div className="lg:w-1/3 space-y-8">
                   <div className="bg-white p-6 rounded-lg shadow-sm">
                       <h3 className="font-bold text-xl text-[#2E3144] mb-4">What to expect</h3>
                       <ul className="space-y-6">
                           <li className="flex gap-4">
                               <div className="bg-[#F5A623]/20 p-2 rounded text-[#2E3144] h-fit"><Clock size={20}/></div>
                               <div>
                                   <p className="font-bold text-[#2E3144]">30 Minutes</p>
                                   <p className="text-sm text-gray-600">A focused conversation about your current situation.</p>
                               </div>
                           </li>
                           <li className="flex gap-4">
                               <div className="bg-[#F5A623]/20 p-2 rounded text-[#2E3144] h-fit"><Video size={20}/></div>
                               <div>
                                   <p className="font-bold text-[#2E3144]">Virtual Meeting</p>
                                   <p className="text-sm text-gray-600">Conducted via Zoom. Link provided upon confirmation.</p>
                               </div>
                           </li>
                           <li className="flex gap-4">
                               <div className="bg-[#F5A623]/20 p-2 rounded text-[#2E3144] h-fit"><Calendar size={20}/></div>
                               <div>
                                   <p className="font-bold text-[#2E3144]">No Obligation</p>
                                   <p className="text-sm text-gray-600">This is about clarity and fit, not a high-pressure sales pitch.</p>
                               </div>
                           </li>
                       </ul>
                   </div>
               </div>

               {/* Calendar Placeholder */}
               <div className="lg:w-2/3 bg-white rounded-lg shadow-xl min-h-[600px] border border-gray-200 flex flex-col items-center justify-center p-8 relative">
                   {/* This mocks the Calendly Embed */}
                   <div className="text-center space-y-4">
                       <div className="animate-spin w-8 h-8 border-4 border-[#F5A623] border-t-transparent rounded-full mx-auto mb-4"></div>
                       <h3 className="text-xl font-bold text-[#2E3144]">Loading Scheduler...</h3>
                       <p className="text-gray-500 text-sm">Connecting to Mastermind Business System Calendar</p>
                   </div>
                   
                   {/* Visual mockup of a calendar grid background */}
                   <div className="absolute inset-0 opacity-5 pointer-events-none grid grid-cols-7 grid-rows-6 gap-px bg-gray-200">
                        {Array.from({ length: 42 }).map((_, i) => (
                            <div key={i} className="bg-white"></div>
                        ))}
                   </div>
               </div>
           </div>
       </div>
    </div>
  );
};

export default DiscoveryCall;