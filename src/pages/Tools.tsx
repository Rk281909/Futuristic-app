import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, PiggyBank, Calendar, Download, Table } from 'lucide-react';

export default function Tools() {
  const [activeTab, setActiveTab] = useState<'loan' | 'savings'>('loan');

  // Loan Calculator State
  const [loanAmount, setLoanAmount] = useState(100000);
  const [loanRate, setLoanRate] = useState(15);
  const [loanMonths, setLoanMonths] = useState(12);

  // Savings Calculator State
  const [saveAmount, setSaveAmount] = useState(1000);
  const [saveRate, setSaveRate] = useState(7.5);
  const [saveYears, setSaveYears] = useState(5);

  const [showSchedule, setShowSchedule] = useState(false);

  // Calculations
  const generateSchedule = () => {
    const schedule = [];
    let balance = loanAmount;
    const r = loanRate / 12 / 100;
    const principalPayment = loanAmount / loanMonths;
    let currentDate = new Date();

    for (let i = 1; i <= loanMonths; i++) {
      currentDate.setMonth(currentDate.getMonth() + 1);
      const interest = balance * r;
      let principal = principalPayment;
      
      if (i === loanMonths) {
        principal = balance;
      }
      
      const emiAmount = principal + interest;
      balance -= principal;
      if (balance < 0.01) balance = 0;

      schedule.push({
        sn: i,
        date: currentDate.toLocaleDateString(),
        emi: emiAmount,
        principal: principal,
        interest: interest,
        balance: balance
      });
    }
    return schedule;
  };

  const scheduleData = generateSchedule();
  const totalInterest = scheduleData.reduce((sum, row) => sum + row.interest, 0);
  const totalPayment = loanAmount + totalInterest;
  const firstEmi = scheduleData.length > 0 ? scheduleData[0].emi : 0;

  const downloadCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "S.N.,Date,Installment (Rs),Principal (Rs),Interest (Rs),Balance (Rs)\n";
    
    scheduleData.forEach(row => {
      csvContent += `${row.sn},${row.date},${Math.round(row.emi)},${Math.round(row.principal)},${Math.round(row.interest)},${Math.round(row.balance)}\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "repayment_schedule.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const calculateMaturity = () => {
    const p = saveAmount;
    const r = saveRate / 100;
    const n = saveYears * 12;
    // Future value of a series
    const maturity = p * ((Math.pow(1 + r/12, n) - 1) / (r/12)) * (1 + r/12);
    return maturity || 0;
  };

  const maturity = calculateMaturity();
  const totalInvested = saveAmount * saveYears * 12;
  const interestEarned = maturity - totalInvested;

  return (
    <div className="w-full bg-slate-50 min-h-screen pb-20">
      {/* Header */}
      <div className="bg-cyan-700 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1554224154-26032ffc0d04?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] opacity-10 bg-cover bg-center mix-blend-overlay"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">वित्तीय उपकरणहरू (Financial Tools)</h1>
            <p className="text-lg text-cyan-100 max-w-2xl">
              Plan your finances effectively with our easy-to-use calculators.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {/* Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-white p-1 rounded-xl shadow-sm border border-slate-200 inline-flex">
            <button
              onClick={() => setActiveTab('loan')}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
                activeTab === 'loan' ? 'bg-cyan-50 text-cyan-700' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Calculator size={18} /> Loan Calculator
            </button>
            <button
              onClick={() => setActiveTab('savings')}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
                activeTab === 'savings' ? 'bg-emerald-50 text-emerald-700' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <PiggyBank size={18} /> Savings Calculator
            </button>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
          {activeTab === 'loan' ? (
            <div className="flex flex-col">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-slate-100">
                  <h3 className="text-2xl font-bold text-slate-900 mb-8">Calculate EMI</h3>
                  
                  <div className="space-y-8">
                    <div>
                      <div className="flex justify-between mb-2">
                        <label className="font-medium text-slate-700">Loan Amount (Rs)</label>
                        <div className="flex items-center gap-1">
                          <span className="text-slate-500 font-medium">Rs.</span>
                          <input 
                            type="number" 
                            value={loanAmount}
                            onChange={(e) => setLoanAmount(Number(e.target.value))}
                            className="w-28 text-right font-bold text-cyan-600 border-b-2 border-cyan-100 focus:border-cyan-500 focus:outline-none bg-transparent"
                          />
                        </div>
                      </div>
                      <input 
                        type="range" 
                        min="10000" 
                        max="1500000" 
                        step="10000"
                        value={loanAmount} 
                        onChange={(e) => setLoanAmount(Number(e.target.value))}
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-cyan-600"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between mb-2">
                        <label className="font-medium text-slate-700">Interest Rate (% p.a.)</label>
                        <div className="flex items-center gap-1">
                          <input 
                            type="number" 
                            value={loanRate}
                            onChange={(e) => setLoanRate(Number(e.target.value))}
                            className="w-16 text-right font-bold text-cyan-600 border-b-2 border-cyan-100 focus:border-cyan-500 focus:outline-none bg-transparent"
                          />
                          <span className="text-slate-500 font-medium">%</span>
                        </div>
                      </div>
                      <input 
                        type="range" 
                        min="5" 
                        max="25" 
                        step="0.5"
                        value={loanRate} 
                        onChange={(e) => setLoanRate(Number(e.target.value))}
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-cyan-600"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between mb-2">
                        <label className="font-medium text-slate-700">Loan Duration (Months)</label>
                        <div className="flex items-center gap-1">
                          <input 
                            type="number" 
                            value={loanMonths}
                            onChange={(e) => setLoanMonths(Number(e.target.value))}
                            className="w-16 text-right font-bold text-cyan-600 border-b-2 border-cyan-100 focus:border-cyan-500 focus:outline-none bg-transparent"
                          />
                          <span className="text-slate-500 font-medium">Months</span>
                        </div>
                      </div>
                      <input 
                        type="range" 
                        min="6" 
                        max="60" 
                        step="1"
                        value={loanMonths} 
                        onChange={(e) => setLoanMonths(Number(e.target.value))}
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-cyan-600"
                      />
                    </div>
                  </div>
                </div>

              <div className="p-8 md:p-12 bg-slate-50 flex flex-col justify-center">
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-center mb-8">
                  <h4 className="text-slate-500 font-medium mb-2 uppercase tracking-wider text-sm">First Installment</h4>
                  <div className="text-4xl md:text-5xl font-bold text-slate-900">
                    Rs. {Math.round(firstEmi).toLocaleString()}
                  </div>
                  <p className="text-sm text-slate-500 mt-2">Decreases monthly (Equal Principal)</p>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-white rounded-xl border border-slate-100">
                    <span className="text-slate-600">Principal Amount</span>
                    <span className="font-semibold text-slate-900">Rs. {loanAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-white rounded-xl border border-slate-100">
                    <span className="text-slate-600">Total Interest</span>
                    <span className="font-semibold text-slate-900">Rs. {Math.round(totalInterest).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-cyan-50 rounded-xl border border-cyan-100">
                    <span className="text-cyan-800 font-medium">Total Payment</span>
                    <span className="font-bold text-cyan-900">Rs. {Math.round(totalPayment).toLocaleString()}</span>
                  </div>
                  
                  <button 
                    onClick={() => setShowSchedule(!showSchedule)}
                    className="w-full py-4 mt-4 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-medium transition-all flex items-center justify-center gap-2"
                  >
                    <Table size={18} /> {showSchedule ? 'Hide Repayment Schedule' : 'View Repayment Schedule'}
                  </button>
                </div>
              </div>
            </div>

            {/* Schedule Table */}
            {showSchedule && (
              <div className="border-t border-slate-100 p-8 md:p-12 bg-white">
                <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
                  <h3 className="text-2xl font-bold text-slate-900">Repayment Schedule</h3>
                  <button 
                    onClick={downloadCSV}
                    className="flex items-center gap-2 px-4 py-2 bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg font-medium transition-colors"
                  >
                    <Download size={18} /> Download CSV
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[600px]">
                    <thead>
                      <tr className="bg-slate-50 text-slate-600 border-b border-slate-200">
                        <th className="p-4 font-medium">S.N.</th>
                        <th className="p-4 font-medium">Date</th>
                        <th className="p-4 font-medium">Installment (Rs)</th>
                        <th className="p-4 font-medium">Principal (Rs)</th>
                        <th className="p-4 font-medium">Interest (Rs)</th>
                        <th className="p-4 font-medium">Balance (Rs)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {scheduleData.map((row) => (
                        <tr key={row.sn} className="border-b border-slate-100 hover:bg-slate-50">
                          <td className="p-4 text-slate-600">{row.sn}</td>
                          <td className="p-4 text-slate-900 font-medium">{row.date}</td>
                          <td className="p-4 text-cyan-700 font-semibold">{Math.round(row.emi).toLocaleString()}</td>
                          <td className="p-4 text-slate-600">{Math.round(row.principal).toLocaleString()}</td>
                          <td className="p-4 text-slate-600">{Math.round(row.interest).toLocaleString()}</td>
                          <td className="p-4 text-slate-900 font-medium">{Math.round(row.balance).toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-slate-100">
                <h3 className="text-2xl font-bold text-slate-900 mb-8">Calculate Savings</h3>
                
                <div className="space-y-8">
                  <div>
                    <div className="flex justify-between mb-2">
                      <label className="font-medium text-slate-700">Monthly Deposit (Rs)</label>
                      <div className="flex items-center gap-1">
                        <span className="text-slate-500 font-medium">Rs.</span>
                        <input 
                          type="number" 
                          value={saveAmount}
                          onChange={(e) => setSaveAmount(Number(e.target.value))}
                          className="w-24 text-right font-bold text-emerald-600 border-b-2 border-emerald-100 focus:border-emerald-500 focus:outline-none bg-transparent"
                        />
                      </div>
                    </div>
                    <input 
                      type="range" 
                      min="100" 
                      max="20000" 
                      step="100"
                      value={saveAmount} 
                      onChange={(e) => setSaveAmount(Number(e.target.value))}
                      className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <label className="font-medium text-slate-700">Interest Rate (% p.a.)</label>
                      <div className="flex items-center gap-1">
                        <input 
                          type="number" 
                          value={saveRate}
                          onChange={(e) => setSaveRate(Number(e.target.value))}
                          className="w-16 text-right font-bold text-emerald-600 border-b-2 border-emerald-100 focus:border-emerald-500 focus:outline-none bg-transparent"
                        />
                        <span className="text-slate-500 font-medium">%</span>
                      </div>
                    </div>
                    <input 
                      type="range" 
                      min="5" 
                      max="15" 
                      step="0.5"
                      value={saveRate} 
                      onChange={(e) => setSaveRate(Number(e.target.value))}
                      className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <label className="font-medium text-slate-700">Time Period (Years)</label>
                      <div className="flex items-center gap-1">
                        <input 
                          type="number" 
                          value={saveYears}
                          onChange={(e) => setSaveYears(Number(e.target.value))}
                          className="w-16 text-right font-bold text-emerald-600 border-b-2 border-emerald-100 focus:border-emerald-500 focus:outline-none bg-transparent"
                        />
                        <span className="text-slate-500 font-medium">Years</span>
                      </div>
                    </div>
                    <input 
                      type="range" 
                      min="1" 
                      max="20" 
                      step="1"
                      value={saveYears} 
                      onChange={(e) => setSaveYears(Number(e.target.value))}
                      className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                    />
                  </div>
                </div>
              </div>

              <div className="p-8 md:p-12 bg-slate-50 flex flex-col justify-center">
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-center mb-8">
                  <h4 className="text-slate-500 font-medium mb-2 uppercase tracking-wider text-sm">Total Maturity Amount</h4>
                  <div className="text-4xl md:text-5xl font-bold text-slate-900">
                    Rs. {Math.round(maturity).toLocaleString()}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-white rounded-xl border border-slate-100">
                    <span className="text-slate-600">Total Invested</span>
                    <span className="font-semibold text-slate-900">Rs. {totalInvested.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                    <span className="text-emerald-800 font-medium">Total Interest Earned</span>
                    <span className="font-bold text-emerald-900">Rs. {Math.round(interestEarned).toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
