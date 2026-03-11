import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, PiggyBank, Landmark, Calculator, TrendingUp, Users, ShieldCheck } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { year: '2019', members: 4000, savings: 2400 },
  { year: '2020', members: 5000, savings: 3600 },
  { year: '2021', members: 6500, savings: 4800 },
  { year: '2022', members: 8000, savings: 6000 },
  { year: '2023', members: 11000, savings: 8500 },
  { year: '2024', members: 15000, savings: 12000 },
];

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute top-40 -left-40 w-96 h-96 bg-teal-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-40 left-20 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556761175-5973dc0f32d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] opacity-10 bg-cover bg-center mix-blend-overlay"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-5xl lg:text-7xl font-black tracking-tighter mb-4 text-white leading-tight">
                Suryodaya Womi<br/>Microfinance
              </h1>
              <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-6 leading-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
                साना बचत, ठूलो भविष्य
              </h2>
              <p className="text-lg text-slate-300 mb-10 max-w-2xl leading-relaxed">
                Empowering communities through accessible financial services. Join us in building a secure and prosperous future for you and your family.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link to="/savings" className="px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-medium transition-all shadow-lg shadow-emerald-500/30 flex items-center gap-2">
                  View Savings Products <ArrowRight size={18} />
                </Link>
                <Link to="/loans" className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white rounded-xl font-medium backdrop-blur-sm border border-white/10 transition-all flex items-center gap-2">
                  View Loan Products
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick Services */}
      <section className="py-16 bg-slate-50 relative -mt-10 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                <PiggyBank size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Savings Products</h3>
              <p className="text-slate-600 mb-6">Secure your future with our high-yield savings accounts starting from just Rs. 100.</p>
              <Link to="/savings" className="mt-auto text-emerald-600 font-medium hover:text-emerald-700 flex items-center gap-1">
                Explore Savings <ArrowRight size={16} />
              </Link>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 bg-teal-100 text-teal-600 rounded-2xl flex items-center justify-center mb-6">
                <Landmark size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Loan Products</h3>
              <p className="text-slate-600 mb-6">Grow your business or build your dream home with our affordable loan schemes.</p>
              <Link to="/loans" className="mt-auto text-teal-600 font-medium hover:text-teal-700 flex items-center gap-1">
                Explore Loans <ArrowRight size={16} />
              </Link>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 bg-cyan-100 text-cyan-600 rounded-2xl flex items-center justify-center mb-6">
                <Calculator size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Financial Tools</h3>
              <p className="text-slate-600 mb-6">Plan your finances better with our easy-to-use EMI and Savings calculators.</p>
              <Link to="/tools" className="mt-auto text-cyan-600 font-medium hover:text-cyan-700 flex items-center gap-1">
                Use Calculators <ArrowRight size={16} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats & Chart Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Growth Journey</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">We are constantly growing to serve more communities and empower more lives across the nation.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                <Users className="text-emerald-500 mb-4" size={28} />
                <div className="text-3xl font-bold text-slate-900 mb-1">150K+</div>
                <div className="text-sm text-slate-500 font-medium">Active Members</div>
              </div>
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                <Landmark className="text-teal-500 mb-4" size={28} />
                <div className="text-3xl font-bold text-slate-900 mb-1">85+</div>
                <div className="text-sm text-slate-500 font-medium">Branches</div>
              </div>
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                <PiggyBank className="text-cyan-500 mb-4" size={28} />
                <div className="text-3xl font-bold text-slate-900 mb-1">Rs. 12B+</div>
                <div className="text-sm text-slate-500 font-medium">Total Savings</div>
              </div>
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                <TrendingUp className="text-indigo-500 mb-4" size={28} />
                <div className="text-3xl font-bold text-slate-900 mb-1">Rs. 15B+</div>
                <div className="text-sm text-slate-500 font-medium">Loans Disbursed</div>
              </div>
            </div>

            <div className="bg-slate-900 p-6 rounded-3xl shadow-xl">
              <h3 className="text-white font-medium mb-6 flex items-center gap-2">
                <ShieldCheck size={20} className="text-emerald-400" />
                Financial Growth (in Millions)
              </h3>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorSavings" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                    <XAxis dataKey="year" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#f8fafc' }}
                      itemStyle={{ color: '#10b981' }}
                    />
                    <Area type="monotone" dataKey="savings" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorSavings)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
