// components/Players.tsx
'use client';
import React, { useEffect, useState } from 'react';

type Player = {
  id: number;
  name: string;
  matches: number; // ✅ Added field
  runs: number;
  avg: number;
  sr: number;
  wickets: number;
  economy: number;
  bestSpell: string;
  image: string;
};

const playersData: Player[] = [
 {
    id: 36,
    name: 'j james',
    matches: 22, // ✅ Added
    runs: 58,
    avg: 4.4,
    sr: 81,
    wickets: 17,
    economy: 8.6,
    bestSpell: '4/39',
    image: '/assests/images/36.jpeg',
  },{
    id: 37,
    name: 'V mohan',
    matches: 35, // ✅ Added
    runs: 377,
    avg: 17,
    sr: 113.9,
    wickets: 23,
    economy: 5.8,
    bestSpell: '4/24',
    image: '/assests/images/37.jpeg',
  },{
    id: 38,
    name: 'malaiyappan',
    matches: 134, // ✅ Added
    runs: 397,
    avg: 9.93,
    sr: 64,
    wickets: 142,
    economy: 5.8,
    bestSpell: '4/30',
    image: '/assests/images/38.jpeg',
  },{
    id: 39,
    name: 'Vignesh kumar s',
    matches: 0, // ✅ Added
    runs: 0,
    avg: 0,
    sr: 0,
    wickets: 0,
    economy: 0,
    bestSpell: '0',
    image: '/assests/images/fall.png',
  },{
    id: 40,
    name: 'raavin vishal',
    matches: 0, // ✅ Added
    runs: 0,
    avg: 0,
    sr: 0,
    wickets: 0,
    economy: 0,
    bestSpell: '0',
    image: '/assests/images/fall.png',
  },{
    id: 41,
    name: 'sakthi',
    matches: 81, // ✅ Added
    runs: 949,
    avg: 14.8,
    sr: 93,
    wickets: 27,
    economy: 6.7,
    bestSpell: '4/13',
    image: '/assests/images/41.jpeg',
  },{
    id: 42,
    name: 'Vikram',
    matches: 84, // ✅ Added
    runs: 239,
    avg: 8.8,
    sr: 45,
    wickets: 75,
    economy: 6.7,
    bestSpell: '3/15',
    image: '/assests/images/42.jpeg',
  },{
    id: 43,
    name: 'thameem',
    matches: 56, // ✅ Added
    runs: 597,
    avg: 11.9,
    sr: 105,
    wickets: 37,
    economy: 6.7,
    bestSpell: '4/5',
    image: '/assests/images/43.jpeg',
  },{
    id: 44,
    name: 'n c raja',
    matches: 37, // ✅ Added
    runs: 151,
    avg: 8,
    sr: 74,
    wickets: 27,
    economy: 6.4,
    bestSpell: '4/18 ',
    image: '/assests/images/44.jpeg',
  },{
    id: 45,
    name: 'manjunath',
    matches: 52, // ✅ Added
    runs: 400,
    avg: 11.7,
    sr: 122,
    wickets: 3,
    economy: 8.6,
    bestSpell: '2/21',
    image: '/assests/images/45.jpeg',
  },{
    id: 46,
    name: 'periyasamy',
    matches: 247, // ✅ Added
    runs: 3825,
    avg: 17.31,
    sr: 100,
    wickets: 124,
    economy: 7.1,
    bestSpell: '6/63',
    image: '/assests/images/46.jpeg',
  },{
    id: 47,
    name: 'riyaz',
    matches: 96, // ✅ Added
    runs: 703,
    avg: 9.3,
    sr: 91,
    wickets: 120,
    economy: 7.7,
    bestSpell: '5/13',
    image: '/assests/images/47.jpeg',
  },{
    id: 48,
    name: 'R s dharshan',
    matches: 0, // ✅ Added
    runs: 0,
    avg: 0,
    sr: 0,
    wickets: 0,
    economy: 0,
    bestSpell: '0',
    image: '/assests/images/fall.png',
  },{
    id: 49,
    name: 'mohan kumar',
    matches: 129, // ✅ Added
    runs: 637,
    avg: 10.8,
    sr: 114,
    wickets: 101,
    economy: 7.1,
    bestSpell: '4/13',
    image: '/assests/images/49.jpeg',
  },{
    id: 50,
    name: 'ranjith',
    matches: 25, // ✅ Added
    runs: 99,
    avg: 11,
    sr: 50,
    wickets: 4,
    economy: 11.4,
    bestSpell: '2/34',
    image: '/assests/images/50.jpeg',
  },{
    id: 51,
    name: 'ragavan kalai',
    matches: 56, // ✅ Added
    runs: 153,
    avg: 5.4,
    sr: 44,
    wickets: 31,
    economy: 5.9,
    bestSpell: '3/19',
    image: '/assests/images/51.jpeg',
  },{
    id: 52,
    name: 'ramesh',
    matches: 196, // ✅ Added
    runs: 1257,
    avg: 10.22,
    sr: 61,
    wickets: 109,
    economy: 8.3,
    bestSpell: '5/17',
    image: '/assests/images/52.jpeg',
  },{
    id: 53,
    name: 'nirmal',
    matches: 119, // ✅ Added
    runs: 1636,
    avg: 16.53,
    sr: 106,
    wickets: 34,
    economy: 8,
    bestSpell: '5/18',
    image: '/assests/images/53.jpeg',
  },{
    id: 54,
    name: 'Vignesh',
    matches: 66, // ✅ Added
    runs: 448,
    avg: 12,
    sr: 116,
    wickets: 38,
    economy: 6.8,
    bestSpell: '5/15',
    image: '/assests/images/54.jpeg',
  },{
    id: 55,
    name: 'balakumar',
    matches: 85, // ✅ Added
    runs: 556,
    avg: 11.35,
    sr: 98.6,
    wickets: 49,
    economy: 7.5,
    bestSpell: '5/24',
    image: '/assests/images/55.jpeg',
  },{
    id: 56,
    name: 'naveen kumar',
    matches: 79, // ✅ Added
    runs: 99,
    avg: 5,
    sr: 52,
    wickets: 59,
    economy: 6.7,
    bestSpell: '5/13',
    image: '/assests/images/56.jpeg',
  },{
    id: 57,
    name: 'sathyaraj',
    matches: 17, // ✅ Added
    runs: 62,
    avg: 15.5,
    sr: 96,
    wickets: 8,
    economy: 9.3,
    bestSpell: '2/5',
    image: '/assests/images/57.jpeg',
  },{
    id: 58,
    name: 'dinu',
    matches: 0, // ✅ Added
    runs: 0,
    avg: 0,
    sr: 0,
    wickets: 0,
    economy: 0,
    bestSpell: '0',
    image: '/assests/images/fall.png',
  },{
    id: 59,
    name: 'anbu',
    matches: 0, // ✅ Added
    runs: 0,
    avg: 0,
    sr: 0,
    wickets: 0,
    economy: 0,
    bestSpell: '0',
    image: '/assests/images/fall.png',
  },
  {
    id: 60,
    name: 'kalviarasu',
    matches: 53, // ✅ Added
    runs: 166,
    avg: 7.9,
    sr: 74,
    wickets: 7,
    economy: 8.5,
    bestSpell: '3/17',
    image: '/assests/images/60.jpeg',
  },{
    id: 61,
    name: 'muniraj v',
    matches: 74, // ✅ Added
    runs: 479,
    avg: 11.6,
    sr: 114,
    wickets: 103,
    economy: 6.1,
    bestSpell: '4/6',
    image: '/assests/images/61.jpeg',
  },{
    id: 62,
    name: 'prasanth m',
    matches: 51, // ✅ Added
    runs: 530,
    avg: 18,
    sr: 113,
    wickets: 17,
    economy: 7.8,
    bestSpell: '4/13',
    image: '/assests/images/62.jpeg',
  },{
    id: 63,
    name: 'siva',
    matches: 68, // ✅ Added
    runs: 627,
    avg: 13,
    sr: 91,
    wickets: 17,
    economy: 8.4,
    bestSpell: '2/8',
    image: '/assests/images/63.jpeg',
  },{
    id: 64,
    name: 'rohit sudha',
    matches: 44, // ✅ Added
    runs: 559,
    avg: 20,
    sr: 110,
    wickets: 34,
    economy: 6.6,
    bestSpell: '3/18',
    image: '/assests/images/64.jpeg',
  },{
    id: 65,
    name: 'manohar',
    matches: 35, // ✅ Added
    runs: 348,
    avg: 17,
    sr: 133,
    wickets: 26,
    economy: 8.1,
    bestSpell: '3/31',
    image: '/assests/images/65.jpeg',
  },{
    id: 66,
    name: 'balaji s',
    matches: 0, // ✅ Added
    runs: 0,
    avg: 0,
    sr: 0,
    wickets: 0,
    economy: 0,
    bestSpell: '0',
    image: '/assests/images/fall.png',
  },{
    id: 67,
    name: 'sugae',
    matches: 115, // ✅ Added
    runs: 1098,
    avg: 113,
    sr: 93,
    wickets: 36,
    economy: 6.7,
    bestSpell: '5/18',
    image: '/assests/images/67.jpeg',
  },{
    id: 68,
    name: 'chandhu',
    matches: 30, // ✅ Added
    runs: 50,
    avg: 7,
    sr: 60,
    wickets: 24,
    economy: 6.6,
    bestSpell: '5/18',
    image: '/assests/images/68.jpeg',
  },{
    id: 69,
    name: 'prasanth n',
    matches: 102, // ✅ Added
    runs: 2380,
    avg: 29,
    sr: 89,
    wickets: 61,
    economy: 5.9,
    bestSpell: '4/9',
    image: '/assests/images/69.jpeg',
  },{
    id: 70,
    name: 'praveen kumar',
    matches: 160, // ✅ Added
    runs: 1282,
    avg: 12,
    sr: 90,
    wickets: 160,
    economy: 6.4,
    bestSpell: '4/13',
    image: '/assests/images/70.jpeg',
  },
];

