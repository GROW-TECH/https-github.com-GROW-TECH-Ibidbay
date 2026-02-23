
import React, { useState, useEffect } from 'react';
import { VehicleFinanceLead } from '../types';
import { Api } from '../services/api';
import { Icons, DISTRICT_CODES, VEHICLE_CODES, ROLE_CODES } from '../src/constants';

const VehicleFinanceRegistry: React.FC = () => {
  const [leads, setLeads] = useState<VehicleFinanceLead[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [selectedLead, setSelectedLead] = useState<VehicleFinanceLead | null>(null);
  const [formData, setFormData] = useState<Partial<VehicleFinanceLead>>({
    date: new Date().toISOString().split('T')[0],
    activeStatus: 'Active',
    type: 'Banking',
    companyName: '',
    contactName: '',
    designation: '',
    roleType: '',
    phoneNumber: '',
    companyNumber: '',
    email: '',
    district: '',
    district_code: '',
    vehicle_code: '',
    role_code: '',
    combined_code: '',
    place: '',
    officeAddress: '',
    processTime: '',
    model: '',
    loanType: '',
    idv: 0,
    interest: 0,
    commission: 0,
    documents: '',
    remarks: ''
  });

  useEffect(() => {
    const loadLeads = async () => {
      const data = await Api.vehicleFinanceLeads.list();
      setLeads(data);
    };
    loadLeads();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.companyName || !formData.contactName || !formData.phoneNumber) {
      return alert("Company Name, Contact Name, and Phone Number are mandatory fields.");
    }

    // Auto-generate codes
    const dCode = formData.district_code || DISTRICT_CODES[formData.district || ''] || 'XX';
    
    // Determine vehicle type for code
    let vType = 'CAR';
    const vInput = (formData.model || '').toLowerCase();
    if (vInput.includes('bike')) vType = 'VC';
    else if (vInput.includes('auto')) vType = 'AUT';
    else if (vInput.includes('jcb')) vType = 'JCB';
    else if (vInput.includes('truck')) vType = 'MTK';
    const vCode = formData.vehicle_code || VEHICLE_CODES[vType] || vType;

    // Determine role for code
    const rCode = formData.role_code || ROLE_CODES[formData.roleType || 'Financial/Loan Consultant'] || 'FNC';

    const combined = `${dCode}-${vCode}-${rCode}`;

    const newLead: VehicleFinanceLead = {
      ...formData as VehicleFinanceLead,
      id: `VFL-${Date.now()}`,
      district_code: dCode,
      vehicle_code: vCode,
      role_code: rCode,
      combined_code: combined,
      createdAt: new Date().toISOString()
    };

    try {
      const updatedLeads = await Api.vehicleFinanceLeads.add(newLead);
      setLeads(updatedLeads);
      alert("Vehicle Finance record saved successfully!");
      
      setShowAdd(false);
      // Reset form
      setFormData({
        date: new Date().toISOString().split('T')[0],
        activeStatus: 'Active',
        type: 'Banking',
        companyName: '',
        contactName: '',
        designation: '',
        phoneNumber: '',
        companyNumber: '',
        email: '',
        district: '',
        district_code: '',
        vehicle_code: '',
        role_code: '',
        combined_code: '',
        place: '',
        officeAddress: '',
        processTime: '',
        model: '',
        loanType: '',
        idv: 0,
        interest: 0,
        commission: 0,
        documents: '',
        remarks: ''
      });
    } catch (error: any) {
      alert(`Failed to save record: ${error.message}`);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this record?")) {
      const updated = await Api.vehicleFinanceLeads.delete(id);
      setLeads(updated);
    }
  };

  const inputClass = "w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none text-xs font-bold focus:border-black transition-all";
  const labelClass = "text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1 block";

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-black tracking-tighter uppercase">Vehicle Finance Hub</h2>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.2em] mt-1">Banking & Finance Partner Management</p>
        </div>
        {!showAdd && (
          <button 
            onClick={() => setShowAdd(true)}
            className="flex items-center gap-2 px-6 py-3 bg-black text-[#ffcb05] rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-[#ed1c24] hover:text-white transition-all shadow-xl"
          >
            <Icons.Add /> Add New Partner
          </button>
        )}
      </header>

      {showAdd ? (
        <form onSubmit={handleSubmit} className="bg-white p-10 rounded-[48px] border-2 border-slate-100 shadow-2xl animate-in slide-in-from-top-4">
          <div className="flex justify-between items-center mb-10 border-b border-slate-100 pb-4">
            <h3 className="text-sm font-black uppercase text-black">Vehicle Finance Registration Form</h3>
            <button type="button" onClick={() => setShowAdd(false)} className="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-black">Back to Hub</button>
          </div>
          
          <div className="space-y-12">
            {/* Partner Information */}
            <section>
              <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#ed1c24] rounded-full"></span>
                Partner Information
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="space-y-1">
                  <label className={labelClass}>Date</label>
                  <input type="date" className={inputClass} value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Active Status</label>
                  <select className={inputClass} value={formData.activeStatus} onChange={e => setFormData({...formData, activeStatus: e.target.value as any})}>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Type</label>
                  <select className={inputClass} value={formData.type} onChange={e => setFormData({...formData, type: e.target.value as any})}>
                    <option value="Banking">Banking</option>
                    <option value="Non-banking">Non-banking</option>
                    <option value="Microfinance">Microfinance</option>
                    <option value="Auto Finance">Auto Finance</option>
                    <option value="Self">Self</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Company Name</label>
                  <input type="text" className={inputClass} placeholder="e.g. HDFC Bank" value={formData.companyName} onChange={e => setFormData({...formData, companyName: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Contact Name</label>
                  <input type="text" className={inputClass} placeholder="Full Name" value={formData.contactName} onChange={e => setFormData({...formData, contactName: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Designation</label>
                  <input type="text" className={inputClass} placeholder="e.g. Manager" value={formData.designation} onChange={e => setFormData({...formData, designation: e.target.value})} />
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
                  <input type="text" className={inputClass} placeholder="Personal Phone" value={formData.phoneNumber} onChange={e => setFormData({...formData, phoneNumber: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Company Number</label>
                  <input type="text" className={inputClass} placeholder="Office Phone" value={formData.companyNumber} onChange={e => setFormData({...formData, companyNumber: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Email</label>
                  <input type="email" className={inputClass} placeholder="email@example.com" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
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
                  <input type="text" className={inputClass} placeholder="Area/Locality" value={formData.place} onChange={e => setFormData({...formData, place: e.target.value})} />
                </div>
                <div className="md:col-span-1 space-y-1">
                  <label className={labelClass}>Office Address</label>
                  <input type="text" className={inputClass} placeholder="Full Address" value={formData.officeAddress} onChange={e => setFormData({...formData, officeAddress: e.target.value})} />
                </div>
              </div>
            </section>

            {/* Loan Specifications */}
            <section>
              <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#ffcb05] rounded-full"></span>
                Loan Specifications
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="space-y-1">
                  <label className={labelClass}>Process Time</label>
                  <input type="text" className={inputClass} placeholder="e.g. 2-3 Days" value={formData.processTime} onChange={e => setFormData({...formData, processTime: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Model</label>
                  <input type="text" className={inputClass} placeholder="Vehicle Model" value={formData.model} onChange={e => setFormData({...formData, model: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Loan Type</label>
                  <select className={inputClass} value={formData.loanType} onChange={e => setFormData({...formData, loanType: e.target.value})}>
                    <option value="">Select Loan Type</option>
                    <option value="New Vehicle">New Vehicle</option>
                    <option value="Used Vehicle">Used Vehicle</option>
                    <option value="Refinance">Refinance</option>
                    <option value="Top-up">Top-up</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>IDV (%)</label>
                  <input type="number" className={inputClass} placeholder="IDV Percentage" value={formData.idv} onChange={e => setFormData({...formData, idv: Number(e.target.value)})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Interest (%)</label>
                  <input type="number" step="0.01" className={inputClass} placeholder="Interest Rate" value={formData.interest} onChange={e => setFormData({...formData, interest: Number(e.target.value)})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Commission</label>
                  <input type="number" className={inputClass} placeholder="Commission Amount" value={formData.commission} onChange={e => setFormData({...formData, commission: Number(e.target.value)})} />
                </div>
                <div className="md:col-span-2 space-y-1">
                  <label className={labelClass}>Documents Required</label>
                  <input type="text" className={inputClass} placeholder="e.g. Aadhaar, PAN, Bank Statement" value={formData.documents} onChange={e => setFormData({...formData, documents: e.target.value})} />
                </div>
                <div className="md:col-span-4 space-y-1">
                  <label className={labelClass}>Remarks</label>
                  <textarea className={`${inputClass} h-24 resize-none`} placeholder="Additional notes..." value={formData.remarks} onChange={e => setFormData({...formData, remarks: e.target.value})} />
                </div>
              </div>
            </section>
          </div>

          <div className="mt-12 pt-8 border-t border-slate-100 flex gap-4">
            <button type="submit" className="flex-1 py-5 bg-black text-[#ffcb05] rounded-3xl text-[10px] font-black uppercase tracking-widest hover:bg-[#ed1c24] hover:text-white transition-all shadow-2xl">
              Save Partner
            </button>
            <button type="button" onClick={() => setShowAdd(false)} className="px-12 py-5 bg-slate-100 text-slate-400 rounded-3xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-200 transition-all">
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="bg-white rounded-[48px] border border-slate-200 shadow-sm overflow-x-auto custom-scrollbar">
          <table className="w-full text-left min-w-[1500px]">
            <thead className="bg-slate-900 text-white/50 text-[8px] font-black uppercase tracking-widest">
              <tr>
                <th className="px-6 py-5">DATE</th>
                <th className="px-6 py-5">STATUS</th>
                <th className="px-6 py-5">COMPANY</th>
                <th className="px-6 py-5">COMBINED CODE</th>
                <th className="px-6 py-5">CONTACT</th>
                <th className="px-6 py-5">PHONE</th>
                <th className="px-6 py-5">TYPE</th>
                <th className="px-6 py-5">DISTRICT / PLACE</th>
                <th className="px-6 py-5">INTEREST / COMM.</th>
                <th className="px-6 py-5 text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-bold text-[10px]">
              {leads.map(lead => (
                <tr key={lead.id} className="hover:bg-slate-50 transition-all group cursor-pointer" onClick={() => setSelectedLead(lead)}>
                  <td className="px-6 py-5 text-slate-900">{lead.date}</td>
                  <td className="px-6 py-5">
                    <span className={`px-2 py-1 rounded-lg text-[8px] ${
                      lead.activeStatus === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {lead.activeStatus}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-black font-black uppercase">{lead.companyName}</td>
                  <td className="px-6 py-5">
                    <span className="px-2 py-1 bg-black text-[#ffcb05] rounded-lg text-[8px] font-black tracking-widest">
                      {lead.combined_code || 'N/A'}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-slate-600">{lead.contactName}</td>
                  <td className="px-6 py-5 text-slate-600">{lead.phoneNumber}</td>
                  <td className="px-6 py-5 uppercase">
                    <span className="px-2 py-1 bg-slate-100 rounded-lg text-[8px]">{lead.type}</span>
                  </td>
                  <td className="px-6 py-5 text-slate-600">
                    {lead.district} <span className="text-slate-300 mx-1">/</span> {lead.place}
                  </td>
                  <td className="px-6 py-5 text-slate-900">
                    {lead.interest}% <span className="text-slate-300 mx-1">/</span> ₹{lead.commission}
                  </td>
                  <td className="px-6 py-5 text-right" onClick={e => e.stopPropagation()}>
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => setSelectedLead(lead)} className="p-2 bg-slate-100 rounded-xl hover:bg-black hover:text-white transition-all"><Icons.Dashboard /></button>
                      <button onClick={() => handleDelete(lead.id)} className="p-2 bg-red-50 text-[#ed1c24] rounded-xl hover:bg-[#ed1c24] hover:text-white transition-all"><Icons.Delete /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {leads.length === 0 && (
                <tr>
                  <td colSpan={9} className="px-8 py-24 text-center text-slate-200 font-black uppercase tracking-[0.5em]">No Finance Partners Found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Detail Modal */}
      {selectedLead && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-4xl rounded-[48px] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="p-10 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-black text-[#ffcb05] rounded-2xl flex items-center justify-center font-black text-xs shadow-lg">
                  {selectedLead.companyName.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <h3 className="text-2xl font-black text-black uppercase tracking-tighter">{selectedLead.companyName}</h3>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Partner ID: {selectedLead.id}</p>
                </div>
              </div>
              <button onClick={() => setSelectedLead(null)} className="w-12 h-12 bg-white border border-slate-200 rounded-2xl flex items-center justify-center hover:bg-black hover:text-white transition-all shadow-sm">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            
            <div className="p-10 max-h-[70vh] overflow-y-auto custom-scrollbar space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="p-6 bg-slate-50 border border-slate-100 rounded-3xl">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3">Contact Details</p>
                  <div className="space-y-2">
                    <p className="text-xs font-black text-black flex justify-between">Contact: <span>{selectedLead.contactName}</span></p>
                    <p className="text-xs font-black text-black flex justify-between">Phone: <span>{selectedLead.phoneNumber}</span></p>
                    <p className="text-xs font-black text-black flex justify-between">Email: <span className="lowercase">{selectedLead.email || 'N/A'}</span></p>
                    <p className="text-xs font-black text-black flex justify-between">District: <span>{selectedLead.district}</span></p>
                  </div>
                </div>
                <div className="p-6 bg-slate-50 border border-slate-100 rounded-3xl">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3">Partner Status</p>
                  <div className="space-y-2">
                    <p className="text-xs font-black text-black flex justify-between">Type: <span>{selectedLead.type}</span></p>
                    <p className="text-xs font-black text-black flex justify-between">Status: <span className={selectedLead.activeStatus === 'Active' ? 'text-emerald-500' : 'text-red-500'}>{selectedLead.activeStatus}</span></p>
                    <p className="text-xs font-black text-black flex justify-between">Joined: <span>{selectedLead.date}</span></p>
                  </div>
                </div>
                <div className="p-6 bg-slate-50 border border-slate-100 rounded-3xl">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3">Commercials</p>
                  <div className="space-y-2">
                    <p className="text-xs font-black text-black flex justify-between">Interest: <span>{selectedLead.interest}%</span></p>
                    <p className="text-xs font-black text-black flex justify-between">Commission: <span className="text-emerald-600 font-black">₹{selectedLead.commission}</span></p>
                    <p className="text-xs font-black text-black flex justify-between">IDV: <span>{selectedLead.idv}%</span></p>
                  </div>
                </div>
              </div>

              <div className="bg-white border-2 border-slate-100 rounded-[40px] overflow-hidden shadow-sm">
                <div className="bg-black p-6">
                  <h4 className="text-xs font-black text-[#ffcb05] uppercase tracking-widest">Office & Process Details</h4>
                </div>
                <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-6">
                    <div className="space-y-1">
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Office Address</p>
                      <p className="text-sm font-black text-black">{selectedLead.officeAddress}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Process Time</p>
                        <p className="text-sm font-black text-black">{selectedLead.processTime}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Loan Type</p>
                        <p className="text-sm font-black text-black">{selectedLead.loanType || 'N/A'}</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="space-y-1">
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Documents Required</p>
                      <p className="text-xs font-bold text-slate-600 leading-relaxed">{selectedLead.documents || 'No specific documents listed.'}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Remarks</p>
                      <p className="text-xs font-bold text-slate-600 leading-relaxed italic">"{selectedLead.remarks || 'No additional remarks.'}"</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-10 bg-slate-50 border-t border-slate-100 flex justify-end gap-4">
              <button onClick={() => setSelectedLead(null)} className="px-10 py-4 bg-black text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-[#ed1c24] transition-all shadow-lg">Close Details</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VehicleFinanceRegistry;
