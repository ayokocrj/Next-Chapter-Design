import React from 'react';
import Button from '../components/Button';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="pt-20 min-h-screen bg-[#F8F6F2]">
       <section className="py-20 bg-[#2E3144] text-white text-center">
            <h1 className="text-4xl font-heading font-bold mb-4">Contact Us</h1>
            <p>We'd love to hear from you.</p>
       </section>

       <section className="container mx-auto px-6 py-20">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-5xl mx-auto">
               
               {/* Contact Details */}
               <div className="space-y-8">
                   <div>
                       <h3 className="text-2xl font-heading font-bold text-[#2E3144] mb-6">Get in Touch</h3>
                       <p className="text-[#2E3144]/80 leading-relaxed mb-8">
                           Whether you have questions about our programs, the Mastermind Business System integration, or speaking engagements for Stephen, please reach out.
                       </p>
                   </div>

                   <div className="space-y-6">
                       <div className="flex items-center gap-4">
                           <div className="w-10 h-10 rounded bg-[#D9856A]/20 flex items-center justify-center text-[#D9856A]">
                               <Mail size={20} />
                           </div>
                           <div>
                               <p className="font-bold text-[#2E3144]">Email</p>
                               <a href="mailto:hello@nextchapter.com" className="text-[#2E3144]/80 hover:text-[#F5A623]">hello@nextchapter.com</a>
                           </div>
                       </div>
                       <div className="flex items-center gap-4">
                           <div className="w-10 h-10 rounded bg-[#D9856A]/20 flex items-center justify-center text-[#D9856A]">
                               <Phone size={20} />
                           </div>
                           <div>
                               <p className="font-bold text-[#2E3144]">Phone</p>
                               <span className="text-[#2E3144]/80">+1 (555) 123-4567</span>
                           </div>
                       </div>
                       <div className="flex items-center gap-4">
                           <div className="w-10 h-10 rounded bg-[#D9856A]/20 flex items-center justify-center text-[#D9856A]">
                               <MapPin size={20} />
                           </div>
                           <div>
                               <p className="font-bold text-[#2E3144]">Office</p>
                               <span className="text-[#2E3144]/80">Available for Virtual Sessions Worldwide</span>
                           </div>
                       </div>
                   </div>
               </div>

               {/* Form */}
               <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                   <form className="space-y-6">
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                           <div>
                               <label className="block text-sm font-bold text-[#2E3144] mb-2">First Name</label>
                               <input type="text" className="w-full bg-[#F8F6F2] border border-gray-200 rounded p-3 focus:outline-none focus:border-[#F5A623]" placeholder="Jane" />
                           </div>
                           <div>
                               <label className="block text-sm font-bold text-[#2E3144] mb-2">Last Name</label>
                               <input type="text" className="w-full bg-[#F8F6F2] border border-gray-200 rounded p-3 focus:outline-none focus:border-[#F5A623]" placeholder="Doe" />
                           </div>
                       </div>
                       <div>
                           <label className="block text-sm font-bold text-[#2E3144] mb-2">Email Address</label>
                           <input type="email" className="w-full bg-[#F8F6F2] border border-gray-200 rounded p-3 focus:outline-none focus:border-[#F5A623]" placeholder="jane@example.com" />
                       </div>
                       <div>
                           <label className="block text-sm font-bold text-[#2E3144] mb-2">Message</label>
                           <textarea rows={4} className="w-full bg-[#F8F6F2] border border-gray-200 rounded p-3 focus:outline-none focus:border-[#F5A623]" placeholder="How can we help you?"></textarea>
                       </div>
                       <Button fullWidth type="button" onClick={() => alert("Thank you! This form is a demo.")}>
                           Send Message
                       </Button>
                   </form>
               </div>
           </div>
       </section>
    </div>
  );
};

export default Contact;