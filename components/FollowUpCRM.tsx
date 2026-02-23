
import React, { useState } from 'react';
import { FollowUp, User, Enquiry, Product } from '../types';
import { Icons } from '../src/constants';

interface FollowUpProps {
  followups: FollowUp[];
  users: User[];
  enquiries: Enquiry[];
  products: Product[];
  onAdd: (f: FollowUp) => void;
  onDelete: (id: string) => void;
  isAdmin: boolean;
  currentUserId: string;
}

const FollowUpCRM: React.FC<FollowUpProps> = ({ followups, users, enquiries, products, onAdd, onDelete, isAdmin, currentUserId }) => {
  const [remarkInput, setRemarkInput] = useState("");
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);

  const handleFollowUp = (enq: Enquiry) => {
    if (!remarkInput) return alert("Enter interaction remark");
    const newF: FollowUp = {
      id: `FL-${Date.now()}`,
      enquiryId: enq.id,
      employeeId: currentUserId,
      clientId: enq.userId,
      note: remarkInput,
      date: new Date().toISOString().split('T')[0],
      status: 'COMPLETED'
    };
    onAdd(newF);
    setRemarkInput("");
    setSelectedEnquiry(null);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-black tracking-tighter uppercase">Lead CRM</h2>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.2em] mt-1">Direct Interest Analysis Hub</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {enquiries.map(enq => (
          <div key={enq.id} className="bg-white p-10 rounded-[48px] border-2 border-slate-100 shadow-sm hover:shadow-2xl transition-all">
            <div className="flex justify-between items-start mb-8">
               <div className="flex items-center gap-5">
                 <div className="w-16 h-16 rounded-[24px] bg-black text-[#ffcb05] flex items-center justify-center font-black text-2xl shadow-xl">
                   {users.find(u => u.id === enq.userId)?.name.charAt(0) || 'U'}
                 </div>
                 <div>
                    <h4 className="text-lg font-black text-black uppercase leading-none">{users.find(u => u.id === enq.userId)?.name || 'Anonymous User'}</h4>
                    <p className="text-[10px] font-black text-[#ed1c24] mt-2 uppercase tracking-widest">{enq.userId}</p>
                 </div>
               </div>
               <span className="text-[10px] font-black text-slate-300 uppercase">{enq.date}</span>
            </div>
            
            <div className="p-8 bg-slate-50 rounded-[32px] border border-slate-100 mb-10 italic text-slate-600 font-medium">
              "{enq.message}"
            </div>

            {selectedEnquiry?.id === enq.id ? (
              <div className="space-y-4 animate-in slide-in-from-top-4">
                <textarea 
                  className="w-full h-32 bg-slate-50 border-2 border-slate-100 rounded-3xl p-6 text-sm font-bold outline-none focus:ring-4 focus:ring-[#ed1c2411] focus:border-[#ed1c24]" 
                  placeholder="Type interaction remark..."
                  value={remarkInput}
                  onChange={e => setRemarkInput(e.target.value)}
                />
                <div className="flex gap-3">
                  <button onClick={() => handleFollowUp(enq)} className="flex-1 py-5 bg-[#ed1c24] text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl">Commit Remark</button>
                  <button onClick={() => setSelectedEnquiry(null)} className="px-6 py-5 bg-slate-100 text-slate-400 rounded-2xl text-[10px] font-black uppercase">Close</button>
                </div>
              </div>
            ) : (
              <button onClick={() => setSelectedEnquiry(enq)} className="w-full py-5 bg-black text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-[#ed1c24] transition-all shadow-xl">Open Remark Box</button>
            )}
          </div>
        ))}
      </div>

      <div className="mt-16 bg-white p-10 rounded-[48px] border border-slate-200">
        <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] mb-10 text-center">Engagement History Trail</h3>
        <div className="space-y-4">
           {followups.map(f => (
             <div key={f.id} className="p-6 bg-slate-50 rounded-[24px] border border-slate-100 flex items-center justify-between group transition-all">
               <div className="flex items-center gap-6">
                 <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]"></div>
                 <div>
                   <p className="text-[10px] font-black text-black uppercase tracking-widest">{users.find(u => u.id === f.clientId)?.name || 'Unknown Client'}</p>
                   <p className="text-[11px] text-slate-600 font-medium italic mt-1">"{f.note}"</p>
                 </div>
               </div>
               <div className="flex items-center gap-6">
                 <span className="text-[9px] font-black text-slate-300 uppercase">{f.date}</span>
                 {isAdmin && (
                   <button onClick={() => onDelete(f.id)} className="p-2 text-[#ed1c24] opacity-0 group-hover:opacity-100 transition-opacity"><Icons.Delete /></button>
                 )}
               </div>
             </div>
           ))}
           {followups.length === 0 && (
             <div className="py-20 text-center text-slate-200 font-black uppercase tracking-[0.3em]">No Engagement Records Found</div>
           )}
        </div>
      </div>
    </div>
  );
};

export default FollowUpCRM;
