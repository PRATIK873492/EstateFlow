import type { 
  User, 
  Property, 
  Client, 
  Booking, 
  Document, 
  Payment, 
  Activity,
  PropertyWithDetails,
  BookingWithDetails
} from '@shared/schema';

export type { 
  User, 
  Property, 
  Client, 
  Booking, 
  Document, 
  Payment, 
  Activity,
  PropertyWithDetails,
  BookingWithDetails
};

export interface ValuationResult {
  carpetArea: number;
  builtupArea: number;
  baseRate: number;
  floorPremium: string;
  totalValue: number;
  stampDuty: number;
  registration: number;
  grandTotal: number;
}

export interface UserStats {
  activeProperties: number;
  completedDeals: number;
  pendingActions: number;
  totalInvestment: number;
}

export interface ValuationInput {
  carpetArea: number;
  ratePerSqFt: number;
  floor: number;
}

export type UserRole = 'lawyer' | 'builder' | 'agent' | 'client';
