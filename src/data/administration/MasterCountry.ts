export interface MasterCountry {
  code: string;
  name: string;
  currency_code: string;
}

export const defaultMasterCountries: MasterCountry[] = [
  { code: 'IND', name: 'India', currency_code: 'INR' },
  { code: 'ARE', name: 'United Arab Emirates', currency_code: 'AED' },
  { code: 'SGP', name: 'Singapore', currency_code: 'SGD' },
  { code: 'USA', name: 'United States of America', currency_code: 'USD' },
  { code: 'CHN', name: 'China', currency_code: 'CNY' },
  { code: 'DEU', name: 'Germany', currency_code: 'EUR' }
];
