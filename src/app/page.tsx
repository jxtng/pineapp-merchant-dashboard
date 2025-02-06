"use client";
import Image from "next/image";
import logo from "@/src/assets/logo.svg";
import { useRouter } from "next/navigation";
import { useAtom } from "jotai";
import { authAtom } from "@/src/store/authAtoms";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { FaCashRegister, FaChartPie } from "react-icons/fa6";
import { HiUsers } from "react-icons/hi2";
import { notify } from "../utils/function";

export default function Home() {
  const router = useRouter();
  const [auth, setAuth] = useAtom(authAtom);

  const handleLogout = async () => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem("auth");
    }

    notify("You have to login again to continue", { type: "blank" });

    if ((auth as any)?.type?.toLowerCase() === "merchant") {
      router.push("/sign-in/business");
    } else if ((auth as any)?.type?.toLowerCase() === "super") {
      router.push("/sign-in/super-admin");
    } else {
      router.push("/sign-in/admin");
    }

    setTimeout(() => {
      router.refresh();
    }, 500);

    setAuth(null);
  };

  const handlePosClick = () => {
    const role = (auth as any)?.type?.toLowerCase();
    if (role === "super") {
      router.push("/home");
    } else if (role === "admin") {
      router.push("/admin");
    } else if (role === "merchant") {
      router.push("/merchant");
    } else {
      handleLogout();
    }
  };

  useEffect(() => {
    if (!(auth as any)?.isAuthenticated) {
      router.push("/sign-in");
    }
  }, [auth, router]);

  if (!(auth as any)?.isAuthenticated) return null;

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
    hover: {
      scale: 1.02,
      boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
      border: "2px solid transparent",
    },
  };

  const iconContainerVariants = {
    hover: {
      scale: 1.1,
      transition: { duration: 0.2 },
    },
  };

  return (
    <div className="min-h-screen content-center bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-8"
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
          className="text-3xl font-bold text-center mb-12 text-gray-800"
        >
          Select an application to continue
        </motion.h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.button
            variants={cardVariants}
            initial="initial"
            animate="animate"
            whileHover="hover"
            transition={{ duration: 0.3 }}
            onClick={handlePosClick}
            className="p-8 bg-white rounded-xl text-center border-2 border-mid-green/10 hover:border-transparent transition group"
          >
            <motion.div
              variants={iconContainerVariants}
              className="mx-auto mb-6 w-16 h-16 flex items-center justify-center bg-mid-green/10 rounded-xl group-hover:bg-mid-green/15"
            >
              <FaCashRegister className="text-3xl text-mid-green" />
            </motion.div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              Point of Sales
            </h2>
            <p className="text-dark-gray text-sm">Access your POS system</p>
          </motion.button>

          <motion.a
            variants={cardVariants}
            initial="initial"
            animate="animate"
            whileHover="hover"
            transition={{ duration: 0.3, delay: 0.1 }}
            href={hrUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-8 bg-white rounded-xl text-center border-2 border-orange/10 hover:border-transparent transition group"
          >
            <motion.div
              variants={iconContainerVariants}
              className="mx-auto mb-6 w-16 h-16 flex items-center justify-center bg-orange/10 rounded-xl group-hover:bg-orange/15"
            >
              <HiUsers className="text-3xl text-orange" />
            </motion.div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              HR Manager
            </h2>
            <p className="text-dark-gray text-sm">Manage your HR operations</p>
          </motion.a>

          <motion.a
            variants={cardVariants}
            initial="initial"
            animate="animate"
            whileHover="hover"
            transition={{ duration: 0.3, delay: 0.2 }}
            href={accountingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-8 bg-white rounded-xl text-center border-2 border-yellowOrange/10 hover:border-transparent transition group"
          >
            <motion.div
              variants={iconContainerVariants}
              className="mx-auto mb-6 w-16 h-16 flex items-center justify-center bg-yellowOrange/10 rounded-xl group-hover:bg-yellowOrange/15"
            >
              <FaChartPie className="text-3xl text-yellowOrange" />
            </motion.div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              Accounting
            </h2>
            <p className="text-dark-gray text-sm">Access accounting tools</p>
          </motion.a>
        </div>
      </div>
    </div>
  );
}
