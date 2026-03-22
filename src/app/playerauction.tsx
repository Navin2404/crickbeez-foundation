'use client';
import React from 'react';
import { Lock } from 'lucide-react';

const PlayerAuction = () => {
  const cards = [
    {
      type: 'logo',
      image: '/assests/images/rplo.jpeg',
    },
    {
      type: 'player',
      link: '/set1',
      image: '/assests/images/aucpla.jpeg',
    },
    // {
    //   type: 'player',
    //   link: '/set2',
    //   image: '/assests/images/set3.jpeg',
    // },
    // {
    //   type: 'player',
    //   link: '/set3',
    //   image: '/assests/images/set2.jpeg',
    // },
  ];

  return (
<div className="relative min-h-screen bg-green-950 px-6 py-10 flex flex-col items-center overflow-hidden">
  {/* Background Layer */}
  <div
    className="absolute inset-0"
    style={{
      backgroundImage: "url('/assests/images/pattern.gif')",
      backgroundRepeat: 'no-repeat',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      opacity: 0.1,
      zIndex: 0,
    }}
  />      <h1 className="text-3xl sm:text-4xl font-bold font-mono text-center text-yellow-400 mb-12">
        RBPL 2025 Player Auction
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-[1280px] w-full">
        {cards.map((card, index) => {
          const baseCardClasses =
            'w-full h-[340px] bg-white rounded-xl shadow-md relative overflow-hidden';

          if (card.type === 'logo') {
            return (
              <div
                key={index}
                className={`${baseCardClasses} flex items-center justify-center`}
              >
                <div className="flex flex-col items-center justify-center h-full z-10 relative">
                  <img
                    src={card.image}
                    alt="RPL Logo"
                    className="w-70 h-70 object-contain mb-4"
                  />
                  <p className="text-sm text-gray-500">RPL Official</p>
                </div>
              </div>
            );
          }

          return (
            <a href={card.link} key={index}>
              <div
                className={`${baseCardClasses} group cursor-pointer hover:shadow-xl transition`}
              >
                {/* 🖼️ Background Image */}
                <img
                  src={card.image}
                  alt="Card"
                  className="absolute inset-0 w-full h-full object-cover z-0"
                />

                {/* 🔒 Lock + Blur - completely hidden on hover */}
                <div className="absolute inset-0 z-10 group-hover:hidden">
                  <div className="w-full h-full bg-black/40 backdrop-blur-sm flex items-center justify-center">
                    <Lock className="w-8 h-8 text-white" />
                  </div>
                </div>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
};

export default PlayerAuction;
