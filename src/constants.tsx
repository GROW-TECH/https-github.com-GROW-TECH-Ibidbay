import React from 'react';
import { Icons } from './icons';

export { Icons };

export enum VEHICLE_TYPES {
  CAR = 'CAR',
  BIKE = 'BIKE',
  TRUCK = 'TRUCK',
  ALL = 'ALL',
}

export const DISTRICT_CODES: { [key: string]: string } = {
  'Dhaka': 'DH',
  'Chittagong': 'CT',
  'Rajshahi': 'RJ',
  'Khulna': 'KL',
  'Sylhet': 'SL',
  'Barisal': 'BR',
  'Rangpur': 'RP',
  'Mymensingh': 'MY',
};

export const VEHICLE_CODES: { [key: string]: string } = {
  'CAR': 'CAR',
  'VC': 'VC',
  'AUT': 'AUT',
  'JCB': 'JCB',
  'MTK': 'MTK',
};

export const ROLE_CODES: { [key: string]: string } = {
  'Buyer': 'BYR',
  'Seller': 'SLR',
  'Dealer': 'DLR',
  'Admin': 'ADM',
  'Staff': 'STF',
};

export const BRANDS = [
  { id: 'b1', name: 'Toyota', category: VEHICLE_TYPES.CAR },
  { id: 'b2', name: 'Honda', category: VEHICLE_TYPES.CAR },
  { id: 'b3', name: 'Yamaha', category: VEHICLE_TYPES.BIKE },
  { id: 'b4', name: 'Tata', category: VEHICLE_TYPES.TRUCK },
];

export const MODELS = [
  { id: 'm1', brandId: 'b1', name: 'Corolla', defaultSpecs: { engine: '1.6L', fuelType: 'Petrol' } },
  { id: 'm2', brandId: 'b1', name: 'Camry', defaultSpecs: { engine: '2.5L', fuelType: 'Petrol' } },
  { id: 'm3', brandId: 'b2', name: 'Civic', defaultSpecs: { engine: '1.8L', fuelType: 'Petrol' } },
  { id: 'm4', brandId: 'b3', name: 'FZ', defaultSpecs: { engine: '150cc', fuelType: 'Petrol' } },
  { id: 'm5', brandId: 'b4', name: 'Ace', defaultSpecs: { engine: '700cc', fuelType: 'Diesel' } },
];

export const INITIAL_PRODUCTS = [
  { id: 'p1', name: 'Toyota Corolla', type: VEHICLE_TYPES.CAR, brand: 'Toyota', model: 'Corolla', price: 1500000, year: 2020, imageUrl: 'https://picsum.photos/seed/car1/800/600', stock: 5, sellerId: 'user1', description: 'Used car in good condition', isApproved: true, documents: { rcStatus: 'VALID', insuranceStatus: 'VALID' }, yardId: 'y1' },
  { id: 'p2', name: 'Yamaha FZ', type: VEHICLE_TYPES.BIKE, brand: 'Yamaha', model: 'FZ', price: 150000, year: 2022, imageUrl: 'https://picsum.photos/seed/bike1/800/600', stock: 10, sellerId: 'user2', description: 'New bike, excellent performance', isApproved: true, documents: { rcStatus: 'VALID', insuranceStatus: 'PENDING' }, yardId: 'y2' },
];

export const INITIAL_USERS = [
  { id: 'u1', name: 'Admin User', email: 'admin@example.com', phone: '1234567890', role: 'Admin', password: 'password' },
  { id: 'u2', name: 'Staff User', email: 'staff@example.com', phone: '0987654321', role: 'Staff', password: 'password' },
];

export const INITIAL_ORDERS = [
  { id: 'o1', productId: 'p1', userId: 'u1', quantity: 1, orderDate: '2023-01-15', status: 'Pending', totalAmount: 1500000 },
];

export const INITIAL_ENQUIRIES = [
  { id: 'e1', userId: 'u1', productId: 'p1', enquiryDate: '2023-01-20', status: 'New', notes: 'Interested in a test drive' },
];

export const INITIAL_FOLLOWUPS = [
  { id: 'f1', enquiryId: 'e1', followupDate: '2023-01-22', method: 'Call', outcome: 'Scheduled test drive', staffId: 'u2' },
];

export const INITIAL_APPOINTMENTS = [
  { id: 'a1', userId: 'u1', staffId: 'u2', date: '2023-01-25', time: '10:00', type: 'Test Drive', status: 'Scheduled', notes: 'Toyota Corolla test drive' },
];

export const INITIAL_ATTENDANCE = [
  { id: 'att1', userId: 'u2', date: '2023-01-01', checkIn: '09:00', checkOut: '17:00' },
];

export const INITIAL_YARDS = [
  { id: 'y1', name: 'Main Yard', location: 'Dhaka', capacity: 100 },
  { id: 'y2', name: 'Secondary Yard', location: 'Chittagong', capacity: 50 },
];

export const INITIAL_DEALS = [
  { id: 'd1', productId: 'p1', buyerId: 'u1', sellerId: 'user1', dealDate: '2023-02-01', finalPrice: 1450000, status: 'Closed' },
];

