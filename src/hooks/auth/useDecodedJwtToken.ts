import { JwtPayload, jwtDecode } from "jwt-decode";
interface IJwtPayload extends JwtPayload {
  exp?: number;
  id?: string;
  is_verified?: string;
  merchant?: string;
  name?: string;
  phone_number?: string;
  staff_role?: string;
  type?: string;

  user?: any;
  role?: string;
}

export const getDecodedJwtToken = (token: string): IJwtPayload => {
  return jwtDecode(token);
};
