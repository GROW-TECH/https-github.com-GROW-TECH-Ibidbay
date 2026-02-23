
export type Role = 'BUYER' | 'SELLER' | 'VENDOR' | 'EMPLOYEE' | 'ADMIN' | 'INSURANCE_PARTNER' | 'MARKETING' | 'YARD_MANAGER';
export type VehicleType = 'TWO_WHEELER' | 'FOUR_WHEELER' | 'TRUCK' | 'CONTAINER' | 'BIKE' | 'CAR' | 'LCV' | 'SCV';
export type DocStatus = 'VALID' | 'EXPIRED' | 'PENDING' | 'NOT_AVAILABLE';
export type OrderStatus = 'PENDING' | 'PROCESSING' | 'ADMIN_APPROVAL_REQ' | 'COMPLETED' | 'CANCELLED';
export type FollowUpStatus = 'PLANNED' | 'COMPLETED' | 'NO_RESPONSE' | 'CANCELLED';

export interface VehicleFinanceFollowup {
  id: string;
  district_code?: string;
  vehicle_code?: string;
  role_code?: string;
  combined_code?: string;
  regNumber: string;
  activeStatus: string;
  type: string;
  startDate: string;
  endDate: string;
  agreementDate: string;
  buyerName: string;
  buyerNumber: string;
  buyerDocumentIssued: string;
  sellerName: string;
  sellerNumber: string;
  sellerDocumentIssued: string;
  make: string;
  vehicleName: string;
  wheeler: string;
  financeCompanyName: string;
  district: string;
  place: string;
  interest: number;
  documentReceived: string;
  contactName: string;
  designation: string;
  roleType?: string;
  phoneNumber: string;
  companyNumber: string;
  email: string;
  officeAddress: string;
  idv: number;
  loanType: string;
  model: string;
  processTime: string;
  documentsDetails: string;
  buyerRemarks: string;
  sellerRemarks: string;
  financeRemarks: string;
  commissionAmount: number;
  commissionStatus: string;
  createdAt: string;
}

export interface VehicleFinanceLead {
  id: string;
  district_code?: string;
  vehicle_code?: string;
  role_code?: string;
  combined_code?: string;
  date: string;
  activeStatus: 'Active' | 'Inactive';
  type: 'Banking' | 'Non-banking' | 'Microfinance' | 'Auto Finance' | 'Self';
  companyName: string;
  contactName: string;
  designation: string;
  roleType?: string;
  phoneNumber: string;
  companyNumber: string;
  email: string;
  district: string;
  place: string;
  officeAddress: string;
  processTime: string;
  model: string;
  loanType: string;
  idv: number;
  interest: number;
  commission: number;
  documents: string;
  remarks: string;
  createdAt: string;
}

export interface FieldMarketingLead {
  id: string;
  district_code?: string;
  vehicle_code?: string;
  role_code?: string;
  combined_code?: string;
  date: string;
  revisitDate: string;
  name: string;
  mobile: string;
  email: string;
  district: string;
  area: string;
  roleType: string;
  vehicleType: 'car' | 'auto' | 'bike' | 'jcbtrc' | 'cmc' | 'tnk';
  brand: string;
  current: string;
  qty: number;
  fuel: string;
  budget: number;
  notes: string;
  createdAt: string;
}

export interface PowerTruckLead {
  id: string;
  district_code?: string;
  vehicle_code?: string;
  role_code?: string;
  combined_code?: string;
  date: string;
  reInvite: string;
  name: string;
  mobileNo: string;
  email: string;
  district: string;
  place: string;
  roleType?: string;
  type: string; // Tipper Buyer/Seller/Dealer, JCB Buyer/Seller/Dealer
  wheelerType: string;
  vehicleNumber: string;
  yearFrom: number;
  yearTo: number;
  make: string;
  vehicleName: string;
  fuel: string;
  budget: number;
  remarks: string;
  createdAt: string;
}

export interface HeavyVehicleLead {
  id: string;
  district_code?: string;
  vehicle_code?: string;
  role_code?: string;
  combined_code?: string;
  date: string;
  reInvite: string;
  name: string;
  mobileNo: string;
  email: string;
  district: string;
  place: string;
  roleType?: string;
  type: string; // 6 Wheeler Buyer/Seller/Dealer, Heavy Truck Buyer/Seller/Dealer
  wheelerType: string;
  vehicleNumber: string;
  year: number;
  make: string;
  vehicleName: string;
  fuel: string;
  budget: number;
  remarks: string;
  createdAt: string;
}

export interface CommercialVehicleLead {
  id: string;
  district_code?: string;
  vehicle_code?: string;
  role_code?: string;
  combined_code?: string;
  date: string;
  reInvite: string;
  name: string;
  mobileNo: string;
  email: string;
  district: string;
  place: string;
  roleType?: string;
  type: string; // Buyer/Seller
  wheeler: '3' | '4';
  vehicleNumber: string;
  year: number;
  make: string;
  vehicleName: string;
  budget: number;
  remarks: string;
  createdAt: string;
}

