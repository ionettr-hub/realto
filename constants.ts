import { RealEstateMetric, MacroData, User, HotMarket, NewsItem } from './types';

export const MOCK_RE_METRICS: RealEstateMetric[] = [
  { month: 'Jan', medianPrice: 425000, inventoryLevel: 2.1, daysOnMarket: 45 },
  { month: 'Feb', medianPrice: 428000, inventoryLevel: 1.9, daysOnMarket: 42 },
  { month: 'Mar', medianPrice: 435000, inventoryLevel: 1.8, daysOnMarket: 35 },
  { month: 'Apr', medianPrice: 442000, inventoryLevel: 1.6, daysOnMarket: 28 },
  { month: 'May', medianPrice: 448000, inventoryLevel: 1.5, daysOnMarket: 24 },
  { month: 'Jun', medianPrice: 455000, inventoryLevel: 1.4, daysOnMarket: 21 },
];

export const MOCK_MACRO_DATA: MacroData[] = [
  { month: 'Jan', mortgageRate: 6.1, cpi: 3.1, jobGrowth: 1.2 },
  { month: 'Feb', mortgageRate: 6.3, cpi: 3.2, jobGrowth: 1.1 },
  { month: 'Mar', mortgageRate: 6.5, cpi: 3.4, jobGrowth: 1.3 },
  { month: 'Apr', mortgageRate: 6.8, cpi: 3.5, jobGrowth: 1.0 },
  { month: 'May', mortgageRate: 7.1, cpi: 3.8, jobGrowth: 0.9 },
  { month: 'Jun', mortgageRate: 7.2, cpi: 3.7, jobGrowth: 0.8 },
];

export const HOT_MARKETS_DATA: HotMarket[] = [
  { zipCode: '10001', neighborhood: 'Chelsea', activeListings: 45, pendingListings: 30, absorptionRate: 66.6, medianPrice: 1250000, velocityScore: 92 },
  { zipCode: '11211', neighborhood: 'Williamsburg', activeListings: 120, pendingListings: 85, absorptionRate: 70.8, medianPrice: 980000, velocityScore: 88 },
  { zipCode: '10014', neighborhood: 'West Village', activeListings: 25, pendingListings: 10, absorptionRate: 40.0, medianPrice: 2100000, velocityScore: 65 },
  { zipCode: '11101', neighborhood: 'LIC', activeListings: 200, pendingListings: 150, absorptionRate: 75.0, medianPrice: 850000, velocityScore: 95 },
  { zipCode: '11201', neighborhood: 'Downtown Bklyn', activeListings: 80, pendingListings: 30, absorptionRate: 37.5, medianPrice: 1100000, velocityScore: 50 },
];

export const MOCK_NEWS: NewsItem[] = [
  { id: '1', title: 'Fed Signals Potential Rate Cut in Q4', source: 'FRED Economic Data', date: '2023-10-25', category: 'Interest Rates', summary: 'Federal Reserve indicates inflation cooling, sparking hope for mortgage rate relief.' },
  { id: '2', title: 'New Zoning Laws Approved for Mixed-Use', source: 'City Planning Dept', date: '2023-10-24', category: 'Local Policy', summary: 'Downtown districts now allow for higher density residential conversion.' },
  { id: '3', title: 'Buyer Broker Commission Rules Update', source: 'NAR', date: '2023-10-22', category: 'Regulatory', summary: 'Major shifts in how buyer agents are compensated take effect next month.' },
  { id: '4', title: 'Inventory Hits 5-Year Low', source: 'Redfin News', date: '2023-10-20', category: 'Market Update', summary: 'Supply constraints continue to drive prices up despite higher rates.' },
];

export const INITIAL_USERS: User[] = [
  { id: '1', name: 'Sarah Miller', email: 'sarah.m@nexus.re', role: 'Broker', status: 'Active', lastActive: '2023-10-24' },
  { id: '2', name: 'David Chen', email: 'd.chen@nexus.re', role: 'Agent', status: 'Active', lastActive: '2023-10-23' },
  { id: '3', name: 'Marcus Johnson', email: 'marcus.j@nexus.re', role: 'Analyst', status: 'Inactive', lastActive: '2023-09-15' },
];