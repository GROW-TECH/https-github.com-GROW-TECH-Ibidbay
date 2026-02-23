
import React, { useEffect, useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Order, Product, User, VehicleType } from '../types';
import { VEHICLE_TYPES } from '../src/constants';

interface DashboardProps {
  orders: Order[];
  products: Product[];
  users: User[];
}

const Dashboard: React.FC<DashboardProps> = ({ orders, products, users }) => {
  const [dbStatus, setDbStatus] = useState<'connecting' | 'connected' | 'error'>('connecting');
  
  useEffect(() => {
    fetch('/api/db-status')
      .then(res => res.json())
      .then(data => setDbStatus(data.status === 'connected' ? 'connected' : 'error'))
      .catch(() => setDbStatus('error'));
  }, []);

  const totalRevenue = orders.reduce((sum, ord) => sum + ord.amount, 0);
  const totalInventoryValue = products.reduce((sum, p) => sum + (p.price * p.stock), 0);
  const totalLeads = 124;

  const assetMix = [
    { name: 'Cars', value: products.filter(p => p.type === 'CAR').length },
    { name: 'Bikes', value: products.filter(p => p.type === 'BIKE').length },
    { name: 'Trucks', value: products.filter(p => ['MTK', 'HTK', 'SIX', 'TIP', 'TNK', 'FLB'].includes(p.type)).length },
    { name: 'Others', value: products.filter(p => !['CAR', 'BIKE', 'MTK', 'HTK', 'SIX', 'TIP', 'TNK', 'FLB'].includes(p.type)).length },
  ];

  const COLORS = ['#ed1c24', '#ffcb05', '#000000', '#64748b'];

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-black text-black tracking-tighter uppercase">Command Center</h1>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.2em] mt-1">iBitPay Real-time Monitoring</p>
        </div>
        <div className="flex items-center gap-4">
          <div className={`px-4 py-2 rounded-xl flex items-center gap-3 text-[10px] font-black uppercase tracking-widest shadow-xl transition-all ${
            dbStatus === 'connected' ? 'bg-black text-white' : 
            dbStatus === 'error' ? 'bg-red-600 text-white' : 'bg-slate-200 text-slate-500'
          }`}>
            <div className={`w-2 h-2 rounded-full animate-pulse shadow-lg ${
              dbStatus === 'connected' ? 'bg-emerald-400 shadow-emerald-400/50' : 
              dbStatus === 'error' ? 'bg-white shadow-white/50' : 'bg-slate-400'
            }`}></div>
            {dbStatus === 'connected' ? 'Live DB: xiadot.com' : 
             dbStatus === 'error' ? 'DB Connection Failed' : 'Syncing DB...'}
          </div>
          <div className="bg-black text-white px-4 py-2 rounded-xl flex items-center gap-3 text-[10px] font-black uppercase tracking-widest shadow-xl">
            <div className="w-2 h-2 bg-[#ed1c24] rounded-full animate-pulse shadow-[0_0_10px_#ed1c24]"></div>
            Accounting Synced
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'GTV Volume', value: `₹${(totalRevenue / 100000).toFixed(2)}L`, trend: '+18.4%', bg: 'bg-white' },
          { label: 'Asset Under Mgmt', value: `₹${(totalInventoryValue / 10000000).toFixed(2)}Cr`, trend: 'Active', bg: 'bg-white' },
          { label: 'Pipeline Leads', value: totalLeads, trend: '+12 New', bg: 'bg-white' },
          { label: 'Pending Payouts', value: '₹14.2L', trend: 'Audit Req', bg: 'bg-white' },
        ].map((stat, i) => (
          <div key={i} className={`${stat.bg} p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group`}>
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">{stat.label}</p>
            <div className="flex items-baseline gap-2">
              <h3 className="text-2xl font-black text-black tracking-tighter">{stat.value}</h3>
              <span className="text-[10px] font-black text-[#ed1c24] group-hover:animate-bounce">{stat.trend}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-[10px] font-black text-black uppercase tracking-[0.3em]">Cash Flow Trajectory</h3>
            <div className="flex gap-4">
              <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#ed1c24]"></div><span className="text-[8px] font-black text-slate-400 uppercase">Revenue</span></div>
              <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#ffcb05]"></div><span className="text-[8px] font-black text-slate-400 uppercase">Projection</span></div>
            </div>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={[{name: 'W1', val: 40}, {name: 'W2', val: 55}, {name: 'W3', val: 48}, {name: 'W4', val: 72}]}>
                <defs>
                  <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ed1c24" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#ed1c24" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 800}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 800}} />
                <Tooltip contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', fontWeight: 800}} />
                <Area type="monotone" dataKey="val" stroke="#ed1c24" strokeWidth={4} fillOpacity={1} fill="url(#colorVal)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm col-span-1">
          <h3 className="text-[10px] font-black text-black uppercase tracking-[0.3em] mb-8">Portfolio Asset Mix</h3>
          <div className="h-[200px]">
             <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={assetMix} innerRadius={65} outerRadius={85} paddingAngle={8} dataKey="value">
                    {assetMix.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
             </ResponsiveContainer>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4">
            {assetMix.map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-md" style={{backgroundColor: COLORS[i]}}></div>
                <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm col-span-2">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-[10px] font-black text-black uppercase tracking-[0.3em]">Fleet Registration Feed</h3>
            <button className="text-[9px] font-black text-[#ed1c24] uppercase tracking-widest">View Master Data</button>
          </div>
          <div className="space-y-4">
             {products.slice(0, 3).map(p => (
               <div key={p.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-[#ed1c2455] transition-all group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 overflow-hidden shadow-sm group-hover:scale-110 transition-transform"><img src={p.imageUrl} className="w-full h-full object-cover" /></div>
                    <div>
                      <p className="text-xs font-black text-black">{p.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{p.brand}</p>
                        <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                        <p className="text-[9px] font-bold text-[#ed1c24] uppercase tracking-widest">
                          {p.type}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-black text-black tracking-tight">₹{(p.price / 100000).toFixed(1)}L</p>
                    <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded-full mt-1 inline-block ${p.documents.rcStatus === 'VALID' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-[#ed1c24]'}`}>RC {p.documents.rcStatus}</span>
                  </div>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
