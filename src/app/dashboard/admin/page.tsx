"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import ConfirmBox from "@/components/ConfirmBox";
import { db } from "@/firebase/config";
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";

// Types
interface Circular {
  id: string;
  postedBy: string;
  title: string;
  message: string;
  category: string;
  createdAt: any;
}

export default function AdminDashboard() {
  const [mode, setMode] = useState<"home" | "list">("home");
  const [circulars, setCirculars] = useState<Circular[]>([]);
  const [postedBy, setPostedBy] = useState("");
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [category, setCategory] = useState("");
  const [feedback, setFeedback] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [confirm, setConfirm] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editFields, setEditFields] = useState({
    postedBy: "",
    title: "",
    message: "",
    category: "General",
  });

  const loadCirculars = async () => {
    const q = query(collection(db, "circulars"), orderBy("createdAt", "desc"));
    const snap = await getDocs(q);
    setCirculars(
      snap.docs.map((doc) => ({ id: doc.id, ...(doc.data() as any) }))
    );
  };

  useEffect(() => {
    if (mode === "list") loadCirculars();
    else {
      setEditingId(null);
      setConfirm(null);
    }
  }, [mode]);

  const handlePost = async (e: any) => {
    e.preventDefault();
    if (!postedBy || !title || !message || !category)
      return setFeedback("❌ Fill all fields");

    await addDoc(collection(db, "circulars"), {
      postedBy,
      title,
      message,
      category,
      createdAt: serverTimestamp(),
    });

    setFeedback("✅ Posted!");
    setPostedBy("");
    setTitle("");
    setMessage("");
    setCategory("");
    loadCirculars();
  };

  const startEdit = (c: Circular) => {
    setEditingId(c.id);
    setConfirm(null);
    setEditFields({
      postedBy: c.postedBy,
      title: c.title,
      message: c.message,
      category: c.category,
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditFields({
      postedBy: "",
      title: "",
      message: "",
      category: "General",
    });
  };

  const saveEdit = async (id: string) => {
    await updateDoc(doc(db, "circulars", id), {
      ...editFields,
    });
    setEditingId(null);
    loadCirculars();
  };

  const handleDelete = async () => {
    if (confirm) {
      await deleteDoc(doc(db, "circulars", confirm));
      setConfirm(null);
      loadCirculars();
    }
  };

  const logout = () => (window.location.href = "/");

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

  const items = [
    { label: "Home", onClick: () => setMode("home"), active: mode === "home" },
    {
      label: "Uploaded Circulars",
      onClick: () => setMode("list"),
      active: mode === "list",
    },
    { label: "Logout", onClick: () => setConfirm("logout"), active: false },
  ];

  return (
    <DashboardLayout sidebarItems={items} themeColor="blue">
      {mode === "home" && (
        <section className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-blue-700 mb-6">
            Welcome Admin 👨‍💼
          </h2>

          <form
            onSubmit={handlePost}
            className="space-y-5 bg-white shadow p-6 rounded-xl"
          >
            <h3 className="text-xl font-semibold text-blue-700 flex items-center gap-2">
              📢 Post a New Circular
            </h3>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Posted By
              </label>
              <input
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your name"
                value={postedBy}
                onChange={(e) => setPostedBy(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Title
              </label>
              <input
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter circular title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Message
              </label>
              <textarea
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter circular message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category
              </label>
              <select
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="" disabled>
                  Select Category
                </option>
                {["General", "Exam", "Event", "Bus Routes"].map((cat) => (
                  <option key={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition cursor-pointer"
              >
                Post Circular
              </button>
            </div>

            {feedback && (
              <p className="text-center text-sm font-medium text-blue-700">
                {feedback}
              </p>
            )}
          </form>
        </section>
      )}

      {mode === "list" && (
        <section>
          <h2 className="text-3xl font-bold text-blue-700 mb-4">
            Uploaded Circulars
          </h2>

          <div className="flex flex-wrap gap-2 mb-4 items-center">
            {["All", "General", "Exam", "Event", "Bus Routes"].map((cat) => (
              <button
                key={cat}
                className={`px-4 py-2 rounded-lg font-medium border transition duration-200 cursor-pointer ${
                  categoryFilter === cat
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white text-blue-700 border-blue-300 hover:bg-blue-100"
                }`}
                onClick={() => setCategoryFilter(cat)}
              >
                {cat}
              </button>
            ))}
            <input
              type="date"
              className="p-2 border rounded-md ml-auto cursor-pointer focus:ring-2 focus:ring-blue-400"
              onChange={(e) => setDateFilter(e.target.value)}
            />
          </div>

          <div className="space-y-5">
            {circulars
              .filter(
                (c) =>
                  (categoryFilter === "All" || c.category === categoryFilter) &&
                  (!dateFilter ||
                    new Date(c.createdAt?.seconds * 1000).toDateString() ===
                      new Date(dateFilter).toDateString())
              )
              .map((c) => {
                const now = Date.now();
                const postedTime = c.createdAt?.seconds * 1000;
                const editable =
                  postedTime && now - postedTime <= 30 * 60 * 1000;

                return (
                  <div
                    key={c.id}
                    className="bg-white p-5 rounded-xl shadow hover:bg-blue-50 transition-transform hover:scale-105 cursor-pointer"
                  >
                    {editingId === c.id ? (
                      <EditForm
                        editFields={editFields}
                        setEditFields={setEditFields}
                        onSave={() => saveEdit(c.id)}
                        onCancel={cancelEdit}
                      />
                    ) : (
                      <>
                        <div className="flex justify-between items-center mb-1 flex-wrap gap-2">
                          <span className="font-semibold text-blue-700 text-sm">
                            {c.postedBy}
                          </span>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                              {formatDate(new Date(postedTime))}
                            </span>
                            {editable && (
                              <button
                                onClick={() => startEdit(c)}
                                className="bg-yellow-400 text-black px-3 py-1 rounded text-sm cursor-pointer"
                              >
                                ✏️ Edit
                              </button>
                            )}
                            <button
                              onClick={() => setConfirm(c.id)}
                              className="bg-red-500 text-white px-3 py-1 rounded text-sm cursor-pointer"
                            >
                              ⛔ Delete
                            </button>
                          </div>
                        </div>
                        <h4 className="font-bold text-lg mb-1">{c.title}</h4>
                        <div className="text-xs bg-gray-200 inline-block px-2 py-0.5 rounded mb-2 text-gray-700">
                          {c.category}
                        </div>
                        <p className="text-gray-800 whitespace-pre-line">
                          {c.message}
                        </p>

                        {confirm === c.id && (
                          <div className="mt-4 p-3 border border-red-300 bg-red-50 rounded flex items-center justify-between gap-4">
                            <span className="text-red-700 font-semibold">
                              Are you sure to delete?
                            </span>
                            <div className="flex gap-2">
                              <button
                                onClick={handleDelete}
                                className="bg-red-600 text-white px-3 py-1 rounded text-sm"
                              >
                                Yes
                              </button>
                              <button
                                onClick={() => setConfirm(null)}
                                className="bg-gray-300 text-gray-800 px-3 py-1 rounded text-sm"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                );
              })}
            {!circulars.length && (
              <p className="text-gray-500 text-center py-10">
                No circulars found.
              </p>
            )}
          </div>
        </section>
      )}

      {confirm === "logout" && (
        <ConfirmBox
          message="Are you sure you want to logout?"
          onConfirm={logout}
          onCancel={() => setConfirm(null)}
        />
      )}
    </DashboardLayout>
  );
}

function EditForm({
  editFields,
  setEditFields,
  onSave,
  onCancel,
}: {
  editFields: any;
  setEditFields: (fields: any) => void;
  onSave: () => void;
  onCancel: () => void;
}) {
  return (
    <div className="space-y-2">
      <Input
        label="Posted By"
        value={editFields.postedBy}
        onChange={(v) => setEditFields((f: any) => ({ ...f, postedBy: v }))}
      />
      <Input
        label="Title"
        value={editFields.title}
        onChange={(v) => setEditFields((f: any) => ({ ...f, title: v }))}
      />
      <div>
        <label className="text-sm text-gray-600 font-semibold">Category</label>
        <select
          className="w-full p-2 border rounded"
          value={editFields.category}
          onChange={(e) =>
            setEditFields((f: any) => ({ ...f, category: e.target.value }))
          }
        >
          {["General", "Exam", "Event", "Bus Routes"].map((cat) => (
            <option key={cat}>{cat}</option>
          ))}
        </select>
      </div>
      <Input
        label="Message"
        value={editFields.message}
        onChange={(v) => setEditFields((f: any) => ({ ...f, message: v }))}
        isTextarea
      />
      <div className="flex gap-4 mt-2">
        <button
          onClick={onSave}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Save
        </button>
        <button
          onClick={onCancel}
          className="bg-gray-400 text-white px-4 py-2 rounded"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
  isTextarea = false,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  isTextarea?: boolean;
}) {
  return (
    <div>
      <label className="text-sm text-gray-600 font-semibold">{label}</label>
      {isTextarea ? (
        <textarea
          className="w-full p-2 border rounded"
          rows={3}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          className="w-full p-2 border rounded"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </div>
  );
}
