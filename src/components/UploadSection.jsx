import { useState, useEffect } from "react";
import { LuUpload } from "react-icons/lu";
import { toast } from 'react-toastify';

export default function UploadSection({ onResult, loading, setLoading }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (!selectedFile) {
      setPreview(null);
      return;
    }

    const url = URL.createObjectURL(selectedFile);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [selectedFile]);

  // drag & drop handlers
  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) setSelectedFile(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) setSelectedFile(file);
  };

  const handleUpload = async () => {
    if (!selectedFile) return toast.error("Please select a file first.");
    setLoading(true);
    onResult(null);

    try {
      const formData = new FormData();
      formData.append("file", selectedFile);

      const res = await fetch("http://localhost:8000/api/predict", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        toast.error("Prediction failed. Please try again.");
        throw new Error("Prediction failed");
      }

    const data = await res.json();
    const result = data;

    const summaryRes = await fetch("http://localhost:8000/api/summary", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ disease: result.prediction }),
    });

    if (!summaryRes.ok) {
      toast.error("Failed to fetch summary.");
      throw new Error("Summary fetch failed");
    }

    const summaryData = await summaryRes.json();

    if (onResult){
      onResult({ ...result, summary: summaryData.summary });
      toast.success("Image analyzed successfully.");
    } 

    } catch (error) {
      console.error(error);
      toast.error("Failed to analyze image. Please try again.");
      if (onResult) onResult(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="text-left">
      <h3 className="text-2xl font-semibold text-blue-800 mb-4">
        Upload Image
      </h3>

      <label
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        className="w-full block p-3 rounded-2xl border border-gray-200 glass-card cursor-pointer hover:shadow-md transition-shadow duration-150"
      >
        <div className="flex items-center gap-2 md:gap-4">
          <div className="w-10 h-10 md:w-20 md:h-20 rounded-lg bg-linear-to-tr from-blue-50 to-cyan-50 flex items-center justify-center border border-gray-100">
            <LuUpload className="h-5 w-5 md:h-10 md:w-10 text-blue-600"/>
          </div>

          <div className="flex-1">
            <p className="text-sm text-gray-500 md:text-gray-600">
              <span className="block md:hidden">Choose clear, High-contrast, focused image of the affected area.</span>
              <span className="hidden md:block">Choose or drop a clear photo of the affected area.</span>
            </p>
            <p className="hidden md:block mt-2 text-sm text-gray-500">
              High-contrast, focused images work best.
            </p>
          </div>
        </div>

        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="sr-only"
        />
      </label>

      {preview && (
        <div className="mt-4">
          <div className="rounded-xl overflow-hidden border border-gray-100">
            <img
              src={preview}
              alt="preview"
              className="w-full h-60 object-cover"
            />
          </div>
          <p className="mt-2 text-sm text-gray-600">
            {selectedFile?.name}
          </p>
        </div>
      )}

      <div className="mt-4 flex items-center gap-3">
        <button
          onClick={handleUpload}
          disabled={loading || !selectedFile}
          className="btn-primary disabled:opacity-60 transform hover:-translate-y-0.5"
        >
          {loading ? "Analyzing..." : "Upload & Diagnose"}
        </button>

        <button
          onClick={() => {
            setSelectedFile(null);
            if (onResult) onResult(null);
          }}
          className="px-4 py-2 rounded-lg border border-gray-200 text-sm bg-white hover:bg-gray-50"
        >
          Clear
        </button>
      </div>
    </div>
  );
}
