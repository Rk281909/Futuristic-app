import React from 'react';
import { motion } from 'framer-motion';
import { Sprout, GraduationCap, Home, Briefcase, Plane, Award, Percent, Zap, Wrench, AlertCircle } from 'lucide-react';

const loanTypes = [
  {
    title: '१. साधारण कर्जा (Normal Loan)',
    icon: <Sprout className="text-emerald-500" size={28} />,
    features: [
      'अधिकतम सीमा: रु. ५,००,००० सम्म',
      'भाखा (अवधि): १ देखि ३ वर्ष सम्म',
      'ब्याजदर: १५% (स्थिर वा परिवर्तनीय ब्याजदर छनोट गर्न मिल्ने)',
      'उद्देश्य (लक्ष्य): व्यापार, व्यवसायिक खेती, तथा आयमूलक परियोजनाको लागि।'
    ]
  },
  {
    title: '२. अनुशासन कर्जा (Discipline Loan)',
    icon: <Award className="text-amber-500" size={28} />,
    features: [
      'अधिकतम सीमा: रु. ५,००,००० सम्म',
      'भाखा (अवधि): ३ वर्ष सम्म',
      'ब्याजदर: १५% (स्थिर वा परिवर्तनीय ब्याजदर छनोट गर्न मिल्ने)',
      'उद्देश्य (लक्ष्य): असल कर्जा अनुशासन भएका सदस्यहरुलाई थप व्यवसाय विस्तार गर्न।'
    ]
  },
  {
    title: '३. मौसमी कर्जा (Seasonal Loan)',
    icon: <Sprout className="text-green-500" size={28} />,
    features: [
      'अधिकतम सीमा: रु. ४०,००० सम्म',
      'भाखा (अवधि): १ वर्ष सम्म',
      'ब्याजदर: १५% (स्थिर वा परिवर्तनीय ब्याजदर छनोट गर्न मिल्ने)',
      'उद्देश्य (लक्ष्य): खेतीपातीको मौसम अनुसार बीउ, मल, किटनाशक औषधी खरिद गर्न।'
    ]
  },
  {
    title: '४. घर निर्माण कर्जा (House Construction)',
    icon: <Home className="text-rose-500" size={28} />,
    features: [
      'अधिकतम सीमा: रु. ७,००,००० सम्म',
      'भाखा (अवधि): १ देखि ८ वर्ष सम्म',
      'ब्याजदर: १५% (स्थिर वा परिवर्तनीय ब्याजदर छनोट गर्न मिल्ने)',
      'उद्देश्य (लक्ष्य): नयाँ घर निर्माण गर्न (धितो आवश्यक)।'
    ]
  },
  {
    title: '५. घडेरी खरिद कर्जा (Land Purchase)',
    icon: <Home className="text-orange-500" size={28} />,
    features: [
      'अधिकतम सीमा: रु. ७,००,००० सम्म',
      'भाखा (अवधि): १ देखि ८ वर्ष सम्म',
      'ब्याजदर: १५% (स्थिर वा परिवर्तनीय ब्याजदर छनोट गर्न मिल्ने)',
      'उद्देश्य (लक्ष्य): घडेरी खरिद गर्नको लागि (धितो आवश्यक)।'
    ]
  },
  {
    title: '६. घर मर्मत कर्जा (House Repair)',
    icon: <Wrench className="text-slate-500" size={28} />,
    features: [
      'अधिकतम सीमा: रु. ५०,००० सम्म',
      'भाखा (अवधि): २ वर्ष सम्म',
      'ब्याजदर: १५% (स्थिर वा परिवर्तनीय ब्याजदर छनोट गर्न मिल्ने)',
      'उद्देश्य (लक्ष्य): बाढी पहिरो, भूकम्प वा अन्य कारणले घर मर्मत गर्नुपरेमा।'
    ]
  },
  {
    title: '७. लघुउद्यम कर्जा (Micro Enterprise)',
    icon: <Briefcase className="text-indigo-500" size={28} />,
    features: [
      'अधिकतम सीमा: रु. ३,००,००० (विना धितो) / रु. ७,००,००० (धितोमा)',
      'भाखा (अवधि): १ देखि ८ वर्ष सम्म',
      'ब्याजदर: १५% (स्थिर वा परिवर्तनीय ब्याजदर छनोट गर्न मिल्ने)',
      'उद्देश्य (लक्ष्य): लघुउद्यम संचालन तथा व्यवसाय विस्तार गर्न।'
    ]
  },
  {
    title: '८. उर्जा कर्जा (Energy Loan)',
    icon: <Zap className="text-yellow-500" size={28} />,
    features: [
      'अधिकतम सीमा: रु. १,००,००० (विना धितो) / रु. २,००,००० (धितोमा)',
      'भाखा (अवधि): ३ वर्ष सम्म',
      'ब्याजदर: १५% (स्थिर वा परिवर्तनीय ब्याजदर छनोट गर्न मिल्ने)',
      'उद्देश्य (लक्ष्य): वायो ग्यास, सोलार, सुधारिएको चुल्हो आदि जडान गर्न।'
    ]
  },
  {
    title: '९. वैदेशिक रोजगार कर्जा (Foreign Employment)',
    icon: <Plane className="text-teal-500" size={28} />,
    features: [
      'अधिकतम सीमा: रु. २,००,००० सम्म',
      'भाखा (अवधि): २ वर्ष सम्म',
      'ब्याजदर: १५% (स्थिर वा परिवर्तनीय ब्याजदर छनोट गर्न मिल्ने)',
      'उद्देश्य (लक्ष्य): वैदेशिक रोजगारमा जान आवश्यक खर्चको लागि।'
    ]
  },
  {
    title: '१०. आकस्मिक कर्जा (Emergency Loan)',
    icon: <AlertCircle className="text-red-500" size={28} />,
    features: [
      'अधिकतम सीमा: रु. ३०,००० सम्म',
      'भाखा (अवधि): २ वर्ष सम्म',
      'ब्याजदर: १५% (स्थिर वा परिवर्तनीय ब्याजदर छनोट गर्न मिल्ने)',
      'उद्देश्य (लक्ष्य): प्राकृतिक प्रकोप, दुर्घटना, बिरामी वा अन्य आपतकालीन अवस्थामा।'
    ]
  }
];

