import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [q, setQ] = useState("");

  return (
    <div className="flex gap-4 mb-6">
      <input
        className="border rounded px-4 py-2 flex-1"
        placeholder="Tìm theo CCCD / họ tên"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <button
        onClick={() => onSearch(q)}
        className="bg-green-600 text-white px-6 rounded"
      >
        Tìm
      </button>
    </div>
  );
}
