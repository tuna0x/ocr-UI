export default function ResultBox({ content, loading }) {
  if (loading) {
    return (
      <div className="mt-6 p-4 rounded-lg bg-yellow-50 text-yellow-700">
        ⏳ Đang scan...
      </div>
    );
  }

  if (!content) return null;

  return (
    <div className="mt-6">
      <h3 className="font-semibold mb-2">📑 Kết quả OCR</h3>
      <textarea
        value={content}
        readOnly
        className="w-full h-64 p-4 border rounded-lg bg-gray-50 resize-none"
      />
    </div>
  );
}
