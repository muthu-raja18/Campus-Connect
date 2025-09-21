"use client";

import { useState, useEffect } from "react";
import { db } from "@/firebase/config";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";
import { SidebarItem } from "@/components/Sidebar";
import ConfirmBox from "@/components/ConfirmBox";
import DashboardLayout from "@/components/DashboardLayout";

type Circular = {
  id: string;
  postedBy: string;
  title: string;
  message: string;
  category: string;
  createdAt: any;
};

export default function StudentDashboard() {
  const sections = [
    "Home",
    "All Circulars",
    "General",
    "Exam",
    "Event",
    "Bus Routes",
  ];
  const [section, setSection] = useState("Home");
  const [dateFilter, setDateFilter] = useState("");
  const [circulars, setCirculars] = useState<Circular[]>([]);
  const [confirm, setConfirm] = useState(false);

  useEffect(() => {
    if (section === "Home") return;
    const q = query(collection(db, "circulars"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      let arr = snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) }));
      if (section !== "All Circulars") {
        arr = arr.filter((c) => c.category === section);
      }
      setCirculars(arr);
    });
    return unsub;
  }, [section]);

  const formatDate = (date: Date) => {
    const d = date.getDate().toString().padStart(2, "0");
    const m = (date.getMonth() + 1).toString().padStart(2, "0");
    const y = date.getFullYear();
    let h = date.getHours();
    const min = date.getMinutes().toString().padStart(2, "0");
    const ampm = h >= 12 ? "pm" : "am";
    h = h % 12 || 12;
    return `${d}-${m}-${y} | ${h}:${min} ${ampm}`;
  };

  const logout = () => {
    window.location.href = "/";
  };

  const items: SidebarItem[] = [
    ...sections.map((sec) => ({
      label: sec,
      onClick: () => {
        setSection(sec);
        setDateFilter("");
      },
      active: sec === section,
    })),
    { label: "Logout", onClick: () => setConfirm(true), active: false },
  ];

  return (
    <DashboardLayout sidebarItems={items} themeColor="green">
      {section === "Home" ? (
        <div>
          <h2 className="text-3xl font-bold text-green-700 mb-2">
            Welcome Student 🎓
          </h2>
          <p className="text-gray-700 text-md max-w-2xl">
            Your one-stop platform for receiving official circulars from the
            campus administration. Stay updated on exams, events, transport
            schedules, and more — all in one place!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
            {[
              {
                title: "📌 General Notices",
                desc: "Catch all campus-wide announcements including holidays, schedules, and admin messages.",
              },
              {
                title: "📝 Exam Updates",
                desc: "Find your exam schedules, room allocations, and other academic alerts here.",
              },
              {
                title: "📅 Events & Seminars",
                desc: "Stay informed about fests, workshops, and guest lectures happening across the campus.",
              },
              {
                title: "🚌 Bus Timings",
                desc: "Access up-to-date route info, pick-up and drop timings tailored for your route.",
              },
              {
                title: "📂 Filter Circulars",
                desc: "Use the category and date filters to find exactly what you’re looking for in seconds.",
              },
              {
                title: "🔐 Safe & Secure",
                desc: "This platform is secured and accessible only to verified students of your campus.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="bg-white p-5 rounded-lg shadow hover:scale-105 active:scale-110 transition-transform cursor-pointer"
              >
                <h3 className="text-lg font-bold text-green-700 mb-1">
                  {card.title}
                </h3>
                <p className="text-sm text-gray-600">{card.desc}</p>
              </div>
            ))}
          </div>

          <p className="mt-10 text-center text-gray-500 text-sm">
            Designed to keep you connected with the latest updates — Anytime,
            Anywhere 📲
          </p>
        </div>
      ) : (
        <div>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-4">
            <h3 className="text-2xl font-semibold text-green-700">
              {section} Circulars
            </h3>
            <input
              type="date"
              className="p-2 border rounded"
              onChange={(e) => setDateFilter(e.target.value)}
            />
          </div>
          <div className="space-y-4">
            {circulars
              .filter(
                (c) =>
                  !dateFilter ||
                  new Date(c.createdAt.seconds * 1000).toDateString() ===
                    new Date(dateFilter).toDateString()
              )
              .map((c) => (
                <div
                  key={c.id}
                  className="bg-white p-4 rounded shadow transition transform hover:scale-105 hover:bg-green-50 cursor-pointer"
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-semibold text-green-700 text-sm">
                      {c.postedBy}
                    </span>
                    <span className="text-xs font-semibold text-green-700 bg-green-100 px-2 py-0.5 rounded">
                      {formatDate(new Date(c.createdAt.seconds * 1000))}
                    </span>
                  </div>
                  <h4 className="font-bold text-lg mb-1">{c.title}</h4>
                  <div className="text-xs bg-green-200 inline-block px-2 py-0.5 rounded mb-2 text-green-800">
                    {c.category}
                  </div>
                  <hr className="my-2 border-gray-200" />
                  <p className="text-gray-800 whitespace-pre-line">
                    {c.message}
                  </p>
                </div>
              ))}
            {!circulars.length && (
              <p className="text-gray-500 text-sm">No circulars available.</p>
            )}
          </div>
        </div>
      )}

      {confirm && (
        <ConfirmBox
          message="Are you sure you want to logout?"
          onConfirm={logout}
          onCancel={() => setConfirm(false)}
        />
      )}
    </DashboardLayout>
  );
}
