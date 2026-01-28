import { useEffect, useState } from "react";
import {
  searchDocs,
  exportTxt,
  exportDocx,
  updateDocument,
} from "../api/ocrApi";
import EditModal from "../components/EditModal";

export default function ManagePage() {
  const [keyword, setKeyword] = useState("");
  const [docs, setDocs] = useState([]);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [openModal, setOpenModal] = useState(false);

  useEffect(() => {
    loadDocs("");
  }, []);

  const loadDocs = async (key) => {
    const res = await searchDocs(key);
    setDocs(res);
  };

  const handleSave = async (doc, persist) => {
    setSelectedDoc(doc);

    if (!persist) return;

    try {
      // ✅ gọi đúng API mới
      await updateDocument(doc);

      // cập nhật UI
      setDocs((prev) => prev.map((d) => (d.id === doc.id ? doc : d)));

      setOpenModal(false);
    } catch (err) {
      alert("Lưu dữ liệu thất bại");
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">📂 Quản lý tài liệu OCR</h1>

      {/* SEARCH */}
      <div className="flex gap-2 mb-6">
        <input
          className="flex-1 border rounded-lg px-4 py-2"
          placeholder="Tìm theo tên file hoặc nội dung..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <button
          onClick={() => loadDocs(keyword)}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg"
        >
          Tìm
        </button>
      </div>

      {/* LIST */}
      <div className="space-y-4">
        {docs.map((d) => (
          <div
            key={d.id}
            className="border rounded-xl p-4 bg-white shadow-sm hover:shadow-md cursor-pointer"
            onClick={() => {
              setSelectedDoc(d);
              setOpenModal(true);
            }}
          >
            <div className="flex justify-between">
              <div>
                <p className="text-sm text-gray-500">ID: {d.id}</p>
                <p className="font-semibold">{d.fileName}</p>
                <p className="text-sm text-gray-600 line-clamp-2">
                  {d.content}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    exportTxt(d.id);
                  }}
                  className="px-3 py-1 border rounded text-sm"
                >
                  TXT
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    exportDocx(d.id);
                  }}
                  className="px-3 py-1 border rounded text-sm"
                >
                  DOCX
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL */}
      <EditModal
        open={openModal}
        doc={selectedDoc}
        onClose={() => setOpenModal(false)}
        onSave={handleSave}
      />
    </div>
  );
}
