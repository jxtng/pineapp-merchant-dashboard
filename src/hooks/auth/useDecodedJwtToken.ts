import { JwtPayload, jwtDecode } from 'jwt-decode';
interface IJwtPayload extends JwtPayload {
  user?: any;
  role?: string;
  staff_role?: string;
}

export const getDecodedJwtToken = (token: string): IJwtPayload => {
  return jwtDecode(token);
};
