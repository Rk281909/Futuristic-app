import React from 'react';
import { motion } from 'framer-motion';
import { PiggyBank, Shield, Users, Clock, ArrowRight, Star, Heart, Baby, Link as LinkIcon, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';

const savingsProducts = [
  {
    title: '१. समूह कोष बचत (Group Fund Saving)',
    icon: <Users className="text-emerald-500" size={32} />,
    features: [
      'खोल्न आवश्यक न्यूनतम रकम: रु. १००',
      'झिक्न मिल्ने व्यवस्था: कर्जाको २०% रकम खातामा राखी बाँकी रकम झिक्न मिल्ने। समूह छोड्दा पूरै रकम फिर्ता पाइने।',
      'ब्याजदर: ७.५% (त्रैमासिक पुँजीकरण)'
    ]
  },
  {
    title: '२. व्यक्तिगत / ऐच्छिक बचत (Personal Saving)',
    icon: <PiggyBank className="text-teal-500" size={32} />,
    features: [
      'खोल्न आवश्यक न्यूनतम रकम: रु. १००',
      'झिक्न मिल्ने व्यवस्था: ग्राहकले जतिबेला पनि झिक्न सक्ने (रु. १०,००० भन्दा बढी झिक्नु परेमा पूर्व जानकारी गराउनुपर्ने)।',
      'ब्याजदर: ७.५% (त्रैमासिक पुँजीकरण)'
    ]
  },
  {
    title: '३. केन्द्रकोष बचत (Center Fund Saving)',
    icon: <Star className="text-blue-500" size={32} />,
    features: [
      'खोल्न आवश्यक न्यूनतम रकम: रु. १० (प्रति सदस्य)',
      'झिक्न मिल्ने व्यवस्था: केन्द्र/समूह विघटन भएमा वा सदस्यले छोडेमा मात्र झिक्न मिल्ने।',
      'ब्याजदर: ७.५% (त्रैमासिक पुँजीकरण)'
    ]
  },
  {
    title: '४. सुनौलो भविष्य बचत (Sunaulo Bhabisya)',
    icon: <Clock className="text-amber-500" size={32} />,
    features: [
      'खोल्न आवश्यक न्यूनतम रकम: मासिक रु. ५० देखि रु. ५,००० सम्म',
      'झिक्न मिल्ने व्यवस्था: १४ वर्ष पूरा भएपछि जम्मा भएको साँवा रकमको दोब्बर भुक्तानी गरिने।',
      'ब्याजदर: ८% - १०% (त्रैमासिक पुँजीकरण)'
    ]
  },
  {
    title: '५. उपकार कोष बचत (Upakar Fund Saving)',
    icon: <Heart className="text-rose-500" size={32} />,
    features: [
      'खोल्न आवश्यक न्यूनतम रकम: मासिक रु. १०० देखि रु. २,००० सम्म',
      'झिक्न मिल्ने व्यवस्था: ५, ९, वा १४ वर्षको अवधि पूरा भएपछि एकमुष्ट (थप प्रतिशत सहित) भुक्तानी पाइने।',
      'ब्याजदर: ७.५% (त्रैमासिक पुँजीकरण)'
    ]
  },
  {
    title: '६. नारी बचत (Nari Saving)',
    icon: <Users className="text-pink-500" size={32} />,
    features: [
      'खोल्न आवश्यक न्यूनतम रकम: रु. ५००',
      'झिक्न मिल्ने व्यवस्था: छोरी, बुहारी, आमा तथा सासुको भविष्यमा आइपर्ने आवश्यकता पुरा गर्न जतिबेला पनि झिक्न मिल्ने।',
      'ब्याजदर: ७.५% (त्रैमासिक पुँजीकरण)'
    ]
  },
  {
    title: '७. जीवन तथा आवास बचत (Life & Housing)',
    icon: <Shield className="text-indigo-500" size={32} />,
    features: [
      'खोल्न आवश्यक न्यूनतम रकम: रु. ५००',
      'झिक्न मिल्ने व्यवस्था: घर निर्माण, मर्मत वा जटिल खालको बिरामी पर्दा झिक्न पाइने।',
      'ब्याजदर: ७.५% (त्रैमासिक पुँजीकरण)'
    ]
  },
  {
    title: '८. सदस्य बाल बचत खाता (Child Saving)',
    icon: <Baby className="text-cyan-500" size={32} />,
    features: [
      'खोल्न आवश्यक न्यूनतम रकम: रु. ५००',
      'झिक्न मिल्ने व्यवस्था: बच्चाहरुको पढाई तथा स्वास्थ्य सम्बन्धी कार्यको लागि झिक्न सकिने।',
      'ब्याजदर: ७.५% (त्रैमासिक पुँजीकरण)'
    ]
  },
  {
    title: '९. समायोजन बचत (Transaction Link Saving)',
    icon: <LinkIcon className="text-violet-500" size={32} />,
    features: [
      'खोल्न आवश्यक न्यूनतम रकम: रु. १००',
      'झिक्न मिल्ने व्यवस्था: यो खाताबाट सिधै कर्जा तथा ब्याज भुक्तानी गर्न (Account Link) प्रयोग गरिने।',
      'ब्याजदर: ७.५% (त्रैमासिक पुँजीकरण)'
    ]
  },
  {
    title: '१०. सुरक्षा बचत (Surakshya Saving)',
    icon: <Lock className="text-slate-500" size={32} />,
    features: [
      'खोल्न आवश्यक न्यूनतम रकम: रु. १००',
      'झिक्न मिल्ने व्यवस्था: आपतकालीन अवस्थामा सजिलै झिक्न मिल्ने।',
      'ब्याजदर: ७.५% (त्रैमासिक पुँजीकरण)'
    ]
  }
];

export default function Savings() {
  return (
    <div className="w-full bg-slate-50 min-h-screen pb-20">
      {/* Header */}
      <div className="bg-emerald-600 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] opacity-10 bg-cover bg-center mix-blend-overlay"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">बचत सेवाहरू (Savings Products)</h1>
            <p className="text-lg text-emerald-100 max-w-2xl">
              हाम्रा ग्राहकहरुको आवश्यकतालाई ध्यानमा राख्दै विभिन्न १० प्रकारका बचत सेवाहरु उपलब्ध छन्।
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savingsProducts.map((product, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow flex flex-col h-full"
            >
              <div className="mb-4 bg-slate-50 w-16 h-16 rounded-2xl flex items-center justify-center">
                {product.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{product.title}</h3>
              <ul className="space-y-3 flex-grow">
                {product.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-2 text-sm text-slate-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0"></div>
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
