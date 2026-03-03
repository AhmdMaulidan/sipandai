"use client"
import React from 'react';

const LoadingSpinner = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <div className="relative">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"></div>
        <div className="absolute top-0 left-0 h-16 w-16 border-t-4 border-b-4 border-blue-200 rounded-full animate-pulse"></div>
      </div>
      <h2 className="mt-4 text-xl font-semibold text-gray-700 animate-pulse">
        Loading...
      </h2>
    </div>
  );
};

export default LoadingSpinner;
