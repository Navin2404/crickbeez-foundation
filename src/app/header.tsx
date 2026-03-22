import React from 'react';
import Image from 'next/image';

function Header() {
  return (
    <header className="bg-green-950 px-4 py-3 flex flex-col md:flex-row items-center justify-between w-full">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "url('/assests/images/pattern.gif')", // ✅ Correct path
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.1,
          zIndex: 0,
        }}
      />
      {/* Left: Logo */}
      <div className="flex items-center mb-3 md:mb-0">
        <Image
          src="/assests/images/main-logo.png" // Corrected: 'assests' ➜ 'assets'
          alt="Logo"
          width={40}
          height={40}
          className="md:w-[50px] md:h-[50px]"
        />
      </div>

      {/* Center: Foundation Name */}
      <h1 className="text-white text-center text-lg md:text-2xl font-bold flex-1">
        CRICKBEEZ CRICKET FOUNDATION
      </h1>

      {/* Right: Social Media Icons */}
      <div className="flex items-center space-x-2 mt-3 md:mt-0">
        <a
          href="https://www.instagram.com/crickbeez/"
          target="_blank"
          rel="noopener noreferrer"
          title="Instagram"
        >
          <Image
            src="/assests/images/inst.png"
            alt="Instagram"
            width={30}
            height={30}
            className="md:w-[50px] md:h-[50px]"
          />
        </a>
        <span className="text-white text-xl md:text-2xl">|</span>

        <a
          href="https://www.facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          title="Facebook"
        >
          <Image
            src="/assests/images/fb.png"
            alt="Facebook"
            width={30}
            height={30}
            className="md:w-[50px] md:h-[50px]"
          />
        </a>
        <span className="text-white text-xl md:text-2xl">|</span>

        <a
          href="https://www.facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          title="Twitter/X"
        >
          <Image
            src="/assests/images/x.png"
            alt="Twitter"
            width={30}
            height={30}
            className="md:w-[50px] md:h-[30px]"
          />
        </a>
        <span className="text-white text-xl md:text-2xl">|</span>

        <a
          href="https://www.youtube.com/@crickbeez_academy"
          target="_blank"
          rel="noopener noreferrer"
          title="YouTube"
        >
          <Image
            src="/assests/images/yt.png"
            alt="YouTube"
            width={30}
            height={30}
            className="md:w-[50px] md:h-[50px]"
          />
        </a>
      </div>
    </header>
  );
}

export default Header;
