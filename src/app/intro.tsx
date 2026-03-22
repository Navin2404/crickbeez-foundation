import React from 'react';

const Intro = () => {
  return (
    <div className="relative flex flex-col md:flex-row items-center justify-between p-8  bg-green-950 overflow-hidden">
      {/* Background Layer */}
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

      {/* Left Side - Heading & Paragraph */}
      <div className="w-full md:w-2/3 relative z-10 mb-8 md:mb-0 md:pr-8 ">
        <h1 className="text-2xl md:text-3xl font-bold font-mono text-[#D5AF53] mb-4">
          Rural Cricket Tournament 2025 Edition
        </h1>
        <p className="text-base md:text-lg text-white">
          Welcome to the much-anticipated Rural Cricket Tournament, proudly organized by the Crickbeez Cricket Foundation. This exciting tournament brings together 8 talented teams from across rural regions, aiming to showcase the exceptional talent and passion for cricket that exists beyond the big cities.

          With a focus on nurturing local talent and providing a platform for budding cricketers to shine, this tournament is more than just a competition; it’s an opportunity to discover the next generation of cricket stars. We believe that talent knows no boundaries, and the Rural Cricket Tournament is committed to empowering young players by giving them the chance to play, learn, and grow in the game they love.

          Through this tournament, Crickbeez Cricket Foundation seeks to not only celebrate cricket but also foster the spirit of community, teamwork, and sportsmanship. The 10 participating teams have shown tremendous dedication, and we are excited to see them compete in what promises to be an unforgettable cricketing experience.

          Let the games begin, and may the best team emerge victorious!
        </p>
      </div>

      {/* Right Side - Logo with rolling animation */}
      <div className="w-full md:w-1/3 relative z-10 h-[200px] md:h-[250px]">
        <img
          src="/assests/images/main-logo.png" // ✅ Correct path
          alt="Main Logo"
          className="object-contain w-full h-full roll-left" // ✅ Animation class added
        />
      </div>
    </div>
  );
};

export default Intro;
