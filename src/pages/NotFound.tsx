import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Camera } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen pt-32 pb-20 flex items-center justify-center bg-slate-50 px-6 text-center">
      <div className="max-w-lg mx-auto space-y-6">
        <div className="w-20 h-20 bg-orange-100 text-orange-500 rounded-full flex items-center justify-center mx-auto shadow-inner">
          <Camera className="w-10 h-10" />
        </div>
        
        <h1 className="text-6xl font-black font-outfit text-[#0a1628]">404</h1>
        
        <h2 className="text-2xl font-bold font-outfit text-slate-800">Frame Out of View</h2>
        
        <p className="text-slate-600 font-inter">
          The page you are looking for doesn't exist or may have moved. Let's get you back to the home view.
        </p>

        <div className="pt-4">
          <Link 
            to="/"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white font-bold px-8 py-4 rounded-full shadow-lg shadow-orange-500/25 hover:scale-105 transition-all"
          >
            <ArrowLeft className="w-5 h-5" /> Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
