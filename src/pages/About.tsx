import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Compass, Users, HeartHandshake, Sprout } from 'lucide-react';

export default function About() {
  return (
    <div className="w-full">
      {/* Header */}
      <div className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">हाम्रो बारेमा (About Us)</h1>
            <p className="text-lg text-slate-300 max-w-2xl">
              दिगो लघुवित्त समाधानहरू मार्फत ग्रामीण महिला, साना व्यवसाय र न्यून आय भएका समुदायहरूलाई सशक्त बनाउँदै।
            </p>
          </motion.div>
        </div>
      </div>

      {/* Mission, Vision, Objectives */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100"
            >
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
                <Target size={28} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">लक्ष्य (Mission)</h3>
              <p className="text-slate-600 leading-relaxed">
                बैंकिङ पहुँच नपुगेका र विपन्न समुदायहरूलाई सुलभ, भरपर्दो र दिगो वित्तीय सेवाहरू प्रदान गरी उनीहरूको जीवनस्तर सुधार गर्ने र उद्यमशीलताको विकास गर्ने।
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100"
            >
              <div className="w-14 h-14 bg-teal-100 text-teal-600 rounded-xl flex items-center justify-center mb-6">
                <Eye size={28} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">दृष्टिकोण (Vision)</h3>
              <p className="text-slate-600 leading-relaxed">
                गरिबी निवारण, वित्तीय समावेशीकरण र सामाजिक-आर्थिक सशक्तिकरणप्रतिको हाम्रो प्रतिबद्धताका लागि परिचित नेपालको अग्रणी लघुवित्त संस्था बन्ने।
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100"
            >
              <div className="w-14 h-14 bg-cyan-100 text-cyan-600 rounded-xl flex items-center justify-center mb-6">
                <Compass size={28} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">उद्देश्य (Objectives)</h3>
              <ul className="space-y-3 text-slate-600">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 mt-2 shrink-0"></div>
                  <span>ग्रामीण समुदायहरूमा बचत गर्ने बानीको विकास गर्ने।</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 mt-2 shrink-0"></div>
                  <span>आयमूलक गतिविधिहरूको लागि लघु-कर्जा प्रदान गर्ने।</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 mt-2 shrink-0"></div>
                  <span>महिला सशक्तिकरण र नेतृत्व विकासमा सहयोग गर्ने।</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">हामी कसलाई सेवा दिन्छौं? (Who We Serve)</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">हाम्रो संस्था समाजका सीमान्तकृत वर्गहरूलाई उनीहरूलाई सफल हुन आवश्यक वित्तीय उपकरणहरू प्रदान गरेर उनीहरूको जीवनस्तर उकास्न समर्पित छ।</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto bg-pink-50 text-pink-500 rounded-full flex items-center justify-center mb-6">
                <Users size={36} />
              </div>
              <h4 className="text-xl font-semibold text-slate-900 mb-2">ग्रामीण महिला (Rural Women)</h4>
              <p className="text-slate-600">समूहमा आधारित कर्जा र वित्तीय साक्षरता कार्यक्रमहरू मार्फत महिलाहरूलाई सशक्त बनाउने।</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 mx-auto bg-amber-50 text-amber-500 rounded-full flex items-center justify-center mb-6">
                <Sprout size={36} />
              </div>
              <h4 className="text-xl font-semibold text-slate-900 mb-2">साना व्यवसाय (Small Businesses)</h4>
              <p className="text-slate-600">लघु-उद्यम, कृषि र स्थानीय व्यापारको लागि पुँजी प्रदान गर्ने।</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 mx-auto bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mb-6">
                <HeartHandshake size={36} />
              </div>
              <h4 className="text-xl font-semibold text-slate-900 mb-2">न्यून आय भएका समुदाय (Low Income Communities)</h4>
              <p className="text-slate-600">परम्परागत धितोको आवश्यकता बिना नै सुलभ वित्तीय सेवाहरू प्रदान गर्ने।</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