export const SELLER_LEADS = [
  { id: 'SL-1', date: '2023-01-01', revisit: '2023-01-10', name: 'John Doe', mobile: '1234567890', gmail: 'john@example.com', district: 'Dhaka', district_code: 'DH', vehicle_code: 'CAR', role_code: 'SLR', combined_code: 'DH-CAR-SLR', area: 'Mirpur', segment: 'Premium', vehicle: 'Car', rNumber: 'DH-A-1234', year: 2018, to: 'New Car', brand: 'Toyota', vehicleName: 'Corolla', fuel: 'Petrol', budget: 1500000, notes: 'Looking to upgrade' },
];

export const POWER_TRUCK_LEADS = [
  { id: 'PTL-1', date: '2023-01-01', revisit: '2023-01-10', name: 'Jane Smith', mobile: '0987654321', gmail: 'jane@example.com', district: 'Chittagong', district_code: 'CT', vehicle_code: 'TRUCK', role_code: 'BYR', combined_code: 'CT-TRUCK-BYR', area: 'Agrabad', segment: 'Commercial', vehicle: 'Truck', rNumber: 'CT-B-5678', year: 2015, make: 'Tata', model: 'Ace', fuel: 'Diesel', budget: 800000, notes: 'Needs a small truck' },
];

export const HEAVY_VEHICLE_LEADS = [
  { id: 'HVL-1', date: '2023-01-05', revisit: '2023-01-15', name: 'Peter Jones', mobile: '1122334455', gmail: 'peter@example.com', district: 'Rajshahi', district_code: 'RJ', vehicle_code: 'JCB', role_code: 'SLR', combined_code: 'RJ-JCB-SLR', area: 'Boalia', segment: 'Construction', vehicle: 'JCB', rNumber: 'RJ-C-9012', year: 2010, make: 'JCB', model: '3DX', fuel: 'Diesel', budget: 2500000, notes: 'Selling old JCB' },
];

export const COMMERCIAL_VEHICLE_LEADS = [
  { id: 'CVL-1', date: '2023-01-07', revisit: '2023-01-17', name: 'Alice Brown', mobile: '2233445566', gmail: 'alice@example.com', district: 'Khulna', district_code: 'KL', vehicle_code: 'MTK', role_code: 'BYR', combined_code: 'KL-MTK-BYR', area: 'Khalishpur', segment: 'Logistics', vehicle: 'Mini Truck', rNumber: 'KL-D-3456', year: 2019, make: 'Ashok Leyland', model: 'Dost', fuel: 'Diesel', budget: 1200000, notes: 'Looking for a mini truck for delivery' },
];

export const FIELD_MARKETING_LEADS = [
  { id: 'FML-1', date: '2023-01-10', revisit: '2023-01-20', name: 'Bob White', mobile: '3344556677', gmail: 'bob@example.com', district: 'Sylhet', district_code: 'SL', vehicle_code: 'VC', role_code: 'SLR', combined_code: 'SL-VC-SLR', area: 'Ambarkhana', segment: 'Local', vehicle: 'Bike', rNumber: 'SL-E-7890', year: 2021, make: 'Hero', model: 'Splendor', fuel: 'Petrol', budget: 80000, notes: 'Selling bike for cash' },
];

export const VEHICLE_FINANCE_LEADS = [
  { id: 'VFL-1', date: '2023-01-12', revisit: '2023-01-22', name: 'Charlie Green', mobile: '4455667788', gmail: 'charlie@example.com', district: 'Barisal', district_code: 'BR', vehicle_code: 'CAR', role_code: 'BYR', combined_code: 'BR-CAR-BYR', area: 'Bandar Road', segment: 'Personal', vehicle: 'Car', rNumber: 'BR-F-1122', year: 2017, make: 'Hyundai', model: 'Creta', fuel: 'Diesel', budget: 1800000, notes: 'Needs finance for car purchase' },
];

export const VEHICLE_FINANCE_FOLLOWUPS = [
  { id: 'VFF-1', leadId: 'VFL-1', followupDate: '2023-01-25', method: 'Call', outcome: 'Documents submitted', staffId: 'u2' },
];

export const VEHICLE_BUYER_SELLER_DETAILS = [
  { id: 'VBS-1', date: '2023-01-01', reInvite: '2023-01-15', name: 'David Black', mobileNumber: '5566778899', mailId: 'david@example.com', district: 'Rangpur', district_code: 'RP', vehicle_code: 'CAR', role_code: 'BYR', combined_code: 'RP-CAR-BYR', place: 'Lalbag', type: 'Car-Buyer', roleType: 'Buyer', wheeler: '4', regNumber: 'RP-G-3344', yearFrom: 2018, yearTo: 2022, make: 'Kia', vehicleName: 'Seltos', fuel: 'Petrol', budget: 2000000, remarks: 'Looking for SUV' },
];

export const DEAL_RECORDS = [
  { id: 'DR-1', dealDate: '2023-01-01', dealValue: 1500000, status: 'Closed', buyerId: 'VBS-1', sellerId: 'SL-1', productId: 'p1', notes: 'Smooth transaction' },
];
