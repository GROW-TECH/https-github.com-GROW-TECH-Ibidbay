
import { Product, Order, User, Enquiry, FollowUp, Appointment, AttendanceRecord, Brand, Model, VehicleType, Yard, DealRecord, SellerLead, VehicleBuyerSellerDetail, CommercialVehicleLead, HeavyVehicleLead, PowerTruckLead, FieldMarketingLead, VehicleFinanceLead, VehicleFinanceFollowup } from '../types';
import { INITIAL_PRODUCTS, INITIAL_USERS, INITIAL_ORDERS, INITIAL_ENQUIRIES, INITIAL_FOLLOWUPS, INITIAL_APPOINTMENTS, INITIAL_ATTENDANCE, BRANDS, MODELS, INITIAL_YARDS, INITIAL_DEALS } from '../constants';

const KEYS = {
  PRODUCTS: 'ibdbay_db_products',
  USERS: 'ibdbay_db_users',
  ORDERS: 'ibdbay_db_orders',
  ENQUIRIES: 'ibdbay_db_enquiries',
  FOLLOWUPS: 'ibdbay_db_followups',
  APPOINTMENTS: 'ibdbay_db_appointments',
  ATTENDANCE: 'ibdbay_db_attendance',
  YARDS: 'ibdbay_db_yards',
  BRANDS: 'ibdbay_db_brands',
  MODELS: 'ibdbay_db_models',
  DEALS: 'ibdbay_db_deals',
  SELLER_LEADS: 'ibdbay_db_seller_leads',
  VEHICLE_BUYER_SELLER: 'ibdbay_db_vehicle_buyer_seller',
  COMMERCIAL_VEHICLE_LEADS: 'ibdbay_db_commercial_vehicle_leads',
  HEAVY_VEHICLE_LEADS: 'ibdbay_db_heavy_vehicle_leads',
  POWER_TRUCK_LEADS: 'ibdbay_db_power_truck_leads',
  FIELD_MARKETING_LEADS: 'ibdbay_db_field_marketing_leads',
  VEHICLE_FINANCE_LEADS: 'ibdbay_db_vehicle_finance_leads',
  VEHICLE_FINANCE_FOLLOWUPS: 'ibdbay_db_vehicle_finance_followups'
};

const get = (key: string, initial: any) => {
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) : initial;
};

