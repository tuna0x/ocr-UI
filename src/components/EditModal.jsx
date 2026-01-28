export default function EditModal({ open, doc, onClose, onSave }) {
  if (!open || !doc) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl w-full max-w-3xl p-6 shadow-xl">
        <h2 className="text-xl font-semibold mb-2">✏️ Sửa nội dung OCR</h2>

        <p className="text-sm text-gray-500 mb-3">
          ID: {doc.id} — {doc.fileName}
        </p>

        <textarea
          className="w-full h-64 border rounded-lg p-4 resize-none focus:outline-none focus:ring"
          value={doc.content}
          onChange={(e) => onSave({ ...doc, content: e.target.value }, false)}
        />

        <div className="flex justify-end gap-2 mt-4">
          <button onClick={onClose} className="px-4 py-2 border rounded-lg">
            Huỷ
          </button>
          <button
            onClick={() => onSave(doc, true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg"
          >
            Lưu
          </button>
        </div>
      </div>
    </div>
  );
}
