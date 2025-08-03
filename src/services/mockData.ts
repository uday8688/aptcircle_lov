import { 
  Property, 
  Unit, 
  MaintenanceRequest, 
  Payment, 
  Notification,
  ServiceProvider,
  Agency,
  UtilityBill 
} from '@/types';

// Mock data for development and testing
export const mockProperties: Property[] = [
  {
    id: '1',
    name: 'Oak View Apartments',
    address: '123 Oak Street, Bangalore',
    units: 12,
    occupied: 11,
    revenue: 1425000,
    expenses: 285000,
    netIncome: 1140000,
    occupancyRate: 91.67,
    avgRent: 95000,
    ownerId: 'owner1'
  },
  {
    id: '2',
    name: 'Maple Heights',
    address: '456 Maple Road, Bangalore',
    units: 8,
    occupied: 7,
    revenue: 950000,
    expenses: 190000,
    netIncome: 760000,
    occupancyRate: 87.5,
    avgRent: 118750,
    ownerId: 'owner1'
  }
];

export const mockUnits: Unit[] = [
  {
    id: '1',
    number: '1A',
    tenant: {
      id: 't1',
      name: 'John Doe',
      email: 'john@email.com',
      phone: '+91 98765 43210'
    },
    rent: 95000,
    status: 'Paid',
    dueDate: '2024-02-01',
    propertyId: '1',
    leaseStart: '2023-01-01',
    leaseEnd: '2024-12-31',
    deposit: 190000
  },
  {
    id: '2',
    number: '1B',
    tenant: {
      id: 't2',
      name: 'Jane Smith',
      email: 'jane@email.com',
      phone: '+91 98765 43211'
    },
    rent: 103000,
    status: 'Overdue',
    dueDate: '2024-01-15',
    propertyId: '1',
    leaseStart: '2023-06-01',
    leaseEnd: '2024-05-31',
    deposit: 206000
  }
];

export const mockMaintenanceRequests: MaintenanceRequest[] = [
  {
    id: '1',
    title: 'Leaky faucet in kitchen',
    description: 'Kitchen faucet has been dripping for 2 days',
    unit: '1A',
    tenant: 'John Doe',
    issue: 'Plumbing',
    priority: 'Medium',
    status: 'In Progress',
    cost: 1500,
    assignedTo: 'ABC Plumbing',
    createdAt: '2024-01-15',
    updatedAt: '2024-01-16',
    estimatedCompletion: '2024-01-22',
    tenantId: 't1',
    propertyId: '1'
  }
];

export const mockNotifications: Notification[] = [
  {
    id: '1',
    title: 'Rent Payment Due',
    message: 'Your rent payment is due in 3 days',
    type: 'warning',
    read: false,
    createdAt: '2024-01-20',
    userId: 't1',
    timestamp: '2024-01-20T10:00:00Z'
  }
];

export const mockServiceProviders: ServiceProvider[] = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    service: 'Security Guard',
    agency: 'SecureGuard Services',
    phone: '+91 98765 43210',
    email: 'rajesh@secureguard.com',
    status: 'active',
    rating: 4.8,
    experience: '5 years',
    shift: 'Night (10 PM - 6 AM)',
    salary: 25000,
    joinDate: '2023-01-15',
    verificationStatus: 'verified',
    documents: ['Aadhaar', 'Police Verification', 'Experience Certificate'],
    address: 'Whitefield, Bangalore',
    emergencyContact: '+91 98765 43211'
  }
];

export const mockAgencies: Agency[] = [
  {
    id: 1,
    name: 'SecureGuard Services',
    type: 'Security',
    contact: '+91 80 1234 5678',
    email: 'info@secureguard.com',
    address: 'MG Road, Bangalore',
    license: 'SEC2023001',
    rating: 4.7,
    activeProviders: 15,
    verificationStatus: 'verified'
  }
];

export const mockUtilityBills: UtilityBill[] = [
  {
    id: 1,
    type: 'electricity',
    provider: 'BESCOM',
    amount: 3250,
    dueDate: '2024-02-05',
    status: 'pending',
    units: 245,
    rate: 13.27,
    billDate: '2024-01-15',
    billNumber: 'BES2024010001',
    previousReading: 1250,
    currentReading: 1495,
    connectionId: '123456789'
  }
];