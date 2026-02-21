
import React from 'react';
import { User, Product, Order, Enquiry, FollowUp, Appointment, AttendanceRecord, Brand, Model, Yard, DealRecord } from './types';

export const BRANDS: Brand[] = [
  { id: 'b1', name: 'Honda', category: 'TWO_WHEELER' },
  { id: 'b2', name: 'Hero', category: 'TWO_WHEELER' },
  { id: 'b3', name: 'TVS', category: 'TWO_WHEELER' },
  { id: 'b4', name: 'Tata Motors', category: 'TRUCK' },
  { id: 'b5', name: 'Ashok Leyland', category: 'TRUCK' },
  { id: 'b6', name: 'Mahindra', category: 'CAR' },
  { id: 'b7', name: 'Maruti Suzuki', category: 'CAR' },
  { id: 'b8', name: 'Hyundai', category: 'CAR' },
  { id: 'b9', name: 'Tata Motors', category: 'CAR' },
  { id: 'b10', name: 'SML Isuzu', category: 'TRUCK' },
];

export const MODELS: Model[] = [
  { id: 'm1', brandId: 'b1', name: 'Shine 125', defaultSpecs: { engine: '124cc', fuelType: 'Petrol' } },
  { id: 'm2', brandId: 'b1', name: 'Activa 6G', defaultSpecs: { engine: '110cc', fuelType: 'Petrol' } },
  { id: 'm3', brandId: 'b1', name: 'Unicorn', defaultSpecs: { engine: '160cc', fuelType: 'Petrol' } },
  { id: 'm4', brandId: 'b2', name: 'Splendor Plus', defaultSpecs: { engine: '97cc', fuelType: 'Petrol' } },
  { id: 'm5', brandId: 'b2', name: 'HF Deluxe', defaultSpecs: { engine: '97cc', fuelType: 'Petrol' } },
  { id: 'm6', brandId: 'b3', name: 'Apache RTR 160', defaultSpecs: { engine: '159cc', fuelType: 'Petrol' } },
  { id: 'm7', brandId: 'b3', name: 'Jupiter', defaultSpecs: { engine: '110cc', fuelType: 'Petrol' } },
  { id: 'm8', brandId: 'b4', name: 'Ace Gold', defaultSpecs: { engine: '700cc', fuelType: 'Diesel', payload: '750kg' } },
  { id: 'm9', brandId: 'b4', name: 'Prima 5530.S', defaultSpecs: { engine: '6.7L', fuelType: 'Diesel', payload: '55 Tons' } },
  { id: 'm10', brandId: 'b6', name: 'Scorpio-N', defaultSpecs: { engine: '2.2L mHawk', fuelType: 'Diesel' } },
  { id: 'm11', brandId: 'b6', name: 'Thar', defaultSpecs: { engine: '2.0L mStallion', fuelType: 'Diesel' } },
  { id: 'm12', brandId: 'b7', name: 'Swift', defaultSpecs: { engine: '1.2L DualJet', fuelType: 'Petrol' } },
];

export const INITIAL_YARDS: Yard[] = [
  { id: 'y1', name: 'Delhi North Yard', location: 'Burari, Delhi', capacity: 50, contactNumber: '9810012345', status: 'OPERATIONAL', managerId: '9000000001' },
  { id: 'y2', name: 'Mumbai Logistic Hub', location: 'Bhiwandi, Mumbai', capacity: 100, contactNumber: '9820054321', status: 'OPERATIONAL' },
  { id: 'y3', name: 'Jaipur Main Yard', location: 'Sitapura, Jaipur', capacity: 30, contactNumber: '9830067890', status: 'FULL' },
];

