import { useState } from "react";
import UploadSection from "./components/UploadSection";
import Chatbot from "./components/Chatbot";
import DiagnosisResult from "./components/DiagnosisResult";
import { ToastContainer } from 'react-toastify';

export default function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  return (
    <div className="min-h-screen w-full bg-linear-to-br from-green-50 via-teal-50 to-blue-100 flex flex-col">
      {/* 🌟 Header Section */}
      <header className="bg-linear-to-r from-teal-600 to-blue-600 text-white shadow-lg py-3 md:py-6">
        <div className="max-w-5xl mx-auto text-center px-4">
          <h1 className="text-4xl font-bold tracking-wide mb-2">
            <span className="block md:hidden">EpiSure</span>
            <span className="hidden md:block">EpiSure - AI Skin Diagnosis</span>
          </h1>
          <p className="hidden md:block text-lg font-light text-teal-100">
            Empowering healthcare through intelligent skin analysis.
          </p>
        </div>
      </header>

      {/* 🩺 Description Section */}
      <section className="flex flex-col items-center text-center mt-12 px-6">
        <div className="max-w-2xl bg-white/60 backdrop-blur-md shadow-md rounded-2xl p-6 border border-teal-100">
          <h2 className="text-2xl font-semibold text-blue-800 mb-3">
            Welcome to EpiSure
          </h2>
          <p className="text-gray-700 leading-relaxed">
            EpiSure uses advanced AI technology to assist in early detection of
            skin conditions. Upload a clear image of the affected area, and our
            intelligent model will analyze and provide diagnostic insights with
            accuracy and efficiency.
          </p>
        </div>
      </section>

      {/* 📁 Upload Section */}
      <section className="flex justify-center mt-12 mb-10 px-4">
        <div className="bg-white shadow-lg rounded-2xl p-8 border border-gray-100 w-[95%] md:w-[80%] lg:w-[60%] xl:w-[50%]">
          <UploadSection onResult={setResult} loading={loading} setLoading={setLoading} />

          {/* show diagnosis if present */}
          <div className="mt-6">
            <DiagnosisResult result={result} loading={loading} />
          </div>
        </div>
      </section>

      {/* 💬 Floating Chatbot */}
      <Chatbot disease={result?.prediction}/>

      {/* Footer */}
      <footer className="mt-auto bg-white/50 text-center text-gray-600 py-4 border-t border-gray-200">
        © {new Date().getFullYear()}{" "}
        <span className="font-semibold text-teal-600">EpiSure</span> | AI-Powered Skin Diagnosis Assistant
      </footer>
      <ToastContainer
        position="top-right"
        autoClose={2500}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="light"
        className="toast-container"
        toastClassName="toast-item"
      />
    </div>
  );
}



