// Centralized type definitions
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'tenant' | 'owner' | 'admin' | 'vendor';
  unitNumber?: string;
  propertyId?: string;
  verified: boolean;
  createdAt: string;
}

export interface Property {
  id: string;
  name: string;
  address: string;
  units: number;
  occupied: number;
  revenue: number;
  expenses: number;
  netIncome: number;
  occupancyRate: number;
  avgRent: number;
  ownerId: string;
}

export interface Unit {
  id: string;
  number: string;
  tenant?: {
    id: string;
    name: string;
    email: string;
    phone: string;
  };
  rent: number;
  status: 'Paid' | 'Overdue' | 'Pending' | 'Vacant';
  dueDate: string;
  propertyId: string;
  leaseStart?: string;
  leaseEnd?: string;
  deposit: number;
}

export interface MaintenanceRequest {
  id: string;
  title: string;
  description: string;
  unit: string;
  tenant?: string;
  issue: string;
  priority: 'High' | 'Medium' | 'Low' | 'Emergency';
  status: 'Pending' | 'In Progress' | 'Completed' | 'Cancelled';
  cost?: number;
  assignedTo?: string;
  createdAt: string;
  updatedAt: string;
  estimatedCompletion?: string;
  tenantId: string;
  propertyId: string;
}

export interface Payment {
  id: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Failed' | 'Overdue';
  dueDate: string;
  paidDate?: string;
  method: string;
  tenantId: string;
  unitId: string;
  transactionId?: string;
  type?: 'rent' | 'utility' | 'maintenance';
}

export interface Notification {
  id: string;
  title?: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success';
  read: boolean;
  createdAt: string;
  userId: string;
  timestamp: string;
}

export interface ServiceProvider {
  id: number;
  name: string;
  service: string;
  agency: string;
  phone: string;
  email: string;
  status: 'active' | 'pending' | 'inactive';
  rating: number;
  experience: string;
  shift: string;
  salary: number;
  joinDate: string;
  verificationStatus: 'verified' | 'pending' | 'rejected';
  documents: string[];
  address: string;
  emergencyContact: string;
}

export interface Agency {
  id: number;
  name: string;
  type: string;
  contact: string;
  email: string;
  address: string;
  license: string;
  rating: number;
  activeProviders: number;
  verificationStatus: 'verified' | 'pending' | 'rejected';
}

export interface UtilityBill {
  id: number;
  type: 'electricity' | 'water' | 'gas';
  provider: string;
  amount: number;
  dueDate: string;
  status: 'pending' | 'paid' | 'overdue';
  units: number;
  rate: number;
  billDate: string;
  billNumber: string;
  previousReading: number;
  currentReading: number;
  connectionId: string;
  paidDate?: string;
  paymentMethod?: string;
}

export interface Document {
  id: number;
  type: string;
  status: 'verified' | 'pending' | 'under_review' | 'rejected';
  uploadDate: string;
  fileName: string;
  rejectionReason?: string;
}

export interface LeaseExtension {
  id: number;
  duration: string;
  requestDate: string;
  status: 'pending' | 'approved' | 'rejected';
  reason: string;
  newEndDate: string;
  adminComments: string;
}