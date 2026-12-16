import { TireType } from './tiresData';

export interface VehicleModelSpec {
  model: string;
  width: string;
  profile: string;
  rim: string;
  years: string[];
  category: TireType;
}

export const VEHICLE_BRANDS = [
  'Chevrolet',
  'Toyota',
  'Ford',
  'Hyundai',
  'Kia',
  'Mitsubishi',
  'Jeep',
  'Honda',
  'Nissan',
  'Renault',
  'Chery',
  'JAC',
  'Changan',
  'Dongfeng',
  'MG',
] as const;

export type VehicleBrand = (typeof VEHICLE_BRANDS)[number];

const YEARS_2004_2025 = Array.from({ length: 22 }, (_, i) => String(2025 - i));
const YEARS_2010_2025 = Array.from({ length: 16 }, (_, i) => String(2025 - i));

export const VEHICLES_CATALOG: Record<VehicleBrand, VehicleModelSpec[]> = {
  Chevrolet: [
    { model: 'Aveo', width: '185', profile: '60', rim: 'R14', years: YEARS_2004_2025, category: 'Urbano' },
    { model: 'Optra', width: '195', profile: '55', rim: 'R15', years: YEARS_2004_2025, category: 'Urbano' },
    { model: 'Spark', width: '185', profile: '60', rim: 'R14', years: YEARS_2004_2025, category: 'Urbano' },
    { model: 'Cruze', width: '205', profile: '55', rim: 'R16', years: YEARS_2010_2025, category: 'Urbano' },
    { model: 'Silverado', width: '265', profile: '70', rim: 'R17', years: YEARS_2004_2025, category: 'All-Terrain 4x4' },
    { model: 'N300 / Cargo', width: '215', profile: '75', rim: 'R17.5', years: YEARS_2010_2025, category: 'Carga Pesada' },
  ],
  Toyota: [
    { model: 'Corolla', width: '205', profile: '55', rim: 'R16', years: YEARS_2004_2025, category: 'Urbano' },
    { model: 'Yaris', width: '185', profile: '60', rim: 'R14', years: YEARS_2004_2025, category: 'Urbano' },
    { model: 'Hilux', width: '265', profile: '65', rim: 'R17', years: YEARS_2004_2025, category: 'All-Terrain 4x4' },
    { model: 'Fortuner', width: '265', profile: '65', rim: 'R17', years: YEARS_2004_2025, category: 'All-Terrain 4x4' },
    { model: '4Runner', width: '265', profile: '70', rim: 'R17', years: YEARS_2004_2025, category: 'All-Terrain 4x4' },
    { model: 'Dyna', width: '215', profile: '75', rim: 'R17.5', years: YEARS_2004_2025, category: 'Carga Pesada' },
  ],
  Ford: [
    { model: 'Fiesta', width: '195', profile: '55', rim: 'R15', years: YEARS_2004_2025, category: 'Urbano' },
    { model: 'Focus', width: '205', profile: '55', rim: 'R16', years: YEARS_2004_2025, category: 'Urbano' },
    { model: 'EcoSport', width: '205', profile: '55', rim: 'R16', years: YEARS_2004_2025, category: 'Urbano' },
    { model: 'Explorer', width: '265', profile: '65', rim: 'R17', years: YEARS_2004_2025, category: 'All-Terrain 4x4' },
    { model: 'Mustang', width: '245', profile: '40', rim: 'R18', years: YEARS_2010_2025, category: 'Deportivo / Pista' },
    { model: 'F-350 Super Duty', width: '215', profile: '75', rim: 'R17.5', years: YEARS_2004_2025, category: 'Carga Pesada' },
  ],
  Hyundai: [
    { model: 'Accent', width: '185', profile: '60', rim: 'R14', years: YEARS_2004_2025, category: 'Urbano' },
    { model: 'Elantra', width: '205', profile: '55', rim: 'R16', years: YEARS_2004_2025, category: 'Urbano' },
    { model: 'Getz', width: '185', profile: '60', rim: 'R14', years: YEARS_2004_2025, category: 'Urbano' },
    { model: 'Tucson', width: '265', profile: '65', rim: 'R17', years: YEARS_2004_2025, category: 'All-Terrain 4x4' },
    { model: 'Santa Fe', width: '265', profile: '65', rim: 'R17', years: YEARS_2004_2025, category: 'All-Terrain 4x4' },
  ],
  Kia: [
    { model: 'Rio', width: '185', profile: '60', rim: 'R14', years: YEARS_2004_2025, category: 'Urbano' },
    { model: 'Cerato', width: '205', profile: '55', rim: 'R16', years: YEARS_2010_2025, category: 'Urbano' },
    { model: 'Picanto', width: '185', profile: '60', rim: 'R14', years: YEARS_2004_2025, category: 'Urbano' },
    { model: 'Sportage', width: '265', profile: '65', rim: 'R17', years: YEARS_2004_2025, category: 'All-Terrain 4x4' },
    { model: 'Sorento', width: '265', profile: '65', rim: 'R17', years: YEARS_2010_2025, category: 'All-Terrain 4x4' },
  ],
  Mitsubishi: [
    { model: 'Lancer', width: '195', profile: '55', rim: 'R15', years: YEARS_2004_2025, category: 'Urbano' },
    { model: 'Signo', width: '185', profile: '60', rim: 'R14', years: YEARS_2004_2025, category: 'Urbano' },
    { model: 'Montero', width: '265', profile: '70', rim: 'R17', years: YEARS_2004_2025, category: 'All-Terrain 4x4' },
    { model: 'L200', width: '265', profile: '65', rim: 'R17', years: YEARS_2004_2025, category: 'All-Terrain 4x4' },
    { model: 'Canter', width: '215', profile: '75', rim: 'R17.5', years: YEARS_2004_2025, category: 'Carga Pesada' },
  ],
  Jeep: [
    { model: 'Grand Cherokee', width: '265', profile: '65', rim: 'R17', years: YEARS_2004_2025, category: 'All-Terrain 4x4' },
    { model: 'Wrangler', width: '265', profile: '70', rim: 'R17', years: YEARS_2004_2025, category: 'All-Terrain 4x4' },
    { model: 'Compass', width: '205', profile: '55', rim: 'R16', years: YEARS_2010_2025, category: 'Urbano' },
    { model: 'Cherokee XJ / KK', width: '265', profile: '70', rim: 'R17', years: YEARS_2004_2025, category: 'All-Terrain 4x4' },
  ],
  Honda: [
    { model: 'Civic', width: '205', profile: '55', rim: 'R16', years: YEARS_2004_2025, category: 'Urbano' },
    { model: 'Accord', width: '205', profile: '55', rim: 'R16', years: YEARS_2004_2025, category: 'Urbano' },
    { model: 'CR-V', width: '265', profile: '65', rim: 'R17', years: YEARS_2004_2025, category: 'All-Terrain 4x4' },
    { model: 'Civic Si', width: '245', profile: '40', rim: 'R18', years: YEARS_2010_2025, category: 'Deportivo / Pista' },
  ],
  Nissan: [
    { model: 'Sentra', width: '205', profile: '55', rim: 'R16', years: YEARS_2004_2025, category: 'Urbano' },
    { model: 'Tiida', width: '195', profile: '55', rim: 'R15', years: YEARS_2004_2025, category: 'Urbano' },
    { model: 'Frontier', width: '265', profile: '65', rim: 'R17', years: YEARS_2004_2025, category: 'All-Terrain 4x4' },
    { model: 'Patrol', width: '265', profile: '70', rim: 'R17', years: YEARS_2004_2025, category: 'All-Terrain 4x4' },
  ],
  Renault: [
    { model: 'Logan', width: '185', profile: '60', rim: 'R14', years: YEARS_2004_2025, category: 'Urbano' },
    { model: 'Sandero', width: '195', profile: '55', rim: 'R15', years: YEARS_2010_2025, category: 'Urbano' },
    { model: 'Duster', width: '205', profile: '55', rim: 'R16', years: YEARS_2010_2025, category: 'Urbano' },
    { model: 'Kangoo', width: '195', profile: '55', rim: 'R15', years: YEARS_2004_2025, category: 'Urbano' },
  ],
  Chery: [
    { model: 'Orinoco', width: '205', profile: '55', rim: 'R16', years: YEARS_2010_2025, category: 'Urbano' },
    { model: 'Arauca', width: '185', profile: '60', rim: 'R14', years: YEARS_2010_2025, category: 'Urbano' },
    { model: 'Tiggo 2 / 4', width: '205', profile: '55', rim: 'R16', years: YEARS_2010_2025, category: 'Urbano' },
    { model: 'Grand Tiggo', width: '265', profile: '65', rim: 'R17', years: YEARS_2010_2025, category: 'All-Terrain 4x4' },
  ],
  JAC: [
    { model: 'Arena', width: '205', profile: '55', rim: 'R16', years: YEARS_2010_2025, category: 'Urbano' },
    { model: 'JS2', width: '205', profile: '55', rim: 'R16', years: YEARS_2010_2025, category: 'Urbano' },
    { model: 'JS3', width: '205', profile: '55', rim: 'R16', years: YEARS_2010_2025, category: 'Urbano' },
    { model: 'JS4', width: '215', profile: '50', rim: 'R17', years: YEARS_2010_2025, category: 'Urbano' },
    { model: 'JS6', width: '235', profile: '55', rim: 'R18', years: YEARS_2010_2025, category: 'Urbano' },
    { model: 'JS8', width: '235', profile: '50', rim: 'R19', years: YEARS_2010_2025, category: 'Urbano' },
    { model: 'J7', width: '215', profile: '50', rim: 'R17', years: YEARS_2010_2025, category: 'Urbano' },
    { model: 'Frison T6 / T8', width: '245', profile: '65', rim: 'R17', years: YEARS_2010_2025, category: 'All-Terrain 4x4' },
    { model: 'Sunray / X200', width: '195', profile: '70', rim: 'R15C', years: YEARS_2010_2025, category: 'Carga Pesada' },
  ],
  Changan: [
    { model: 'Alsvin', width: '185', profile: '55', rim: 'R15', years: YEARS_2010_2025, category: 'Urbano' },
    { model: 'CS15', width: '205', profile: '50', rim: 'R17', years: YEARS_2010_2025, category: 'Urbano' },
    { model: 'CS35 Plus', width: '215', profile: '55', rim: 'R17', years: YEARS_2010_2025, category: 'Urbano' },
    { model: 'CS55 Plus', width: '225', profile: '55', rim: 'R19', years: YEARS_2010_2025, category: 'Urbano' },
    { model: 'Hunter', width: '265', profile: '60', rim: 'R18', years: YEARS_2010_2025, category: 'All-Terrain 4x4' },
  ],
  Dongfeng: [
    { model: 'S30', width: '205', profile: '50', rim: 'R16', years: YEARS_2010_2025, category: 'Urbano' },
    { model: 'AX7', width: '225', profile: '60', rim: 'R18', years: YEARS_2010_2025, category: 'Urbano' },
    { model: 'Rich 6', width: '255', profile: '70', rim: 'R16', years: YEARS_2010_2025, category: 'All-Terrain 4x4' },
  ],
  MG: [
    { model: 'MG 3', width: '195', profile: '55', rim: 'R16', years: YEARS_2010_2025, category: 'Urbano' },
    { model: 'MG 5', width: '205', profile: '55', rim: 'R16', years: YEARS_2010_2025, category: 'Urbano' },
    { model: 'MG ZS', width: '215', profile: '50', rim: 'R17', years: YEARS_2010_2025, category: 'Urbano' },
    { model: 'MG HS', width: '235', profile: '50', rim: 'R18', years: YEARS_2010_2025, category: 'Urbano' },
  ],
};
