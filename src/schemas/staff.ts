export interface QuickAddStaffPayload {
  name: string;
  email: string;
  phone_number: string;
  gender: "male" | "female";
  role: "STAFF" | "ADMIN";
  password: string;
  confirm_password: string;
}
