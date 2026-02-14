export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Broker' | 'Agent' | 'Analyst';
  status: 'Active' | 'Inactive' | 'Pending';
  lastActive: string;
}

// --- Dashboard View Types ---

export interface RealEstateMetric {
  month: string;
  medianPrice: number;
  inventoryLevel: number; // Months of supply
  daysOnMarket: number;
}

export interface MacroData {
  month: string;
  mortgageRate: number; // 30-Year Fixed
  cpi: number; // Consumer Price Index
  jobGrowth: number; // Percentage
}

export interface HotMarket {
  zipCode: string;
  neighborhood: string;
  activeListings: number;
  pendingListings: number;
  absorptionRate: number; // Pending / Active
  medianPrice: number;
  velocityScore: number; // 0-100 heat score
}

export interface NewsItem {
  id: string;
  title: string;
  source: string;
  date: string;
  category: 'Regulatory' | 'Interest Rates' | 'Local Policy' | 'Market Update';
  summary: string;
}

export interface PriceDropAlert {
  listingId: string;
  address: string;
  neighborhood: string;
  originalPrice: number;
  currentPrice: number;
  dropPercentage: number;
  daysSinceDrop: number;
}

export type TimeRange = '6m' | '1y' | '3y' | '5y';

export interface OnboardingStep {
  id: string;
  label: string;
  completed: boolean;
}

// --- SQL Schema Types (Source of Truth) ---

export interface SQL_PropertyListing {
  listing_id: string;
  address: string;
  zip_code: string;
  neighborhood: string;
  list_date: string;
  original_price: number;
  current_price: number;
  status: 'Active' | 'Pending' | 'Sold';
}

export interface SQL_PriceLog {
  log_id: string;
  listing_id: string;
  change_date: string;
  old_price: number;
  new_price: number;
}

export interface SQL_SaleTransaction {
  sale_id: string;
  listing_id: string;
  sale_date: string;
  sale_price: number;
}

export interface SQL_MacroIndicator {
  record_date: string;
  indicator_type: 'MORTGAGE_30Y' | 'CPI' | 'UNEMPLOYMENT';
  value: number;
}