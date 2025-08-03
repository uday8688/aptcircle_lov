import { STATUS_TYPES, NOTIFICATION_TYPES, PRIORITY_LEVELS } from '@/lib/constants';

// Status and badge utilities
export const getStatusColor = (status: string): string => {
  switch (status.toLowerCase()) {
    case STATUS_TYPES.COMPLETED:
    case STATUS_TYPES.VERIFIED:
    case STATUS_TYPES.PAID:
    case STATUS_TYPES.ACTIVE:
      return "bg-green-100 text-green-800";
    case STATUS_TYPES.IN_PROGRESS:
      return "bg-blue-100 text-blue-800";
    case STATUS_TYPES.PENDING:
      return "bg-yellow-100 text-yellow-800";
    case STATUS_TYPES.REJECTED:
    case STATUS_TYPES.INACTIVE:
    case STATUS_TYPES.OVERDUE:
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

export const getPriorityColor = (priority: string): string => {
  switch (priority) {
    case PRIORITY_LEVELS.HIGH:
    case PRIORITY_LEVELS.EMERGENCY:
      return "text-red-600";
    case PRIORITY_LEVELS.MEDIUM:
      return "text-orange-600";
    case PRIORITY_LEVELS.LOW:
      return "text-green-600";
    default:
      return "text-gray-600";
  }
};

export const getNotificationIcon = (type: string): string => {
  switch (type) {
    case NOTIFICATION_TYPES.SUCCESS:
      return "🟢";
    case NOTIFICATION_TYPES.WARNING:
      return "🟡";
    case NOTIFICATION_TYPES.ERROR:
      return "🔴";
    default:
      return "🔵";
  }
};

// Date utilities
export const formatDate = (date: string | Date): string => {
  return new Date(date).toLocaleDateString('en-IN');
};

export const formatDateTime = (date: string | Date): string => {
  return new Date(date).toLocaleString('en-IN');
};

export const getDaysRemaining = (dueDate: string): number => {
  return Math.ceil((new Date(dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
};

// Currency utilities
export const formatCurrency = (amount: number): string => {
  return `₹${amount.toLocaleString('en-IN')}`;
};

// Validation utilities
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone: string): boolean => {
  const phoneRegex = /^(\+91[\-\s]?)?[0]?(91)?[789]\d{9}$/;
  return phoneRegex.test(phone);
};

// Array utilities
export const groupBy = <T>(array: T[], key: keyof T): Record<string, T[]> => {
  return array.reduce((result, item) => {
    const group = String(item[key]);
    if (!result[group]) {
      result[group] = [];
    }
    result[group].push(item);
    return result;
  }, {} as Record<string, T[]>);
};

// String utilities
export const capitalize = (str: string): string => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

// Local storage utilities
export const setLocalStorage = (key: string, value: any): void => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Error setting localStorage:', error);
  }
};

export const getLocalStorage = <T>(key: string, defaultValue: T): T => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error('Error getting localStorage:', error);
    return defaultValue;
  }
};

export const removeLocalStorage = (key: string): void => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error('Error removing localStorage:', error);
  }
};

// Generate unique IDs
export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Debounce utility
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};