export interface VehicleBuyerSellerDetail {
  id: string;
  district_code?: string;
  vehicle_code?: string;
  role_code?: string;
  combined_code?: string;
  date: string;
  reInvite: string;
  name: string;
  mobileNumber: string;
  mailId: string;
  district: string;
  place: string;
  roleType?: string;
  type: 'Bike-Buyer' | 'Bike-Seller' | 'Bike-Dealer' | 'Car-Buyer' | 'Car-Seller' | 'Car-Dealer';
  wheeler: '2' | '4';
  regNumber: string;
  yearFrom: number;
  yearTo: number;
  make: string;
  vehicleName: string;
  fuel: 'Petrol' | 'Diesel' | 'Electric' | 'All';
  budget: number;
  remarks: string;
  createdAt: string;
}

export interface SellerLead {
  id: string;
  district_code?: string;
  vehicle_code?: string;
  role_code?: string;
  combined_code?: string;
  date: string;
  revisit: string;
  name: string;
  mobile: string;
  gmail: string;
  district: string;
  area: string;
  roleType?: string;
  segment: string;
  vehicle: string;
  rNumber: string;
  year: number;
  to: string;
  brand: string;
  vehicleName: string;
  fuel: string;
  budget: number;
  notes: string;
  createdAt: string;
}

export interface ShareDetail {
  id: string;
  amount: number;
  percentage: number;
  total: number;
  date: string;
}

export interface User {
  id: string; // Phone as ID
  name: string;
  email: string;
  password?: string; // For auth
  role: Role;
  phone: string;
  location: string;
  businessName?: string;
  gstNumber?: string;
  status: 'ACTIVE' | 'INACTIVE';
  totalValue: number;
  joinedDate: string;
  ownedVehicleIds?: string[];
  reminderDate?: string;
  yardId?: string; // If role is YARD_MANAGER
  shares?: ShareDetail[];
}

export interface Yard {
  id: string;
  name: string;
  location: string;
  managerId?: string;
  capacity: number;
  contactNumber: string;
  status: 'OPERATIONAL' | 'FULL' | 'CLOSED';
}

export interface AttendanceRecord {
  id: string;
  userId: string;
  userName: string;
  date: string;
  clockIn: string;
  clockOut?: string;
  startKm: number;
  endKm?: number;
  petrolRate: number;
}

export interface FollowUp {
  id: string;
  enquiryId: string;
  employeeId: string;
  clientId: string;
  note: string;
  date: string;
  nextContactDate?: string;
  status: FollowUpStatus;
}

export interface DealRecord {
  id: string;
  product_id?: string; // New field
  regNumber: string;
  purchaseDate: string;
  agreementDate: string;
  buyerNameAdhar: string;
  buyerNumber: string;
  buyerAddress: string;
  advanceAmount: number;
  balanceAmount: number;
  financeDetails: string;
  commission: number;
  sellerNameAdhar: string;
  sellerNumber: string;
  sellerAddress: string;
  advanceReceived: number;
  sellerBalanceAmount: number;
  sellerCommission: number;
  parkingAddress: string;
  deliveryStatus: string;
  employeeId: string; // For role-based filtering
}

export interface Appointment {
  id: string;
  clientId: string;
  employeeId: string;
  date: string;
  time: string;
  purpose: string;
  status: 'SCHEDULED' | 'DONE' | 'MISSED';
}

export interface Product {
  id: string;
  name: string; 
  type: VehicleType;
  brand: string; 
  model: string; 
  variant?: string;
  year: number;
  price: number;
  stock: number;
  sellerId: string;
  imageUrl: string;
  description: string;
  yardId: string; // Link to Yard entity
  yardScreenshots?: string[];
  isApproved: boolean;
  documents: {
    rcStatus: DocStatus;
    insuranceStatus: DocStatus;
    insuranceExpiry?: string;
    fitnessCertStatus?: DocStatus;
    insuranceProvider?: string;
  };
  specifications: {
    engine: string;
    payload: string;
    transmission: string;
    fuelType: string;
  };
}

export interface Order {
  id: string;
  buyerId: string;
  sellerId: string;
  productId: string;
  amount: number;
  status: OrderStatus;
  date: string;
  paymentMethod: 'FINANCE' | 'CASH' | 'BANK_TRANSFER';
}

export interface Enquiry {
  id: string;
  userId: string;
  productId: string;
  message: string;
  date: string;
  status: 'OPEN' | 'RESOLVED';
}

export interface Brand {
  id: string;
  name: string;
  category: VehicleType;
  imageUrl?: string;
}

export interface Model {
  id: string;
  brandId: string;
  name: string;
  defaultSpecs?: Partial<Product['specifications']>;
}

export interface Category {
  id: string;
  name: string;
  icon?: string;
}
