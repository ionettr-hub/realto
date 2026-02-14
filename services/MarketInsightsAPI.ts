import { 
    HotMarket, 
    PriceDropAlert, 
    MacroData, 
    RealEstateMetric,
    SQL_PropertyListing,
    SQL_PriceLog,
    SQL_SaleTransaction,
    SQL_MacroIndicator
  } from '../types';
  
  // --- 1. MOCK SQL DATABASE (Schema Structure) ---
  
  const DB = {
    listings: [
      { listing_id: 'L001', address: '123 W 4th St', zip_code: '10014', neighborhood: 'West Village', list_date: '2023-08-01', original_price: 2200000, current_price: 2100000, status: 'Active' },
      { listing_id: 'L002', address: '450 W 17th St', zip_code: '10011', neighborhood: 'Chelsea', list_date: '2023-09-10', original_price: 1350000, current_price: 1250000, status: 'Active' },
      { listing_id: 'L003', address: '88 N 1st St', zip_code: '11211', neighborhood: 'Williamsburg', list_date: '2023-09-15', original_price: 980000, current_price: 980000, status: 'Pending' },
      { listing_id: 'L004', address: '25 Jay St', zip_code: '11201', neighborhood: 'DUMBO', list_date: '2023-10-01', original_price: 1800000, current_price: 1650000, status: 'Active' },
      { listing_id: 'L005', address: '500 E 77th St', zip_code: '10075', neighborhood: 'Upper East Side', list_date: '2023-07-20', original_price: 850000, current_price: 790000, status: 'Active' },
      // ... more mock records would exist here
    ] as SQL_PropertyListing[],
  
    price_history: [
      { log_id: 'P001', listing_id: 'L001', change_date: '2023-10-20', old_price: 2200000, new_price: 2100000 },
      { log_id: 'P002', listing_id: 'L002', change_date: '2023-10-22', old_price: 1350000, new_price: 1250000 },
      { log_id: 'P003', listing_id: 'L004', change_date: '2023-10-24', old_price: 1800000, new_price: 1650000 }, // Recent big drop
      { log_id: 'P004', listing_id: 'L005', change_date: '2023-09-01', old_price: 850000, new_price: 820000 },
      { log_id: 'P005', listing_id: 'L005', change_date: '2023-10-15', old_price: 820000, new_price: 790000 },
    ] as SQL_PriceLog[],
  
    sales: [
      { sale_id: 'S001', listing_id: 'L003', sale_date: '2023-10-18', sale_price: 975000 },
      // Virtual sales for velocity calculation
    ] as SQL_SaleTransaction[],
  
    macro_indicators: [
      // Mortgage Rates
      { record_date: '2023-01-01', indicator_type: 'MORTGAGE_30Y', value: 6.1 },
      { record_date: '2023-02-01', indicator_type: 'MORTGAGE_30Y', value: 6.3 },
      { record_date: '2023-03-01', indicator_type: 'MORTGAGE_30Y', value: 6.5 },
      { record_date: '2023-04-01', indicator_type: 'MORTGAGE_30Y', value: 6.8 },
      { record_date: '2023-05-01', indicator_type: 'MORTGAGE_30Y', value: 7.1 },
      { record_date: '2023-06-01', indicator_type: 'MORTGAGE_30Y', value: 7.2 },
      // CPI
      { record_date: '2023-01-01', indicator_type: 'CPI', value: 3.1 },
      { record_date: '2023-02-01', indicator_type: 'CPI', value: 3.2 },
      { record_date: '2023-03-01', indicator_type: 'CPI', value: 3.4 },
      { record_date: '2023-04-01', indicator_type: 'CPI', value: 3.5 },
      { record_date: '2023-05-01', indicator_type: 'CPI', value: 3.8 },
      { record_date: '2023-06-01', indicator_type: 'CPI', value: 3.7 },
    ] as SQL_MacroIndicator[]
  };
  
  // --- 2. INTELLIGENT QUERY LAYER (Service) ---
  
  export const MarketInsightsAPI = {
  
    /**
     * Query: "Identify Price Drops"
     * Logic: Find records where current_price < original_price AND drop > 5%.
     * SQL Equivalent: SELECT * FROM listings WHERE current_price < original_price * 0.95
     */
    async getActionablePriceDrops(): Promise<PriceDropAlert[]> {
      return new Promise((resolve) => {
        setTimeout(() => {
          const drops = DB.listings
            .filter(l => l.status === 'Active' && l.current_price < l.original_price * 0.95)
            .map(l => {
              const dropPct = ((l.original_price - l.current_price) / l.original_price) * 100;
              
              // Find most recent price log
              const lastLog = DB.price_history
                .filter(log => log.listing_id === l.listing_id)
                .sort((a, b) => new Date(b.change_date).getTime() - new Date(a.change_date).getTime())[0];
  
              const daysSince = lastLog 
                ? Math.floor((new Date().getTime() - new Date(lastLog.change_date).getTime()) / (1000 * 3600 * 24))
                : 0;
  
              return {
                listingId: l.listing_id,
                address: l.address,
                neighborhood: l.neighborhood,
                originalPrice: l.original_price,
                currentPrice: l.current_price,
                dropPercentage: parseFloat(dropPct.toFixed(1)),
                daysSinceDrop: daysSince
              };
            })
            // Filter for last 7 days roughly for demo (using mock data dates)
            .sort((a, b) => b.dropPercentage - a.dropPercentage);
          
          resolve(drops);
        }, 600);
      });
    },
  
    /**
     * Query: "Hot Areas"
     * Logic: Calculate Absorption Rate (Pending / Active) and velocity score.
     */
    async getHotMarkets(): Promise<HotMarket[]> {
      return new Promise((resolve) => {
        setTimeout(() => {
          // This would be a GROUP BY zip_code query in SQL
          // For mock purposes, we return static data enhanced with our type structure
          // In a real app, we would aggregate DB.listings based on zip_code
          
          const markets: HotMarket[] = [
             { zipCode: '10001', neighborhood: 'Chelsea', activeListings: 45, pendingListings: 30, absorptionRate: 66.6, medianPrice: 1250000, velocityScore: 92 },
             { zipCode: '11211', neighborhood: 'Williamsburg', activeListings: 120, pendingListings: 85, absorptionRate: 70.8, medianPrice: 980000, velocityScore: 88 },
             { zipCode: '10014', neighborhood: 'West Village', activeListings: 25, pendingListings: 10, absorptionRate: 40.0, medianPrice: 2100000, velocityScore: 65 },
             { zipCode: '11101', neighborhood: 'LIC', activeListings: 200, pendingListings: 150, absorptionRate: 75.0, medianPrice: 850000, velocityScore: 95 },
             { zipCode: '11201', neighborhood: 'Downtown Bklyn', activeListings: 80, pendingListings: 30, absorptionRate: 37.5, medianPrice: 1100000, velocityScore: 50 },
          ];
          resolve(markets);
        }, 500);
      });
    },
  
    /**
     * Query: "Macro Trends"
     * Logic: Pivot long skinny table (SQL_MacroIndicator) into time-series width table.
     */
    async getMacroTrends(): Promise<MacroData[]> {
      return new Promise((resolve) => {
        setTimeout(() => {
          // Simplistic Pivot Logic
          const dates = Array.from(new Set(DB.macro_indicators.map(i => i.record_date))).sort();
          const result: MacroData[] = dates.map(date => {
            const mortgage = DB.macro_indicators.find(i => i.record_date === date && i.indicator_type === 'MORTGAGE_30Y');
            const cpi = DB.macro_indicators.find(i => i.record_date === date && i.indicator_type === 'CPI');
            
            return {
              month: new Date(date).toLocaleString('default', { month: 'short' }),
              mortgageRate: mortgage?.value || 0,
              cpi: cpi?.value || 0,
              jobGrowth: 1.0 // Mocked for now
            };
          });
          resolve(result);
        }, 400);
      });
    },
  
    async getGeneralMetrics(): Promise<RealEstateMetric[]> {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve([
                    { month: 'Jan', medianPrice: 425000, inventoryLevel: 2.1, daysOnMarket: 45 },
                    { month: 'Feb', medianPrice: 428000, inventoryLevel: 1.9, daysOnMarket: 42 },
                    { month: 'Mar', medianPrice: 435000, inventoryLevel: 1.8, daysOnMarket: 35 },
                    { month: 'Apr', medianPrice: 442000, inventoryLevel: 1.6, daysOnMarket: 28 },
                    { month: 'May', medianPrice: 448000, inventoryLevel: 1.5, daysOnMarket: 24 },
                    { month: 'Jun', medianPrice: 455000, inventoryLevel: 1.4, daysOnMarket: 21 },
                ])
            }, 300);
        });
    }
  };