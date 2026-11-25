export interface TerritoryAssignment {
  id: string;
  territory_id: string;
  user_id: string;
  is_primary: boolean;
}

export const defaultTerritoryAssignments: TerritoryAssignment[] = [
  { id: 'ta-001', territory_id: 'terr-001', user_id: 'usr-002', is_primary: true }
];
