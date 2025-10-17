export type LoanCategoryKey = 'wedding' | 'home' | 'business' | 'education';

export interface LoanSubcategory {
  key: string;
  label: string;
}

export interface LoanCategory {
  key: LoanCategoryKey;
  label: string;
  maxAmount: number | null; // null means based on requirement
  defaultPeriodYears: number;
  subcategories: LoanSubcategory[];
}

export const LOAN_CATEGORIES: LoanCategory[] = [
  {
    key: 'wedding',
    label: 'Wedding Loans',
    maxAmount: 500000,
    defaultPeriodYears: 3,
    subcategories: [
      { key: 'valima', label: 'Valima' },
      { key: 'furniture', label: 'Furniture' },
      { key: 'valima_food', label: 'Valima Food' },
      { key: 'jahez', label: 'Jahez' }
    ]
  },
  {
    key: 'home',
    label: 'Home Construction Loans',
    maxAmount: 1000000,
    defaultPeriodYears: 5,
    subcategories: [
      { key: 'structure', label: 'Structure' },
      { key: 'finishing', label: 'Finishing' },
      { key: 'loan', label: 'Loan' }
    ]
  },
  {
    key: 'business',
    label: 'Business Startup Loans',
    maxAmount: 1000000,
    defaultPeriodYears: 5,
    subcategories: [
      { key: 'buy_stall', label: 'Buy Stall' },
      { key: 'advance_rent', label: 'Advance Rent for Shop' },
      { key: 'shop_assets', label: 'Shop Assets' },
      { key: 'shop_machinery', label: 'Shop Machinery' }
    ]
  },
  {
    key: 'education',
    label: 'Education Loans',
    maxAmount: null,
    defaultPeriodYears: 4,
    subcategories: [
      { key: 'university_fees', label: 'University Fees' },
      { key: 'child_fees', label: 'Child Fees Loan' }
    ]
  }
];
