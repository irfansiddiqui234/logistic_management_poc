import { TransportMode } from '../types';

export interface MasterPort {
  code: string;
  name: string;
  country_code: string;
  mode: TransportMode;
  latitude: number;
  longitude: number;
}

export const defaultMasterPorts: MasterPort[] = [
  { code: 'INBOM', name: 'Nhava Sheva / JNPT Mumbai', country_code: 'IND', mode: 'sea', latitude: 18.9499, longitude: 72.9515 },
  { code: 'INMAA', name: 'Chennai Port', country_code: 'IND', mode: 'sea', latitude: 13.0844, longitude: 80.2929 },
  { code: 'AEJEA', name: 'Jebel Ali Port Dubai', country_code: 'ARE', mode: 'sea', latitude: 25.0069, longitude: 55.0617 },
  { code: 'SGSIN', name: 'Port of Singapore', country_code: 'SGP', mode: 'sea', latitude: 1.2644, longitude: 103.8400 },
  { code: 'CNSHA', name: 'Shanghai Port', country_code: 'CHN', mode: 'sea', latitude: 31.2304, longitude: 121.4737 },
  { code: 'USLAX', name: 'Los Angeles Port', country_code: 'USA', mode: 'sea', latitude: 33.7432, longitude: -118.2673 },
  { code: 'BOM-AIR', name: 'Chhatrapati Shivaji Maharaj Airport Cargo Terminal', country_code: 'IND', mode: 'air', latitude: 19.0896, longitude: 72.8656 },
  { code: 'DXB-AIR', name: 'Dubai International Airport Cargo Village', country_code: 'ARE', mode: 'air', latitude: 25.2532, longitude: 55.3657 }
];
