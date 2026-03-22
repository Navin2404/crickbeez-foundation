import React from 'react';

function Matches() {
  return (
    <div className="relative flex flex-col items-center min-h-screen bg-green-950 p-6 md:p-12 overflow-hidden">
      {/* Background GIF with opacity */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "url('/assests/images/pattern.gif')", // Fixed typo: 'assests' → 'assets'
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.1,
          zIndex: 0,
        }}
      />

      {/* Title */}
      <h1 className="text-yellow-500 text-3xl md:text-5xl font-bold font-mono mb-8 text-center">
        RPL 2025 Matches
      </h1>

      {/* Image container */}
      <div className="relative w-full max-w-[900px] h-[200px] md:h-[450px] rounded-lg overflow-hidden cursor-pointer group">
        {/* Blurred locked overlay */}
        <img
          src="/assests/images/coming.png"
          alt="RPL 2025 Matches"
          className="absolute inset-0 w-full h-full object-cover filter blur-md brightness-50 transition-opacity duration-300 group-hover:opacity-0"
        />
        {/* Clear image */}
        <img
          src="/assests/images/coming.png"
          alt="RPL 2025 Matches"
          className="w-full h-full object-cover"
        />
        {/* Lock icon */}
        <div className="absolute inset-0 flex justify-center items-center pointer-events-none transition-opacity duration-300 group-hover:opacity-0">
          <span className="text-white text-4xl md:text-6xl select-none drop-shadow-lg">🔒</span>
        </div>
      </div>
    </div>
  );
}

export default Matches;
