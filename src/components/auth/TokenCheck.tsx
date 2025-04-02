"use client";

import { authAtom } from "@/src/store/authAtoms";
import { useAtom } from "jotai";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Cookies from "js-cookie";

/**
 * TokenCheck component handles authentication state and redirects:
 * - Redirects to sign-in when token is missing but auth state exists
 * - Redirects to welcome page for users who haven't completed onboarding
 * - Handles different redirect paths based on user type
 */
const TokenCheck = () => {
  const [auth, setAuth] = useAtom(authAtom);
  const router = useRouter();

  useEffect(() => {
    // Get current path
    const currentPath = window.location.pathname;
    const allowedPaths = ["/onBoarding", "/welcome"];

    const token = Cookies.get("token");
    const hasAuth =
      auth ||
      (typeof window !== "undefined" && window.localStorage.getItem("auth"));

    // Handle authentication checks
    if (!token && hasAuth) {
      // Clear all auth related data
      if (typeof window !== "undefined") {
        window.localStorage.removeItem("auth");
      }
      setAuth(null);

      // Determine redirect path based on user type
      const userType = (auth as any)?.type?.toLowerCase();
      const redirectPath =
        userType === "merchant"
          ? "/sign-in/business"
          : userType === "super"
          ? "/sign-in/super-admin"
          : "/sign-in/";

      router.push(redirectPath);
      setTimeout(() => {
        router.refresh();
      }, 500);
      return;
    }

    // Handle onboarding redirect - but skip if we're already on allowed paths
    if (
      token &&
      hasAuth &&
      !(auth as any)?.isOnboardingCompleted &&
      !currentPath.startsWith("/onBoarding") &&
      !currentPath.startsWith("/welcome")
    ) {
      router.push("/welcome");
    }
  }, [auth, setAuth, router]);

  return null;
};

export default TokenCheck;
