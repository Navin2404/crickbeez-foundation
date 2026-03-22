'use client';
import React from 'react';

const MasterTeamPage = () => {
  const captain = {
    name: 'JAYAPRAKASH',
    role: 'Captain',
    image: '/assests/images/challengers-captain.png',
  };

  const iconicPlayers = [
    {
      name: 'Datchana',
      role: 'Iconic Player',
      image: '/assests/images/c1.jpeg',
    },
    {
      name: 'Sathish',
      role: 'Iconic Player',
      image: '/assests/images/c2.jpeg',
    },
    {
      name: 'Senthil',
      role: 'Iconic Player',
      image: '/assests/images/c3.jpeg',
    },
  ];

  const summary = {
    slotsRemaining: '12/ 15',
    amountSpent: '3000',
    totalPurse: '7000',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1b1b3a] via-[#2d2d5a] to-black text-white py-12 px-6">
      <h1 className="text-4xl font-extrabold font-mono text-center text-[#FFD700] mb-10 tracking-widest">
        CHALLENGERS
      </h1>

      <div className="max-w-6xl mx-auto bg-white/5 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/10">
        {/* Captain */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold font-mono text-center mb-6 text-[#7DD3FC]">Captain</h2>
          <div className="flex justify-center">
            <div className="bg-white/10 p-5 rounded-xl text-center shadow-lg hover:scale-105 transition duration-300 w-64">
              <img
                src={captain.image}
                alt={captain.name}
                className="w-32 h-32 object-fit mx-auto rounded-full border-4 border-[#FFD700] mb-4"
              />
              <h3 className="text-xl font-bold text-[#FFD700]">{captain.name}</h3>
              <p className="text-sm text-gray-300">{captain.role}</p>
            </div>
          </div>
        </div>

        {/* Iconic Players */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold font-mono text-center mb-8 text-[#F472B6]">Iconic Players</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {iconicPlayers.map((player, index) => (
              <div
                key={index}
                className="bg-white/10 p-5 rounded-xl text-center shadow-lg hover:scale-105 transition duration-300"
              >
                <img
                  src={player.image}
                  alt={player.name}
                  className="w-28 h-28 object-fit mx-auto rounded-full border-4 border-[#F472B6] mb-4"
                />
                <h3 className="text-lg font-bold text-white">{player.name}</h3>
                <p className="text-sm text-gray-300">{player.role}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Summary Section */}
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-center shadow-inner border border-white/10">
          <div>
            <h3 className="text-lg font-semibold font-mono text-[#FBBF24] mb-2">Player Slots Remaining</h3>
            <p className="text-2xl font-bold text-white">{summary.slotsRemaining}</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold font-mono text-[#EF4444] mb-2">Total Points Spent</h3>
            <p className="text-2xl font-bold text-white">{summary.amountSpent}</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold font-mono text-[#34D399] mb-2">Purse Value</h3>
            <p className="text-2xl font-bold text-white">{summary.totalPurse}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MasterTeamPage;