export const INITIAL_USERS: User[] = [
  { 
    id: 'admin', name: 'Admin Master', email: 'admin', password: 'admin123', role: 'ADMIN', phone: '9000000001', location: 'Delhi HQ', status: 'ACTIVE', totalValue: 12000000, joinedDate: '2023-01-01',
    shares: [
      { id: 's1', amount: 500000, percentage: 10, total: 5000000, date: '2024-01-15' },
      { id: 's2', amount: 250000, percentage: 5, total: 5000000, date: '2024-02-10' }
    ]
  },
  { 
    id: '9888877777', name: 'Rajesh Kumar', email: 'rajesh@client.com', password: 'password', role: 'BUYER', phone: '9888877777', location: 'Jaipur', status: 'ACTIVE', totalValue: 4500000, joinedDate: '2024-02-01', ownedVehicleIds: ['p4', 'p5'], reminderDate: '2024-04-15',
    shares: [
      { id: 's3', amount: 100000, percentage: 2, total: 5000000, date: '2024-03-01' }
    ]
  },
  { id: '9000000003', name: 'Arjun Sales', email: 'arjun@ibdbay.com', password: 'arjun', role: 'EMPLOYEE', phone: '9000000003', location: 'Bangalore', status: 'ACTIVE', totalValue: 0, joinedDate: '2024-01-10' },
  { id: '9000000004', name: 'Suresh Marketing', email: 'suresh@ibdbay.com', password: 'suresh', role: 'MARKETING', phone: '9000000004', location: 'Mumbai', status: 'ACTIVE', totalValue: 0, joinedDate: '2024-01-15' },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1', name: 'Honda Shine 125', type: 'TWO_WHEELER', brand: 'Honda', model: 'Shine 125', year: 2023, price: 85000, stock: 12, sellerId: 'admin',
    imageUrl: 'https://images.unsplash.com/photo-1558981403-c5f91cbba527?auto=format&fit=crop&q=80&w=800', description: 'Reliable 125cc commuter bike.', yardId: 'y1', isApproved: true,
    documents: { rcStatus: 'VALID', insuranceStatus: 'VALID', insuranceExpiry: '2025-10-10', insuranceProvider: 'HDFC ERGO' },
    specifications: { engine: '124cc', payload: '150kg', transmission: '5-Speed', fuelType: 'Petrol' }
  },
  {
    id: 'p3', name: 'Tata Ace Gold', type: 'TRUCK', brand: 'Tata Motors', model: 'Ace Gold', year: 2024, price: 545000, stock: 8, sellerId: 'admin',
    imageUrl: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=800', description: 'Chota Hathi - The commercial king.', yardId: 'y2', isApproved: true,
    documents: { rcStatus: 'VALID', insuranceStatus: 'VALID', insuranceExpiry: '2025-01-01', insuranceProvider: 'ICICI Lombard' },
    specifications: { engine: '700cc Diesel', payload: '750kg', transmission: '4-Speed', fuelType: 'Diesel' }
  },
];

export const INITIAL_DEALS: DealRecord[] = [
  {
    id: 'D-1001',
    product_id: 'p3',
    regNumber: 'DL-3C-AS-1234',
    purchaseDate: '2024-03-20',
    agreementDate: '2024-03-22',
    buyerNameAdhar: 'Aman Singh / 1234-5678-9012',
    buyerNumber: '9888877777',
    buyerAddress: 'Sector 15, Rohini, Delhi',
    advanceAmount: 50000,
    balanceAmount: 35000,
    financeDetails: 'IDFC Bank - 36 Months EMI',
    commission: 5000,
    sellerNameAdhar: 'Vijay Motors / 9876-5432-1098',
    sellerNumber: '9000000001',
    sellerAddress: 'Wazirabad, Delhi',
    advanceReceived: 45000,
    sellerBalanceAmount: 40000,
    sellerCommission: 2500,
    parkingAddress: 'Delhi North Yard - Bay 04',
    deliveryStatus: 'PENDING_INSPECTION',
    employeeId: '9000000003'
  }
];

export const INITIAL_ORDERS: Order[] = [
  { id: 'IBD-X921', buyerId: '9888877777', sellerId: 'admin', productId: 'p3', amount: 545000, status: 'ADMIN_APPROVAL_REQ', date: '2024-04-01', paymentMethod: 'CASH' }
];

export const INITIAL_ENQUIRIES: Enquiry[] = [
  { id: 'enq1', userId: '9888877777', productId: 'p1', message: 'Want to buy 10 units for delivery fleet.', date: '2024-04-05', status: 'OPEN' }
];

export const INITIAL_FOLLOWUPS: FollowUp[] = [
  { id: 'fl1', enquiryId: 'enq1', employeeId: '9000000003', clientId: '9888877777', note: 'Sent quotation. Client checking finance.', date: '2024-04-06', status: 'COMPLETED' }
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  { id: 'ap1', clientId: '9888877777', employeeId: '9000000003', date: '2024-04-12', time: '14:30', purpose: 'Yard Visit', status: 'SCHEDULED' }
];

export const INITIAL_ATTENDANCE: AttendanceRecord[] = [
  { id: 'at1', userId: '9000000003', userName: 'Arjun Sales', date: '2024-04-08', clockIn: '09:00 AM', clockOut: '06:30 PM', startKm: 12000, endKm: 12105, petrolRate: 5 }
];

export const Icons = {
  Dashboard: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" /></svg>,
  Fleet: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" /></svg>,
  Finance: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  Staff: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>,
  Attendance: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  Calendar: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>,
  Insurance: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>,
  Approval: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  Enquiries: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>,
  Add: () => <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>,
  Edit: () => <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>,
  Delete: () => <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>,
  Lock: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>,
  Deal: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>,
};
