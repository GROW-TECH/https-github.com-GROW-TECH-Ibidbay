
import React, { useState, useEffect, useMemo, createContext, useContext } from 'react';
import { INITIAL_DISTRICT_CODES } from './constants';

interface DistrictContextType {
  districtCodes: Record<string, string>;
  addDistrict: (name: string) => void;
}

export const DistrictContext = createContext<DistrictContextType | undefined>(undefined);
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import InventoryManagement from './components/InventoryManagement';
import Marketplace from './components/Marketplace';
import UserManagement from './components/UserManagement';
import FollowUpCRM from './components/FollowUpCRM';
import YardManagement from './components/YardManagement';
import AppointmentTab from './components/AppointmentTab';
import AttendanceModule from './components/AttendanceModule';
import InsuranceNode from './components/InsuranceNode';
import FinanceModule from './components/FinanceModule';
import CatalogManagement from './components/CatalogManagement';
import DealMaster from './components/DealMaster';
import SellerLeadForm from './components/SellerLeadForm';
import VehicleBuyerSellerRegistry from './components/VehicleBuyerSellerRegistry';
import CommercialVehicleRegistry from './components/CommercialVehicleRegistry';
import HeavyVehicleRegistry from './components/HeavyVehicleRegistry';
import PowerTruckRegistry from './components/PowerTruckRegistry';
import FieldMarketingRegistry from './components/FieldMarketingRegistry';
import VehicleFinanceRegistry from './components/VehicleFinanceRegistry';
import VehicleFinanceFollowupRegistry from './components/VehicleFinanceFollowupRegistry';
import Auth from './components/Auth';
import { Api } from './services/api';
import { Product, Order, User, Enquiry, FollowUp, AttendanceRecord, Appointment, Yard, DealRecord } from './types';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Data State
  const [products, setProducts] = useState<Product[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [followups, setFollowups] = useState<FollowUp[]>([]);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [yards, setYards] = useState<Yard[]>([]);
  const [deals, setDeals] = useState<DealRecord[]>([]);
  const [districtCodes, setDistrictCodes] = useState<Record<string, string>>(INITIAL_DISTRICT_CODES);

  const addDistrict = (name: string) => {
    const generateCode = (districtName: string): string => {
      let code = districtName.substring(0, 2).toUpperCase();
      let counter = 0;
      while (Object.values(districtCodes).includes(code)) {
        code = districtName.substring(0, 1).toUpperCase() + String.fromCharCode('A'.charCodeAt(0) + counter);
        counter++;
        if (counter > 25) { // Prevent infinite loop for very long collisions
          code = districtName.substring(0, 2).toUpperCase() + Math.random().toString(36).substring(2, 4).toUpperCase();
          break;
        }
      }
      return code;
    };

    const newCode = generateCode(name);
    setDistrictCodes(prev => ({ ...prev, [name]: newCode }));
  };

  useEffect(() => {
    const loadData = async () => {
      const [p, u, o, e, f, a, app, y, d] = await Promise.all([
        Api.products.list(),
        Api.users.list(),
        Api.orders.list(),
        Api.enquiries.list(),
        Api.followups.list(),
        Api.attendance.list(),
        Api.appointments.list(),
        Api.yards.list(),
        Api.deals.list()
      ]);
      setProducts(p);
      setUsers(u);
      setOrders(o);
      setEnquiries(e);
      setFollowups(f);
      setAttendance(a);
      setAppointments(app);
      setYards(y);
      setDeals(d);
    };
    loadData();
  }, []);

  const isAdmin = currentUser?.role === 'ADMIN';
  const isEmployee = currentUser?.role === 'EMPLOYEE' || currentUser?.role === 'MARKETING';

  // Derived Filtered Data for Security/Privacy
  const filteredOrders = useMemo(() => {
    if (isAdmin) return orders;
    return orders.filter(o => o.sellerId === currentUser?.id || o.buyerId === currentUser?.id);
  }, [orders, isAdmin, currentUser]);

  const filteredFollowups = useMemo(() => {
    if (isAdmin) return followups;
    return followups.filter(f => f.employeeId === currentUser?.id);
  }, [followups, isAdmin, currentUser]);

  const filteredDeals = useMemo(() => {
    if (isAdmin) return deals;
    return deals.filter(d => d.employeeId === currentUser?.id);
  }, [deals, isAdmin, currentUser]);

  const filteredAppointments = useMemo(() => {
    if (isAdmin) return appointments;
    return appointments.filter(a => a.employeeId === currentUser?.id);
  }, [appointments, isAdmin, currentUser]);

  const filteredAttendance = useMemo(() => {
    if (isAdmin) return attendance;
    return attendance.filter(h => h.userId === currentUser?.id);
  }, [attendance, isAdmin, currentUser]);

  const filteredEnquiries = useMemo(() => {
    if (isAdmin) return enquiries;
    const myFollowupEnquiryIds = new Set(filteredFollowups.map(f => f.enquiryId));
    return enquiries.filter(e => e.userId === currentUser?.id || myFollowupEnquiryIds.has(e.id));
  }, [enquiries, isAdmin, currentUser, filteredFollowups]);

  const filteredUsers = useMemo(() => {
    if (isAdmin) return users;
    const activeBuyerIds = new Set(filteredFollowups.map(f => f.clientId));
    const activeDealBuyerIds = new Set(filteredDeals.map(d => d.buyerNumber));
    return users.filter(u => u.id === currentUser?.id || activeBuyerIds.has(u.id) || activeDealBuyerIds.has(u.id));
  }, [users, isAdmin, currentUser, filteredFollowups, filteredDeals]);


  if (!currentUser) {
    return <Auth onLogin={setCurrentUser} />;
  }

  const handleClockAction = async (km: number) => {
    const today = new Date().toISOString().split('T')[0];
    const existing = attendance.find(r => r.userId === currentUser.id && r.date === today);
    
    try {
      if (!existing) {
        const record: AttendanceRecord = { id: `AT-${Date.now()}`, userId: currentUser.id, userName: currentUser.name, date: today, clockIn: new Date().toLocaleTimeString(), startKm: km, petrolRate: 5 };
        const updated = await Api.attendance.add(record);
        setAttendance(updated);
        alert("Shift Clocked-In successfully");
      } else if (!existing.clockOut) {
        const updated = await Api.attendance.update(existing.id, { clockOut: new Date().toLocaleTimeString(), endKm: km });
        setAttendance(updated);
        alert("Shift Clocked-Out. KM logs calculated.");
      }
    } catch (error: any) {
      alert(`Attendance action failed: ${error.message}`);
    }
  };

  const approveOrder = async (orderId: string) => {
    const updated = await Api.orders.updateStatus(orderId, 'COMPLETED');
    setOrders(updated);
    alert("Enterprise Deal Finalized and Approved.");
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard orders={filteredOrders} products={products} users={filteredUsers} />;
      case 'catalog': return <CatalogManagement isAdmin={isAdmin} />;
      case 'deals': return (
        <DealMaster 
          deals={filteredDeals} 
          isAdmin={isAdmin} 
          currentUserId={currentUser.id}
          onAdd={async d => setDeals(await Api.deals.add(d))}
          onUpdate={async (id, up) => setDeals(await Api.deals.update(id, up))}
          onDelete={async id => setDeals(await Api.deals.delete(id))}
        />
      );
      case 'add-seller': return <SellerLeadForm />;
      case 'vbs-registry': return <VehicleBuyerSellerRegistry />;
      case 'cv-registry': return <CommercialVehicleRegistry />;
      case 'hv-registry': return <HeavyVehicleRegistry />;
      case 'pt-registry': return <PowerTruckRegistry />;
      case 'field-marketing': return <FieldMarketingRegistry />;
      case 'vehicle-finance': return <VehicleFinanceRegistry />;
      case 'finance-followups': return <VehicleFinanceFollowupRegistry />;
      case 'inventory': return (
        <InventoryManagement 
          products={products} 
          isAdmin={isAdmin} 
          onAdd={async p => setProducts(await Api.products.add(p))} 
          onUpdate={async (id, up) => setProducts(await Api.products.update(id, up))} 
          onDelete={async id => setProducts(await Api.products.delete(id))} 
        />
      );
      case 'yard': return (
        <YardManagement 
          yards={yards} 
          products={products} 
          users={filteredUsers} 
          isAdmin={isAdmin} 
          onAdd={async y => setYards(await Api.yards.add(y))}
          onUpdate={async (id, up) => setYards(await Api.yards.update(id, up))}
          onDelete={async id => setYards(await Api.yards.delete(id))}
        />
      );
      case 'attendance': return <AttendanceModule user={currentUser} history={filteredAttendance} isAdmin={isAdmin} onClockAction={handleClockAction} />;
      case 'appointments': return (
        <AppointmentTab 
          appointments={filteredAppointments} 
          users={users} 
          isAdmin={isAdmin} 
          onAdd={async a => setAppointments(await Api.appointments.add(a))} 
          onDelete={async id => setAppointments(await Api.appointments.delete(id))} 
        />
      );
      case 'insurance': return <InsuranceNode products={products} users={filteredUsers} isAdmin={isAdmin} />;
      case 'finance': return <FinanceModule orders={filteredOrders} users={filteredUsers} attendance={filteredAttendance} />;
      case 'marketplace': return (
        <Marketplace 
          products={products} 
          brands={Api.catalog.brands.list()} 
          categories={[]} 
          onOrder={async p => setOrders(await Api.orders.create({ 
            id: `IBD-${Date.now().toString(36).toUpperCase()}`, 
            buyerId: currentUser.id, 
            sellerId: p.sellerId, 
            productId: p.id, 
            amount: p.price, 
            status: 'ADMIN_APPROVAL_REQ', 
            date: new Date().toISOString().split('T')[0], 
            paymentMethod: 'CASH' 
          }))} 
        />
      );
      case 'users': return (
        <UserManagement 
          users={filteredUsers} 
          products={products} 
          isAdmin={isAdmin} 
          onAdd={async u => setUsers(await Api.users.add(u))} 
          onUpdate={async (id, up) => setUsers(await Api.users.update(id, up))} 
          onDelete={async id => setUsers(await Api.users.delete(id))} 
        />
      );
      case 'followups': return (
        <FollowUpCRM 
          followups={filteredFollowups} 
          users={users} 
          enquiries={filteredEnquiries} 
          products={products} 
          isAdmin={isAdmin} 
          onAdd={async f => setFollowups(await Api.followups.add(f))} 
          onDelete={async id => setFollowups(await Api.followups.delete(id))} 
          currentUserId={currentUser.id}
        />
      );
      case 'approvals': return (
        <div className="space-y-6">
          <header><h2 className="text-3xl font-black text-black uppercase tracking-tighter">Admin Approval Queue</h2></header>
          <div className="grid grid-cols-1 gap-4">
            {orders.filter(o => o.status === 'ADMIN_APPROVAL_REQ').map(o => (
              <div key={o.id} className="bg-white p-10 rounded-[48px] border-2 border-slate-100 flex items-center justify-between shadow-xl animate-in slide-in-from-top-4">
                 <div className="flex items-center gap-8">
                   <div className="w-16 h-16 bg-black text-[#ffcb05] rounded-[24px] flex items-center justify-center font-black text-xl shadow-lg">IB</div>
                   <div>
                     <p className="text-sm font-black text-black uppercase tracking-tight">Closed Ref: {o.id}</p>
                     <p className="text-[10px] font-bold text-[#ed1c24] uppercase mt-1">Valuation: ₹{(o.amount / 100000).toFixed(2)}L | Buyer ID: {o.buyerId}</p>
                   </div>
                 </div>
                 {isAdmin && <button onClick={() => approveOrder(o.id)} className="px-10 py-5 bg-[#ed1c24] text-white rounded-[24px] text-[10px] font-black uppercase tracking-[0.2em] hover:bg-black transition-all shadow-2xl">Final Approval</button>}
              </div>
            ))}
            {orders.filter(o => o.status === 'ADMIN_APPROVAL_REQ').length === 0 && <div className="p-24 text-center text-slate-200 font-black uppercase tracking-[0.3em] bg-white rounded-[56px] border-4 border-dashed">Pipeline Clean</div>}
          </div>
        </div>
      );
      case 'staff': return (
        <div className="space-y-6">
           <header><h2 className="text-3xl font-black text-black uppercase tracking-tighter">Workforce Hub</h2></header>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {users.filter(u => ['EMPLOYEE', 'ADMIN', 'MARKETING', 'YARD_MANAGER'].includes(u.role)).map(staff => (
                <div key={staff.id} className="bg-white p-10 rounded-[48px] border-2 border-slate-100 shadow-sm flex items-center gap-6 group hover:border-[#ffcb05] transition-all">
                  <div className="w-16 h-16 rounded-[24px] bg-black flex items-center justify-center text-[#ffcb05] font-black text-xl shadow-xl">{staff.name.charAt(0)}</div>
                  <div>
                    <p className="text-base font-black text-black uppercase">{staff.name}</p>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{staff.role}</p>
                    <p className="text-[9px] font-black text-[#ed1c24] mt-2 tracking-widest">ID: {staff.id}</p>
                  </div>
                </div>
              ))}
           </div>
        </div>
      );
      default: return <Dashboard orders={filteredOrders} products={products} users={filteredUsers} />;
    }
  };

  return (
    <DistrictContext.Provider value={{ districtCodes, addDistrict }}>
      <div className="flex h-screen bg-slate-50 overflow-hidden font-sans selection:bg-[#ffcb05] selection:text-black">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} userRole={currentUser.role} />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 flex-shrink-0 z-40">
           <div className="flex items-center gap-4">
             <span className="text-[9px] font-black text-slate-300 uppercase tracking-[0.4em]">ibdbay enterprise</span>
             <span className="text-slate-200">/</span>
             <span className="text-[9px] font-black text-[#ed1c24] uppercase tracking-[0.4em]">{activeTab.replace('_', ' ')}</span>
           </div>
           <div className="flex items-center gap-8">
              <button 
                onClick={() => setCurrentUser(null)}
                className="text-[9px] font-black text-slate-400 uppercase tracking-widest hover:text-[#ed1c24] transition-colors"
              >
                Sign Out
              </button>
              <div className="flex items-center gap-5 cursor-pointer group">
                 <div className="text-right hidden sm:block">
                   <p className="text-[10px] font-black text-black leading-none mb-1 tracking-widest uppercase">{currentUser.name}</p>
                   <p className="text-[8px] font-black text-emerald-500 uppercase tracking-[0.2em]">{currentUser.role} Node Active</p>
                 </div>
                 <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center text-[#ffcb05] text-xs font-black shadow-2xl transition-all">ib</div>
              </div>
           </div>
        </header>
        <main className="flex-1 overflow-y-auto p-12 custom-scrollbar">
          <div className="max-w-7xl mx-auto">{renderContent()}</div>
        </main>
      </div>
    </div>
  );
};

export default App;
