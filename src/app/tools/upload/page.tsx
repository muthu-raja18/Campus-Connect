"use client";
import { useEffect } from "react";
import { db } from "@/firebase/config";
import { setDoc, doc } from "firebase/firestore";

export default function UploadStudents() {
  useEffect(() => {
    const studentRegNumbers = [
      "951322104035",
      "951322104003",
      "951322104005",
      "951322104037",
      "951322104038",
      "951322104303",
      "951322104305",
    ];

    const uploadStudents = async () => {
      for (const regno of studentRegNumbers) {
        try {
          await setDoc(doc(db, "users", regno), {
            username: regno,
            password: "student@2226",
            role: "student",
          });
          console.log(`✅ Uploaded: ${regno}`);
        } catch (err) {
          console.error(`❌ Failed: ${regno}`, err);
        }
      }
    };

    uploadStudents();
  }, []);

  return (
    <div className="p-6 text-center text-xl text-green-700">
      Uploading students... Check the console!
    </div>
  );
}
