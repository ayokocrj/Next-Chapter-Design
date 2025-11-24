import React from 'react';
import { PieChart, Zap, Lock } from 'lucide-react';
import Button from '../components/Button';

const Tools: React.FC = () => {
  return (
    <div className="pt-20 min-h-screen bg-[#F8F6F2]">
       <section className="bg-[#2E3144] text-white py-20 text-center">
        <div className="container mx-auto px-6">
            <h1 className="text-4xl font-heading font-bold mb-4">Assessments & Tools</h1>
            <p className="text-xl opacity-90">Gain immediate insight into where you are today.</p>
        </div>
      </section>

      <section className="py-20 container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
              {/* Wheel of Life */}
              <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 flex flex-col">
                  <div className="bg-[#A3B9A4]/20 p-8 flex justify-center">
                      <PieChart size={80} className="text-[#2E3144]" />
                  </div>
                  <div className="p-8 flex-1 flex flex-col">
                      <h2 className="text-2xl font-heading font-bold text-[#2E3144] mb-4">Wheel of Life Assessment</h2>
                      <p className="text-[#2E3144]/70 mb-6 flex-1">
                          A visual tool to assess your satisfaction across key areas of life: Career, Health, Relationships, Finance, and Personal Growth. Identify exactly where you are out of balance.
                      </p>
                      <ul className="space-y-2 mb-8 text-sm text-[#2E3144]/80">
                          <li>• Takes less than 5 minutes</li>
                          <li>• Instant visual report</li>
                          <li>• Baseline for coaching</li>
                      </ul>
                      <Button fullWidth>Start Quiz</Button>
                  </div>
              </div>

              {/* InnerDrive */}
              <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 flex flex-col">
                  <div className="bg-[#F5A623]/20 p-8 flex justify-center">
                      <Zap size={80} className="text-[#F5A623]" />
                  </div>
                  <div className="p-8 flex-1 flex flex-col">
                      <h2 className="text-2xl font-heading font-bold text-[#2E3144] mb-4">InnerDrive Analysis</h2>
                      <p className="text-[#2E3144]/70 mb-6 flex-1">
                          Understand the subconscious drivers that fuel your motivation—and the blockers that hold you back. Discover your unique operational blueprint.
                      </p>
                      <ul className="space-y-2 mb-8 text-sm text-[#2E3144]/80">
                          <li>• Deep psychological insight</li>
                          <li>• Identify energy drainers</li>
                          <li>• Unlock your "Flow State"</li>
                      </ul>
                      <div className="relative group">
                        <Button fullWidth disabled variant="secondary">Start Quiz (Login Required)</Button>
                         <div className="absolute top-[-40px] left-1/2 -translate-x-1/2 bg-black text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                             Integration Pending
                         </div>
                      </div>
                  </div>
              </div>
          </div>

          <div className="mt-20 bg-white p-8 rounded-lg shadow-sm border border-gray-200 max-w-3xl mx-auto text-center">
              <Lock className="mx-auto mb-4 text-[#D9856A]" size={32} />
              <h3 className="text-xl font-bold text-[#2E3144] mb-2">Privacy Guarantee</h3>
              <p className="text-[#2E3144]/70">
                  Your results are confidential and are used solely to assist in your coaching journey. 
                  Data is securely processed via our Mastermind Business System integration.
              </p>
          </div>
      </section>
    </div>
  );
};

export default Tools;