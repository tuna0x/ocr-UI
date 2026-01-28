export default function UploadBox({ file, setFile }) {
  return (
    <label
      className="flex flex-col items-center justify-center w-full h-52
      border-2 border-dashed rounded-xl cursor-pointer
      border-gray-300 bg-gray-50 hover:bg-gray-100 transition"
    >
      <input
        type="file"
        accept=".pdf,.png,.jpg,.jpeg"
        className="hidden"
        onChange={(e) => setFile(e.target.files[0])}
      />

      {!file ? (
        <>
          <div className="text-4xl mb-2">📄</div>
          <p className="font-medium text-gray-700">
            Click hoặc kéo thả file PDF / Image
          </p>
          <p className="text-sm text-gray-400 mt-1">PNG, JPG, PDF</p>
        </>
      ) : (
        <div className="text-center">
          <p className="text-green-600 font-semibold">✔ Đã chọn file</p>
          <p className="text-gray-700 mt-1">{file.name}</p>
        </div>
      )}
    </label>
  );
}
