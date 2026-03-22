import React from 'react';

const teams = [
  {
    name: 'Blasters',
    logo: '/assests/images/t1.jpeg',
    played: 0,
    won: 0,
    loss: 0,
    nr: 0,
    nrr: '0.00',
  },
  {
    name: 'Strikers',
    logo: '/assests/images/t2.jpeg',
    played: 0,
    won: 0,
    loss: 0,
    nr: 0,
    nrr: '0.00',
  },
  {
    name: 'Hunters',
    logo: '/assests/images/t3.jpeg',
    played: 0,
    won: 0,
    loss: 0,
    nr: 0,
    nrr: '0.00',
  },
  {
    name: 'Challengers',
    logo: '/assests/images/t4.jpeg',
    played: 0,
    won: 0,
    loss: 0,
    nr: 0,
    nrr: '0.00',
  },
  {
    name: 'Titans',
    logo: '/assests/images/t5.jpeg',
    played: 0,
    won: 0,
    loss: 0,
    nr: 0,
    nrr: '0.00',
  },
  {
    name: 'Eagles',
    logo: '/assests/images/t6.jpeg',
    played: 0,
    won: 0,
    loss: 0,
    nr: 0,
    nrr: '0.00',
  },
  {
    name: 'Hitters',
    logo: '/assests/images/t7.jpeg',
    played: 0,
    won: 0,
    loss: 0,
    nr: 0,
    nrr: '0.00',
  },
  {
    name: 'Fighters',
    logo: '/assests/images/t8.jpeg',
    played: 0,
    won: 0,
    loss: 0,
    nr: 0,
    nrr: '0.00',
  },
  {
    name: 'Sixers',
    logo: '/assests/images/sixers.jpeg',
    played: 0,
    won: 0,
    loss: 0,
    nr: 0,
    nrr: '0.00',
  },
  {
    name: 'Masters',
    logo: '/assests/images/t10.jpeg',
    played: 0,
    won: 0,
    loss: 0,
    nr: 0,
    nrr: '0.00',
  },
];

function PointsTable() {
  return (
    <div className="relative min-h-screen bg-green-950 text-white py-10 px-16 overflow-hidden">
      {/* Background pattern image */}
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
      />

      <h1 className="text-4xl font-sports text-center text-yellow-400 mb-10 uppercase tracking-wide relative z-10">
        Points Table
      </h1>

      <div className="overflow-x-auto relative z-10">
        <table className="w-full border-separate border-spacing-y-4">
          <thead>
            <tr className="bg-yellow-500 bg-opacity-10 text-yellow-400 uppercase text-sm shadow-md shadow-yellow-300/20 rounded-xl">
              <th className="rounded-l-xl px-4 py-3 text-blue-600 text-left">Team</th>
              <th className="px-4 py-3 text-blue-600 text-left">Played</th>
              <th className="px-4 py-3 text-blue-600 text-left">Won</th>
              <th className="px-4 py-3 text-blue-600 text-left">Loss</th>
              <th className="px-4 py-3 text-blue-600 text-left">N/R</th>
              <th className="rounded-r-xl px-4 py-3 text-blue-600 text-left">NRR</th>
            </tr>
          </thead>

          <tbody>
            {teams.map((team, index) => (
              <tr
                key={index}
                className="bg-gray-800 bg-opacity-50 backdrop-blur-sm shadow-md shadow-yellow-400/30 rounded-xl"
              >
                {/* LEFT corner */}
                <td className="px-4 py-3 rounded-l-xl">
                  <div className="flex items-center gap-3">
                    <img src={team.logo} alt={team.name} className="w-8 h-8 rounded-full" />
                    {team.name}
                  </div>
                </td>

                <td className="px-4 py-3">{team.played}</td>
                <td className="px-4 py-3">{team.won}</td>
                <td className="px-4 py-3">{team.loss}</td>
                <td className="px-4 py-3">{team.nr}</td>

                {/* RIGHT corner */}
                <td className="px-4 py-3 rounded-r-xl">{team.nrr}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PointsTable;