const save = (key: string, data: any) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const Api = {
  auth: {
    login: (id: string, password?: string) => {
      const users = Api.users.list();
      const user = users.find(u => u.phone === id || u.email === id);
      if (user && (!user.password || user.password === password)) {
        return user;
      }
      return null;
    }
  },
  catalog: {
    brands: {
      list: () => get(KEYS.BRANDS, BRANDS) as Brand[],
      add: (b: Brand) => {
        const list = Api.catalog.brands.list();
        const updated = [b, ...list];
        save(KEYS.BRANDS, updated);
        return updated;
      },
      delete: (id: string) => {
        const updated = Api.catalog.brands.list().filter(b => b.id !== id);
        save(KEYS.BRANDS, updated);
        return updated;
      }
    },
    models: {
      list: () => get(KEYS.MODELS, MODELS) as Model[],
      add: (m: Model) => {
        const list = Api.catalog.models.list();
        const updated = [m, ...list];
        save(KEYS.MODELS, updated);
        return updated;
      },
      delete: (id: string) => {
        const updated = Api.catalog.models.list().filter(m => m.id !== id);
        save(KEYS.MODELS, updated);
        return updated;
      }
    }
  },
  yards: {
    list: () => get(KEYS.YARDS, INITIAL_YARDS) as Yard[],
    add: (y: Yard) => {
      const list = Api.yards.list();
      const updated = [y, ...list];
      save(KEYS.YARDS, updated);
      return updated;
    },
    update: (id: string, updates: Partial<Yard>) => {
      const updated = Api.yards.list().map(y => y.id === id ? { ...y, ...updates } : y);
      save(KEYS.YARDS, updated);
      return updated;
    },
    delete: (id: string) => {
      const updated = Api.yards.list().filter(y => y.id !== id);
      save(KEYS.YARDS, updated);
      return updated;
    }
  },
  vehicles: {
    getBrandsByType: (type: VehicleType) => Api.catalog.brands.list().filter(b => b.category === type),
    getModelsByBrand: (brandName: string) => {
      const brand = Api.catalog.brands.list().find(b => b.name === brandName);
      if (!brand) return [];
      return Api.catalog.models.list().filter(m => m.brandId === brand.id);
    },
    getModelDetails: (modelName: string) => Api.catalog.models.list().find(m => m.name === modelName)
  },
  products: {
    list: () => get(KEYS.PRODUCTS, INITIAL_PRODUCTS) as Product[],
    add: (p: Product) => {
      const list = Api.products.list();
      const updated = [p, ...list];
      save(KEYS.PRODUCTS, updated);
      return updated;
    },
    update: (id: string, updates: Partial<Product>) => {
      const updated = Api.products.list().map(p => p.id === id ? { ...p, ...updates } : p);
      save(KEYS.PRODUCTS, updated);
      return updated;
    },
    delete: (id: string) => {
      const updated = Api.products.list().filter(p => p.id !== id);
      save(KEYS.PRODUCTS, updated);
      return updated;
    }
  },
  deals: {
    list: () => get(KEYS.DEALS, INITIAL_DEALS) as DealRecord[],
    add: (d: DealRecord) => {
      const list = Api.deals.list();
      const updated = [d, ...list];
      save(KEYS.DEALS, updated);
      return updated;
    },
    update: (id: string, updates: Partial<DealRecord>) => {
      const updated = Api.deals.list().map(d => d.id === id ? { ...d, ...updates } : d);
      save(KEYS.DEALS, updated);
      return updated;
    },
    delete: (id: string) => {
      const updated = Api.deals.list().filter(d => d.id !== id);
      save(KEYS.DEALS, updated);
      return updated;
    }
  },
  users: {
    list: () => get(KEYS.USERS, INITIAL_USERS) as User[],
    add: (u: User) => {
      const list = Api.users.list();
      const updated = [u, ...list];
      save(KEYS.USERS, updated);
      return updated;
    },
    update: (id: string, updates: Partial<User>) => {
      const updated = Api.users.list().map(u => u.id === id ? { ...u, ...updates } : u);
      save(KEYS.USERS, updated);
      return updated;
    },
    delete: (id: string) => {
      const updated = Api.users.list().filter(u => u.id !== id);
      save(KEYS.USERS, updated);
      return updated;
    }
  },
  orders: {
    list: () => get(KEYS.ORDERS, INITIAL_ORDERS) as Order[],
    create: (o: Order) => {
      const list = Api.orders.list();
      const updated = [o, ...list];
      save(KEYS.ORDERS, updated);
      return updated;
    },
    updateStatus: (id: string, status: Order['status']) => {
      const updated = Api.orders.list().map(o => o.id === id ? { ...o, status } : o);
      save(KEYS.ORDERS, updated);
      return updated;
    }
  },
  enquiries: {
    list: () => get(KEYS.ENQUIRIES, INITIAL_ENQUIRIES) as Enquiry[],
  },
  followups: {
    list: () => get(KEYS.FOLLOWUPS, INITIAL_FOLLOWUPS) as FollowUp[],
    add: (f: FollowUp) => {
      const list = Api.followups.list();
      const updated = [f, ...list];
      save(KEYS.FOLLOWUPS, updated);
      return updated;
    },
    delete: (id: string) => {
      const updated = Api.followups.list().filter(f => f.id !== id);
      save(KEYS.FOLLOWUPS, updated);
      return updated;
    }
  },
  appointments: {
    list: () => get(KEYS.APPOINTMENTS, INITIAL_APPOINTMENTS) as Appointment[],
    add: (a: Appointment) => {
      const list = Api.appointments.list();
      const updated = [a, ...list];
      save(KEYS.APPOINTMENTS, updated);
      return updated;
    },
    delete: (id: string) => {
      const updated = Api.appointments.list().filter(a => a.id !== id);
      save(KEYS.APPOINTMENTS, updated);
      return updated;
    }
  },
  attendance: {
    list: () => get(KEYS.ATTENDANCE, INITIAL_ATTENDANCE) as AttendanceRecord[],
    save: (records: AttendanceRecord[]) => save(KEYS.ATTENDANCE, records)
  },
  sellerLeads: {
    list: () => get(KEYS.SELLER_LEADS, []) as SellerLead[],
    add: (lead: SellerLead) => {
      const list = Api.sellerLeads.list();
      const updated = [lead, ...list];
      save(KEYS.SELLER_LEADS, updated);
      return updated;
    },
    delete: (id: string) => {
      const updated = Api.sellerLeads.list().filter(l => l.id !== id);
      save(KEYS.SELLER_LEADS, updated);
      return updated;
    }
  },
  vehicleBuyerSeller: {
    list: () => get(KEYS.VEHICLE_BUYER_SELLER, []) as VehicleBuyerSellerDetail[],
    add: (detail: VehicleBuyerSellerDetail) => {
      const list = Api.vehicleBuyerSeller.list();
      const updated = [detail, ...list];
      save(KEYS.VEHICLE_BUYER_SELLER, updated);
      return updated;
    },
    delete: (id: string) => {
      const updated = Api.vehicleBuyerSeller.list().filter(d => d.id !== id);
      save(KEYS.VEHICLE_BUYER_SELLER, updated);
      return updated;
    }
  },
  commercialVehicleLeads: {
    list: () => get(KEYS.COMMERCIAL_VEHICLE_LEADS, []) as CommercialVehicleLead[],
    add: (lead: CommercialVehicleLead) => {
      const list = Api.commercialVehicleLeads.list();
      const updated = [lead, ...list];
      save(KEYS.COMMERCIAL_VEHICLE_LEADS, updated);
      return updated;
    },
    delete: (id: string) => {
      const updated = Api.commercialVehicleLeads.list().filter(l => l.id !== id);
      save(KEYS.COMMERCIAL_VEHICLE_LEADS, updated);
      return updated;
    }
  },
  heavyVehicleLeads: {
    list: () => get(KEYS.HEAVY_VEHICLE_LEADS, []) as HeavyVehicleLead[],
    add: (lead: HeavyVehicleLead) => {
      const list = Api.heavyVehicleLeads.list();
      const updated = [lead, ...list];
      save(KEYS.HEAVY_VEHICLE_LEADS, updated);
      return updated;
    },
    delete: (id: string) => {
      const updated = Api.heavyVehicleLeads.list().filter(l => l.id !== id);
      save(KEYS.HEAVY_VEHICLE_LEADS, updated);
      return updated;
    }
  },
  powerTruckLeads: {
    list: () => get(KEYS.POWER_TRUCK_LEADS, []) as PowerTruckLead[],
    add: (lead: PowerTruckLead) => {
      const list = Api.powerTruckLeads.list();
      const updated = [lead, ...list];
      save(KEYS.POWER_TRUCK_LEADS, updated);
      return updated;
    },
    delete: (id: string) => {
      const updated = Api.powerTruckLeads.list().filter(l => l.id !== id);
      save(KEYS.POWER_TRUCK_LEADS, updated);
      return updated;
    }
  },
  fieldMarketingLeads: {
    list: () => get(KEYS.FIELD_MARKETING_LEADS, []) as FieldMarketingLead[],
    add: (lead: FieldMarketingLead) => {
      const list = Api.fieldMarketingLeads.list();
      const updated = [lead, ...list];
      save(KEYS.FIELD_MARKETING_LEADS, updated);
      return updated;
    },
    delete: (id: string) => {
      const updated = Api.fieldMarketingLeads.list().filter(l => l.id !== id);
      save(KEYS.FIELD_MARKETING_LEADS, updated);
      return updated;
    }
  },
  vehicleFinanceLeads: {
    list: () => get(KEYS.VEHICLE_FINANCE_LEADS, []) as VehicleFinanceLead[],
    add: (lead: VehicleFinanceLead) => {
      const list = Api.vehicleFinanceLeads.list();
      const updated = [lead, ...list];
      save(KEYS.VEHICLE_FINANCE_LEADS, updated);
      return updated;
    },
    delete: (id: string) => {
      const updated = Api.vehicleFinanceLeads.list().filter(l => l.id !== id);
      save(KEYS.VEHICLE_FINANCE_LEADS, updated);
      return updated;
    }
  },
  vehicleFinanceFollowups: {
    list: () => get(KEYS.VEHICLE_FINANCE_FOLLOWUPS, []) as VehicleFinanceFollowup[],
    add: (followup: VehicleFinanceFollowup) => {
      const list = Api.vehicleFinanceFollowups.list();
      const updated = [followup, ...list];
      save(KEYS.VEHICLE_FINANCE_FOLLOWUPS, updated);
      return updated;
    },
    delete: (id: string) => {
      const updated = Api.vehicleFinanceFollowups.list().filter(f => f.id !== id);
      save(KEYS.VEHICLE_FINANCE_FOLLOWUPS, updated);
      return updated;
    }
  }
};
