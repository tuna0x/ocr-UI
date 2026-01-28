import { exportTxt, exportDocx } from "../api/documentApi";

export default function DocumentTable({ data }) {
  return (
    <div className="bg-white shadow-xl rounded-xl overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 text-left">File Name</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((doc) => (
            <tr key={doc.id} className="border-t">
              <td className="p-3">{doc.fileName}</td>
              <td className="p-3 flex gap-3 justify-center">
                <button
                  onClick={() => exportTxt(doc.id)}
                  className="px-3 py-1 bg-gray-800 text-white rounded"
                >
                  TXT
                </button>
                <button
                  onClick={() => exportDocx(doc.id)}
                  className="px-3 py-1 bg-blue-600 text-white rounded"
                >
                  DOCX
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
