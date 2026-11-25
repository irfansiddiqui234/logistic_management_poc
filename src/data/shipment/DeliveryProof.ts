export interface DeliveryProof {
  id: string;
  shipment_leg_id: string;
  signature_document_id?: string;
  photo_document_id?: string;
  received_by_name: string;
  received_at: string;
  latitude?: number;
  longitude?: number;
}

export const defaultDeliveryProofs: DeliveryProof[] = [
  { id: 'pod-001', shipment_leg_id: 'sleg-001', signature_document_id: 'doc-004', photo_document_id: 'doc-005', received_by_name: 'Ganesh Surve (JNPT Yard Inspector)', received_at: '2026-11-24T17:45:00Z', latitude: 18.9499, longitude: 72.9515 }
];
