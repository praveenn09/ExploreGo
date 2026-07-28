import React from 'react';
import { Link } from 'react-router-dom';

const StartPage = () => {
  return (
    <div
      className="min-h-screen w-full bg-cover bg-center flex flex-col justify-between"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1715118801698-8c384500c530?q=80&w=1200&auto=format&fit=crop')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Logo */}
      <div className="relative z-10 px-6 py-8">
        <img
          className="w-24 sm:w-28 md:w-32"
          src="https://www.freepnglogos.com/uploads/black-uber-logo-png-6.png"
          alt="Uber Logo"
        />
      </div>

      {/* Bottom Card */}
      <div className="relative z-10 bg-white rounded-t-3xl px-6 py-8 sm:px-10 md:px-14 shadow-2xl">
        <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
          Get Started <br className="sm:hidden" />
          with Uber
        </h2>

        <p className="text-gray-600 mt-3 text-sm sm:text-base">
          Book rides instantly, travel safely, and explore your city with ease.
        </p>

        <Link
          to="/login"
          className="mt-8 flex justify-center items-center w-full bg-black hover:bg-gray-800 transition text-white font-semibold py-3 sm:py-4 rounded-xl text-base sm:text-lg"
        >
          Continue
        </Link>
      </div>
    </div>
  );
};

export default StartPage;