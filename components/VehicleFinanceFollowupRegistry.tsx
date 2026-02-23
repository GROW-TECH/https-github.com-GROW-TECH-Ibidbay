
import React, { useState, useEffect } from 'react';
import { VehicleFinanceFollowup } from '../types';
import { Api } from '../services/api';
import { Icons, DISTRICT_CODES, VEHICLE_CODES, ROLE_CODES } from '../src/constants';

const VehicleFinanceFollowupRegistry: React.FC = () => {
  const [followups, setFollowups] = useState<VehicleFinanceFollowup[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [selectedFollowup, setSelectedFollowup] = useState<VehicleFinanceFollowup | null>(null);
  const [formData, setFormData] = useState<Partial<VehicleFinanceFollowup>>({
    regNumber: '',
    activeStatus: 'Active',
    type: '',
    startDate: new Date().toISOString().split('T')[0],
    endDate: '',
    agreementDate: '',
    buyerName: '',
    buyerNumber: '',
    buyerDocumentIssued: '',
    sellerName: '',
    sellerNumber: '',
    sellerDocumentIssued: '',
    make: '',
    vehicleName: '',
    wheeler: '',
    financeCompanyName: '',
    district: '',
    district_code: '',
    vehicle_code: '',
    role_code: '',
    combined_code: '',
    place: '',
    interest: 0,
    documentReceived: '',
    contactName: '',
    designation: '',
    roleType: '',
    phoneNumber: '',
    companyNumber: '',
    email: '',
    officeAddress: '',
    idv: 0,
    loanType: '',
    model: '',
    processTime: '',
    documentsDetails: '',
    buyerRemarks: '',
    sellerRemarks: '',
    financeRemarks: '',
    commissionAmount: 0,
    commissionStatus: 'Pending'
  });

  useEffect(() => {
    const loadData = async () => {
      setFollowups(await Api.vehicleFinanceFollowups.list());
    };
    loadData();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.regNumber || !formData.buyerName || !formData.sellerName) {
      return alert("Reg Number, Buyer Name, and Seller Name are mandatory fields.");
    }

    // Auto-generate codes
    const dCode = formData.district_code || DISTRICT_CODES[formData.district || ''] || 'XX';
    
    // Determine vehicle type for code
    let vType = 'CAR';
    const vInput = (formData.vehicleName || formData.make || '').toLowerCase();
    if (vInput.includes('bike')) vType = 'VC';
    else if (vInput.includes('auto')) vType = 'AUT';
    else if (vInput.includes('jcb')) vType = 'JCB';
    else if (vInput.includes('truck')) vType = 'MTK';
    const vCode = formData.vehicle_code || VEHICLE_CODES[vType] || vType;

    // Determine role for code
    const rCode = formData.role_code || ROLE_CODES[formData.roleType || 'Financial/Loan Consultant'] || 'FNC';

    const combined = `${dCode}-${vCode}-${rCode}`;

    const newFollowup: VehicleFinanceFollowup = {
      ...formData as VehicleFinanceFollowup,
      id: `VFF-${Date.now()}`,
      district_code: dCode,
      vehicle_code: vCode,
      role_code: rCode,
      combined_code: combined,
      createdAt: new Date().toISOString()
    };

    try {
      const updatedFollowups = await Api.vehicleFinanceFollowups.add(newFollowup);
      setFollowups(updatedFollowups);
      alert("Finance Follow-up record saved successfully!");
      
      setShowAdd(false);
      // Reset form
      setFormData({
        regNumber: '',
        activeStatus: 'Active',
        type: '',
        startDate: new Date().toISOString().split('T')[0],
        endDate: '',
        agreementDate: '',
        buyerName: '',
        buyerNumber: '',
        buyerDocumentIssued: '',
        sellerName: '',
        sellerNumber: '',
        sellerDocumentIssued: '',
        make: '',
        vehicleName: '',
        wheeler: '',
        financeCompanyName: '',
        district: '',
        district_code: '',
        vehicle_code: '',
        role_code: '',
        combined_code: '',
        place: '',
        interest: 0,
        documentReceived: '',
        contactName: '',
        designation: '',
        phoneNumber: '',
        companyNumber: '',
        email: '',
        officeAddress: '',
        idv: 0,
        loanType: '',
        model: '',
        processTime: '',
        documentsDetails: '',
        buyerRemarks: '',
        sellerRemarks: '',
        financeRemarks: '',
        commissionAmount: 0,
        commissionStatus: 'Pending'
      });
    } catch (error: any) {
      alert(`Failed to save record: ${error.message}`);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this record?")) {
      const updated = await Api.vehicleFinanceFollowups.delete(id);
      setFollowups(updated);
    }
  };

  const inputClass = "w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none text-xs font-bold focus:border-black transition-all";
  const labelClass = "text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1 block";

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-black tracking-tighter uppercase">Finance Follow-ups</h2>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.2em] mt-1">Vehicle Finance Lifecycle Tracking</p>
        </div>
        {!showAdd && (
          <button 
            onClick={() => setShowAdd(true)}
            className="flex items-center gap-2 px-6 py-3 bg-black text-[#ffcb05] rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-[#ed1c24] hover:text-white transition-all shadow-xl"
          >
            <Icons.Add /> Add New Follow-up
          </button>
        )}
      </header>

      {showAdd ? (
        <form onSubmit={handleSubmit} className="bg-white p-10 rounded-[48px] border-2 border-slate-100 shadow-2xl animate-in slide-in-from-top-4">
          <div className="flex justify-between items-center mb-10 border-b border-slate-100 pb-4">
            <h3 className="text-sm font-black uppercase text-black">Finance Follow-up Registration Form</h3>
            <button type="button" onClick={() => setShowAdd(false)} className="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-black">Back to Registry</button>
          </div>
          
          <div className="space-y-12">
            {/* Core Details */}
            <section>
              <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#ed1c24] rounded-full"></span>
                Core Lifecycle Details
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="space-y-1">
                  <label className={labelClass}>Reg Number</label>
                  <input type="text" className={inputClass} placeholder="Vehicle Reg No." value={formData.regNumber} onChange={e => setFormData({...formData, regNumber: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Active Status</label>
                  <input type="text" className={inputClass} placeholder="e.g. Active, Closed" value={formData.activeStatus} onChange={e => setFormData({...formData, activeStatus: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Type</label>
                  <input type="text" className={inputClass} placeholder="e.g. Banking" value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Start Date</label>
                  <input type="date" className={inputClass} value={formData.startDate} onChange={e => setFormData({...formData, startDate: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>End Date</label>
                  <input type="date" className={inputClass} value={formData.endDate} onChange={e => setFormData({...formData, endDate: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Agreement Date</label>
                  <input type="date" className={inputClass} value={formData.agreementDate} onChange={e => setFormData({...formData, agreementDate: e.target.value})} />
                </div>
              </div>
            </section>

            {/* Stakeholder Details */}
            <section>
              <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#ffcb05] rounded-full"></span>
                Buyer & Seller Information
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-1">
                  <label className={labelClass}>Buyer Name</label>
                  <input type="text" className={inputClass} placeholder="Buyer Full Name" value={formData.buyerName} onChange={e => setFormData({...formData, buyerName: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Buyer Number</label>
                  <input type="text" className={inputClass} placeholder="Buyer Contact" value={formData.buyerNumber} onChange={e => setFormData({...formData, buyerNumber: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Buyer Doc Issued</label>
                  <input type="text" className={inputClass} placeholder="Docs status" value={formData.buyerDocumentIssued} onChange={e => setFormData({...formData, buyerDocumentIssued: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Seller Name</label>
                  <input type="text" className={inputClass} placeholder="Seller Full Name" value={formData.sellerName} onChange={e => setFormData({...formData, sellerName: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Seller Number</label>
                  <input type="text" className={inputClass} placeholder="Seller Contact" value={formData.sellerNumber} onChange={e => setFormData({...formData, sellerNumber: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Seller Doc Issued</label>
                  <input type="text" className={inputClass} placeholder="Docs status" value={formData.sellerDocumentIssued} onChange={e => setFormData({...formData, sellerDocumentIssued: e.target.value})} />
                </div>
              </div>
            </section>

            {/* Vehicle & Finance Details */}
            <section>
              <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                Vehicle & Finance Specifications
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="space-y-1">
                  <label className={labelClass}>Make</label>
                  <input type="text" className={inputClass} placeholder="e.g. Tata" value={formData.make} onChange={e => setFormData({...formData, make: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Vehicle Name</label>
                  <input type="text" className={inputClass} placeholder="Model Name" value={formData.vehicleName} onChange={e => setFormData({...formData, vehicleName: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Wheeler</label>
                  <input type="text" className={inputClass} placeholder="e.g. 4W, 6W" value={formData.wheeler} onChange={e => setFormData({...formData, wheeler: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Finance Company</label>
                  <input type="text" className={inputClass} placeholder="Company Name" value={formData.financeCompanyName} onChange={e => setFormData({...formData, financeCompanyName: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>District</label>
                  <input type="text" className={inputClass} placeholder="District" value={formData.district} onChange={e => setFormData({...formData, district: e.target.value, district_code: DISTRICT_CODES[e.target.value] || ''})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>District Code</label>
                  <input type="text" className={inputClass} placeholder="e.g. DH" value={formData.district_code} onChange={e => setFormData({...formData, district_code: e.target.value.toUpperCase()})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Place</label>
                  <input type="text" className={inputClass} placeholder="Place" value={formData.place} onChange={e => setFormData({...formData, place: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Interest (%)</label>
                  <input type="number" step="0.01" className={inputClass} value={formData.interest} onChange={e => setFormData({...formData, interest: Number(e.target.value)})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Doc Received</label>
                  <input type="text" className={inputClass} placeholder="Status" value={formData.documentReceived} onChange={e => setFormData({...formData, documentReceived: e.target.value})} />
                </div>
              </div>
            </section>

            {/* Contact & Office Details */}
            <section>
              <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                Contact & Office Details
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="space-y-1">
                  <label className={labelClass}>Contact Name</label>
                  <input type="text" className={inputClass} placeholder="Partner Contact" value={formData.contactName} onChange={e => setFormData({...formData, contactName: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Designation</label>
                  <input type="text" className={inputClass} placeholder="Designation" value={formData.designation} onChange={e => setFormData({...formData, designation: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Role Type</label>
                  <select className={inputClass} value={formData.roleType} onChange={e => setFormData({...formData, roleType: e.target.value, role_code: ROLE_CODES[e.target.value] || ''})}>
                    {Object.entries(ROLE_CODES).map(([name, code]) => (
                      <option key={code} value={code}>{name}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Phone Number</label>
                  <input type="text" className={inputClass} placeholder="Phone" value={formData.phoneNumber} onChange={e => setFormData({...formData, phoneNumber: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Company Number</label>
                  <input type="text" className={inputClass} placeholder="Office Phone" value={formData.companyNumber} onChange={e => setFormData({...formData, companyNumber: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Email</label>
                  <input type="email" className={inputClass} placeholder="Email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                </div>
                <div className="md:col-span-3 space-y-1">
                  <label className={labelClass}>Office Address</label>
                  <input type="text" className={inputClass} placeholder="Full Address" value={formData.officeAddress} onChange={e => setFormData({...formData, officeAddress: e.target.value})} />
                </div>
              </div>
            </section>

            {/* Loan & Process Details */}
            <section>
              <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
                Loan & Process Specifications
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="space-y-1">
                  <label className={labelClass}>IDV (%)</label>
                  <input type="number" className={inputClass} value={formData.idv} onChange={e => setFormData({...formData, idv: Number(e.target.value)})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Loan Type</label>
                  <select className={inputClass} value={formData.loanType} onChange={e => setFormData({...formData, loanType: e.target.value})}>
                    <option value="">Select Loan Type</option>
                    <option value="New">New</option>
                    <option value="Used">Used</option>
                    <option value="Refinance">Refinance</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Model</label>
                  <input type="text" className={inputClass} placeholder="Model" value={formData.model} onChange={e => setFormData({...formData, model: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Process Time</label>
                  <input type="text" className={inputClass} placeholder="e.g. 3 Days" value={formData.processTime} onChange={e => setFormData({...formData, processTime: e.target.value})} />
                </div>
                <div className="md:col-span-4 space-y-1">
                  <label className={labelClass}>Documents Details</label>
                  <textarea className={`${inputClass} h-20 resize-none`} placeholder="List documents..." value={formData.documentsDetails} onChange={e => setFormData({...formData, documentsDetails: e.target.value})} />
                </div>
              </div>
            </section>

            {/* Remarks & Commission */}
            <section>
              <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-slate-900 rounded-full"></span>
                Remarks & Commission
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-1">
                  <label className={labelClass}>Buyer Remarks</label>
                  <textarea className={`${inputClass} h-20 resize-none`} value={formData.buyerRemarks} onChange={e => setFormData({...formData, buyerRemarks: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Seller Remarks</label>
                  <textarea className={`${inputClass} h-20 resize-none`} value={formData.sellerRemarks} onChange={e => setFormData({...formData, sellerRemarks: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Finance Remarks</label>
                  <textarea className={`${inputClass} h-20 resize-none`} value={formData.financeRemarks} onChange={e => setFormData({...formData, financeRemarks: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Commission Amount</label>
                  <input type="number" className={inputClass} value={formData.commissionAmount} onChange={e => setFormData({...formData, commissionAmount: Number(e.target.value)})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Commission Status</label>
                  <input type="text" className={inputClass} placeholder="e.g. Paid, Pending" value={formData.commissionStatus} onChange={e => setFormData({...formData, commissionStatus: e.target.value})} />
                </div>
              </div>
            </section>
          </div>

          <div className="mt-12 pt-8 border-t border-slate-100 flex gap-4">
            <button type="submit" className="flex-1 py-5 bg-black text-[#ffcb05] rounded-3xl text-[10px] font-black uppercase tracking-widest hover:bg-[#ed1c24] hover:text-white transition-all shadow-2xl">
              Save Follow-up
            </button>
            <button type="button" onClick={() => setShowAdd(false)} className="px-12 py-5 bg-slate-100 text-slate-400 rounded-3xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-200 transition-all">
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="bg-white rounded-[48px] border border-slate-200 shadow-sm overflow-x-auto custom-scrollbar">
          <table className="w-full text-left min-w-[2000px]">
            <thead className="bg-slate-900 text-white/50 text-[8px] font-black uppercase tracking-widest">
              <tr>
                <th className="px-6 py-5">REG NO</th>
                <th className="px-6 py-5">COMBINED CODE</th>
                <th className="px-6 py-5">STATUS</th>
                <th className="px-6 py-5">BUYER</th>
                <th className="px-6 py-5">SELLER</th>
                <th className="px-6 py-5">FINANCE CO</th>
                <th className="px-6 py-5">VEHICLE</th>
                <th className="px-6 py-5">START DATE</th>
                <th className="px-6 py-5">COMMISSION</th>
                <th className="px-6 py-5 text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-bold text-[10px]">
              {followups.map(f => (
                <tr key={f.id} className="hover:bg-slate-50 transition-all group cursor-pointer" onClick={() => setSelectedFollowup(f)}>
                  <td className="px-6 py-5 text-black font-black uppercase">{f.regNumber}</td>
                  <td className="px-6 py-5">
                    <span className="px-2 py-1 bg-black text-[#ffcb05] rounded-lg text-[8px] font-black tracking-widest">
                      {f.combined_code || 'N/A'}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <span className="px-2 py-1 bg-slate-100 rounded-lg text-[8px] uppercase">{f.activeStatus}</span>
                  </td>
                  <td className="px-6 py-5 text-slate-900">{f.buyerName}</td>
                  <td className="px-6 py-5 text-slate-900">{f.sellerName}</td>
                  <td className="px-6 py-5 text-[#ed1c24]">{f.financeCompanyName}</td>
                  <td className="px-6 py-5 text-slate-600">{f.vehicleName || f.make}</td>
                  <td className="px-6 py-5 text-slate-600">{f.startDate}</td>
                  <td className="px-6 py-5 text-emerald-600 font-black">₹{f.commissionAmount.toLocaleString()}</td>
                  <td className="px-6 py-5 text-right" onClick={e => e.stopPropagation()}>
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => setSelectedFollowup(f)} className="p-2 bg-slate-100 rounded-xl hover:bg-black hover:text-white transition-all"><Icons.Dashboard /></button>
                      <button onClick={() => handleDelete(f.id)} className="p-2 bg-red-50 text-[#ed1c24] rounded-xl hover:bg-[#ed1c24] hover:text-white transition-all"><Icons.Delete /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {followups.length === 0 && (
                <tr>
                  <td colSpan={9} className="px-8 py-24 text-center text-slate-200 font-black uppercase tracking-[0.5em]">No Finance Follow-ups Found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Detail Modal */}
      {selectedFollowup && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-5xl rounded-[48px] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="p-10 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-black text-[#ffcb05] rounded-2xl flex items-center justify-center font-black text-xs shadow-lg">
                  {selectedFollowup.regNumber.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <h3 className="text-2xl font-black text-black uppercase tracking-tighter">{selectedFollowup.regNumber}</h3>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Follow-up ID: {selectedFollowup.id}</p>
                </div>
              </div>
              <button onClick={() => setSelectedFollowup(null)} className="w-12 h-12 bg-white border border-slate-200 rounded-2xl flex items-center justify-center hover:bg-black hover:text-white transition-all shadow-sm">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            
            <div className="p-10 max-h-[70vh] overflow-y-auto custom-scrollbar space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="p-6 bg-slate-50 border border-slate-100 rounded-3xl">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3">Buyer Details</p>
                  <div className="space-y-2">
                    <p className="text-xs font-black text-black flex justify-between">Name: <span>{selectedFollowup.buyerName}</span></p>
                    <p className="text-xs font-black text-black flex justify-between">Phone: <span>{selectedFollowup.buyerNumber}</span></p>
                    <p className="text-xs font-black text-black flex justify-between">Docs: <span>{selectedFollowup.buyerDocumentIssued}</span></p>
                  </div>
                </div>
                <div className="p-6 bg-slate-50 border border-slate-100 rounded-3xl">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3">Seller Details</p>
                  <div className="space-y-2">
                    <p className="text-xs font-black text-black flex justify-between">Name: <span>{selectedFollowup.sellerName}</span></p>
                    <p className="text-xs font-black text-black flex justify-between">Phone: <span>{selectedFollowup.sellerNumber}</span></p>
                    <p className="text-xs font-black text-black flex justify-between">Docs: <span>{selectedFollowup.sellerDocumentIssued}</span></p>
                  </div>
                </div>
                <div className="p-6 bg-slate-50 border border-slate-100 rounded-3xl">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3">Finance Partner</p>
                  <div className="space-y-2">
                    <p className="text-xs font-black text-black flex justify-between">Company: <span className="text-[#ed1c24]">{selectedFollowup.financeCompanyName}</span></p>
                    <p className="text-xs font-black text-black flex justify-between">Contact: <span>{selectedFollowup.contactName}</span></p>
                    <p className="text-xs font-black text-black flex justify-between">Interest: <span>{selectedFollowup.interest}%</span></p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white border-2 border-slate-100 rounded-[40px] overflow-hidden shadow-sm">
                  <div className="bg-black p-6">
                    <h4 className="text-xs font-black text-[#ffcb05] uppercase tracking-widest">Vehicle & Agreement</h4>
                  </div>
                  <div className="p-8 space-y-4">
                    <p className="text-xs font-black text-black flex justify-between uppercase">Vehicle: <span>{selectedFollowup.vehicleName} ({selectedFollowup.make})</span></p>
                    <p className="text-xs font-black text-black flex justify-between uppercase">Wheeler: <span>{selectedFollowup.wheeler}</span></p>
                    <p className="text-xs font-black text-black flex justify-between uppercase">Agreement Date: <span>{selectedFollowup.agreementDate}</span></p>
                    <p className="text-xs font-black text-black flex justify-between uppercase">Start Date: <span>{selectedFollowup.startDate}</span></p>
                    <p className="text-xs font-black text-black flex justify-between uppercase">End Date: <span>{selectedFollowup.endDate}</span></p>
                  </div>
                </div>
                <div className="bg-white border-2 border-slate-100 rounded-[40px] overflow-hidden shadow-sm">
                  <div className="bg-[#ed1c24] p-6">
                    <h4 className="text-xs font-black text-white uppercase tracking-widest">Commercials & Status</h4>
                  </div>
                  <div className="p-8 space-y-4">
                    <p className="text-xs font-black text-black flex justify-between uppercase">Commission: <span className="text-emerald-600">₹{selectedFollowup.commissionAmount}</span></p>
                    <p className="text-xs font-black text-black flex justify-between uppercase">Status: <span>{selectedFollowup.commissionStatus}</span></p>
                    <p className="text-xs font-black text-black flex justify-between uppercase">IDV: <span>{selectedFollowup.idv}%</span></p>
                    <p className="text-xs font-black text-black flex justify-between uppercase">Loan Type: <span>{selectedFollowup.loanType}</span></p>
                    <p className="text-xs font-black text-black flex justify-between uppercase">Process Time: <span>{selectedFollowup.processTime}</span></p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 p-10 rounded-[40px] grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="space-y-2">
                  <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Buyer Remarks</p>
                  <p className="text-xs font-bold text-slate-600 italic">"{selectedFollowup.buyerRemarks || 'N/A'}"</p>
                </div>
                <div className="space-y-2">
                  <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Seller Remarks</p>
                  <p className="text-xs font-bold text-slate-600 italic">"{selectedFollowup.sellerRemarks || 'N/A'}"</p>
                </div>
                <div className="space-y-2">
                  <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Finance Remarks</p>
                  <p className="text-xs font-bold text-slate-600 italic">"{selectedFollowup.financeRemarks || 'N/A'}"</p>
                </div>
              </div>
            </div>
            
            <div className="p-10 bg-slate-50 border-t border-slate-100 flex justify-end gap-4">
              <button onClick={() => setSelectedFollowup(null)} className="px-10 py-4 bg-black text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-[#ed1c24] transition-all shadow-lg">Close Details</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VehicleFinanceFollowupRegistry;
