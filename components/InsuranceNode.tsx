
import React, { useState } from 'react';
// Removed InsuranceLead from imports as it is not exported from types.ts and not used in this file
import { User, Product } from '../types';
import { Icons } from '../src/constants';

interface InsuranceProps {
  products: Product[];
  users: User[];
  isAdmin: boolean;
}

const InsuranceNode: React.FC<InsuranceProps> = ({ products, users, isAdmin }) => {
  const [activeTab, setActiveTab] = useState<'RENEWALS' | 'PARTNERS'>('RENEWALS');

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-black tracking-tighter uppercase">Insurance Node</h2>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.2em] mt-1">Asset Protection & Multi-Partner Portal</p>
        </div>
        <div className="flex gap-4">
           <div className="bg-black text-[#ffcb05] px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-2xl">
             Live API Node: Linked
           </div>
        </div>
      </header>

      <div className="bg-slate-100 p-1 rounded-[24px] flex w-fit border border-slate-200 mb-10">
        {['RENEWALS', 'PARTNERS'].map((t) => (
          <button
            key={t}
            onClick={() => setActiveTab(t as any)}
            className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
              activeTab === t ? 'bg-white text-black shadow-lg' : 'text-slate-400'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {activeTab === 'RENEWALS' ? (
        <div className="bg-white rounded-[56px] border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-900 text-white/50 text-[9px] font-black uppercase tracking-widest">
              <tr>
                <th className="px-8 py-6">Customer ID</th>
                <th className="px-8 py-6">Asset Under Risk</th>
                <th className="px-8 py-6">Provider</th>
                <th className="px-8 py-6">Expiry Matrix</th>
                <th className="px-8 py-6">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {products.map(p => (
                <tr key={p.id} className="hover:bg-slate-50/50 transition-all group">
                  <td className="px-8 py-6">
                    <p className="text-xs font-black text-black">{p.sellerId}</p>
                    <p className="text-[9px] font-bold text-slate-400 mt-1 uppercase tracking-tight">Verified ID</p>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-slate-100 overflow-hidden"><img src={p.imageUrl} className="w-full h-full object-cover" /></div>
                      <div>
                        <p className="text-xs font-black text-black uppercase">{p.name}</p>
                        <p className="text-[9px] font-black text-[#ed1c24] mt-1 uppercase tracking-widest">{p.type}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <p className="text-[10px] font-black text-slate-700 uppercase">{p.documents.insuranceProvider || 'HDFC ERGO'}</p>
                  </td>
                  <td className="px-8 py-6">
                    <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase ${p.documents.insuranceStatus === 'VALID' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-[#ed1c24]'}`}>
                      {p.documents.insuranceExpiry || 'PENDING'}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <button className="px-6 py-2.5 bg-black text-white rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-[#ed1c24] transition-all">Send Link</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           {users.filter(u => u.role === 'INSURANCE_PARTNER').map(p => (
             <div key={p.id} className="bg-white p-10 rounded-[48px] border border-slate-200 shadow-sm hover:shadow-2xl transition-all text-center">
                <div className="w-20 h-20 rounded-[32px] bg-black mx-auto flex items-center justify-center text-[#ffcb05] font-black text-2xl mb-6 shadow-xl">{p.name.charAt(0)}</div>
                <h4 className="text-lg font-black text-black uppercase">{p.name}</h4>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">{p.location} | Partner ID: {p.id}</p>
                <button className="mt-8 w-full py-4 bg-slate-50 text-black border border-slate-200 rounded-2xl text-[9px] font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all">Open Partner Portal</button>
             </div>
           ))}
        </div>
      )}
    </div>
  );
};

export default InsuranceNode;
