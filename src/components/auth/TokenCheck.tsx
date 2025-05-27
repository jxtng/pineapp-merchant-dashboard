"use client";

import { authAtom } from "@/src/store/authAtoms";
import { useAtom } from "jotai";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Cookies from "js-cookie";
import { usePermissionRedirect } from "@/src/hooks/usePermissionRedirect";

/**
 * TokenCheck component handles authentication state and redirects:
 * - Redirects to sign-in when token is missing but auth state exists
 * - Redirects to welcome page for users who haven't completed onboarding
 * - Handles different redirect paths based on user type
 */
const TokenCheck = () => {
  const [auth, setAuth] = useAtom(authAtom);
  const router = useRouter();
  const { findFirstAvailablePath } = usePermissionRedirect();
  useEffect(() => {
    // Get current path
    const currentPath = window.location.pathname;
    const searchParams = new URLSearchParams(window.location.search);
    const hasSetupToken =
      searchParams.get("token") && searchParams.get("source");

    // Skip token check for setup pages with valid tokens
    if (currentPath.startsWith("/setup") && hasSetupToken) {
      return;
    }

    const token = Cookies.get("token");
    const hasAuth =
      auth ||
      (typeof window !== "undefined" && window.localStorage.getItem("auth"));

    // Handle authentication checks - but skip for new users on setup flow
    if (!token && hasAuth && !hasSetupToken) {
      // Clear all auth related data
      if (typeof window !== "undefined") {
        window.localStorage.removeItem("auth");
      }
      setAuth(null);

      router.push("/sign-in");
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
      !currentPath.startsWith("/onboarding") &&
      !currentPath.startsWith("/welcome") &&
      !currentPath.startsWith("/sign-in") &&
      !currentPath.startsWith("/setup")
    ) {
      router.push("/welcome");
      return;
    }

    // If authenticated and onboarding completed, redirect to first available path
    if (
      token &&
      hasAuth &&
      (auth as any)?.isOnboardingCompleted &&
      currentPath === "/"
    ) {
      const availablePath = findFirstAvailablePath();
      if (availablePath) {
        router.push(availablePath);
      }
    }
  }, [auth, setAuth, router, findFirstAvailablePath]);

  return null;
};

export default TokenCheck;
