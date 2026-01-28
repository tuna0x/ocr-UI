import { useState } from "react";
import UploadBox from "../components/UploadBox";
import ResultBox from "../components/ResultBox";
import { uploadFile } from "../api/ocrApi";

export default function ScanPage() {
  const [file, setFile] = useState(null);
  const [doc, setDoc] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleScan = async () => {
    if (!file) return alert("Chọn file trước!");

    try {
      setLoading(true);
      const res = await uploadFile(file);
      setDoc(res); // { id, fileName, content }
    } catch (e) {
      alert("Scan thất bại");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">🖨️ Scan PDF & Image</h1>

      <UploadBox file={file} setFile={setFile} />

      <button
        onClick={handleScan}
        className="mt-4 w-full py-3 bg-blue-600 text-white rounded-lg
        hover:bg-blue-700 transition font-semibold"
      >
        Scan
      </button>

      <ResultBox content={doc?.content} loading={loading} />
    </div>
  );
}
