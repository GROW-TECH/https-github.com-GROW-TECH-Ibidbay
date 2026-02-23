
import React, { useState, useEffect, Fragment } from 'react';
import { SellerLead } from '../types';
import { Api } from '../services/api';
import { Icons, DISTRICT_CODES, VEHICLE_CODES, ROLE_CODES } from '../src/constants';

const SellerLeadForm: React.FC = () => {
  const [leads, setLeads] = useState<SellerLead[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [selectedLead, setSelectedLead] = useState<SellerLead | null>(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [leadToDelete, setLeadToDelete] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<SellerLead>>({
    date: new Date().toISOString().split('T')[0],
    revisit: '',
    name: '',
    mobile: '',
    gmail: '',
    district: '',
    district_code: '',
    vehicle_code: '',
    role_code: '',
    combined_code: '',
    area: '',
    segment: '',
    vehicle: '',
    rNumber: '',
    year: new Date().getFullYear(),
    to: '',
    brand: '',
    vehicleName: '',
    fuel: '',
    budget: 0,
    notes: ''
  });

  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    const loadLeads = async () => {
      setLeads(await Api.sellerLeads.list());
    };
    loadLeads();
  }, []);

  const handleEdit = (lead: SellerLead) => {
    setFormData(lead);
    setEditingId(lead.id);
    setShowAdd(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.mobile) {
      return alert("Name and Mobile are mandatory fields.");
    }

    try {
      // Auto-generate codes
      const dCode = formData.district_code || DISTRICT_CODES[formData.district || ''] || 'XX';
      
      // Determine vehicle type for code
      let vType = 'CAR';
      const vInput = (formData.vehicleName || formData.vehicle || '').toLowerCase();
      if (vInput.includes('bike')) vType = 'VC';
      else if (vInput.includes('auto')) vType = 'AUT';
      else if (vInput.includes('jcb')) vType = 'JCB';
      else if (vInput.includes('truck')) vType = 'MTK';
      const vCode = formData.vehicle_code || VEHICLE_CODES[vType] || vType;

      // Determine role for code
      const rCode = formData.role_code || ROLE_CODES['Seller'] || 'SLR';

      const combined = `${dCode}-${vCode}-${rCode}`;

      if (editingId) {
        const updatedLeads = await Api.sellerLeads.update(editingId, {
          ...formData,
          district_code: dCode,
          vehicle_code: vCode,
          role_code: rCode,
          combined_code: combined
        });
        setLeads(updatedLeads);
        alert("Seller Lead updated successfully!");
      } else {
        const newLead: SellerLead = {
          ...formData as SellerLead,
          id: `SL-${Date.now()}`,
          district_code: dCode,
          vehicle_code: vCode,
          role_code: rCode,
          combined_code: combined,
          createdAt: new Date().toISOString()
        };
        const updatedLeads = await Api.sellerLeads.add(newLead);
        setLeads(updatedLeads);
        alert("Seller Lead saved successfully!");
      }
      
      setShowAdd(false);
      setEditingId(null);
      // Reset form
      setFormData({
        date: new Date().toISOString().split('T')[0],
        revisit: '',
        name: '',
        mobile: '',
        gmail: '',
        district: '',
        district_code: '',
        vehicle_code: '',
        role_code: '',
        combined_code: '',
        area: '',
        segment: '',
        vehicle: '',
        rNumber: '',
        year: new Date().getFullYear(),
        to: '',
        brand: '',
        vehicleName: '',
        fuel: '',
        budget: 0,
        notes: ''
      });
    } catch (error: any) {
      alert(`Failed to save Seller Lead: ${error.message}`);
    }
  };

  const handleDelete = (id: string) => {
    setLeadToDelete(id);
    setShowConfirmDialog(true);
  };

  const confirmDelete = async () => {
    if (leadToDelete) {
      const updated = await Api.sellerLeads.delete(leadToDelete);
      setLeads(updated);
      setLeadToDelete(null);
      setShowConfirmDialog(false);
    }
  };

  const inputClass = "w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none text-xs font-bold focus:border-black transition-all";
  const labelClass = "text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1 block";

  return (
    <Fragment>
      <div className="space-y-6 animate-in fade-in duration-500">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-black tracking-tighter uppercase">Seller Registry</h2>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.2em] mt-1">Lead Management & Vehicle Acquisition</p>
        </div>
        {!showAdd && (
          <button 
            onClick={() => setShowAdd(true)}
            className="flex items-center gap-2 px-6 py-3 bg-black text-[#ffcb05] rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-[#ed1c24] hover:text-white transition-all shadow-xl"
          >
            <Icons.Add /> Add New Seller
          </button>
        )}
      </header>

      {showAdd ? (
        <form onSubmit={handleSubmit} className="bg-white p-10 rounded-[48px] border-2 border-slate-100 shadow-2xl animate-in slide-in-from-top-4">
          <div className="flex justify-between items-center mb-10 border-b border-slate-100 pb-4">
            <h3 className="text-sm font-black uppercase text-black">{editingId ? 'Edit' : 'Register'} Seller Lead</h3>
            <button type="button" onClick={() => { setShowAdd(false); setEditingId(null); }} className="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-black">Back to Registry</button>
          </div>
          
          <div className="space-y-12">
            {/* Seller Details */}
            <section>
              <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#ed1c24] rounded-full"></span>
                Seller Identity
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="space-y-1">
                  <label className={labelClass}>Date</label>
                  <input type="date" className={inputClass} value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Revisit</label>
                  <input type="text" className={inputClass} placeholder="Revisit Date/Notes" value={formData.revisit} onChange={e => setFormData({...formData, revisit: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Name</label>
                  <input type="text" className={inputClass} placeholder="Full Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Mobile</label>
                  <input type="text" className={inputClass} placeholder="10-digit mobile" value={formData.mobile} onChange={e => setFormData({...formData, mobile: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Gmail</label>
                  <input type="email" className={inputClass} placeholder="email@gmail.com" value={formData.gmail} onChange={e => setFormData({...formData, gmail: e.target.value})} />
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
                  <label className={labelClass}>Area</label>
                  <input type="text" className={inputClass} placeholder="Area/Locality" value={formData.area} onChange={e => setFormData({...formData, area: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Segment</label>
                  <input type="text" className={inputClass} placeholder="Market Segment" value={formData.segment} onChange={e => setFormData({...formData, segment: e.target.value})} />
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
                  <label className={labelClass}>Vehicle</label>
                  <input type="text" className={inputClass} placeholder="Vehicle Type" value={formData.vehicle} onChange={e => setFormData({...formData, vehicle: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>R-Number</label>
                  <input type="text" className={inputClass} placeholder="Registration Number" value={formData.rNumber} onChange={e => setFormData({...formData, rNumber: e.target.value})} />
                </div>
              </div>
            </section>

            {/* Vehicle Details */}
            <section>
              <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#ffcb05] rounded-full"></span>
                Vehicle Specifications
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="space-y-1">
                  <label className={labelClass}>Year</label>
                  <input type="number" className={inputClass} value={formData.year} onChange={e => setFormData({...formData, year: Number(e.target.value)})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>To</label>
                  <input type="text" className={inputClass} placeholder="Destination/Usage" value={formData.to} onChange={e => setFormData({...formData, to: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Brand</label>
                  <input type="text" className={inputClass} placeholder="e.g. Tata, Honda" value={formData.brand} onChange={e => setFormData({...formData, brand: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Vehicle Name</label>
                  <input type="text" className={inputClass} placeholder="Model Name" value={formData.vehicleName} onChange={e => setFormData({...formData, vehicleName: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Fuel</label>
                  <select className={inputClass} value={formData.fuel} onChange={e => setFormData({...formData, fuel: e.target.value})}>
                    <option value="">Select Fuel</option>
                    <option value="Petrol">Petrol</option>
                    <option value="Diesel">Diesel</option>
                    <option value="Electric">Electric</option>
                    <option value="CNG">CNG</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>Budget</label>
                  <input type="number" className={inputClass} placeholder="Expected Price" value={formData.budget} onChange={e => setFormData({...formData, budget: Number(e.target.value)})} />
                </div>
                <div className="md:col-span-2 space-y-1">
                  <label className={labelClass}>Notes</label>
                  <textarea className={`${inputClass} h-[52px] resize-none`} placeholder="Additional remarks..." value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} />
                </div>
              </div>
            </section>
          </div>

          <div className="mt-12 pt-8 border-t border-slate-100 flex gap-4">
            <button type="submit" className="flex-1 py-5 bg-black text-[#ffcb05] rounded-3xl text-[10px] font-black uppercase tracking-widest hover:bg-[#ed1c24] hover:text-white transition-all shadow-2xl">
              {editingId ? 'Update' : 'Save'} Seller Lead
            </button>
            <button type="button" onClick={() => { setShowAdd(false); setEditingId(null); }} className="px-12 py-5 bg-slate-100 text-slate-400 rounded-3xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-200 transition-all">
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="bg-white rounded-[48px] border border-slate-200 shadow-sm overflow-x-auto custom-scrollbar">
          <table className="w-full text-left min-w-[1200px]">
            <thead className="bg-slate-900 text-white/50 text-[8px] font-black uppercase tracking-widest">
              <tr>
                <th className="px-6 py-5">DATE</th>
                <th className="px-6 py-5">REVISIT DATE</th>
                <th className="px-6 py-5">NAME</th>
                <th className="px-6 py-5">COMBINED CODE</th>
                <th className="px-6 py-5">MOBILE</th>
                <th className="px-6 py-5">DISTRICT</th>
                <th className="px-6 py-5">AREA</th>
                <th className="px-6 py-5">SEGMENT</th>
                <th className="px-6 py-5">VEHICLE</th>
                <th className="px-6 py-5">BUDGET</th>
                <th className="px-6 py-5 text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-bold text-[10px]">
              {leads.map(lead => (
                <tr key={lead.id} className="hover:bg-slate-50 transition-all group cursor-pointer" onClick={() => setSelectedLead(lead)}>
                  <td className="px-6 py-5 text-slate-900">{lead.date}</td>
                  <td className="px-6 py-5 text-[#ed1c24]">{lead.revisit || 'N/A'}</td>
                  <td className="px-6 py-5 text-black font-black uppercase">{lead.name}</td>
                  <td className="px-6 py-5">
                    <span className="px-2 py-1 bg-black text-[#ffcb05] rounded-lg text-[8px] font-black tracking-widest">
                      {lead.combined_code || 'N/A'}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-slate-600">{lead.mobile}</td>
                  <td className="px-6 py-5 text-slate-600">{lead.district}</td>
                  <td className="px-6 py-5 text-slate-400">{lead.area}</td>
                  <td className="px-6 py-5"><span className="px-2 py-1 bg-slate-100 rounded-lg text-[8px]">{lead.segment}</span></td>
                  <td className="px-6 py-5 text-slate-900">{lead.vehicleName || lead.vehicle}</td>
                  <td className="px-6 py-5 text-emerald-600">₹{lead.budget.toLocaleString()}</td>
                  <td className="px-6 py-5 text-right" onClick={e => e.stopPropagation()}>
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => handleEdit(lead)} className="p-2 bg-slate-100 rounded-xl hover:bg-black hover:text-white transition-all"><Icons.Edit /></button>
                      <button onClick={() => setSelectedLead(lead)} className="p-2 bg-slate-100 rounded-xl hover:bg-black hover:text-white transition-all"><Icons.Dashboard /></button>
                      <button onClick={() => handleDelete(lead.id)} className="p-2 bg-red-50 text-[#ed1c24] rounded-xl hover:bg-[#ed1c24] hover:text-white transition-all"><Icons.Delete /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {leads.length === 0 && (
                <tr>
                  <td colSpan={10} className="px-8 py-24 text-center text-slate-200 font-black uppercase tracking-[0.5em]">No Seller Leads Found</td>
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
                  {selectedLead.name.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <h3 className="text-2xl font-black text-black uppercase tracking-tighter">{selectedLead.name}</h3>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Lead ID: {selectedLead.id}</p>
                </div>
              </div>
              <button onClick={() => setSelectedLead(null)} className="w-12 h-12 bg-white border border-slate-200 rounded-2xl flex items-center justify-center hover:bg-black hover:text-white transition-all shadow-sm">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            
            <div className="p-10 max-h-[70vh] overflow-y-auto custom-scrollbar space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="p-6 bg-slate-50 border border-slate-100 rounded-3xl">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3">Contact Info</p>
                  <div className="space-y-2">
                    <p className="text-xs font-black text-black flex justify-between">Mobile: <span>{selectedLead.mobile}</span></p>
                    <p className="text-xs font-black text-black flex justify-between">Email: <span className="lowercase">{selectedLead.gmail || 'N/A'}</span></p>
                    <p className="text-xs font-black text-black flex justify-between">District: <span>{selectedLead.district}</span></p>
                  </div>
                </div>
                <div className="p-6 bg-slate-50 border border-slate-100 rounded-3xl">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3">Lead Status</p>
                  <div className="space-y-2">
                    <p className="text-xs font-black text-black flex justify-between">Date: <span>{selectedLead.date}</span></p>
                    <p className="text-xs font-black text-black flex justify-between">Revisit: <span className="text-[#ed1c24]">{selectedLead.revisit || 'N/A'}</span></p>
                    <p className="text-xs font-black text-black flex justify-between">Segment: <span>{selectedLead.segment}</span></p>
                  </div>
                </div>
                <div className="p-6 bg-slate-50 border border-slate-100 rounded-3xl">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3">Financials</p>
                  <div className="space-y-2">
                    <p className="text-xs font-black text-black flex justify-between">Budget: <span className="text-emerald-600 font-black">₹{selectedLead.budget.toLocaleString()}</span></p>
                    <p className="text-xs font-black text-black flex justify-between">Created: <span>{new Date(selectedLead.createdAt).toLocaleDateString()}</span></p>
                  </div>
                </div>
              </div>

              <div className="bg-white border-2 border-slate-100 rounded-[40px] overflow-hidden shadow-sm">
                <div className="bg-black p-6">
                  <h4 className="text-xs font-black text-[#ffcb05] uppercase tracking-widest">Vehicle Specifications</h4>
                </div>
                <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Brand</p>
                        <p className="text-sm font-black text-black">{selectedLead.brand}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Model</p>
                        <p className="text-sm font-black text-black">{selectedLead.vehicleName}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Year</p>
                        <p className="text-sm font-black text-black">{selectedLead.year}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Fuel</p>
                        <p className="text-sm font-black text-black">{selectedLead.fuel}</p>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Registration No.</p>
                      <p className="text-sm font-black text-[#ed1c24]">{selectedLead.rNumber}</p>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="space-y-1">
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Notes / Remarks</p>
                      <p className="text-xs font-bold text-slate-600 leading-relaxed italic">"{selectedLead.notes || 'No additional notes provided.'}"</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Area / Location</p>
                      <p className="text-sm font-black text-black">{selectedLead.area}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-10 bg-slate-50 border-t border-slate-100 flex justify-end gap-4">
              <button onClick={() => setSelectedLead(null)} className="px-10 py-4 bg-black text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-[#ed1c24] transition-all shadow-lg">Close Node</button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Dialog */}
      {showConfirmDialog && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-md rounded-[48px] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="p-10 border-b border-slate-100 bg-slate-50">
              <h3 className="text-2xl font-black text-black uppercase tracking-tighter mb-2">Confirm Deletion</h3>
              <p className="text-sm text-slate-500">Are you sure you want to delete this seller lead? This action cannot be undone.</p>
            </div>
            <div className="p-10 flex justify-end gap-4">
              <button
                onClick={() => setShowConfirmDialog(false)}
                className="px-10 py-4 bg-slate-100 text-slate-400 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-200 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-10 py-4 bg-[#ed1c24] text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-black transition-all shadow-lg"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
      </div>
    </Fragment>
  );
};

export default SellerLeadForm;
