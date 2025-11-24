import React from 'react';
import { Check } from 'lucide-react';
import Button from '../components/Button';
import { Link } from 'react-router-dom';

const About: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="bg-[#2E3144] text-[#F8F6F2] py-20">
        <div className="container mx-auto px-6 text-center">
          <span className="text-[#F5A623] font-bold tracking-widest uppercase text-sm">About The Founder</span>
          <h1 className="text-4xl md:text-6xl font-heading font-bold mt-4">Stephen Haller</h1>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16">
             {/* Image Column */}
             <div className="lg:w-1/3">
                <div className="sticky top-28">
                    <img 
                        src="https://picsum.photos/600/800?random=20" 
                        alt="Stephen Haller Portrait" 
                        className="rounded-sm shadow-xl w-full"
                    />
                    <div className="bg-[#F5A623] p-6 mt-6 text-[#2E3144] rounded-sm">
                        <p className="font-heading font-bold text-xl mb-2">My Promise</p>
                        <p className="italic text-sm">"I will help you navigate the complexity of midlife with clarity, providing the tools and space you need to redesign a future you're excited to live."</p>
                    </div>
                </div>
             </div>

             {/* Text Column */}
             <div className="lg:w-2/3 space-y-8 text-lg leading-relaxed text-[#2E3144]/80">
                <h2 className="text-3xl font-heading font-bold text-[#2E3144]">From Success to Significance</h2>
                <p>
                    Welcome. I’m Stephen Haller, the founder of Next Chapter by Design. Like many of my clients, I spent the first half of my career climbing the ladder, achieving the metrics of success that society laid out.
                </p>
                <p>
                    But as I entered my mid-40s, I felt a shift. The goals that used to drive me no longer fueled me. I realized that while I was successful on paper, I was yearning for something deeper—significance, legacy, and a true alignment with my core values.
                </p>
                <p>
                    Next Chapter by Design was born from that journey. It is a philosophy and a framework designed specifically for midlife professionals who are ready to stop drifting and start designing.
                </p>

                <div className="bg-white p-8 rounded border-l-4 border-[#F5A623] shadow-sm my-8">
                    <h3 className="font-heading font-bold text-xl mb-4 text-[#2E3144]">Our Philosophy</h3>
                    <ul className="space-y-4">
                        {[
                            "Clarity must come before Action.",
                            "Your past experience is an asset, not an anchor.",
                            "Design is an intentional process, not a happy accident.",
                            "Transformation requires both mindset and mechanics."
                        ].map((item, i) => (
                            <li key={i} className="flex items-start gap-3">
                                <div className="mt-1 bg-[#2E3144] rounded-full p-1 text-white"><Check size={12}/></div>
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <p>
                    I work with leaders, executives, and professionals who feel they have "another mountain to climb" but aren't sure which one it is. Through our programs, we uncover your unique design and build a roadmap for a fulfilling future.
                </p>

                <div className="pt-8 border-t border-gray-200">
                    <p className="font-heading font-bold text-xl mb-4">Ready to meet?</p>
                    <Link to="/discovery-call">
                        <Button>Book a Discovery Call</Button>
                    </Link>
                </div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;