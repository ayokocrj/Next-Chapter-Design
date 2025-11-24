import React from 'react';
import { Link } from 'react-router-dom';
import { PROGRAMS } from '../constants';
import Button from '../components/Button';
import { ChevronRight } from 'lucide-react';

const Programs: React.FC = () => {
  return (
    <div className="pt-20 min-h-screen bg-[#F8F6F2]">
      {/* Header */}
      <section className="bg-[#2E3144] text-white py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#F5A623] rounded-full mix-blend-overlay opacity-20 blur-3xl translate-x-1/3"></div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Your Next Chapter Pathway</h1>
          <p className="text-xl max-w-2xl mx-auto opacity-90">
             A suite of programs designed to meet you where you are and take you where you want to go.
          </p>
        </div>
      </section>

      {/* Programs List */}
      <section className="py-20">
        <div className="container mx-auto px-6 space-y-24">
            {PROGRAMS.map((program, index) => (
                <div 
                    key={program.id} 
                    className={`flex flex-col lg:flex-row items-center gap-12 ${
                        index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                    }`}
                >
                    {/* Image */}
                    <div className="w-full lg:w-1/2">
                        <div className="relative group cursor-pointer">
                            <div className="absolute inset-0 bg-[#2E3144] translate-x-3 translate-y-3 rounded-lg transition-transform duration-300 group-hover:translate-x-2 group-hover:translate-y-2"></div>
                            <div className="relative rounded-lg overflow-hidden h-[400px]">
                                <img 
                                    src={program.image} 
                                    alt={program.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                            </div>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="w-full lg:w-1/2 space-y-6">
                        {program.id === 'journey' && (
                             <span className="bg-[#F5A623] text-[#2E3144] px-3 py-1 text-xs font-bold rounded uppercase tracking-wider">
                                 Signature Program
                             </span>
                        )}
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-[#2E3144]">
                            {program.title}
                        </h2>
                        <p className="text-[#D9856A] font-medium text-lg font-accent">
                            {program.tagline}
                        </p>
                        <p className="text-[#2E3144]/80 text-lg leading-relaxed">
                            {program.description}
                        </p>
                        
                        <div className="bg-white p-4 rounded border-l-4 border-[#A3B9A4]">
                            <span className="font-bold text-[#2E3144] block mb-1 text-sm uppercase">Ideal For:</span>
                            <span className="text-[#2E3144]/90">{program.audience}</span>
                        </div>

                        <div className="pt-4">
                             <Link to="/discovery-call">
                                <Button variant={index % 2 === 0 ? 'primary' : 'secondary'} className="group">
                                    Learn More <ChevronRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                                </Button>
                             </Link>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </section>

      {/* Footer CTA */}
      <section className="bg-white py-16 border-t border-gray-100">
          <div className="container mx-auto px-6 text-center">
              <h3 className="text-2xl font-bold text-[#2E3144] mb-6">Not sure which path is right for you?</h3>
              <div className="flex justify-center gap-4">
                  <Link to="/tools"><Button variant="outline">Take the Assessment</Button></Link>
                  <Link to="/contact"><Button variant="primary">Contact Us</Button></Link>
              </div>
          </div>
      </section>
    </div>
  );
};

export default Programs;