export default function Loans() {
  return (
    <div className="w-full bg-slate-50 min-h-screen pb-20">
      {/* Header */}
      <div className="bg-teal-700 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] opacity-10 bg-cover bg-center mix-blend-overlay"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">कर्जा सेवाहरू (Loan Products)</h1>
            <p className="text-lg text-teal-100 max-w-2xl">
              तपाईंको आवश्यकता अनुसार विभिन्न १० प्रकारका कर्जा सुविधाहरू उपलब्ध छन्।
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {/* Rates Highlight */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex items-center gap-6"
          >
            <div className="w-16 h-16 bg-teal-50 text-teal-600 rounded-full flex items-center justify-center shrink-0">
              <Percent size={32} />
            </div>
            <div>
              <h3 className="text-sm text-slate-500 font-medium uppercase tracking-wider mb-1">Standard Interest Rate</h3>
              <div className="text-3xl font-bold text-slate-900">15.0% <span className="text-lg text-slate-500 font-normal">p.a.</span></div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex items-center gap-6"
          >
            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center shrink-0">
              <Percent size={32} />
            </div>
            <div>
              <h3 className="text-sm text-slate-500 font-medium uppercase tracking-wider mb-1">Service Charge</h3>
              <div className="text-3xl font-bold text-slate-900">1.3% <span className="text-lg text-slate-500 font-normal">flat</span></div>
            </div>
          </motion.div>
        </div>

        {/* Loan Types Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loanTypes.map((loan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col h-full hover:shadow-md transition-shadow"
            >
              <div className="mb-4 bg-slate-50 w-14 h-14 rounded-xl flex items-center justify-center">
                {loan.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{loan.title}</h3>
              <ul className="space-y-3 flex-grow">
                {loan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-2 text-sm text-slate-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-1.5 shrink-0"></div>
                    <span className="leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
