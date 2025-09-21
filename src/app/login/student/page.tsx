"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "@/firebase/config";
import { Eye, EyeOff } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function StudentLogin() {
  const [regno, setRegno] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const [toastType, setToastType] = useState<"success" | "error" | "">("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const q = query(
        collection(db, "users"),
        where("username", "==", regno),
        where("password", "==", password),
        where("role", "==", "student")
      );
      const querySnapshot = await getDocs(q);
      if (!querySnapshot.empty) {
        showToast("Login successful! Redirecting...", "success");
        setTimeout(() => {
          router.push("/dashboard/student");
        }, 1500);
      } else {
        showToast("Invalid register number or password", "error");
      }
    } catch {
      showToast("Error connecting to Firebase", "error");
    }
  };

  const showToast = (msg: string, type: "success" | "error") => {
    setToastMsg(msg);
    setToastType(type);
    setTimeout(() => {
      setToastMsg("");
      setToastType("");
    }, 2500);
  };

  const bgColor = toastType === "success" ? "bg-green-600" : "bg-red-600";

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-teal-200 via-white to-lime-200">
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            key="toast"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className={`fixed top-5 right-5 z-50 px-4 py-2 rounded shadow-lg text-white ${bgColor}`}
          >
            {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col md:flex-row bg-white rounded-2xl shadow-2xl overflow-hidden max-w-4xl w-full"
      >
        {/* Left Panel */}
        <div className="md:w-1/2 bg-green-700 text-white p-10 flex flex-col justify-center">
          <h1 className="text-4xl font-bold mb-4">Campus Connect</h1>
          <p className="text-lg font-medium text-green-100">
            Welcome Student 🎓
          </p>
          <p className="text-sm text-green-200 mt-2">
            View academic notices and updates at your fingertips.
          </p>
        </div>

        {/* Right Panel */}
        <div className="md:w-1/2 p-8 flex flex-col justify-center">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
            Student Login
          </h2>

          <form onSubmit={handleLogin} className="space-y-5">
            <input
              type="text"
              placeholder="Register Number"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 transition"
              value={regno}
              onChange={(e) => setRegno(e.target.value)}
              required
            />

            <div className="relative">
              <input
                type={showPass ? "text" : "password"}
                placeholder="Password"
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 pr-10 transition"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <div
                className="absolute top-1/2 right-3 transform -translate-y-1/2 text-green-600 cursor-pointer"
                onClick={() => setShowPass(!showPass)}
              >
                {showPass ? <EyeOff size={20} /> : <Eye size={20} />}
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition cursor-pointer shadow"
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => router.push("/")}
              className="w-full border border-green-600 text-green-600 py-2 rounded-lg hover:bg-green-50 transition cursor-pointer"
            >
              ⬅ Back to Role Selection
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
