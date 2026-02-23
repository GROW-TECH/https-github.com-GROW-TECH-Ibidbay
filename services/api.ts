
import { Product, Order, User, Enquiry, FollowUp, Appointment, AttendanceRecord, Brand, Model, VehicleType, Yard, DealRecord, SellerLead, VehicleBuyerSellerDetail, CommercialVehicleLead, HeavyVehicleLead, PowerTruckLead, FieldMarketingLead, VehicleFinanceLead, VehicleFinanceFollowup } from '../types';
import { INITIAL_PRODUCTS, INITIAL_USERS, INITIAL_ORDERS, INITIAL_ENQUIRIES, INITIAL_FOLLOWUPS, INITIAL_APPOINTMENTS, INITIAL_ATTENDANCE, BRANDS, MODELS, INITIAL_YARDS, INITIAL_DEALS } from '../src/constants';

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

const apiFetch = async (endpoint: string, options?: RequestInit) => {
  try {
    const response = await fetch(`/api${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || 'API Error');
    }
    return await response.json();
  } catch (err: any) {
    console.error('Fetch failed:', err);
    throw err;
  }
};

export const Api = {
  auth: {
    login: async (id: string, password?: string) => {
      const users = await Api.users.list();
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
    list: async () => {
      const data = await apiFetch('/yards');
      return (data && data.length > 0) ? data : get(KEYS.YARDS, INITIAL_YARDS) as Yard[];
    },
    add: async (y: Yard) => {
      await apiFetch('/yards', {
        method: 'POST',
        body: JSON.stringify(y)
      });
      return Api.yards.list();
    },
    update: async (id: string, updates: Partial<Yard>) => {
      await apiFetch(`/yards/${id}`, {
        method: 'PUT',
        body: JSON.stringify(updates)
      });
      return Api.yards.list();
    },
    delete: async (id: string) => {
      await apiFetch(`/yards/${id}`, { method: 'DELETE' });
      return Api.yards.list();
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
    list: async () => {
      const data = await apiFetch('/products');
      return (data && data.length > 0) ? data : get(KEYS.PRODUCTS, INITIAL_PRODUCTS) as Product[];
    },
    add: async (p: Product) => {
      const data = await apiFetch('/products', {
        method: 'POST',
        body: JSON.stringify(p)
      });
      return Api.products.list();
    },
    update: async (id: string, updates: Partial<Product>) => {
      const data = await apiFetch(`/products/${id}`, {
        method: 'PUT',
        body: JSON.stringify(updates)
      });
      return Api.products.list();
    },
    delete: async (id: string) => {
      await apiFetch(`/products/${id}`, { method: 'DELETE' });
      return Api.products.list();
    }
  },
  deals: {
    list: async () => {
      const data = await apiFetch('/deals');
      return (data && data.length > 0) ? data : get(KEYS.DEALS, INITIAL_DEALS) as DealRecord[];
    },
    add: async (d: DealRecord) => {
      await apiFetch('/deals', {
        method: 'POST',
        body: JSON.stringify(d)
      });
      return Api.deals.list();
    },
    update: async (id: string, updates: Partial<DealRecord>) => {
      await apiFetch(`/deals/${id}`, {
        method: 'PUT',
        body: JSON.stringify(updates)
      });
      return Api.deals.list();
    },
    delete: async (id: string) => {
      await apiFetch(`/deals/${id}`, { method: 'DELETE' });
      return Api.deals.list();
    }
  },
  users: {
    list: async () => {
      const data = await apiFetch('/users');
      return (data && data.length > 0) ? data : get(KEYS.USERS, INITIAL_USERS) as User[];
    },
    add: async (u: User) => {
      await apiFetch('/users', {
        method: 'POST',
        body: JSON.stringify(u)
      });
      return Api.users.list();
    },
    update: async (id: string, updates: Partial<User>) => {
      await apiFetch(`/users/${id}`, {
        method: 'PUT',
        body: JSON.stringify(updates)
      });
      return Api.users.list();
    },
    delete: async (id: string) => {
      await apiFetch(`/users/${id}`, { method: 'DELETE' });
      return Api.users.list();
    }
  },
  orders: {
    list: async () => {
      const data = await apiFetch('/orders');
      return (data && data.length > 0) ? data : get(KEYS.ORDERS, INITIAL_ORDERS) as Order[];
    },
    create: async (o: Order) => {
      await apiFetch('/orders', {
        method: 'POST',
        body: JSON.stringify(o)
      });
      return Api.orders.list();
    },
    updateStatus: async (id: string, status: Order['status']) => {
      await apiFetch(`/orders/${id}`, {
        method: 'PUT',
        body: JSON.stringify({ status })
      });
      return Api.orders.list();
    }
  },
  enquiries: {
    list: async () => {
      const data = await apiFetch('/enquiries');
      return (data && data.length > 0) ? data : get(KEYS.ENQUIRIES, INITIAL_ENQUIRIES) as Enquiry[];
    },
    add: async (e: Enquiry) => {
      await apiFetch('/enquiries', {
        method: 'POST',
        body: JSON.stringify(e)
      });
      return Api.enquiries.list();
    },
    update: async (id: string, updates: Partial<Enquiry>) => {
      await apiFetch(`/enquiries/${id}`, {
        method: 'PUT',
        body: JSON.stringify(updates)
      });
      return Api.enquiries.list();
    },
    delete: async (id: string) => {
      await apiFetch(`/enquiries/${id}`, { method: 'DELETE' });
      return Api.enquiries.list();
    }
  },
  followups: {
    list: async () => {
      const data = await apiFetch('/followups');
      return (data && data.length > 0) ? data : get(KEYS.FOLLOWUPS, INITIAL_FOLLOWUPS) as FollowUp[];
    },
    add: async (f: FollowUp) => {
      await apiFetch('/followups', {
        method: 'POST',
        body: JSON.stringify(f)
      });
      return Api.followups.list();
    },
    update: async (id: string, updates: Partial<FollowUp>) => {
      await apiFetch(`/followups/${id}`, {
        method: 'PUT',
        body: JSON.stringify(updates)
      });
      return Api.followups.list();
    },
    delete: async (id: string) => {
      await apiFetch(`/followups/${id}`, { method: 'DELETE' });
      return Api.followups.list();
    }
  },
  appointments: {
    list: async () => {
      const data = await apiFetch('/appointments');
      return (data && data.length > 0) ? data : get(KEYS.APPOINTMENTS, INITIAL_APPOINTMENTS) as Appointment[];
    },
    add: async (a: Appointment) => {
      await apiFetch('/appointments', {
        method: 'POST',
        body: JSON.stringify(a)
      });
      return Api.appointments.list();
    },
    update: async (id: string, updates: Partial<Appointment>) => {
      await apiFetch(`/appointments/${id}`, {
        method: 'PUT',
        body: JSON.stringify(updates)
      });
      return Api.appointments.list();
    },
    delete: async (id: string) => {
      await apiFetch(`/appointments/${id}`, { method: 'DELETE' });
      return Api.appointments.list();
    }
  },
  attendance: {
    list: async () => {
      const data = await apiFetch('/attendance');
      return (data && data.length > 0) ? data : get(KEYS.ATTENDANCE, INITIAL_ATTENDANCE) as AttendanceRecord[];
    },
    add: async (record: AttendanceRecord) => {
      await apiFetch('/attendance', {
        method: 'POST',
        body: JSON.stringify(record)
      });
      return Api.attendance.list();
    },
    update: async (id: string, updates: Partial<AttendanceRecord>) => {
      await apiFetch(`/attendance/${id}`, {
        method: 'PUT',
        body: JSON.stringify(updates)
      });
      return Api.attendance.list();
    },
    delete: async (id: string) => {
      await apiFetch(`/attendance/${id}`, { method: 'DELETE' });
      return Api.attendance.list();
    }
  },
  sellerLeads: {
    list: async () => {
      try {
        const data = await apiFetch('/seller_leads');
        return (data && data.length > 0) ? data : get(KEYS.SELLER_LEADS, []) as SellerLead[];
      } catch (err) {
        return get(KEYS.SELLER_LEADS, []) as SellerLead[];
      }
    },
    add: async (lead: SellerLead) => {
      // Remove 'to' field as it's not in the DB schema
      const { to, ...dbLead } = lead as any;
      await apiFetch('/seller_leads', {
        method: 'POST',
        body: JSON.stringify(dbLead)
      });
      return Api.sellerLeads.list();
    },
    update: async (id: string, updates: Partial<SellerLead>) => {
      const { to, ...dbUpdates } = updates as any;
      await apiFetch(`/seller_leads/${id}`, {
        method: 'PUT',
        body: JSON.stringify(dbUpdates)
      });
      return Api.sellerLeads.list();
    },
    delete: async (id: string) => {
      await apiFetch(`/seller_leads/${id}`, { method: 'DELETE' });
      return Api.sellerLeads.list();
    }
  },
  vehicleBuyerSeller: {
    list: async () => {
      const data = await apiFetch('/vehicle_buyer_seller');
      return (data && data.length > 0) ? data : get(KEYS.VEHICLE_BUYER_SELLER, []) as VehicleBuyerSellerDetail[];
    },
    add: async (detail: VehicleBuyerSellerDetail) => {
      await apiFetch('/vehicle_buyer_seller', {
        method: 'POST',
        body: JSON.stringify(detail)
      });
      return Api.vehicleBuyerSeller.list();
    },
    update: async (id: string, updates: Partial<VehicleBuyerSellerDetail>) => {
      await apiFetch(`/vehicle_buyer_seller/${id}`, {
        method: 'PUT',
        body: JSON.stringify(updates)
      });
      return Api.vehicleBuyerSeller.list();
    },
    delete: async (id: string) => {
      await apiFetch(`/vehicle_buyer_seller/${id}`, { method: 'DELETE' });
      return Api.vehicleBuyerSeller.list();
    }
  },
  commercialVehicleLeads: {
    list: async () => {
      const data = await apiFetch('/commercial_vehicle_leads');
      return (data && data.length > 0) ? data : get(KEYS.COMMERCIAL_VEHICLE_LEADS, []) as CommercialVehicleLead[];
    },
    add: async (lead: CommercialVehicleLead) => {
      await apiFetch('/commercial_vehicle_leads', {
        method: 'POST',
        body: JSON.stringify(lead)
      });
      return Api.commercialVehicleLeads.list();
    },
    update: async (id: string, updates: Partial<CommercialVehicleLead>) => {
      await apiFetch(`/commercial_vehicle_leads/${id}`, {
        method: 'PUT',
        body: JSON.stringify(updates)
      });
      return Api.commercialVehicleLeads.list();
    },
    delete: async (id: string) => {
      await apiFetch(`/commercial_vehicle_leads/${id}`, { method: 'DELETE' });
      return Api.commercialVehicleLeads.list();
    }
  },
  heavyVehicleLeads: {
    list: async () => {
      const data = await apiFetch('/heavy_vehicle_leads');
      return (data && data.length > 0) ? data : get(KEYS.HEAVY_VEHICLE_LEADS, []) as HeavyVehicleLead[];
    },
    add: async (lead: HeavyVehicleLead) => {
      await apiFetch('/heavy_vehicle_leads', {
        method: 'POST',
        body: JSON.stringify(lead)
      });
      return Api.heavyVehicleLeads.list();
    },
    update: async (id: string, updates: Partial<HeavyVehicleLead>) => {
      await apiFetch(`/heavy_vehicle_leads/${id}`, {
        method: 'PUT',
        body: JSON.stringify(updates)
      });
      return Api.heavyVehicleLeads.list();
    },
    delete: async (id: string) => {
      await apiFetch(`/heavy_vehicle_leads/${id}`, { method: 'DELETE' });
      return Api.heavyVehicleLeads.list();
    }
  },
  powerTruckLeads: {
    list: async () => {
      const data = await apiFetch('/power_truck_leads');
      return (data && data.length > 0) ? data : get(KEYS.POWER_TRUCK_LEADS, []) as PowerTruckLead[];
    },
    add: async (lead: PowerTruckLead) => {
      await apiFetch('/power_truck_leads', {
        method: 'POST',
        body: JSON.stringify(lead)
      });
      return Api.powerTruckLeads.list();
    },
    update: async (id: string, updates: Partial<PowerTruckLead>) => {
      await apiFetch(`/power_truck_leads/${id}`, {
        method: 'PUT',
        body: JSON.stringify(updates)
      });
      return Api.powerTruckLeads.list();
    },
    delete: async (id: string) => {
      await apiFetch(`/power_truck_leads/${id}`, { method: 'DELETE' });
      return Api.powerTruckLeads.list();
    }
  },
  fieldMarketingLeads: {
    list: async () => {
      const data = await apiFetch('/field_marketing_leads');
      return (data && data.length > 0) ? data : get(KEYS.FIELD_MARKETING_LEADS, []) as FieldMarketingLead[];
    },
    add: async (lead: FieldMarketingLead) => {
      await apiFetch('/field_marketing_leads', {
        method: 'POST',
        body: JSON.stringify(lead)
      });
      return Api.fieldMarketingLeads.list();
    },
    update: async (id: string, updates: Partial<FieldMarketingLead>) => {
      await apiFetch(`/field_marketing_leads/${id}`, {
        method: 'PUT',
        body: JSON.stringify(updates)
      });
      return Api.fieldMarketingLeads.list();
    },
    delete: async (id: string) => {
      await apiFetch(`/field_marketing_leads/${id}`, { method: 'DELETE' });
      return Api.fieldMarketingLeads.list();
    }
  },
  vehicleFinanceLeads: {
    list: async () => {
      const data = await apiFetch('/vehicle_finance_leads');
      return (data && data.length > 0) ? data : get(KEYS.VEHICLE_FINANCE_LEADS, []) as VehicleFinanceLead[];
    },
    add: async (lead: VehicleFinanceLead) => {
      await apiFetch('/vehicle_finance_leads', {
        method: 'POST',
        body: JSON.stringify(lead)
      });
      return Api.vehicleFinanceLeads.list();
    },
    update: async (id: string, updates: Partial<VehicleFinanceLead>) => {
      await apiFetch(`/vehicle_finance_leads/${id}`, {
        method: 'PUT',
        body: JSON.stringify(updates)
      });
      return Api.vehicleFinanceLeads.list();
    },
    delete: async (id: string) => {
      await apiFetch(`/vehicle_finance_leads/${id}`, { method: 'DELETE' });
      return Api.vehicleFinanceLeads.list();
    }
  },
  vehicleFinanceFollowups: {
    list: async () => {
      const data = await apiFetch('/vehicle_finance_followups');
      return (data && data.length > 0) ? data : get(KEYS.VEHICLE_FINANCE_FOLLOWUPS, []) as VehicleFinanceFollowup[];
    },
    add: async (followup: VehicleFinanceFollowup) => {
      await apiFetch('/vehicle_finance_followups', {
        method: 'POST',
        body: JSON.stringify(followup)
      });
      return Api.vehicleFinanceFollowups.list();
    },
    update: async (id: string, updates: Partial<VehicleFinanceFollowup>) => {
      await apiFetch(`/vehicle_finance_followups/${id}`, {
        method: 'PUT',
        body: JSON.stringify(updates)
      });
      return Api.vehicleFinanceFollowups.list();
    },
    delete: async (id: string) => {
      await apiFetch(`/vehicle_finance_followups/${id}`, { method: 'DELETE' });
      return Api.vehicleFinanceFollowups.list();
    }
  }
};
