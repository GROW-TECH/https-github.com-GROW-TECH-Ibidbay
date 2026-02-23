
import React, { useState } from 'react';
import { DealRecord, User } from '../types';
import { Icons } from '../src/constants';

interface DealMasterProps {
  deals: DealRecord[];
  isAdmin: boolean;
  currentUserId: string;
  onAdd: (d: DealRecord) => void;
  onUpdate: (id: string, d: Partial<DealRecord>) => void;
  onDelete: (id: string) => void;
}

const DealMaster: React.FC<DealMasterProps> = ({ deals, isAdmin, currentUserId, onAdd, onUpdate, onDelete }) => {
  const [showAdd, setShowAdd] = useState(false);
  const [selectedDeal, setSelectedDeal] = useState<DealRecord | null>(null);
  const [formData, setFormData] = useState<Partial<DealRecord>>({
    deliveryStatus: 'PENDING_INSPECTION'
  });

  const handleAdd = () => {
    if (!formData.regNumber) return alert("Registration Number is mandatory");
    const newD: DealRecord = {
      ...formData as any,
      id: `D-${Date.now()}`,
      employeeId: currentUserId
    };
    onAdd(newD);
    setShowAdd(false);
    setFormData({ deliveryStatus: 'PENDING_INSPECTION' });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 overflow-hidden">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-black tracking-tighter uppercase">Transaction Master</h2>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.2em] mt-1">Full-Lifecycle Vehicle Agreement Log</p>
        </div>
        <button 
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 px-6 py-3 bg-black text-[#ffcb05] rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-[#ed1c24] hover:text-white transition-all shadow-xl"
        >
          <Icons.Add /> New Deal Entry
        </button>
      </header>

      {showAdd && (
        <div className="bg-white p-10 rounded-[48px] border-2 border-slate-100 shadow-2xl animate-in slide-in-from-top-4">
          <div className="flex justify-between items-center mb-10 border-b border-slate-100 pb-4">
            <h3 className="text-sm font-black uppercase text-black">Vehicle Deal Registration Form</h3>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Step 1: Core Agreement Data</span>
          </div>
          
          <div className="space-y-12">
            {/* Section 1: Vehicle & Dates */}
            <section>
              <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#ffcb05] rounded-full"></span>
                Vehicle & Agreement Timeline
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                <div className="space-y-1">
                  <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Product ID</label>
                  <input className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none text-xs font-bold focus:border-black transition-all" placeholder="e.g. p1" value={formData.product_id || ''} onChange={e => setFormData({...formData, product_id: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Reg Number</label>
                  <input className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none text-xs font-bold focus:border-black transition-all" placeholder="e.g. DL-3C-AS-1234" value={formData.regNumber || ''} onChange={e => setFormData({...formData, regNumber: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Purchase Date</label>
                  <input type="date" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none text-xs font-bold focus:border-black transition-all" value={formData.purchaseDate || ''} onChange={e => setFormData({...formData, purchaseDate: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Agreement Date</label>
                  <input type="date" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none text-xs font-bold focus:border-black transition-all" value={formData.agreementDate || ''} onChange={e => setFormData({...formData, agreementDate: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Finance Details</label>
                  <input className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none text-xs font-bold focus:border-black transition-all" placeholder="Bank / EMI Details" value={formData.financeDetails || ''} onChange={e => setFormData({...formData, financeDetails: e.target.value})} />
                </div>
              </div>
            </section>

            {/* Section 2: Buyer Details */}
            <section>
              <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#ed1c24] rounded-full"></span>
                Buyer Information & Financials
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="md:col-span-2 space-y-1">
                  <label className="text-[8px] font-black text-white bg-black px-2 py-0.5 rounded uppercase tracking-widest">Buyer Identity / Adhar</label>
                  <input className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none text-xs font-bold focus:border-black transition-all" placeholder="Full Name / 0000-0000-0000" value={formData.buyerNameAdhar || ''} onChange={e => setFormData({...formData, buyerNameAdhar: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Buyer Phone</label>
                  <input className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none text-xs font-bold focus:border-black transition-all" placeholder="10-digit mobile" value={formData.buyerNumber || ''} onChange={e => setFormData({...formData, buyerNumber: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Buyer Address</label>
                  <input className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none text-xs font-bold focus:border-black transition-all" placeholder="City, State" value={formData.buyerAddress || ''} onChange={e => setFormData({...formData, buyerAddress: e.target.value})} />
                </div>
                
                <div className="space-y-1">
                  <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Advance Paid (B)</label>
                  <input type="number" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none text-xs font-bold focus:border-black transition-all" value={formData.advanceAmount || 0} onChange={e => setFormData({...formData, advanceAmount: Number(e.target.value)})} />
                </div>
                <div className="space-y-1">
                  <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Buyer Balance</label>
                  <input type="number" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none text-xs font-bold focus:border-black transition-all" value={formData.balanceAmount || 0} onChange={e => setFormData({...formData, balanceAmount: Number(e.target.value)})} />
                </div>
                <div className="space-y-1">
                  <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Commission (B)</label>
                  <input type="number" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none text-xs font-bold focus:border-black transition-all" value={formData.commission || 0} onChange={e => setFormData({...formData, commission: Number(e.target.value)})} />
                </div>
                <div className="space-y-1">
                  <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Parking Addr.</label>
                  <input className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none text-xs font-bold focus:border-black transition-all" placeholder="Yard / Bay Location" value={formData.parkingAddress || ''} onChange={e => setFormData({...formData, parkingAddress: e.target.value})} />
                </div>
              </div>
            </section>

            {/* Section 3: Seller Details */}
            <section>
              <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                Seller Information & Logistics
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="md:col-span-2 space-y-1">
                  <label className="text-[8px] font-black text-white bg-[#ed1c24] px-2 py-0.5 rounded uppercase tracking-widest">Seller Identity / Adhar</label>
                  <input className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none text-xs font-bold focus:border-black transition-all" placeholder="Full Name / 0000-0000-0000" value={formData.sellerNameAdhar || ''} onChange={e => setFormData({...formData, sellerNameAdhar: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Seller Phone</label>
                  <input className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none text-xs font-bold focus:border-black transition-all" placeholder="10-digit mobile" value={formData.sellerNumber || ''} onChange={e => setFormData({...formData, sellerNumber: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Seller Address</label>
                  <input className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none text-xs font-bold focus:border-black transition-all" placeholder="City, State" value={formData.sellerAddress || ''} onChange={e => setFormData({...formData, sellerAddress: e.target.value})} />
                </div>

                <div className="space-y-1">
                  <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Advance Recv. (S)</label>
                  <input type="number" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none text-xs font-bold focus:border-black transition-all" value={formData.advanceReceived || 0} onChange={e => setFormData({...formData, advanceReceived: Number(e.target.value)})} />
                </div>
                <div className="space-y-1">
                  <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Seller Balance</label>
                  <input type="number" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none text-xs font-bold focus:border-black transition-all" value={formData.sellerBalanceAmount || 0} onChange={e => setFormData({...formData, sellerBalanceAmount: Number(e.target.value)})} />
                </div>
                <div className="space-y-1">
                  <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Commission (S)</label>
                  <input type="number" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none text-xs font-bold focus:border-black transition-all" value={formData.sellerCommission || 0} onChange={e => setFormData({...formData, sellerCommission: Number(e.target.value)})} />
                </div>
                <div className="space-y-1">
                  <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Delivery Status</label>
                  <select className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none text-xs font-bold focus:border-black transition-all appearance-none" value={formData.deliveryStatus} onChange={e => setFormData({...formData, deliveryStatus: e.target.value})}>
                    <option value="PENDING_INSPECTION">Inspection Pending</option>
                    <option value="AGREEMENT_SIGNED">Signed</option>
                    <option value="DELIVERED">Delivered</option>
                    <option value="FINANCE_HOLD">Finance Hold</option>
                  </select>
                </div>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4 pt-8 border-t border-slate-100">
            <button onClick={handleAdd} className="flex-1 py-5 bg-black text-[#ffcb05] rounded-3xl text-[10px] font-black uppercase tracking-widest hover:bg-[#ed1c24] hover:text-white transition-all shadow-2xl">Finalize Deal Node</button>
            <button onClick={() => setShowAdd(false)} className="px-12 py-5 bg-slate-100 text-slate-400 rounded-3xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-200 transition-all">Discard</button>
          </div>
        </div>
      )}

      {/* Deal Details Modal */}
      {selectedDeal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-4xl rounded-[48px] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="p-10 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-black text-[#ffcb05] rounded-2xl flex items-center justify-center font-black text-xs shadow-lg">
                  {selectedDeal.regNumber.substring(0, 2)}
                </div>
                <div>
                  <h3 className="text-2xl font-black text-black uppercase tracking-tighter">Agreement Node: {selectedDeal.regNumber}</h3>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">System ID: {selectedDeal.id}</p>
                </div>
              </div>
              <button onClick={() => setSelectedDeal(null)} className="w-12 h-12 bg-white border border-slate-200 rounded-2xl flex items-center justify-center hover:bg-black hover:text-white transition-all shadow-sm">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            
            <div className="p-10 max-h-[70vh] overflow-y-auto custom-scrollbar space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="p-6 bg-slate-50 border border-slate-100 rounded-3xl">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3">Vehicle Info</p>
                  <div className="space-y-2">
                    <p className="text-xs font-black text-black flex justify-between">Reg: <span className="text-[#ed1c24]">{selectedDeal.regNumber}</span></p>
                    <p className="text-xs font-black text-black flex justify-between">Purchase: <span>{selectedDeal.purchaseDate}</span></p>
                    <p className="text-xs font-black text-black flex justify-between">Agreement: <span>{selectedDeal.agreementDate}</span></p>
                  </div>
                </div>
                <div className="p-6 bg-slate-50 border border-slate-100 rounded-3xl">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3">Logistics</p>
                  <div className="space-y-2">
                    <p className="text-xs font-black text-black flex justify-between">Parking: <span className="truncate ml-4">{selectedDeal.parkingAddress}</span></p>
                    <p className="text-xs font-black text-black flex justify-between">Status: <span className="text-[#ffcb05] bg-black px-2 py-0.5 rounded">{selectedDeal.deliveryStatus.replace('_', ' ')}</span></p>
                    <p className="text-xs font-black text-black flex justify-between">Finance: <span className="truncate ml-4">{selectedDeal.financeDetails}</span></p>
                  </div>
                </div>
                <div className="p-6 bg-slate-50 border border-slate-100 rounded-3xl">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3">Agent Node</p>
                  <div className="space-y-2">
                    <p className="text-xs font-black text-black flex justify-between">Employee ID: <span>{selectedDeal.employeeId}</span></p>
                    <p className="text-xs font-black text-black flex justify-between">Node Status: <span className="text-emerald-500">ACTIVE</span></p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Buyer Card */}
                <div className="bg-white border-2 border-slate-100 rounded-[40px] overflow-hidden shadow-sm">
                  <div className="bg-black p-6">
                    <h4 className="text-xs font-black text-[#ffcb05] uppercase tracking-widest">Buyer Identity Profile</h4>
                  </div>
                  <div className="p-8 space-y-6">
                    <div className="space-y-1">
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Name / Adhar</p>
                      <p className="text-sm font-black text-black">{selectedDeal.buyerNameAdhar}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Phone</p>
                        <p className="text-xs font-black text-black">{selectedDeal.buyerNumber}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Address</p>
                        <p className="text-xs font-black text-black truncate">{selectedDeal.buyerAddress}</p>
                      </div>
                    </div>
                    <div className="pt-6 border-t border-slate-100 grid grid-cols-3 gap-4">
                      <div className="space-y-1">
                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Advance</p>
                        <p className="text-xs font-black text-emerald-600">₹{selectedDeal.advanceAmount.toLocaleString()}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Balance</p>
                        <p className="text-xs font-black text-[#ed1c24]">₹{selectedDeal.balanceAmount.toLocaleString()}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Comm.</p>
                        <p className="text-xs font-black text-black">₹{selectedDeal.commission.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Seller Card */}
                <div className="bg-white border-2 border-slate-100 rounded-[40px] overflow-hidden shadow-sm">
                  <div className="bg-[#ed1c24] p-6">
                    <h4 className="text-xs font-black text-white uppercase tracking-widest">Seller Identity Profile</h4>
                  </div>
                  <div className="p-8 space-y-6">
                    <div className="space-y-1">
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Name / Adhar</p>
                      <p className="text-sm font-black text-black">{selectedDeal.sellerNameAdhar}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Phone</p>
                        <p className="text-xs font-black text-black">{selectedDeal.sellerNumber}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Address</p>
                        <p className="text-xs font-black text-black truncate">{selectedDeal.sellerAddress}</p>
                      </div>
                    </div>
                    <div className="pt-6 border-t border-slate-100 grid grid-cols-3 gap-4">
                      <div className="space-y-1">
                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Advance Recv.</p>
                        <p className="text-xs font-black text-emerald-600">₹{selectedDeal.advanceReceived.toLocaleString()}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Balance Due</p>
                        <p className="text-xs font-black text-[#ed1c24]">₹{selectedDeal.sellerBalanceAmount.toLocaleString()}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Comm.</p>
                        <p className="text-xs font-black text-black">₹{selectedDeal.sellerCommission.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-10 bg-slate-50 border-t border-slate-100 flex justify-end gap-4">
              <button onClick={() => setSelectedDeal(null)} className="px-10 py-4 bg-black text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-[#ed1c24] transition-all shadow-lg">Close Node</button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-[48px] border border-slate-200 shadow-sm overflow-x-auto custom-scrollbar">
        <table className="w-full text-left min-w-[2000px]">
          <thead className="bg-slate-900 text-white/50 text-[8px] font-black uppercase tracking-widest">
            <tr>
              <th className="px-6 py-5">PRODUCT ID</th>
              <th className="px-6 py-5">REG. NUMBER</th>
              <th className="px-6 py-5">PURCHASE / AGGRIMENT DATE</th>
              <th className="px-6 py-5">BUYER NAME / ADHAR NO.</th>
              <th className="px-6 py-5">BUYER NUMBER</th>
              <th className="px-6 py-5">BUYER ADDRESS</th>
              <th className="px-6 py-5">ADVANCE / BALANCE (B)</th>
              <th className="px-6 py-5">FINANCE DETAILS</th>
              <th className="px-6 py-5">COMMISSION</th>
              <th className="px-6 py-5">SELLER NAME / ADHAR NO.</th>
              <th className="px-6 py-5">SELLER NUMBER</th>
              <th className="px-6 py-5">SELLER ADDRESS</th>
              <th className="px-6 py-5">ADVANCE RECV. / BALANCE (S)</th>
              <th className="px-6 py-5">COMMISION (S)</th>
              <th className="px-6 py-5">PARKING ADDRESS</th>
              <th className="px-6 py-5">DELIVERY STATUS</th>
              <th className="px-6 py-5 text-right">OPS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-bold text-[10px]">
            {deals.map(deal => (
              <tr 
                key={deal.id} 
                onClick={() => setSelectedDeal(deal)}
                className="hover:bg-slate-50 transition-all group cursor-pointer"
              >
                <td className="px-6 py-5 text-slate-400">{deal.product_id || 'N/A'}</td>
                <td className="px-6 py-5"><span className="px-2 py-1 bg-slate-100 border border-slate-200 rounded-lg text-black">{deal.regNumber}</span></td>
                <td className="px-6 py-5">
                   <p className="text-slate-900">{deal.purchaseDate}</p>
                   <p className="text-[#ed1c24] text-[8px] mt-1">{deal.agreementDate}</p>
                </td>
                <td className="px-6 py-5 text-slate-900 max-w-[150px] truncate">{deal.buyerNameAdhar}</td>
                <td className="px-6 py-5 text-slate-900">{deal.buyerNumber}</td>
                <td className="px-6 py-5 text-slate-400 max-w-[150px] truncate">{deal.buyerAddress}</td>
                <td className="px-6 py-5">
                   <p className="text-emerald-600">₹{deal.advanceAmount.toLocaleString()}</p>
                   <p className="text-[#ed1c24]">₹{deal.balanceAmount.toLocaleString()}</p>
                </td>
                <td className="px-6 py-5 text-slate-600 max-w-[150px] truncate">{deal.financeDetails}</td>
                <td className="px-6 py-5 text-black font-black">₹{deal.commission.toLocaleString()}</td>
                <td className="px-6 py-5 text-slate-900 max-w-[150px] truncate">{deal.sellerNameAdhar}</td>
                <td className="px-6 py-5 text-slate-900">{deal.sellerNumber}</td>
                <td className="px-6 py-5 text-slate-400 max-w-[150px] truncate">{deal.sellerAddress}</td>
                <td className="px-6 py-5">
                   <p className="text-emerald-600">₹{deal.advanceReceived.toLocaleString()}</p>
                   <p className="text-[#ed1c24]">₹{deal.sellerBalanceAmount.toLocaleString()}</p>
                </td>
                <td className="px-6 py-5 text-black font-black">₹{deal.sellerCommission.toLocaleString()}</td>
                <td className="px-6 py-5 text-slate-400 max-w-[150px] truncate">{deal.parkingAddress}</td>
                <td className="px-6 py-5">
                   <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${
                     deal.deliveryStatus === 'DELIVERED' ? 'bg-emerald-100 text-emerald-700' : 'bg-[#ffcb05] text-black'
                   }`}>{deal.deliveryStatus.replace('_', ' ')}</span>
                </td>
                <td className="px-6 py-5 text-right">
                   <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                     <button className="p-2 bg-slate-100 rounded-xl hover:bg-black hover:text-white"><Icons.Edit /></button>
                     {isAdmin && <button onClick={() => onDelete(deal.id)} className="p-2 bg-red-50 text-[#ed1c24] rounded-xl"><Icons.Delete /></button>}
                   </div>
                </td>
              </tr>
            ))}
            {deals.length === 0 && (
              <tr>
                <td colSpan={16} className="px-8 py-24 text-center text-slate-200 font-black uppercase tracking-[0.5em]">No Deals Loaded In Hierarchy</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DealMaster;
