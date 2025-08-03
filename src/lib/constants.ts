// Application constants
export const APP_CONFIG = {
  name: 'AptCircle',
  version: '2.0',
  description: 'Community-Centric Apartment Management',
  tagline: 'Streamline rent collection, maintenance requests, and community engagement for small to mid-sized apartment buildings across India.'
};

export const CONTACT_INFO = {
  emergency: '+91 98765 43210',
  office: '+91 80 1234 5678',
  email: 'info@aptcircle.com',
  support: 'support@aptcircle.com',
  verification: 'verification@aptcircle.com'
};

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  CONTACT: '/contact',
  PAYMENT: '/payment',
  MAINTENANCE: '/maintenance',
  BACKGROUND_VERIFICATION: '/background-verification',
  LEASE_EXTENSION: '/lease-extension',
  UTILITY_PAYMENTS: '/utility-payments',
  SERVICE_PROVIDER_MANAGEMENT: '/service-provider-management',
  TENANT: '/tenant',
  OWNER: '/owner',
  ADMIN: '/admin',
  VENDOR: '/vendor'
};

export const USER_ROLES = {
  TENANT: 'tenant',
  OWNER: 'owner',
  ADMIN: 'admin',
  VENDOR: 'vendor'
} as const;

export const STATUS_TYPES = {
  ACTIVE: 'active',
  PENDING: 'pending',
  INACTIVE: 'inactive',
  VERIFIED: 'verified',
  REJECTED: 'rejected',
  COMPLETED: 'completed',
  IN_PROGRESS: 'in_progress',
  OVERDUE: 'overdue',
  PAID: 'paid'
} as const;

export const NOTIFICATION_TYPES = {
  INFO: 'info',
  WARNING: 'warning',
  ERROR: 'error',
  SUCCESS: 'success'
} as const;

export const UTILITY_TYPES = {
  ELECTRICITY: 'electricity',
  WATER: 'water',
  GAS: 'gas'
} as const;

export const SERVICE_TYPES = [
  'Security Guard',
  'Housekeeping',
  'Cook',
  'Gardener',
  'Electrician',
  'Plumber',
  'Maintenance'
] as const;

export const PRIORITY_LEVELS = {
  HIGH: 'High',
  MEDIUM: 'Medium',
  LOW: 'Low',
  EMERGENCY: 'Emergency'
} as const;