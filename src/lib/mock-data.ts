
export interface KeywordData {
  id: string;
  keywordText: string;
  campaignName: string;
  adGroupName: string;
  spend: number;
  clicks: number;
  orders: number;
  sales: number;
  acos: number;
  alertType: 'Wasted' | 'High Risk' | 'Poor Conversion' | 'Healthy';
  recommendedAction?: string;
}

export const MOCK_ACCOUNTS = [
  { id: 'acc-1', name: 'Premium Supplements Co.', status: 'Connected', lastSync: '2 hours ago' },
  { id: 'acc-2', name: 'EcoHome Essentials', status: 'Connected', lastSync: '1 day ago' },
  { id: 'acc-3', name: 'Swift Fitness Gear', status: 'Pending', lastSync: 'N/A' },
];

export const MOCK_KEYWORDS: KeywordData[] = [
  {
    id: 'kw-1',
    keywordText: 'best organic vitamins',
    campaignName: 'Manual_Exact_Health',
    adGroupName: 'Vitamins - Exact',
    spend: 65.40,
    clicks: 42,
    orders: 0,
    sales: 0,
    acos: 0,
    alertType: 'Wasted',
    recommendedAction: 'Pause this keyword immediately as it has high spend with zero conversions.'
  },
  {
    id: 'kw-2',
    keywordText: 'home gym equipment bundle',
    campaignName: 'Auto_Expansion_Home',
    adGroupName: 'Home Gym - Broad',
    spend: 120.00,
    clicks: 150,
    orders: 2,
    sales: 140.00,
    acos: 85.7,
    alertType: 'High Risk',
    recommendedAction: 'Lower bid by 25% or evaluate search terms for negative keyword opportunities.'
  },
  {
    id: 'kw-3',
    keywordText: 'cheap supplements',
    campaignName: 'Competitor_Targeting',
    adGroupName: 'Competitors - Broad',
    spend: 32.50,
    clicks: 28,
    orders: 0,
    sales: 0,
    acos: 0,
    alertType: 'Poor Conversion',
    recommendedAction: 'Review product listing relevancy for this search term or add as negative keyword.'
  },
  {
    id: 'kw-4',
    keywordText: 'multivitamin for men',
    campaignName: 'Core_Performance',
    adGroupName: 'Multivitamins - Core',
    spend: 450.00,
    clicks: 800,
    orders: 120,
    sales: 2400.00,
    acos: 18.7,
    alertType: 'Healthy',
  }
];

export const DASHBOARD_STATS = {
  totalSpend: 12450.00,
  totalSales: 48200.00,
  avgAcos: 25.8,
  estimatedWaste: 1840.50,
};
