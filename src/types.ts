export type AppState = 'onboarding' | 'auth' | 'main';
export type MainView = 'dashboard' | 'marketplace' | 'requirements' | 'deals' | 'analytics' | 'profile' | 'chat' | 'tracking' | 'farmer-profile' | 'verification' | 'payment';

export interface CropListing {
  id: string;
  cropName: string;
  image: string;
  farmerName: string;
  location: string;
  quantity: number;
  price: number;
  grade: 'A' | 'B' | 'C';
  harvestDate: string;
  verified: boolean;
  moisture?: number;
}

export interface Requirement {
  id: string;
  cropName: string;
  quantityRequired: number;
  grade: string;
  expectedPrice: string;
  deliveryLocation: string;
  validity: string;
  status: 'Active' | 'Paused' | 'Closed';
  responses: number;
}

export interface Deal {
  id: string;
  cropName: string;
  farmerName: string;
  quantity: number;
  agreedPrice: number;
  status: 'Negotiation' | 'Verification' | 'Payment' | 'Transit' | 'Completed';
  date: string;
  qualityScore?: number;
}

