export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  monthlyPrice?: number;
  annualPrice?: number;
  currency?: string;
  pricePeriod: 'month' | 'year';
  description: string;
  features: string[];
  isPopular?: boolean;
  isCustom?: boolean;
}

