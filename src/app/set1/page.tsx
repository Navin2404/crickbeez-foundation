// components/Players.tsx
'use client';
import React, { useEffect, useState } from 'react';

type Player = {
  id: number;
  name: string;
  matches: number;
  runs: number;
  avg: any;
  sr: number;
  wickets: any;
  economy: any;
  bestSpell: string;
  image: string;
};


const playersData: Player[] = [
  {
    id: 1,
    name: 'Kathirvel',
    matches: 93, 
    runs: 834,
    avg: 13.9,
    sr: 73.3,
    wickets: 95,
    economy: 7.5,
    bestSpell: '4/13',
    image: '/assests/images/1.jpeg',
  },
  {
    id: 2,
    name: 'M.S.Santhosh',
    matches: 111, 
    runs: 1850,
    avg: 27,
    sr: 124,
    wickets: 63,
    economy: 7.2,
    bestSpell: '6/39',
    image: '/assests/images/2.jpeg',
  },{
    id: 3,
    name: ' Kennath A S',
    matches: 67, 
    runs: 136,
    avg: 5.44,
    sr: 79,
    wickets: 5,
    economy: 9.6,
    bestSpell: '2/23',
    image: '/assests/images/3.jpeg',
  },{
    id: 4,
    name: 'Balachandar',
    matches: 232, // ✅ Added
    runs: 2708,
    avg: 14.4,
    sr: 100,
    wickets: 12,
    economy: 9.12,
    bestSpell: '2/24',
    image: '/assests/images/4.jpeg',
  },{
    id: 5,
    name: 'HARI',
    matches: 105, // ✅ Added
    runs: 1363,
    avg: 17.47,
    sr: 112.46,
    wickets: 25,
    economy: 9.6,
    bestSpell: '3/8',
    image: '/assests/images/5.jpeg',
  },{
    id: 6,
    name: 'Arun',
    matches: 61, // ✅ Added
    runs: 331,
    avg: 13.24,
    sr: 117,
    wickets: 53,
    economy: 7.27,
    bestSpell: '4/15',
    image: '/assests/images/6.jpeg',
  },{
    id: 7,
    name: 'santhosh',
    matches: 149, // ✅ Added
    runs: 1890,
    avg: 15.12,
    sr: 98,
    wickets: 115,
    economy: 6.2,
    bestSpell: '4/7',
    image: '/assests/images/7.jpeg',
  },{
    id: 8,
    name: 'Karthik M',
    matches: 70, // ✅ Added
    runs: 433,
    avg: 11.7,
    sr: 82,
    wickets: 19,
    economy: 6.8,
    bestSpell: '3/3',
    image: '/assests/images/8.jpeg',
  },{
    id: 9,
    name: 'ponnumani',
    matches: 37, // ✅ Added
    runs: 393,
    avg: 17,
    sr: 106,
    wickets: 15,
    economy: 7.6,
    bestSpell: '3/19',
    image: '/assests/images/9.jpeg',
  },{
    id: 10,
    name: 'jeevith r',
    matches: 94, // ✅ Added
    runs: 505,
    avg: 11.2,
    sr: 96.5,
    wickets: 34,
    economy: 6.8,
    bestSpell: '2/16',
    image: '/assests/images/10.jpeg',
  },{
    id: 11,
    name: 'Vignesh SH',
    matches: 136, // ✅ Added
    runs: 555,
    avg: 11.8,
    sr: 69,
    wickets: 92,
    economy: 7.5,
    bestSpell: '4.29',
    image: '/assests/images/11.jpeg',
  },{
    id: 12,
    name: 'kadhar khan',
    matches: 64, // ✅ Added
    runs: 519,
    avg: 12.3,
    sr: 124,
    wickets: 13,
    economy: 7.6,
    bestSpell: '3/9',
    image: '/assests/images/12.jpeg',
  },{
    id: 13,
    name: 'thanush',
    matches: 98, // ✅ Added
    runs: 840,
    avg: 14.5,
    sr: 78,
    wickets: 31,
    economy: 7.3,
    bestSpell: '4/7',
    image: '/assests/images/13.jpeg',
  },{
    id: 15,
    name: 'ks jhon karthick',
    matches: 175, // ✅ Added
    runs: 193,
    avg: 6.2,
    sr: 63,
    wickets: 156,
    economy: 6.8,
    bestSpell: '5/20',
    image: '/assests/images/fall.png',
  },{
    id: 16,
    name: 'chinnasamy v',
    matches: 147, // ✅ Added
    runs: 463,
    avg: 9.6,
    sr: 75,
    wickets: 123,
    economy: 7.4,
    bestSpell: '5/16',
    image: '/assests/images/16.jpeg',
  },{
    id: 17,
    name: 'anbu ravi',
    matches: 8, // ✅ Added
    runs: 52,
    avg: 26,
    sr: 75,
    wickets: 6,
    economy: 10.1,
    bestSpell: '3/34',
    image: '/assests/images/17.jpeg',
  },{
    id: 18,
    name: 'mani muthu',
    matches: 0, // ✅ Added
    runs: 0,
    avg: 0,
    sr: 0,
    wickets: 0,
    economy: 0,
    bestSpell: '0',
    image: '/assests/images/fall.png',
  },{
    id: 19,
    name: 'nirmal',
    matches: 111, // ✅ Added
    runs: 448,
    avg: 8.7,
    sr: 63,
    wickets: 117,
    economy: 7.2,
    bestSpell: '4/12',
    image: '/assests/images/19.jpeg',
  },{
    id: 20,
    name: 'balaji',
    matches: 100, // ✅ Added
    runs: 713,
    avg: 9.6,
    sr: 113,
    wickets: 32,
    economy: 8.8,
    bestSpell: '4/10',
    image: '/assests/images/fall.png',
  },{
    id: 21,
    name: 'praveen',
    matches: 97, // ✅ Added
    runs: 1153,
    avg: 18.7,
    sr: 123,
    wickets: 46,
    economy: 7.8,
    bestSpell: '3/16',
    image: '/assests/images/21.jpeg',
  },
  {
    id: 22,
    name: 'Sekar',
    matches: 43, // ✅ Added
    runs: 173,
    avg: 12.3,
    sr: 102,
    wickets: 37,
    economy: 4.6,
    bestSpell: '5/11',
    image: '/assests/images/22.jpeg',
  },{
    id: 24,
    name: 'abi',
    matches: 5, // ✅ Added
    runs: 30,
    avg: '-',
    sr: 157.89,
    wickets: '-',
    economy: '-',
    bestSpell: '-',
    image: '/assests/images/24.jpeg',
  },{
    id: 25,
    name: 'nk komban',
    matches: 402, // ✅ Added
    runs: 6465,
    avg: 20.8,
    sr: 125,
    wickets: 139,
    economy: 7.2,
    bestSpell: '4/5',
    image: '/assests/images/25.jpeg',
  },{
    id: 26,
    name: 'Vasanthan',
    matches: 76, // ✅ Added
    runs: 248,
    avg: 7,
    sr: 84,
    wickets: 34,
    economy: 7.5,
    bestSpell: '3/5',
    image: '/assests/images/26.jpeg',
  },{
    id: 27,
    name: 'anbarasan',
    matches: 32, // ✅ Added
    runs: 765,
    avg: 6.5,
    sr: 55,
    wickets: 9,
    economy: 6.3,
    bestSpell: '3/13',
    image: '/assests/images/27.jpeg',
  },{
    id: 28,
    name: 'Dhatchanamoorthi',
    matches: 57, // ✅ Added
    runs: 146,
    avg: 5.8,
    sr: 59,
    wickets: 42,
    economy: 7.2,
    bestSpell: '3/15',
    image: '/assests/images/28.jpeg',
  },{
    id: 29,
    name: 'M karthick',
    matches: 93, // ✅ Added
    runs: 129,
    avg: 8,
    sr: 74,
    wickets: 54,
    economy: 7.8,
    bestSpell: '4/23',
    image: '/assests/images/29.jpeg',
  },
  {
    id: 30,
    name: 'v shankar',
    matches: 106, // ✅ Added
    runs: 604,
    avg: 10.4,
    sr: 93.5,
    wickets: 112,
    economy: 6.8,
    bestSpell: '4/16',
    image: '/assests/images/30.jpeg',
  },{
    id: 31,
    name: 'jagan',
    matches: 85, // ✅ Added
    runs: 1304,
    avg: 18,
    sr: 112,
    wickets: 10,
    economy: 8.4,
    bestSpell: '3/21',
    image: '/assests/images/31.jpeg',
  },{
    id: 32,
    name: 'selva',
    matches: 347, // ✅ Added
    runs: 2496,
    avg: 11.8,
    sr: 87,
    wickets: 424,
    economy: 6.5,
    bestSpell: '6/22',
    image: '/assests/images/32.jpeg',
  },{
    id: 33,
    name: 'dheena',
    matches: 32, // ✅ Added
    runs: 85,
    avg: 10.63,
    sr: 103,
    wickets: 19,
    economy: 9.7,
    bestSpell: '3/17',
    image: '/assests/images/33.jpeg',
  },{
    id: 34,
    name: 'lawrance pk',
    matches: 26, // ✅ Added
    runs: 72,
    avg: 6,
    sr: 69,
    wickets: 11,
    economy: 8.8,
    bestSpell: '2/15',
    image: '/assests/images/34.jpeg',
  },{
    id: 35,
    name: 'sparsh chauhan',
    matches: 52, // ✅ Added
    runs: 694,
    avg: 18,
    sr: 114,
    wickets: 2,
    economy: 11.4,
    bestSpell: '2/15',
    image: '/assests/images/fall.png',
  },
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
    image: '/assests/images/fall.png',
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
    avg: 11.3,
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
    image: '/assests/images/120.jpeg',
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
    RPL PLAYER AUCTION 2025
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

          <div className="space-y-4 text-3xl font-semibold font-mono">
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
          {/* <div className="flex gap-4 mt-6">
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
          </div> */}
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