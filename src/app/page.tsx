"use client";
import Image from "next/image";
import logo from "@/assets/logo.svg";
import { useRouter } from "next/navigation";
import { useAtom, useAtomValue } from "jotai";
import { authAtom } from "@/store/authAtoms";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaCashRegister, FaChartPie } from "react-icons/fa6";
import { HiUsers } from "react-icons/hi2";
import { FaSignOutAlt } from "react-icons/fa";
import Cookies from "js-cookie";
import { usePermissionRedirect } from "@/hooks/usePermissionRedirect";
import NotPermittedPage from "@/components/NotPermittedPage";
import { Spinner } from "@/components/ui/spinner";

export default function Home() {
  const router = useRouter();
  const { findFirstAvailablePath, permissions, isLoadingCurrentUser } =
    usePermissionRedirect();
  const [showNotPermitted, setShowNotPermitted] = useState(false);

  const [auth, setAuth] = useAtom(authAtom);

  const handlePosClick = () => {
    const availablePath = findFirstAvailablePath();
    console.log(availablePath);
    if (availablePath) {
      router.push(availablePath);
    } else {
      setShowNotPermitted(true);
    }
  };

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem("auth");
    }

    Cookies.remove("token", {
      path: "/",
      domain: ".pinebusinessgrow.com",
    });

    router.push("/sign-in/");

    setTimeout(() => {
      router.refresh();
    }, 500);

    setAuth(null);
  };

  useEffect(() => {
    if (!auth?.isAuthenticated) {
      router.push("/sign-in");
      return;
    }
  }, [router, auth]);

  // Show loading while checking permissions
  if (isLoadingCurrentUser || !auth?.isAuthenticated) {
    return (
      <div className="absolute inset-0 flex items-center justify-center">
        <Spinner size="xl" className="text-primary" />
      </div>
    );
  }

  if (showNotPermitted) {
    console.log("Not permitted");
    return (
      <NotPermittedPage standalone onBack={() => setShowNotPermitted(false)} />
    );
  }

  const isStaging =
    typeof window !== "undefined" && window.location.href.includes("staging");

  const hrUrl = isStaging
    ? "https://staging-hr.pinebusinessgrow.com"
    : "https://hr.pinebusinessgrow.com";
  const accountingUrl = isStaging
    ? "https://staging-accounting.pinebusinessgrow.com"
    : "https://accounting.pinebusinessgrow.com";

  const cardVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
  };

  return (
    <div className="relative min-h-screen content-center bg-gray-100 p-8">
      {/* Logout button positioned at the top right of the screen */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        onClick={handleLogout}
        className="absolute top-4 right-4 z-50 flex items-center rounded-md bg-white px-4 py-2 text-red-600 shadow-sm transition-colors hover:bg-red-50"
      >
        <FaSignOutAlt className="mr-2" />
        <span>Sign Out</span>
      </motion.button>{" "}
      <div className="relative mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex justify-center pt-8 sm:pt-2"
        >
          <Image
            src={logo}
            alt="PineApp Logo"
            className="h-24 w-auto"
            priority
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-12 text-center text-3xl font-bold text-gray-800"
        >
          Select an application to continue
        </motion.h1>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <motion.button
            variants={cardVariants}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.3 }}
            onClick={handlePosClick}
            className="group rounded-xl border-2 border-primary/10 bg-white p-8 text-center transition hover:scale-105 hover:shadow-xl"
          >
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-green-50/50">
              <FaCashRegister className="text-3xl text-primary" />
            </div>
            <h2 className="mb-3 text-2xl font-semibold text-gray-800">
              Point of Sales
            </h2>
            <p className="text-sm text-gray-500">Access your POS system</p>
          </motion.button>

          <motion.a
            variants={cardVariants}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.3, delay: 0.1 }}
            href={hrUrl}
            rel="noopener noreferrer"
            className="group rounded-xl border-2 border-orange/10 bg-white p-8 text-center transition hover:scale-105 hover:shadow-xl"
            data-slot="button"
          >
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-orange/10">
              <HiUsers className="text-3xl text-orange" />
            </div>
            <h2 className="mb-3 text-2xl font-semibold text-gray-800">
              HR Manager
            </h2>
            <p className="text-sm text-gray-500">Manage your HR operations</p>
          </motion.a>

          <motion.a
            variants={cardVariants}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.3, delay: 0.2 }}
            href={accountingUrl}
            rel="noopener noreferrer"
            className="group rounded-xl border-2 border-yellowOrange/10 bg-white p-8 text-center transition hover:scale-105 hover:shadow-xl"
            data-slot="button"
          >
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-yellowOrange/10">
              <FaChartPie className="text-3xl text-yellowOrange" />
            </div>
            <h2 className="mb-3 text-2xl font-semibold text-gray-800">
              Accounting
            </h2>
            <p className="text-sm text-gray-500">Access accounting tools</p>
          </motion.a>
        </div>
      </div>
    </div>
  );
}
