export interface ProductoYoRHa {
  id: string;
  codigoUnidad: string;
  nombre: string;
  categoria: 'PC PREARMADA' | 'WORKSTATION' | 'EDICIÓN LIMITADA';
  gama: 'CLASE B (BATTLER)' | 'CLASE S (SCANNER)' | 'CLASE A (ATTACKER)';
  precio: number;
  cpu: string;
  gpu: string;
  ram: string;
  almacenamiento: string;
  imagen: string;
  rendimientoFPS: string;
}

export const catalogoPCs: ProductoYoRHa[] = [
  {
    id: 'unit-2b',
    codigoUnidad: 'UNIT // 2B-VANGUARD',
    nombre: 'YoRHa Type-B RTX 4070 Ti',
    categoria: 'PC PREARMADA',
    gama: 'CLASE B (BATTLER)',
    precio: 1690,
    cpu: 'AMD Ryzen 7 7800X3D (8-Core)',
    gpu: 'NVIDIA RTX 4070 Ti Super 16GB',
    ram: '32GB DDR5 6000MHz CL30',
    almacenamiento: '2TB NVMe Gen4 (7400MB/s)',
    imagen: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=800&q=80',
    rendimientoFPS: '1440p Ultra @ 165+ FPS'
  },
  {
    id: 'unit-9s',
    codigoUnidad: 'UNIT // 9S-RECON',
    nombre: 'YoRHa Type-S RTX 4060 Ti',
    categoria: 'PC PREARMADA',
    gama: 'CLASE S (SCANNER)',
    precio: 1150,
    cpu: 'Intel Core i5-14600KF (14-Core)',
    gpu: 'NVIDIA RTX 4060 Ti 16GB',
    ram: '32GB DDR5 5600MHz',
    almacenamiento: '1TB NVMe Gen4',
    imagen: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=800&q=80',
    rendimientoFPS: '1080p / 1440p @ 144+ FPS'
  },
  {
    id: 'unit-a2',
    codigoUnidad: 'UNIT // A2-BERSERKER',
    nombre: 'YoRHa Prototype RTX 4080S',
    categoria: 'EDICIÓN LIMITADA',
    gama: 'CLASE A (ATTACKER)',
    precio: 2450,
    cpu: 'AMD Ryzen 9 7950X3D (16-Core)',
    gpu: 'NVIDIA RTX 4080 Super 16GB',
    ram: '64GB DDR5 6400MHz RGB',
    almacenamiento: '2TB NVMe Gen5',
    imagen: 'https://images.unsplash.com/photo-1624705002806-5d72df19c3ad?auto=format&fit=crop&w=800&q=80',
    rendimientoFPS: '4K RayTracing @ 120+ FPS'
  },
  {
    id: 'unit-pod042',
    codigoUnidad: 'UNIT // POD-042-MINI',
    nombre: 'Pod-042 Tactical ITX',
    categoria: 'PC PREARMADA',
    gama: 'CLASE S (SCANNER)',
    precio: 1380,
    cpu: 'AMD Ryzen 5 7600X',
    gpu: 'AMD Radeon RX 7800 XT 16GB',
    ram: '32GB DDR5 6000MHz',
    almacenamiento: '1TB NVMe Gen4',
    imagen: 'https://images.unsplash.com/photo-1600861194942-f883de0dfe96?auto=format&fit=crop&w=800&q=80',
    rendimientoFPS: '1440p Nativo @ 140+ FPS'
  },
  {
    id: 'unit-commander',
    codigoUnidad: 'UNIT // BUNKER-PRIME',
    nombre: 'Bunker Command RTX 4090',
    categoria: 'WORKSTATION',
    gama: 'CLASE A (ATTACKER)',
    precio: 3490,
    cpu: 'Intel Core i9-14900KS (24-Core)',
    gpu: 'NVIDIA RTX 4090 24GB OC',
    ram: '96GB DDR5 6400MHz',
    almacenamiento: '4TB NVMe Gen4 RAID',
    imagen: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&w=800&q=80',
    rendimientoFPS: '4K Extremo / IA Local'
  },
  {
    id: 'unit-pascal',
    codigoUnidad: 'UNIT // PASCAL-CORE',
    nombre: 'Pascal Starter RX 7600',
    categoria: 'PC PREARMADA',
    gama: 'CLASE B (BATTLER)',
    precio: 840,
    cpu: 'AMD Ryzen 5 5600X',
    gpu: 'AMD Radeon RX 7600 8GB',
    ram: '16GB DDR4 3600MHz',
    almacenamiento: '1TB NVMe M.2',
    imagen: 'https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&w=800&q=80',
    rendimientoFPS: '1080p Competitivo @ 180+ FPS'
  }
];