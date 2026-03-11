import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, User } from 'lucide-react';

export default function Contact() {
  return (
    <div className="w-full bg-slate-50 min-h-screen pb-20">
      {/* Header */}
      <div className="bg-slate-900 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] opacity-10 bg-cover bg-center mix-blend-overlay"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">सम्पर्क गर्नुहोस् (Contact Us)</h1>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              हामीलाई सम्पर्क गर्न तल दिइएका माध्यमहरू प्रयोग गर्नुहोस्। (Reach out to us through any of the channels below.)
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-start gap-4"
            >
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center shrink-0">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 mb-1">मुख्य कार्यालय (Head Office)</h3>
                <p className="text-slate-600 text-sm">Putalibazar Municipality, Ward No. 1, Syangja, Gandaki Province, Nepal</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-start gap-4"
            >
              <div className="w-12 h-12 bg-teal-100 text-teal-600 rounded-xl flex items-center justify-center shrink-0">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 mb-1">फोन नम्बर (Phone Numbers)</h3>
                <p className="text-slate-600 text-sm">+977-63-420444</p>
                <p className="text-slate-600 text-sm">+977-63-420555</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-start gap-4"
            >
              <div className="w-12 h-12 bg-cyan-100 text-cyan-600 rounded-xl flex items-center justify-center shrink-0">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 mb-1">ईमेल (Email Address)</h3>
                <p className="text-slate-600 text-sm">info@swmfi.com.np</p>
                <p className="text-slate-600 text-sm">support@swmfi.com.np</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-start gap-4"
            >
              <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center shrink-0">
                <Clock size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 mb-1">कार्यालय समय (Office Hours)</h3>
                <p className="text-slate-600 text-sm">आइतबार - शुक्रबार: १०:०० बिहान - ५:०० बेलुका</p>
                <p className="text-slate-600 text-sm">शनिबार: बिदा</p>
              </div>
            </motion.div>

            {/* Developer Info */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-emerald-50 p-6 rounded-2xl shadow-sm border border-emerald-200 flex items-start gap-4"
            >
              <div className="w-12 h-12 bg-emerald-200 text-emerald-700 rounded-xl flex items-center justify-center shrink-0">
                <User size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 mb-3">विकासकर्ता जानकारी (Developer Info)</h3>
                <div className="space-y-2">
                  <p className="text-slate-700 text-sm"><span className="font-semibold text-slate-900">निर्माता (Created by):</span><br/> RAKESH KURMI</p>
                  <p className="text-slate-700 text-sm"><span className="font-semibold text-slate-900">ठेगाना (Address):</span><br/> Suddhodhan-3, Kapilvastu, Nepal</p>
                  <p className="text-slate-700 text-sm"><span className="font-semibold text-slate-900">ईमेल (Email):</span><br/> <a href="mailto:rakeshkurmi479@gmail.com" className="text-emerald-600 hover:underline">rakeshkurmi479@gmail.com</a></p>
                  <p className="text-slate-700 text-sm"><span className="font-semibold text-slate-900">वेबसाइट (Website):</span><br/> <a href="https://kurmirk.carrd.co" target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:underline">kurmirk.carrd.co</a></p>
                  <p className="text-slate-700 text-sm"><span className="font-semibold text-slate-900">शाखा (Branch):</span><br/> Maharajgunj, Kapilvastu</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Contact Form & Map */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8"
            >
              <h3 className="text-2xl font-bold text-slate-900 mb-6">हामीलाई सन्देश पठाउनुहोस् (Send us a Message)</h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">तपाईंको नाम (Your Name)</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">फोन नम्बर (Phone Number)</label>
                    <input type="tel" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all" placeholder="98XXXXXXXX" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">ईमेल (Email Address)</label>
                  <input type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">सन्देश (Message)</label>
                  <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all resize-none" placeholder="How can we help you?"></textarea>
                </div>
                <button type="submit" className="px-8 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-medium transition-colors flex items-center gap-2">
                  सन्देश पठाउनुहोस् (Send Message) <Send size={18} />
                </button>
              </form>
            </motion.div>

            {/* Map Placeholder */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-slate-200 rounded-3xl h-80 w-full overflow-hidden relative"
            >
              <div className="absolute inset-0 flex items-center justify-center bg-slate-800/5 backdrop-blur-sm">
                <div className="text-center">
                  <MapPin size={48} className="text-emerald-600 mx-auto mb-2" />
                  <p className="text-slate-700 font-medium">Google Maps Integration</p>
                  <p className="text-slate-500 text-sm">Putalibazar, Syangja</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
