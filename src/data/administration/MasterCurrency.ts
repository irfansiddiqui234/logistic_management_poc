export interface MasterCurrency {
  code: string;
  name: string;
  minor_units: number;
}

export const defaultMasterCurrencies: MasterCurrency[] = [
  { code: 'USD', name: 'US Dollar', minor_units: 2 },
  { code: 'INR', name: 'Indian Rupee', minor_units: 2 },
  { code: 'AED', name: 'UAE Dirham', minor_units: 2 },
  { code: 'SGD', name: 'Singapore Dollar', minor_units: 2 },
  { code: 'EUR', name: 'Euro', minor_units: 2 }
];
