export interface Auth {
  id: string;
  type: string;
  merchant: string; // merchant-id
  phone_number: string;
  name: string;
  is_verified: string;
  staff_role: string;
  exp: number;
  isAuthenticated: boolean;
  isOnboardingCompleted: boolean;
}
