import { exportTxt, exportDocx } from "../api/documentApi";

export default function ExportActions({ id }) {
  return (
    <div className="flex gap-4 mt-4">
      <button
        onClick={() => exportTxt(id)}
        className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-black"
      >
        Export TXT
      </button>

      <button
        onClick={() => exportDocx(id)}
        className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
      >
        Export DOCX
      </button>
    </div>
  );
}
