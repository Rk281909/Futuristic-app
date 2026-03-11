import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram, Landmark } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-emerald-500/30">
                <Landmark size={28} />
              </div>
              <div>
                <span className="font-black text-2xl text-white block leading-tight">Suryodaya Womi</span>
                <span className="text-xs text-emerald-500 font-bold tracking-wider uppercase">साना बचत, ठूलो भविष्य</span>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Empowering rural women, small businesses, and low-income communities through accessible financial services.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors"><Instagram size={20} /></a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/about" className="hover:text-emerald-400 transition-colors">About Us</Link></li>
              <li><Link to="/savings" className="hover:text-emerald-400 transition-colors">Savings Products</Link></li>
              <li><Link to="/loans" className="hover:text-emerald-400 transition-colors">Loan Products</Link></li>
              <li><Link to="/tools" className="hover:text-emerald-400 transition-colors">Financial Tools</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Legal</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Interest Rates</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Service Charges</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Careers</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                <span>Head Office, Putalibazar, Syangja, Nepal</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-emerald-500 shrink-0" />
                <span>+977-1-4444444</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-emerald-500 shrink-0" />
                <span>info@swmfi.com.np</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-center text-sm text-slate-500 flex flex-col md:flex-row justify-between items-center">
          <p>© {new Date().getFullYear()} Suryodaya Womi Microfinance. All rights reserved.</p>
          <p className="mt-2 md:mt-0">साना बचत, ठूलो भविष्य (Small Savings, Big Future)</p>
        </div>
      </div>
    </footer>
  );
}
