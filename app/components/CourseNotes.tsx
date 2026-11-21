'use client';

import { useState } from 'react';

interface CourseNotesProps {
  courseId: string;
}

export default function CourseNotes({ courseId }: CourseNotesProps) {
  const [note, setNote] = useState<string>('');
  const [savedNotes, setSavedNotes] = useState<string[]>([]);

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = note.trim();
    if (!trimmed) return;
    setSavedNotes((prev) => [...prev, trimmed]);
    setNote('');
  };

  return (
    <section className="mt-8 p-5 bg-white rounded-lg border border-gray-200 shadow-sm max-w-xl">
      <h2 className="font-bold text-gray-800 mb-3">
        บันทึกช่วยจำสำหรับวิชา {courseId}
      </h2>

      <form onSubmit={handleAddNote} className="flex gap-2">
        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="พิมพ์โน้ตย่อของวิชานี้..."
          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-blue-500"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors cursor-pointer"
        >
          บันทึก
        </button>
      </form>

      {savedNotes.length > 0 && (
        <ul className="mt-4 space-y-2 text-sm text-gray-700 list-disc pl-5">
          {savedNotes.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      )}
    </section>
  );
}