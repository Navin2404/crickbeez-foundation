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
  wickets: any;
  economy: any;
  bestSpell: any;
  image: string;
};

const playersData: Player[] = [
  {
    id: 71,
    name: 'sri',
    matches: 194, // ✅ Added
    runs: 1723,
    avg: 17.4,
    sr: 75,
    wickets: 164,
    economy: 6.5,
    bestSpell: '5/17',
    image: '/assests/images/71.jpeg',
  },{
    id: 72,
    name: 'manikandan',
    matches: 19, // ✅ Added
    runs: 119,
    avg: 13.22,
    sr: 56,
    wickets: '-',
    economy: '-',
    bestSpell: '-',
    image: '/assests/images/72.jpeg',
  },{
    id: 73,
    name: 'dhanush',
    matches: 224, // ✅ Added
    runs: 2050,
    avg: 16,
    sr: 133,
    wickets: 170,
    economy: 6.3,
    bestSpell: '6/7',
    image: '/assests/images/73.jpeg',
  },{
    id: 74,
    name: 'ravi krishna',
    matches: 108, // ✅ Added
    runs: 2252,
    avg: 25.5,
    sr: 86,
    wickets: 18,
    economy: 6.5,
    bestSpell: '4/34',
    image: '/assests/images/74.jpeg',
  },{
    id: 75,
    name: 'rahul',
    matches: 67, // ✅ Added
    runs: 1057,
    avg: 20.7,
    sr: 95,
    wickets: 47,
    economy: 6.4,
    bestSpell: '5/17',
    image: '/assests/images/75.jpeg',
  },{
    id: 76,
    name: 'selva',
    matches: 234, // ✅ Added
    runs: 1552,
    avg: 11,
    sr: 99,
    wickets: 127,
    economy: 7.7,
    bestSpell: '4/4',
    image: '/assests/images/76.jpeg',
  },
  {
    id: 77,
    name: 'rajkumar',
    matches: 16, // ✅ Added
    runs: 264,
    avg: 18.8,
    sr: 130,
    wickets: 8,
    economy: 6.9,
    bestSpell: '3/32',
    image: '/assests/images/77.jpeg',
  },
  {
    id: 78,
    name: 'kadal',
    matches: 115, // ✅ Added
    runs: 647,
    avg: 7.6,
    sr: 58.3,
    wickets: 26,
    economy: 9.7,
    bestSpell: '4/28',
    image: '/assests/images/78.jpeg',
  },{
    id: 79,
    name: 'Varshan',
    matches: 157, // ✅ Added
    runs: 1714,
    avg: 16.97,
    sr: 71,
    wickets: 1,
    economy: 8.5,
    bestSpell: '1/15',
    image: '/assests/images/79.jpeg',
  },{
    id: 80,
    name: 'sujay m',
    matches: 290, // ✅ Added
    runs: 4733,
    avg: 18,
    sr: 116,
    wickets: 54,
    economy: 7.1,
    bestSpell: '4/18',
    image: '/assests/images/80.jpeg',
  },{
    id: 81,
    name: 'muni',
    matches: 55, // ✅ Added
    runs: 354,
    avg: 13.11,
    sr: 141,
    wickets: 52,
    economy: 6.7,
    bestSpell: '4/12',
    image: '/assests/images/81.jpeg',
  },{
    id: 82,
    name: 'r saravanan',
    matches: 55, // ✅ Added
    runs: 530,
    avg: 13,
    sr: 100,
    wickets: 28,
    economy: 9.1,
    bestSpell: '2/10',
    image: '/assests/images/82.jpeg',
  },{
    id: 83,
    name: 'govindaraj',
    matches: 178, // ✅ Added
    runs: 303,
    avg: 8.9,
    sr: 70,
    wickets: 211,
    economy: 6.5,
    bestSpell: '8/20',
    image: '/assests/images/83.jpeg',
  },{
    id: 84,
    name: 'kiran kumar',
    matches: 282, // ✅ Added
    runs: 4104,
    avg: 30,
    sr: 88,
    wickets: 188,
    economy: 7.7,
    bestSpell: '5/19',
    image: '/assests/images/84.jpeg',
  },
  {
    id: 85,
    name: 'thirupathi',
    matches: 16, // ✅ Added
    runs: 144,
    avg: 12,
    sr: 72,
    wickets: 0,
    economy: 12,
    bestSpell: '0/12',
    image: '/assests/images/85.jpeg',
  },{
    id: 86,
    name: 'sasi',
    matches: 66, // ✅ Added
    runs: 893,
    avg: 19,
    sr: 97,
    wickets: 17,
    economy: 8.4,
    bestSpell: '3/36',
    image: '/assests/images/86.jpeg',
  },{
    id: 87,
    name: 'dilip gandhi',
    matches: 64, // ✅ Added
    runs: 796,
    avg: 16,
    sr: 101,
    wickets: 44,
    economy: 7.3,
    bestSpell: '4/52',
    image: '/assests/images/87.jpeg',
  },{
    id: 88,
    name: 'kavi',
    matches: 89, // ✅ Added
    runs: 868,
    avg: 14,
    sr: 77,
    wickets: 88,
    economy: 6,
    bestSpell: '6/13',
    image: '/assests/images/88.jpeg',
  },{
    id: 89,
    name: 'dk',
    matches: 191, // ✅ Added
    runs: 2492,
    avg: 16,
    sr: 115,
    wickets: 7,
    economy: 9.7,
    bestSpell: '3/15',
    image: '/assests/images/89.jpeg',
  },{
    id: 90,
    name: 'arjun vints',
    matches: 440, // ✅ Added
    runs: 6845,
    avg: 21.8,
    sr: 107,
    wickets: 381,
    economy: 7,
    bestSpell: '7/29',
    image: '/assests/images/90.jpeg',
  },{
    id: 91,
    name: 'anbu',
    matches: 107, // ✅ Added
    runs: 384,
    avg: 8.7,
    sr: 88,
    wickets: 74,
    economy: 7.6,
    bestSpell: '4/25',
    image: '/assests/images/91.jpeg',
  },{
    id: 92,
    name: 'aravind govind',
    matches: 71, // ✅ Added
    runs: 965,
    avg: 15,
    sr: 100,
    wickets: 64,
    economy: 7.5,
    bestSpell: '4/19',
    image: '/assests/images/92.jpeg',
  },{
    id: 93,
    name: 'dheena dhayalan',
    matches: 102, // ✅ Added
    runs: 355,
    avg: 10,
    sr: 83,
    wickets: 106,
    economy: 7.7,
    bestSpell: '4/10',
    image: '/assests/images/93.jpeg',
  },{
    id: 94,
    name: 'prabhu',
    matches: 111, // ✅ Added
    runs: 1125,
    avg: 15,
    sr: 104,
    wickets: 55,
    economy: 6.7,
    bestSpell: '3/19',
    image: '/assests/images/94.jpeg',
  },{
    id: 95,
    name: 'sanjay',
    matches: 225, // ✅ Added
    runs: 2004,
    avg: 14.52,
    sr: 90,
    wickets: 240,
    economy: 6.6,
    bestSpell: '6/13',
    image: '/assests/images/95.jpeg',
  }, 
  {
    id: 96,
    name: 'santhosh',
    matches: 19, // ✅ Added
    runs: 68,
    avg: 8.5,
    sr: 90,
    wickets: 3,
    economy: 8.5,
    bestSpell: '1/11',
    image: '/assests/images/96.jpeg',
  },
  {
    id: 97,
    name: 'sivaprakash',
    matches:64, // ✅ Added
    runs: 434,
    avg: 9.6,
    sr: 64,
    wickets: 31,
    economy: 6.9,
    bestSpell: '5/24',
    image: '/assests/images/97.jpeg',
  },
  {
    id: 98,
    name: 'Vs bharath vigneshwar',
    matches: 90, // ✅ Added
    runs: 720,
    avg: 9.7,
    sr: 87,
    wickets: 20,
    economy: 9.1,
    bestSpell: '3/24',
    image: '/assests/images/98.jpeg',
  },{
    id: 99,
    name: 'raja guru r',
    matches: 306, // ✅ Added
    runs: 4885,
    avg: 20,
    sr: 90,
    wickets: 127,
    economy: 6.8,
    bestSpell: '5/29',
    image: '/assests/images/99.jpeg',
  },{
    id: 100,
    name: 's prathap',
    matches: 37, // ✅ Added
    runs: 305,
    avg: 15,
    sr: 118,
    wickets: 25,
    economy: 7.9,
    bestSpell: '3/34',
    image: '/assests/images/fall.png',
  },{
    id: 101,
    name: 'DHANASEKARAN',
    matches: 105, // ✅ Added
    runs: 1084,
    avg: 27,
    sr: 113,
    wickets: 41,
    economy: 7.4,
    bestSpell: '4/19',
    image: '/assests/images/101.jpeg',
  },{
    id: 102,
    name: 'prabha',
    matches: 108, // ✅ Added
    runs: 1954,
    avg: 19.7,
    sr: 89,
    wickets: 88,
    economy: 6.1,
    bestSpell: '6/19',
    image: '/assests/images/102.jpeg',
  },{
    id: 103,
    name: 'dhilip kumar',
    matches: 49, // ✅ Added
    runs: 370,
    avg: 14,
    sr: 130,
    wickets: 28,
    economy: 7,
    bestSpell: '6/6',
    image: '/assests/images/103.jpeg',
  },{
    id: 104,
    name: 'anand',
    matches: 112, // ✅ Added
    runs: 1237,
    avg: 16,
    sr: 110,
    wickets: 76,
    economy: 7.4,
    bestSpell: '4/23',
    image: '/assests/images/104.jpeg',
  },{
    id: 105,
    name: 'renu gopal',
    matches: 0, // ✅ Added
    runs: 0,
    avg: 0,
    sr: 0,
    wickets: 0,
    economy: 0,
    bestSpell: '0',
    image: '/assests/images/fall.png',
  },{
    id: 106,
    name: 'mani k',
    matches: 183, // ✅ Added
    runs: 765,
    avg: 56.3,
    sr: 135.4,
    wickets: 2,
    economy: 5.2,
    bestSpell: '2/15',
    image: '/assests/images/106.jpeg',
  },{
    id: 107,
    name: 'manju',
    matches: 357, // ✅ Added
    runs: 3286,
    avg: 14,
    sr: 119,
    wickets: 386,
    economy: 6.4,
    bestSpell: '6/10',
    image: '/assests/images/107.jpeg',
  },{
    id: 108,
    name: 'Vijay',
    matches: 76, // ✅ Added
    runs: 667,
    avg: 10,
    sr: 69,
    wickets: 89,
    economy: 6.1,
    bestSpell: '5/17',
    image: '/assests/images/108.jpeg',
  },{
    id: 109,
    name: 'pavi',
    matches: 68, // ✅ Added
    runs: 302,
    avg: 9.7,
    sr: 102,
    wickets: 24,
    economy: 8,
    bestSpell: '3/9',
    image: '/assests/images/109.jpeg',
  },{
    id: 110,
    name: 'karthick yuvi',
    matches: 8, // ✅ Added
    runs: 35,
    avg: 8.7,
    sr: 75,
    wickets: "-",
    economy: '-',
    bestSpell: '-',
    image: '/assests/images/110.jpeg',
  },{
    id: 111,
    name: 'ashwin',
    matches: 71, // ✅ Added
    runs: 917,
    avg: 17.63,
    sr: 83,
    wickets: 26,
    economy: 8.8,
    bestSpell: '3/32',
    image: '/assests/images/111.jpeg',
  },{
    id: 112,
    name: 'Harish N',
    matches: 88, // ✅ Added
    runs: 512,
    avg: 8,
    sr: 71,
    wickets: 21,
    economy: 7.22,
    bestSpell: '2/0',
    image: '/assests/images/112.jpeg',
  },{
    id: 113,
    name: 'Vijay Kumar',
    matches: 0, // ✅ Added
    runs: 0,
    avg: 0,
    sr: 0,
    wickets: 0,
    economy: 0,
    bestSpell: '0',
    image: '/assests/images/fall.png',
  },{
    id: 114,
    name: 'Tamil Selvan',
    matches: 15, // ✅ Added
    runs: 245,
    avg: 27.3,
    sr: 97,
    wickets: 7,
    economy: 5.7,
    bestSpell: '2/0',
    image: '/assests/images/114.jpeg',
  },{
    id: 115,
    name: 'Rohit Raja',
    matches: 0, // ✅ Added
    runs: 0,
    avg: 0,
    sr: 0,
    wickets: 0,
    economy: 0,
    bestSpell: '0',
    image: '/assests/images/fall.png',
  },{
    id: 116,
    name: 'Karthick N',
    matches: 116, // ✅ Added
    runs: 999,
    avg:10,
    sr: 76,
    wickets: 33,
    economy: 9,
    bestSpell: '3/15',
    image: '/assests/images/116.jpeg',
  },{
    id: 117,
    name: 'Nandhan',
    matches: 36, // ✅ Added
    runs: 344,
    avg: 17.2,
    sr: 110,
    wickets: 0,
    economy: 0,
    bestSpell: '0',
    image: '/assests/images/117.jpeg',
  },{
    id: 118,
    name: 'Sathish Kana',
    matches: 151, // ✅ Added
    runs: 2038,
    avg: 17.4,
    sr: 93.5,
    wickets: 16,
    economy: 7.5,
    bestSpell: '5/50',
    image: '/assests/images/118.jpeg',
  },{
    id: 119,
    name: 'Arun',
    matches: 50, // ✅ Added
    runs: 54,
    avg: 3.2,
    sr: 58,
    wickets: 27,
    economy: 9.6,
    bestSpell: '4/19',
    image: '/assests/images/119.jpeg',
  },{
    id: 120,
    name: 'Gnana Sekar',
    matches: 0, // ✅ Added
    runs: 0,
    avg: 0,
    sr: 0,
    wickets: 0,
    economy: 0,
    bestSpell: '0',
    image: '/assests/images/fall.png',
  }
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
    SET 3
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
          <div className="w-100 h-100 border-4 border-blue-300 rounded-lg overflow-hidden">
            <img
              src={player.image}
              alt={player.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Players;