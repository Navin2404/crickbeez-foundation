'use client';
import React from 'react';
import Link from 'next/link'; // ✅ Import Next.js Link component

type Team = {
  name: string;
  image: string;
  color: string;
  link: string; // ✅ Add link type
};

const teams: Team[] = [
  {
    name: 'BLASTERS',
    image: 'assests/images/t1.jpeg',
    color: 'from-yellow-400 to-yellow-500',
    link: '/blasters',
  },
  {
    name: 'STRIKERS',
    image: 'assests/images/t2.jpeg',
    color: 'from-pink-400 to-pink-500',
    link: '/strikers',
  },
  {
    name: 'HUNTERS',
    image: 'assests/images/t3.jpeg',
    color: 'from-orange-400 to-orange-500',
    link: '/hunters',
  },
  {
    name: 'CHALLENGERS',
    image: 'assests/images/t4.jpeg',
    color: 'from-red-400 to-red-500',
    link: '/challengers',
  },
  {
    name: 'TITANS',
    image: 'assests/images/t5.jpeg',
    color: 'from-blue-400 to-blue-500',
    link: '/titans',
  },
  {
    name: 'EAGLES',
    image: 'assests/images/t6.jpeg',
    color: 'from-green-400 to-green-500',
    link: '/eagles',
  },
  {
    name: 'HITTERS',
    image: 'assests/images/t7.jpeg',
    color: 'from-purple-400 to-purple-500',
    link: '/hitters',
  },
  {
    name: 'FIGHTERS',
    image: 'assests/images/t8.jpeg',
    color: 'from-gray-400 to-gray-500',
    link: '/fighters',
  },
  {
    name: 'SIXERS',
    image: 'assests/images/sixers.jpeg',
    color: 'from-lime-400 to-lime-500',
    link: '/sunshine',
  },
  {
    name: 'MASTERS',
    image: 'assests/images/t10.jpeg',
    color: 'from-rose-400 to-rose-500',
    link: '/masters',
  },
];

function Teams() {
  return (
<div className="relative min-h-screen bg-green-950 px-6 py-10 overflow-hidden">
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
  />      <h1 className="text-4xl font-extrabold font-mono text-center mb-10 text-[#D5AF53] tracking-wide">Our Teams</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {teams.map((team, index) => (
          <Link href={team.link} key={index}>
            <div
              className={`rounded-2xl shadow-xl overflow-hidden transform transition hover:scale-105 hover:shadow-2xl bg-gradient-to-br ${team.color} cursor-pointer`}
            >
              <div className="h-48 bg-black bg-opacity-10 backdrop-blur-sm flex items-center justify-center">
                <img
                  src={team.image}
                  alt={team.name}
                  className="object-fit h-full w-full"
                />
              </div>
              <div className="p-4 bg-red-500 bg-opacity-40 backdrop-blur-md">
                <h2 className="text-center text-white text-xl font-bold font-mono">{team.name}</h2>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Teams;
