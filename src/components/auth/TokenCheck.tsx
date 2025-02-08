"use client";

import { authAtom } from "@/src/store/authAtoms";
import { useAtom } from "jotai";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Cookies from "js-cookie";

const TokenCheck = () => {
  const [auth, setAuth] = useAtom(authAtom);
  const router = useRouter();

  useEffect(() => {
    const token = Cookies.get("token");
    const hasAuth =
      auth ||
      (typeof window !== "undefined" && window.localStorage.getItem("auth"));

    if (!token && hasAuth) {
      // Clear all auth related data
      if (typeof window !== "undefined") {
        window.localStorage.removeItem("auth");
      }

      setAuth(null);

      // Redirect based on user type
      const userType = (auth as any)?.type?.toLowerCase();
      const redirectPath =
        userType === "merchant"
          ? "/sign-in/business"
          : userType === "super"
          ? "/sign-in/super-admin"
          : "/sign-in/admin";

      router.push(redirectPath);
      setTimeout(() => {
        router.refresh();
      }, 500);
    }
  }, [auth, setAuth, router]);

  return null;
};

export default TokenCheck;
