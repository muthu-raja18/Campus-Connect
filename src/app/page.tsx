"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaUserShield, FaUserGraduate } from "react-icons/fa";

export default function RoleSelector() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(true);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-white to-green-200 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={show ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="bg-white rounded-2xl shadow-2xl overflow-hidden w-full max-w-4xl flex flex-col md:flex-row"
      >
        {/* Left Panel */}
        <div className="md:w-1/2 bg-green-700 text-white p-8 md:p-10 flex flex-col justify-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Campus Connect
          </h1>
          <p className="text-sm md:text-base text-green-100">
            Welcome to your centralized portal 🌐
          </p>
          <p className="text-xs md:text-sm mt-2 text-green-200">
            View academic circulars and updates anytime, anywhere.
          </p>
        </div>

        {/* Right Panel */}
        <div className="md:w-1/2 p-8 flex flex-col justify-center space-y-5">
          <h2 className="text-xl md:text-2xl font-semibold text-green-700 text-center">
            Select Your Role
          </h2>

          <Link
            href="/login/admin"
            className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition cursor-pointer shadow text-center"
          >
            <FaUserShield /> Admin Login
          </Link>
          <Link
            href="/login/student"
            className="w-full flex items-center justify-center gap-2 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition cursor-pointer shadow text-center"
          >
            <FaUserGraduate /> Student Login
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