const Players = () => {
  const [current, setCurrent] = useState(0);
  const [searchId, setSearchId] = useState('');
  const [toast, setToast] = useState('');

  const player = playersData[current];

  const handleNext = () => {
    setCurrent((prev) => (prev + 1) % playersData.length);
  };

  const handlePrev = () => {
    setCurrent((prev) => (prev - 1 + playersData.length) % playersData.length);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const id = parseInt(searchId);
    const foundIndex = playersData.findIndex((p) => p.id === id);
    if (foundIndex !== -1) {
      setCurrent(foundIndex);
    } else {
      setToast(`Player with ID ${id} not found!`);
    }
    setSearchId('');
  };

  // Automatically clear toast after 3 seconds
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast('');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-green-950 px-4 py-8 overflow-hidden">
      {/* Background image layer */}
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

      {/* Title and Search */}
      <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-6xl mb-6 gap-4 relative z-10">
  <h1 className="font-sports text-4xl text-yellow-500 uppercase tracking-wider">
    SET 2
  </h1>
  <form onSubmit={handleSearch} className="flex gap-2">
    <input
      type="text"
      value={searchId}
      onChange={(e) => setSearchId(e.target.value)}
      placeholder="Search ID"
      className="px-3 py-2 rounded border border-gray-300 focus:outline-none"
    />
    <button
      type="submit"
      className="bg-black hover:bg-gray-900 text-white font-bold px-4 py-2 rounded"
    >
      Search
    </button>
  </form>
</div>
 {/* Toast */}
      {toast && (
        <div className="mb-4 px-4 py-2 bg-red-600 text-white rounded shadow z-20">
          {toast}
        </div>
      )}

      {/* Main Player Card */}
      <div className="w-full max-w-6xl bg-gray-100 text-white rounded-xl shadow-xl overflow-hidden flex flex-col md:flex-row items-center p-6 relative mb-10">
        {/* Player Stats Section */}
        <div className="flex-1 w-full md:w-1/2 pr-6">
          <h2 className="text-3xl font-extrabold font-mono text-orange-700 mb-4 uppercase flex items-center gap-3">
            <span className="bg-black text-white text-sm font-bold px-3 py-2 rounded-full">
              #{player.id}
            </span>
            {player.name}
          </h2>

          <div className="space-y-3 text-lg font-semibold font-mono">
            <div className="flex justify-between border-b border-green-300 pb-1">
              <span className="text-blue-600">MATCHES</span>
              <span className="text-black">{player.matches}</span>
            </div>
            <div className="flex justify-between border-b border-green-300 pb-1">
              <span className="text-blue-600">RUNS</span>
              <span className="text-black">{player.runs}</span>
            </div>
            <div className="flex justify-between border-b border-green-300 pb-1">
              <span className="text-blue-600">AVG</span>
              <span className="text-black">{player.avg}</span>
            </div>
            <div className="flex justify-between border-b border-green-300 pb-1">
              <span className="text-blue-600">SR</span>
              <span className="text-black">{player.sr}</span>
            </div>
            <div className="flex justify-between border-b border-green-300 pb-1">
              <span className="text-blue-600">WICKETS</span>
              <span className="text-black">{player.wickets}</span>
            </div>
            <div className="flex justify-between border-b border-green-300 pb-1">
              <span className="text-blue-600">ECONOMY</span>
              <span className="text-black">{player.economy}</span>
            </div>
            <div className="flex justify-between border-b border-green-300 pb-1">
              <span className="text-blue-600">BEST SPELL</span>
              <span className="text-black">{player.bestSpell}</span>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-4 mt-6">
            <button
              onClick={handlePrev}
              className="bg-black hover:bg-gray-900 text-white font-bold px-4 py-2 rounded"
            >
              ← Prev
            </button>
            <button
              onClick={handleNext}
              className="bg-black hover:bg-gray-900 text-white font-bold px-4 py-2 rounded"
            >
              Next →
            </button>
          </div>
        </div>

        {/* Player Image */}
        <div className="w-full md:w-1/2 flex justify-center mt-6 md:mt-0">
        <div className="w-100 h-100 border-4 border-blue-300  rounded-lg overflow-hidden">
          <img
            src={player.image}
            alt={player.name}
            className="w-full h-full object-fit"
          />
        </div>
      </div>
      </div>
    </div>
  );
};

export default Players;