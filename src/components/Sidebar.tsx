"use client";
import React from "react";

export interface SidebarItem {
  label: string;
  onClick: () => void;
  active: boolean;
}

type SidebarProps = {
  items: SidebarItem[];
  themeColor?: "blue" | "green";
};

export default function Sidebar({ items, themeColor = "blue" }: SidebarProps) {
  const baseBg =
    themeColor === "green"
      ? "from-green-800 to-green-600"
      : "from-indigo-600 to-indigo-400";

  const hoverBg =
    themeColor === "green" ? "hover:bg-green-600" : "hover:bg-indigo-500";
  const activeBg = themeColor === "green" ? "bg-green-800" : "bg-indigo-800";

  return (
    <aside
      className={`w-60 text-white p-6 space-y-4 min-h-screen bg-gradient-to-b ${baseBg}`}
    >
      <h1 className="text-2xl font-bold">CampusConnect</h1>
      {items.map((item) => (
        <button
          key={item.label}
          onClick={item.onClick}
          className={`block w-full text-left px-3 py-2 rounded cursor-pointer relative overflow-hidden transition-all
              after:content-[''] after:absolute after:left-3 after:right-3 after:bottom-1 after:h-[2px] after:bg-white after:w-0 after:transition-all after:duration-300 hover:after:w-[calc(100%-1.5rem)]
              ${hoverBg} ${item.active ? activeBg : ""}`}
        >
          {item.label}
        </button>
      ))}
    </aside>
  );
}
