import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Award, TrendingUp, Eye, Star } from 'lucide-react';
import Button from '../components/Button';
import { PILLARS, TESTIMONIALS } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#2E3144]">
        {/* Abstract shapes/bg */}
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 bg-[#F5A623] rounded-bl-[200px] blur-3xl translate-x-1/3 -translate-y-1/4"></div>
        <div className="absolute bottom-0 left-0 w-1/3 h-1/2 opacity-10 bg-[#D9856A] rounded-tr-[150px] blur-3xl -translate-x-1/4 translate-y-1/4"></div>
        
        <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1 space-y-8 animate-in slide-in-from-bottom-10 duration-700">
            <span className="inline-block text-[#F5A623] font-heading tracking-[0.2em] text-sm uppercase font-semibold border-b border-[#F5A623] pb-1">
              Design Your Legacy
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-[#F8F6F2] leading-[1.1]">
              Clarity & Purpose for Your <span className="text-[#F5A623]">Next Chapter</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-lg leading-relaxed font-serif">
              A premium coaching experience for midlife professionals ready to move from success to significance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link to="/discovery-call">
                <Button variant="primary" size="lg" className="w-full sm:w-auto">
                  Book a Discovery Call
                </Button>
              </Link>
              <Link to="/tools">
                <Button variant="outline" size="lg" className="w-full sm:w-auto !border-white !text-white hover:!bg-white hover:!text-[#2E3144]">
                  Take Free Assessment
                </Button>
              </Link>
            </div>
          </div>
          <div className="order-1 lg:order-2 relative animate-in zoom-in duration-1000">
             <div className="relative rounded-lg overflow-hidden shadow-2xl border-8 border-white/5 aspect-[4/5] lg:aspect-square max-w-lg mx-auto">
                <img 
                    src="https://picsum.photos/800/800?random=10" 
                    alt="Man looking out window contemplating" 
                    className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2E3144] via-transparent to-transparent opacity-60"></div>
             </div>
          </div>
        </div>
      </section>

      {/* Philosophy / Pillars Section */}
      <section className="py-24 bg-[#F8F6F2]">
        <div className="container mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-20">
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-[#2E3144] mb-4">The Four Pillars</h2>
                <div className="w-16 h-1 bg-[#F5A623] mx-auto mb-6"></div>
                <p className="text-[#2E3144]/80 text-lg">
                    Our methodology helps you bridge the gap between where you are and where you truly want to be.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {PILLARS.map((pillar, index) => {
                    const Icon = {
                        Eye: Eye,
                        Compass: Compass,
                        TrendingUp: TrendingUp,
                        Award: Award
                    }[pillar.iconName] || Star;

                    return (
                        <div key={index} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border-t-4 border-transparent hover:border-[#F5A623] group">
                            <div className="w-12 h-12 bg-[#2E3144]/5 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#F5A623] transition-colors duration-300">
                                <Icon className="text-[#2E3144] group-hover:text-white" size={24} />
                            </div>
                            <h3 className="text-xl font-heading font-bold text-[#2E3144] mb-3">{pillar.title}</h3>
                            <p className="text-[#2E3144]/70 leading-relaxed text-sm">
                                {pillar.description}
                            </p>
                        </div>
                    );
                })}
            </div>
        </div>
      </section>

      {/* About Stephen Preview */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-[#A3B9A4] opacity-10 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="container mx-auto px-6">
            <div className="flex flex-col lg:flex-row items-center gap-16">
                <div className="w-full lg:w-1/2">
                    <img 
                        src="https://picsum.photos/800/1000?random=11" 
                        alt="Stephen Haller" 
                        className="rounded-lg shadow-2xl w-full h-auto object-cover grayscale hover:grayscale-0 transition-all duration-500"
                    />
                </div>
                <div className="w-full lg:w-1/2 space-y-8">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-[#2E3144]">
                        Meet Stephen Haller
                    </h2>
                    <p className="text-lg leading-relaxed text-[#2E3144]/80">
                        Founder of Next Chapter by Design, Stephen is a catalyst for transformation. With decades of experience in leadership and a passion for human potential, he guides midlife professionals to reclaim their agency.
                    </p>
                    <p className="text-lg leading-relaxed text-[#2E3144]/80 italic font-serif">
                        "The second half of life isn't about winding down—it's about waking up. It's time to design a life that truly fits who you have become."
                    </p>
                    <Link to="/about">
                        <Button variant="secondary" className="mt-4">
                            Read Full Bio <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
      </section>

      {/* Program Teaser */}
      <section className="py-24 bg-[#2E3144] text-[#F8F6F2]">
          <div className="container mx-auto px-6 text-center">
             <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">Your Pathway to Transformation</h2>
             <p className="text-xl opacity-80 max-w-2xl mx-auto mb-12">
                 From self-paced foundations to immersive retreats, we have a journey tailored for your needs.
             </p>
             <div className="flex flex-wrap justify-center gap-6">
                 <div className="bg-[#F8F6F2]/10 backdrop-blur-sm p-6 rounded-lg max-w-sm border border-white/10 hover:border-[#F5A623] transition-colors">
                     <h3 className="font-bold text-xl mb-2 text-[#F5A623]">The Foundation</h3>
                     <p className="text-sm opacity-80">Start with the essentials of life design.</p>
                 </div>
                 <div className="bg-[#F5A623] p-6 rounded-lg max-w-sm transform scale-105 shadow-2xl relative">
                     <div className="absolute top-0 right-0 bg-white text-[#2E3144] text-xs font-bold px-2 py-1 rounded-bl">FLAGSHIP</div>
                     <h3 className="font-bold text-xl mb-2 text-[#2E3144]">The Journey</h3>
                     <p className="text-sm text-[#2E3144]/90">A deep, guided redesign of your life and career.</p>
                 </div>
                 <div className="bg-[#F8F6F2]/10 backdrop-blur-sm p-6 rounded-lg max-w-sm border border-white/10 hover:border-[#F5A623] transition-colors">
                     <h3 className="font-bold text-xl mb-2 text-[#F5A623]">The Voyage</h3>
                     <p className="text-sm opacity-80">Immersive retreats in nature.</p>
                 </div>
             </div>
             <div className="mt-12">
                 <Link to="/programs">
                     <Button variant="white">Explore All Programs</Button>
                 </Link>
             </div>
          </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-[#F8F6F2]">
         <div className="container mx-auto px-6">
             <h2 className="text-3xl font-heading font-bold text-center text-[#2E3144] mb-16">Stories of Change</h2>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                 {TESTIMONIALS.map((t) => (
                     <div key={t.id} className="bg-white p-8 rounded-tl-3xl rounded-br-3xl shadow-sm border border-gray-100">
                         <div className="text-[#F5A623] mb-4">★★★★★</div>
                         <p className="text-[#2E3144] italic mb-6 leading-relaxed">"{t.quote}"</p>
                         <div>
                             <p className="font-bold text-[#2E3144]">{t.author}</p>
                             <p className="text-sm text-gray-500">{t.role}</p>
                         </div>
                     </div>
                 ))}
             </div>
         </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-[#D9856A]">
        <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-8">
                Ready to Start Your Next Chapter?
            </h2>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link to="/discovery-call">
                    <Button size="lg" className="bg-[#2E3144] text-white hover:bg-white hover:text-[#2E3144] w-full sm:w-auto">
                        Book Your Call
                    </Button>
                </Link>
            </div>
        </div>
      </section>
    </div>
  );
};

export default Home;