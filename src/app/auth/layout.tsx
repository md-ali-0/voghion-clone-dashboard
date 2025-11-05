import React from "react";

interface AuthLayoutProps {
  children: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-72 h-72 md:w-96 md:h-96 bg-gradient-to-br from-blue-500 to-sky-600 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-20"></div>
      <div className="absolute bottom-0 right-0 w-60 h-60 md:w-80 md:h-80 bg-gradient-to-tl from-blue-700 to-blue-500 rounded-full translate-x-1/3 translate-y-1/3 opacity-15"></div>

      <div className="w-full max-w-5xl bg-white shadow-2xl overflow-hidden relative z-10">
        <div className="flex flex-col md:flex-row min-h-[500px] md:min-h-[600px]">
          {/* Left side - Login Form */}
          <div className="flex-1 p-6 sm:p-8 md:p-12 flex flex-col justify-center max-w-full md:max-w-md">
            {children}
          </div>

          {/* Right side - Info Section */}
          <div className="hidden md:flex flex-1 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 relative overflow-hidden flex-col items-center justify-center text-white">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-1/4 left-1/4 w-20 h-20 md:w-32 md:h-32 border-2 border-white rounded-full"></div>
              <div className="absolute top-1/2 right-1/4 w-16 h-16 md:w-24 md:h-24 border border-white rounded-full"></div>
              <div className="absolute bottom-1/3 left-1/3 w-10 h-10 md:w-16 md:h-16 border border-white rounded-full"></div>
              <div className="absolute top-1/3 right-1/3 w-12 h-12 md:w-20 md:h-20 border border-white rounded-full"></div>
            </div>

            <div className="text-center z-10 max-w-sm px-4">
              <h1 className="text-2xl md:text-4xl font-bold mb-4">
                Welcome Back
              </h1>
              <p className="text-base md:text-lg mb-6 text-blue-100">
                Manage your accounts, track expenses, and generate reports with
                ease.
              </p>
              <p className="text-xs md:text-sm text-blue-200">
                Secure • Reliable • Professional
              </p>
            </div>

            {/* Decorative circles */}
            <div className="absolute top-20 left-20 w-2 h-2 md:w-3 md:h-3 bg-white rounded-full opacity-60"></div>
            <div className="absolute bottom-32 right-16 w-1.5 h-1.5 md:w-2 md:h-2 bg-white rounded-full opacity-40"></div>
            <div className="absolute top-1/2 left-12 w-1 h-1 bg-white rounded-full opacity-80"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
