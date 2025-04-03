import { atomWithStorage } from "jotai/utils";

interface AuthState {
  isAuthenticated?: boolean;
  isOnboardingCompleted?: boolean;
  type?: string;
  staff_role?: string;
  merchant?: string;
  [key: string]: any;
}

export const authAtom = atomWithStorage<AuthState | null>(
  "auth",
  null,
  undefined,
  {
    getOnInit: true,
  }
);
