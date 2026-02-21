
import React from 'react';
import { Order, User, AttendanceRecord } from '../types';
import { AreaChart, Area, ResponsiveContainer, XAxis, Tooltip, BarChart, Bar, Cell } from 'recharts';

interface FinanceProps {
  orders: Order[];
  users: User[];
  attendance: AttendanceRecord[];
}

const FinanceModule: React.FC<FinanceProps> = ({ orders, users, attendance }) => {
  const totalRevenue = orders.reduce((s, o) => s + o.amount, 0);
  const totalAllowance = attendance.reduce((s, r) => s + (r.endKm ? (r.endKm - r.startKm) * r.petrolRate : 0), 0);
  const netMargin = totalRevenue * 0.12 - totalAllowance;

  const barData = users.filter(u => u.role === 'EMPLOYEE').map(e => ({
    name: e.name.split(' ')[0],
    payout: attendance.filter(r => r.userId === e.id).reduce((s, r) => s + (r.endKm ? (r.endKm-r.startKm)*r.petrolRate : 0), 0)
  }));

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-black text-black tracking-tighter uppercase">Enterprise P&L</h2>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.2em] mt-1">Real-time Financial Core Performance</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Gross GTV', val: `₹${(totalRevenue / 100000).toFixed(2)}L`, color: 'bg-emerald-500' },
          { label: 'Workforce Payouts', val: `₹${(totalAllowance / 1000).toFixed(1)}k`, color: 'bg-[#ed1c24]' },
          { label: 'Net Operating Margin', val: `₹${(netMargin / 100000).toFixed(2)}L`, color: 'bg-[#ffcb05]' },
          { label: 'Liquidity Index', val: '0.84', color: 'bg-black' }
        ].map((s, i) => (
          <div key={i} className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm hover:shadow-xl transition-all group">
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">{s.label}</p>
            <h3 className="text-3xl font-black text-black tracking-tighter">{s.val}</h3>
            <div className={`w-8 h-1 ${s.color} rounded-full mt-4`}></div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-[56px] border border-slate-200 shadow-sm p-10">
           <h3 className="text-[10px] font-black text-black uppercase tracking-[0.3em] mb-10">Cash Flow Analytics</h3>
           <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                 <AreaChart data={[{n:'W1',v:20},{n:'W2',v:45},{n:'W3',v:35},{n:'W4',v:65}]}>
                    <defs>
                      <linearGradient id="colorPnL" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ed1c24" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#ed1c24" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="n" hide />
                    <Tooltip contentStyle={{borderRadius:'24px', border:'none', fontWeight:900}} />
                    <Area type="monotone" dataKey="v" stroke="#ed1c24" strokeWidth={5} fill="url(#colorPnL)" />
                 </AreaChart>
              </ResponsiveContainer>
           </div>
        </div>
        
        <div className="bg-black rounded-[56px] p-10 text-white shadow-2xl flex flex-col">
           <h3 className="text-[10px] font-black text-[#ffcb05] uppercase tracking-[0.3em] mb-10">Payroll Petrol Matrix</h3>
           <div className="flex-1">
              <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={barData}>
                    <Bar dataKey="payout" radius={[12, 12, 12, 12]}>
                       {barData.map((_, i) => <Cell key={i} fill={i % 2 === 0 ? '#ffcb05' : '#ed1c24'} />)}
                    </Bar>
                    <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{backgroundColor: '#000', border:'none', color:'#fff', fontWeight:900}} />
                 </BarChart>
              </ResponsiveContainer>
           </div>
           <p className="text-[9px] font-black text-white/30 uppercase tracking-widest mt-8 text-center">Audit Status: Cleared for Payout</p>
        </div>
      </div>
    </div>
  );
};

export default FinanceModule;
