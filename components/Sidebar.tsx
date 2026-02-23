
import React from 'react';
import { Icons } from '../src/constants';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userRole?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, userRole = 'ADMIN' }) => {
  const isAdmin = userRole === 'ADMIN';

  const erpModules = [
    { id: 'dashboard', label: 'Command Center', icon: Icons.Dashboard },
    { id: 'inventory', label: 'Fleet Master', icon: Icons.Fleet },
    { id: 'yard', label: 'Yard Logistics', icon: Icons.Dashboard },
    { id: 'attendance', label: 'Attendance', icon: Icons.Attendance },
    { id: 'appointments', label: 'Appointments', icon: Icons.Calendar },
    { id: 'insurance', label: 'Insurance Node', icon: Icons.Insurance },
  ];

  // Finance is restricted to Admin only
  if (isAdmin) {
    erpModules.push({ id: 'finance', label: 'Business P&L', icon: Icons.Finance });
  }

  const adminModules = isAdmin ? [
    { id: 'catalog', label: 'Hierarchy Master', icon: Icons.Lock },
    { id: 'approvals', label: 'Admin Approvals', icon: Icons.Approval },
    { id: 'staff', label: 'Team Registry', icon: Icons.Staff },
  ] : [];

  const crmModules = [
    { id: 'enquiries', label: 'Lead CRM', icon: Icons.Dashboard },
    { id: 'followups', label: 'Follow-up CRM', icon: Icons.Dashboard },
    { id: 'deals', label: 'Deal Master', icon: Icons.Deal },
    { id: 'add-seller', label: 'Add Seller', icon: Icons.Add },
    { id: 'vbs-registry', label: 'Bike/Car Details', icon: Icons.Fleet },
    { id: 'cv-registry', label: 'MiniTruck(4Wheeler) & Tractor Buyer/Seller', icon: Icons.Fleet },
    { id: 'hv-registry', label: 'Heavy Truck & Eicher (Buyer/Seller)', icon: Icons.Fleet },
    { id: 'pt-registry', label: 'Power Truck (Tipper, JCB)', icon: Icons.Fleet },
    { id: 'field-marketing', label: 'Field Marketing', icon: Icons.Dashboard },
    { id: 'vehicle-finance', label: 'Vehicle Finance', icon: Icons.Finance },
    { id: 'finance-followups', label: 'Vehicle Finance Followups', icon: Icons.Approval },
  ];

  // Users/Stakeholders restricted to Admin (Employees only see them contextually in CRM)
  if (isAdmin) {
    crmModules.push({ id: 'users', label: 'Stakeholders', icon: Icons.Staff });
  }

  const IbdbayLogo = () => (
    <div className="flex flex-col items-center w-full">
      <div className="flex items-end gap-0.5 scale-90 origin-left">
        <span className="text-4xl font-black text-black leading-none -mb-1 tracking-tighter">ib</span>
        <div className="relative w-14 h-10 mb-0.5">
          <svg viewBox="0 0 100 60" className="w-full h-full">
            <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="#ffcb05" strokeWidth="12" strokeLinecap="round" />
            <g className="needle-anim">
              <path d="M 50 50 L 75 15" stroke="#ed1c24" strokeWidth="5" strokeLinecap="round" />
              <circle cx="50" cy="50" r="8" fill="#ed1c24" />
            </g>
          </svg>
        </div>
        <div className="flex items-end relative">
          <span className="text-4xl font-black text-black leading-none -mb-1 tracking-tighter">dbay</span>
          <span className="text-[10px] font-bold text-black border border-black rounded-full px-1 ml-4 mb-2">TM</span>
        </div>
      </div>
      <div className="mt-2 w-full pl-1">
        <p className="text-[11px] font-black text-[#ed1c24] tracking-[0.35em] whitespace-nowrap uppercase">DRIVE YOUR DREAM</p>
      </div>
    </div>
  );

  return (
    <aside className="w-64 bg-white h-screen flex flex-col flex-shrink-0 text-slate-500 border-r border-slate-200">
      <div className="p-6 pb-8">
        <IbdbayLogo />
      </div>
      
      <div className="flex-1 overflow-y-auto py-2 space-y-6 px-4">
        <div>
          <p className="px-3 text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Enterprise Core</p>
          <nav className="space-y-0.5">
            {erpModules.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-xs font-bold ${
                  activeTab === item.id ? 'bg-black text-white shadow-xl' : 'hover:bg-slate-50 text-slate-600'
                }`}
              >
                <div className={`${activeTab === item.id ? 'text-[#ffcb05]' : 'text-[#ed1c24]'}`}><item.icon /></div>
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        {adminModules.length > 0 && (
          <div>
            <p className="px-3 text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Governance</p>
            <nav className="space-y-0.5">
              {adminModules.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-xs font-bold ${
                    activeTab === item.id ? 'bg-[#ed1c24] text-white shadow-xl' : 'hover:bg-slate-50 text-slate-600'
                  }`}
                >
                  <div className={`${activeTab === item.id ? 'text-white' : 'text-[#ed1c24]'}`}><item.icon /></div>
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        )}

        <div>
          <p className="px-3 text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Growth Engine</p>
          <nav className="space-y-0.5">
            {crmModules.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-xs font-bold ${
                  activeTab === item.id ? 'bg-black text-white shadow-xl' : 'hover:bg-slate-50 text-slate-600'
                }`}
              >
                <div className={`${activeTab === item.id ? 'text-[#ffcb05]' : 'text-[#ed1c24]'}`}><item.icon /></div>
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="pt-4 pb-10">
          <button
            onClick={() => setActiveTab('marketplace')}
            className={`w-full flex items-center justify-center gap-2 px-4 py-4 rounded-2xl border-2 transition-all text-[10px] font-black uppercase tracking-widest ${
              activeTab === 'marketplace' ? 'bg-[#ed1c24] text-white border-[#ed1c24]' : 'border-slate-200 text-black hover:border-black'
            }`}
          >
            Public Marketplace Ads
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
