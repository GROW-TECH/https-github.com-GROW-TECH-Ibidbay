
import React, { useState } from 'react';
import { User, Product } from '../types';
import { Icons } from '../src/constants';

interface UserProps {
  users: User[];
  products: Product[];
  onAdd: (u: User) => void;
  onUpdate: (id: string, u: Partial<User>) => void;
  onDelete: (id: string) => void;
  isAdmin: boolean;
}

const UserManagement: React.FC<UserProps> = ({ users, products, onAdd, onUpdate, onDelete, isAdmin }) => {
  const [showAdd, setShowAdd] = useState(false);
  const [formData, setFormData] = useState<Partial<User>>({ role: 'BUYER', status: 'ACTIVE' });
  const [selectedUserForShares, setSelectedUserForShares] = useState<User | null>(null);

  const handleAdd = () => {
    if (!formData.phone) return alert("Mobile number is required as ID");
    const newU: User = {
      ...formData as any,
      id: formData.phone,
      joinedDate: new Date().toISOString().split('T')[0],
      totalValue: 0
    };
    onAdd(newU);
    setShowAdd(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-black tracking-tighter uppercase">Stakeholder Registry</h2>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.2em] mt-1">Unified Identity & Asset Tracking</p>
        </div>
        {isAdmin && (
          <button 
            onClick={() => setShowAdd(true)}
            className="flex items-center gap-2 px-6 py-3 bg-black text-[#ffcb05] rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-[#ed1c24] hover:text-white shadow-xl transition-all"
          >
            <Icons.Add /> Add New Stakeholder
          </button>
        )}
      </header>

      {showAdd && (
        <div className="bg-white p-8 rounded-3xl border-2 border-slate-200 shadow-2xl animate-in slide-in-from-top-4">
          <h3 className="text-lg font-black uppercase mb-6 text-black">Register New Identity (Mobile as ID/Password)</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <input type="text" placeholder="Full Name" className="p-4 bg-slate-50 rounded-2xl border border-slate-200 outline-none text-sm font-bold" onChange={e => setFormData({...formData, name: e.target.value})} />
            <input type="text" placeholder="Mobile Number (ID)" className="p-4 bg-slate-50 rounded-2xl border border-slate-200 outline-none text-sm font-bold" onChange={e => setFormData({...formData, phone: e.target.value})} />
            <select className="p-4 bg-slate-50 rounded-2xl border border-slate-200 outline-none text-sm font-bold" onChange={e => setFormData({...formData, role: e.target.value as any})}>
              <option value="BUYER">BUYER</option>
              <option value="SELLER">SELLER</option>
              <option value="EMPLOYEE">EMPLOYEE</option>
              <option value="ADMIN">ADMIN</option>
            </select>
            <input type="text" placeholder="Location" className="p-4 bg-slate-50 rounded-2xl border border-slate-200 outline-none text-sm font-bold" onChange={e => setFormData({...formData, location: e.target.value})} />
            <input type="email" placeholder="Email Address" className="p-4 bg-slate-50 rounded-2xl border border-slate-200 outline-none text-sm font-bold" onChange={e => setFormData({...formData, email: e.target.value})} />
          </div>
          <div className="mt-8 flex gap-3">
             <button onClick={handleAdd} className="px-8 py-3 bg-black text-white rounded-xl text-xs font-black uppercase tracking-widest">Register Node</button>
             <button onClick={() => setShowAdd(false)} className="px-8 py-3 bg-slate-100 text-slate-400 rounded-xl text-xs font-black uppercase tracking-widest">Cancel</button>
          </div>
        </div>
      )}

      {/* Share Details Modal */}
      {selectedUserForShares && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-2xl rounded-[48px] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="p-10 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <div>
                <h3 className="text-2xl font-black text-black uppercase tracking-tighter">Share Portfolio</h3>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Stakeholder: {selectedUserForShares.name}</p>
              </div>
              <button onClick={() => setSelectedUserForShares(null)} className="w-12 h-12 bg-white border border-slate-200 rounded-2xl flex items-center justify-center hover:bg-black hover:text-white transition-all">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            
            <div className="p-10 max-h-[60vh] overflow-y-auto custom-scrollbar">
              {selectedUserForShares.shares && selectedUserForShares.shares.length > 0 ? (
                <div className="space-y-4">
                  {selectedUserForShares.shares.map(share => (
                    <div key={share.id} className="p-6 bg-slate-50 border border-slate-100 rounded-3xl flex items-center justify-between hover:border-[#ffcb05] transition-all">
                      <div className="space-y-1">
                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Transaction Date</p>
                        <p className="text-xs font-black text-black">{share.date}</p>
                      </div>
                      <div className="text-right space-y-1">
                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Share Value</p>
                        <p className="text-sm font-black text-emerald-600">₹{share.amount.toLocaleString()}</p>
                      </div>
                      <div className="text-right space-y-1">
                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Equity %</p>
                        <p className="text-sm font-black text-[#ed1c24]">{share.percentage}%</p>
                      </div>
                      <div className="text-right space-y-1">
                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Total Pool</p>
                        <p className="text-xs font-black text-slate-900">₹{share.total.toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-20 text-center">
                  <p className="text-sm font-black text-slate-300 uppercase tracking-[0.3em]">No Share Records Found</p>
                </div>
              )}
            </div>
            
            <div className="p-10 bg-slate-50 border-t border-slate-100 flex justify-end">
              <button onClick={() => setSelectedUserForShares(null)} className="px-10 py-4 bg-black text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-[#ed1c24] transition-all">Close Registry</button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map(user => (
          <div 
            key={user.id} 
            onClick={() => setSelectedUserForShares(user)}
            className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm hover:shadow-2xl transition-all group flex flex-col cursor-pointer"
          >
            <div className="flex justify-between items-start mb-6">
               <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-black text-[#ffcb05] flex items-center justify-center font-black text-xl shadow-xl">{user.name.charAt(0)}</div>
                  <div>
                    <h4 className="text-base font-black text-black leading-none">{user.name}</h4>
                    <p className="text-[9px] font-black text-[#ed1c24] uppercase tracking-widest mt-1.5">{user.role}</p>
                  </div>
               </div>
               <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  {isAdmin && <button className="p-2 bg-slate-50 rounded-lg text-slate-400 hover:text-black"><Icons.Edit /></button>}
                  {isAdmin && (
                    <button onClick={() => onDelete(user.id)} className="p-2 bg-red-50 rounded-lg text-[#ed1c24]"><Icons.Delete /></button>
                  )}
               </div>
            </div>

            <div className="space-y-4 mb-8">
               <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Account Credentials</p>
                  <p className="text-xs font-black text-black">ID/Pass: {user.phone}</p>
               </div>
               
               {user.ownedVehicleIds && user.ownedVehicleIds.length > 0 && (
                 <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Portfolio Assets</p>
                    <div className="space-y-2">
                       {user.ownedVehicleIds.map(vid => {
                         const v = products.find(p => p.id === vid);
                         return v ? (
                           <div key={vid} className="flex items-center justify-between bg-white px-3 py-2 rounded-xl border border-slate-100">
                              <span className="text-[10px] font-black text-black">{v.name}</span>
                              <span className="text-[9px] font-black text-[#ed1c24]">₹{(v.price/100000).toFixed(1)}L</span>
                           </div>
                         ) : null;
                       })}
                    </div>
                 </div>
               )}
               
               {user.reminderDate && (
                 <div className="p-4 bg-[#ffcb05] rounded-2xl border-2 border-black flex items-center justify-between">
                    <p className="text-[9px] font-black text-black uppercase tracking-widest">Next Reminder</p>
                    <p className="text-xs font-black text-black">{user.reminderDate}</p>
                 </div>
               )}
            </div>

            <button className="mt-auto w-full py-4 bg-black text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-[#ed1c24] transition-all">Send Identity Notification</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserManagement;
