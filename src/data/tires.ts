export type TireType = 'Urbano' | 'All-Terrain 4x4' | 'Deportivo / Pista' | 'Carga Pesada';

export type SortMode = 'optimo' | 'barato' | 'cercano';

export interface TireOffer {
  id: string;
  brand: string;
  model: string;
  width: string;
  profile: string;
  rim: string;
  loadIndex: string;
  type: TireType;
  price: number;
  shopName: string;
  zone: string;
  address: string;
  distanceKm: number;
  driveMinutes: number;
  stock: number;
  includesMount: boolean;
  includesValve: boolean;
  rating: number;
  openUntil: string;
  dotYear: string;
  // Normalized radar coordinates (-100 to 100 from center)
  radarX: number;
  radarY: number;
}

export const TIRE_WIDTHS = ['195', '205', '215', '225', '245', '265'];
export const TIRE_PROFILES = ['45', '50', '55', '60', '65', '70'];
export const TIRE_RIMS = ['R15', 'R16', 'R17', 'R18', 'R20'];
export const TIRE_TYPES: TireType[] = ['Urbano', 'All-Terrain 4x4', 'Deportivo / Pista', 'Carga Pesada'];

export const TIRE_OFFERS: TireOffer[] = [
  {
    id: 'las-mercedes-michelin',
    brand: 'Michelin',
    model: 'Michelin Pilot Sport 5',
    width: '205',
    profile: '55',
    rim: 'R16',
    loadIndex: '91V',
    type: 'Urbano',
    price: 78,
    shopName: 'Cauchera Las Mercedes',
    zone: 'LAS MERCEDES',
    address: 'Av. Principal de Las Mercedes, Edif. Torque',
    distanceKm: 1.2,
    driveMinutes: 4,
    stock: 4,
    includesMount: true,
    includesValve: true,
    rating: 4.9,
    openUntil: '18:30',
    dotYear: '2025',
    radarX: -8,
    radarY: 32,
  },
  {
    id: 'chacao-bridgestone',
    brand: 'Bridgestone',
    model: 'Bridgestone Turanza T005',
    width: '205',
    profile: '55',
    rim: 'R16',
    loadIndex: '91W',
    type: 'Urbano',
    price: 82,
    shopName: 'Servicauchos Chacao',
    zone: 'CHACAO',
    address: 'Av. Francisco de Miranda, Torre Automotriz PB',
    distanceKm: 2.1,
    driveMinutes: 7,
    stock: 6,
    includesMount: true,
    includesValve: true,
    rating: 4.8,
    openUntil: '19:00',
    dotYear: '2025',
    radarX: 6,
    radarY: -44,
  },
  {
    id: 'altamira-pirelli',
    brand: 'Pirelli',
    model: 'Pirelli Cinturato P7',
    width: '205',
    profile: '55',
    rim: 'R16',
    loadIndex: '94Y',
    type: 'Urbano',
    price: 95,
    shopName: 'Centro Automotriz Altamira',
    zone: 'ALTAMIRA',
    address: 'Av. San Juan Bosco con 2da Transversal',
    distanceKm: 2.8,
    driveMinutes: 9,
    stock: 2,
    includesMount: true,
    includesValve: false,
    rating: 4.7,
    openUntil: '18:00',
    dotYear: '2024',
    radarX: 54,
    radarY: -22,
  },
  {
    id: 'bello-monte-yokohama',
    brand: 'Yokohama',
    model: 'Yokohama Geolandar A/T G015',
    width: '205',
    profile: '55',
    rim: 'R16',
    loadIndex: '104H',
    type: 'Urbano',
    price: 112,
    shopName: '4x4 Track Bello Monte',
    zone: 'BELLO MONTE',
    address: 'Av. Casanova, Galpón 4, Bello Monte',
    distanceKm: 3.9,
    driveMinutes: 12,
    stock: 8,
    includesMount: false,
    includesValve: false,
    rating: 4.6,
    openUntil: '17:30',
    dotYear: '2025',
    radarX: -52,
    radarY: 68,
  },
  {
    id: 'chacaito-bfgoodrich',
    brand: 'BFGoodrich',
    model: 'BFGoodrich All-Terrain T/A KO2',
    width: '265',
    profile: '70',
    rim: 'R17',
    loadIndex: '121S',
    type: 'All-Terrain 4x4',
    price: 185,
    shopName: 'Overland Cauchos Chacaíto',
    zone: 'CHACAÍTO',
    address: 'Av. Libertador, Sector Chacaíto',
    distanceKm: 1.8,
    driveMinutes: 6,
    stock: 5,
    includesMount: true,
    includesValve: true,
    rating: 4.9,
    openUntil: '18:30',
    dotYear: '2025',
    radarX: -48,
    radarY: -30,
  },
  {
    id: 'chuao-continental',
    brand: 'Continental',
    model: 'Continental ExtremeContact Sport',
    width: '225',
    profile: '45',
    rim: 'R18',
    loadIndex: '95Y',
    type: 'Deportivo / Pista',
    price: 138,
    shopName: 'Apex Motorsport Chuao',
    zone: 'CHUAO',
    address: 'Av. Río de Janeiro, Chuao',
    distanceKm: 2.4,
    driveMinutes: 8,
    stock: 4,
    includesMount: true,
    includesValve: true,
    rating: 5.0,
    openUntil: '19:30',
    dotYear: '2025',
    radarX: 46,
    radarY: 42,
  },
  {
    id: 'boleita-goodyear',
    brand: 'Goodyear',
    model: 'Goodyear Cargo Marathon 2',
    width: '215',
    profile: '65',
    rim: 'R16',
    loadIndex: '109T',
    type: 'Carga Pesada',
    price: 124,
    shopName: 'Flota & Cauchos Boleíta',
    zone: 'BOLEÍTA',
    address: 'Calle Vargas, Zona Industrial Boleíta',
    distanceKm: 4.4,
    driveMinutes: 14,
    stock: 12,
    includesMount: true,
    includesValve: true,
    rating: 4.8,
    openUntil: '17:00',
    dotYear: '2025',
    radarX: 72,
    radarY: -55,
  },
];
