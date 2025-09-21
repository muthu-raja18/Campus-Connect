"use client";
import { useEffect, useState } from "react";
import Sidebar, { SidebarItem } from "./Sidebar";

type DashboardLayoutProps = {
  sidebarItems: SidebarItem[];
  themeColor?: "blue" | "green";
  children: React.ReactNode;
};

export default function DashboardLayout({
  sidebarItems,
  themeColor = "blue",
  children,
}: DashboardLayoutProps) {
  const [isMobile, setIsMobile] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  useEffect(() => {
    const checkScreen = () => {
      const isSmall = window.innerWidth < 768;
      setIsMobile(isSmall);
      setIsSidebarOpen(!isSmall);
    };
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-200 relative">
      {/* Sidebar toggle for mobile */}
      {isMobile && (
        <button
          className="fixed top-4 left-4 z-50 p-2 bg-gray-700 text-white rounded"
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        >
          {isSidebarOpen ? "✖" : "☰"}
        </button>
      )}

      {/* Sidebar */}
      {isSidebarOpen && (
        <div className="sticky top-0 h-screen z-40">
          <Sidebar items={sidebarItems} themeColor={themeColor} />
        </div>
      )}

      {/* Content */}
      <main className="flex-1 p-4 sm:p-8 overflow-y-auto">{children}</main>
    </div>
  );
}
