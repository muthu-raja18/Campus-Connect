"use client";
import React from "react";

export default function ConfirmBox({
  message,
  onConfirm,
  onCancel,
}: {
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/20">
      <div className="bg-white p-6 rounded-lg shadow-lg space-y-4 w-80">
        <p>{message}</p>
        <div className="flex justify-end gap-4">
          <button
            onClick={onCancel}
            className="px-4 py-2 border rounded cursor-pointer"
          >
            No
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-red-600 text-white rounded cursor-pointer"
          >
            Yes
          </button>
        </div>
      </div>
    </div>
  );
}
