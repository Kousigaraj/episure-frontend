export default function DiagnosisResult({ result, loading }) {

  if (!loading && !result) return null;

  return (
    <div className="bg-white/80 backdrop-blur-lg border border-blue-100 p-6 rounded-2xl shadow-md mt-6 text-center">
      {loading && (
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
          <p className="text-sm text-gray-600 font-medium">Analyzing your skin image... This may take a few seconds.</p>
        </div>
      )}
      { result && (
      <>
      <h2 className="text-2xl font-semibold text-blue-700">Diagnosis Result</h2>

      <div className="mt-4 p-4 bg-linear-to-r from-blue-100 to-cyan-100 rounded-xl">
        <p className="text-lg text-gray-800">
          <span className="font-bold text-blue-600">{result?.prediction}</span>
        </p>
        <p className="text-sm text-gray-600 mt-1">
          Confidence: {result?.confidence}%
        </p>
      </div>

      {/* <p className="mt-4 text-gray-700">Appearance looks {result.prediction}. If you notice changes in size, color, or shape, consult a dermatologist.</p> */}
      <p className="mt-4 text-gray-700">{result?.summary}</p>
      <hr className="my-4 border-gray-200" />
      <p className="text-sm text-gray-500 leading-relaxed">
        {result?.disclaimer}
      </p>
      </>)}
    </div>
  );
}

