// Types for reservation data
export interface ReservationCustomerDetails {
  title: string;
  full_name: string;
  id_type: string;
  id_number: string;
  phone_number: string;
  email_address: string;
}

export interface ThirdPartyContact {
  name: string;
  phone_number: string;
}

export interface Reservable {
  _id: string;
  merchant: string;
  name: string;
  price: number;
  image: string[];
  min_duration: number;
  max_duration: number;
  type: string;
  status: string;
  __v: number;
  capacity?: number;
  amenity?: string;
  description?: string;
  size?: number;
}

export interface Reservation {
  _id: string;
  merchant: string;
  reservable: Reservable;
  start_time: string;
  end_time: string;
  reserved_for_name: string;
  expected_number_of_guests: number;
  other_details: string;
  customer_details: ReservationCustomerDetails;
  status: "pending" | "checked-in" | "checked-out" | "cancelled" | string;
  __v: number;
  guests: any[];
  third_party_contact?: ThirdPartyContact;
  third_party_reservation: boolean;
  payment_status: "PENDING" | "PAID" | string;
  customer?: string;
  reservation_for?: string;
  subtotal?: number;
  vat?: number;
  purchase_tax?: number;
  total?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface ReservationsResponse {
  data: {
    reservations: Reservation[];
    meta: {
      total: number;
      page: number;
      limit: number;
    };
  };
  message: string;
}

export interface ReservationStatusCounts {
  confirmed: number;
  awaited: number;
  cancelled: number;
  failed: number;
  total: number;
}
