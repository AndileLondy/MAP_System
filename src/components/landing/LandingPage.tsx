import React from 'react';

interface LandingPageProps {
  onSignInClick: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onSignInClick }) => (
  <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
    <div className="w-full max-w-md bg-white dark:bg-gray-800 shadow-lg rounded-xl p-8 text-center">
      <div className="flex justify-center mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600 dark:text-blue-500">
          <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.084a1 1 0 0 0 0 1.838l8.57 3.908a2 2 0 0 0 1.66 0z"/>
          <path d="M22 10v6"/>
          <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>
        </svg>
      </div>
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
        Welcome to MAP
      </h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">
        Your offline-first learning platform. Access your courses anytime, anywhere, and sync your progress when you're back online.
      </p>
      <button
        onClick={onSignInClick}
        className="w-full inline-block bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition-transform transform hover:scale-105"
        type="button"
      >
        Go to Sign In
      </button>
    </div>
    <footer className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
      <p>&copy; 2024 MAP. All Rights Reserved.</p>
    </footer>
  </div>
);

export default LandingPage;