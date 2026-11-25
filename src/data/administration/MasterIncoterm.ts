import { Incoterm } from '../types';

export interface MasterIncoterm {
  code: Incoterm;
  description: string;
  risk_transfer_point: string;
}

export const defaultMasterIncoterms: MasterIncoterm[] = [
  { code: 'FOB', description: 'Free On Board', risk_transfer_point: 'When goods are loaded on board vessel' },
  { code: 'CIF', description: 'Cost, Insurance and Freight', risk_transfer_point: 'On board vessel (freight & insurance prepaid to destination)' },
  { code: 'EXW', description: 'Ex Works', risk_transfer_point: 'Seller warehouse or factory floor' },
  { code: 'DDP', description: 'Delivered Duty Paid', risk_transfer_point: 'Delivered to buyer cleared for import' },
  { code: 'DAP', description: 'Delivered at Place', risk_transfer_point: 'Ready for unloading at named place of destination' },
  { code: 'FCA', description: 'Free Carrier', risk_transfer_point: 'Delivered to carrier named by buyer' }
];
