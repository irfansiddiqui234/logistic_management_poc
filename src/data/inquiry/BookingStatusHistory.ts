import { BookingStatus } from '../types';

export interface BookingStatusHistory {
  id: string;
  booking_id: string;
  from_status?: BookingStatus;
  to_status: BookingStatus;
  changed_by: string;
  changed_at: string;
  reason?: string;
}

export const defaultBookingStatusHistories: BookingStatusHistory[] = [
  { id: 'bsh-001', booking_id: 'bk-001', from_status: 'DRAFT', to_status: 'CONFIRMED', changed_by: 'usr-002', changed_at: '2026-11-23T10:00:00Z', reason: 'Shipper signed booking note & passed credit check' }
];
