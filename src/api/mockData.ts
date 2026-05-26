export interface MockPhoto {
  id: number;
  width: number;
  height: number;
  url: string;
  photographer: string;
  photographer_url: string;
  src: {
    original: string;
    large2x: string;
    large: string;
    medium: string;
    small: string;
    portrait: string;
    landscape: string;
    tiny: string;
  };
  categories: string[];
  orientation: 'landscape' | 'portrait';
}

export const mockPhotos: MockPhoto[] = [
  // --- ABSTRACT LANDSCAPE ---
  {
    id: 1001,
    width: 1920,
    height: 1080,
    url: 'https://www.pexels.com/photo/abstract-painting-2832382/',
    photographer: 'Pawel Czerwinski',
    photographer_url: 'https://www.pexels.com/@pawel_czerwinski',
    src: {
      original: 'https://images.pexels.com/photos/2832382/pexels-photo-2832382.jpeg',
      large2x: 'https://images.pexels.com/photos/2832382/pexels-photo-2832382.jpeg?auto=compress&cs=tinysrgb&w=1200',
      large: 'https://images.pexels.com/photos/2832382/pexels-photo-2832382.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      medium: 'https://images.pexels.com/photos/2832382/pexels-photo-2832382.jpeg?auto=compress&cs=tinysrgb&h=350',
      small: 'https://images.pexels.com/photos/2832382/pexels-photo-2832382.jpeg?auto=compress&cs=tinysrgb&h=130',
      portrait: 'https://images.pexels.com/photos/2832382/pexels-photo-2832382.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
      landscape: 'https://images.pexels.com/photos/2832382/pexels-photo-2832382.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tiny: 'https://images.pexels.com/photos/2832382/pexels-photo-2832382.jpeg?auto=compress&cs=tinysrgb&h=70&w=100'
    },
    categories: ['abstract', 'art'],
    orientation: 'landscape'
  },
  {
    id: 1002,
    width: 1920,
    height: 1200,
    url: 'https://www.pexels.com/photo/colorful-acrylic-painting-2693212/',
    photographer: 'Pawel Czerwinski',
    photographer_url: 'https://www.pexels.com/@pawel_czerwinski',
    src: {
      original: 'https://images.pexels.com/photos/2693212/pexels-photo-2693212.png',
      large2x: 'https://images.pexels.com/photos/2693212/pexels-photo-2693212.png?auto=compress&cs=tinysrgb&w=1200',
      large: 'https://images.pexels.com/photos/2693212/pexels-photo-2693212.png?auto=compress&cs=tinysrgb&h=650&w=940',
      medium: 'https://images.pexels.com/photos/2693212/pexels-photo-2693212.png?auto=compress&cs=tinysrgb&h=350',
      small: 'https://images.pexels.com/photos/2693212/pexels-photo-2693212.png?auto=compress&cs=tinysrgb&h=130',
      portrait: 'https://images.pexels.com/photos/2693212/pexels-photo-2693212.png?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
      landscape: 'https://images.pexels.com/photos/2693212/pexels-photo-2693212.png?auto=compress&cs=tinysrgb&w=1200',
      tiny: 'https://images.pexels.com/photos/2693212/pexels-photo-2693212.png?auto=compress&cs=tinysrgb&h=70&w=100'
    },
    categories: ['abstract', 'art', 'colorful'],
    orientation: 'landscape'
  },
  {
    id: 1003,
    width: 1920,
    height: 1080,
    url: 'https://www.pexels.com/photo/smoke-swirling-in-water-3800517/',
    photographer: 'Joel Filipe',
    photographer_url: 'https://www.pexels.com/@joelfilipe',
    src: {
      original: 'https://images.pexels.com/photos/3800517/pexels-photo-3800517.jpeg',
      large2x: 'https://images.pexels.com/photos/3800517/pexels-photo-3800517.jpeg?auto=compress&cs=tinysrgb&w=1200',
      large: 'https://images.pexels.com/photos/3800517/pexels-photo-3800517.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      medium: 'https://images.pexels.com/photos/3800517/pexels-photo-3800517.jpeg?auto=compress&cs=tinysrgb&h=350',
      small: 'https://images.pexels.com/photos/3800517/pexels-photo-3800517.jpeg?auto=compress&cs=tinysrgb&h=130',
      portrait: 'https://images.pexels.com/photos/3800517/pexels-photo-3800517.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
      landscape: 'https://images.pexels.com/photos/3800517/pexels-photo-3800517.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tiny: 'https://images.pexels.com/photos/3800517/pexels-photo-3800517.jpeg?auto=compress&cs=tinysrgb&h=70&w=100'
    },
    categories: ['abstract', 'dark', 'minimalist'],
    orientation: 'landscape'
  },

  // --- ABSTRACT PORTRAIT ---
  {
    id: 1004,
    width: 1080,
    height: 1920,
    url: 'https://www.pexels.com/photo/pink-and-purple-paint-2110951/',
    photographer: 'Pawel Czerwinski',
    photographer_url: 'https://www.pexels.com/@pawel_czerwinski',
    src: {
      original: 'https://images.pexels.com/photos/2110951/pexels-photo-2110951.jpeg',
      large2x: 'https://images.pexels.com/photos/2110951/pexels-photo-2110951.jpeg?auto=compress&cs=tinysrgb&w=600',
      large: 'https://images.pexels.com/photos/2110951/pexels-photo-2110951.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      medium: 'https://images.pexels.com/photos/2110951/pexels-photo-2110951.jpeg?auto=compress&cs=tinysrgb&h=350',
      small: 'https://images.pexels.com/photos/2110951/pexels-photo-2110951.jpeg?auto=compress&cs=tinysrgb&h=130',
      portrait: 'https://images.pexels.com/photos/2110951/pexels-photo-2110951.jpeg?auto=compress&cs=tinysrgb&w=600',
      landscape: 'https://images.pexels.com/photos/2110951/pexels-photo-2110951.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tiny: 'https://images.pexels.com/photos/2110951/pexels-photo-2110951.jpeg?auto=compress&cs=tinysrgb&h=70&w=100'
    },
    categories: ['abstract', 'art', 'colorful'],
    orientation: 'portrait'
  },
  {
    id: 1005,
    width: 1080,
    height: 1920,
    url: 'https://www.pexels.com/photo/acrylic-fluid-art-liquid-flow-2680270/',
    photographer: 'Pawel Czerwinski',
    photographer_url: 'https://www.pexels.com/@pawel_czerwinski',
    src: {
      original: 'https://images.pexels.com/photos/2680270/pexels-photo-2680270.jpeg',
      large2x: 'https://images.pexels.com/photos/2680270/pexels-photo-2680270.jpeg?auto=compress&cs=tinysrgb&w=600',
      large: 'https://images.pexels.com/photos/2680270/pexels-photo-2680270.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      medium: 'https://images.pexels.com/photos/2680270/pexels-photo-2680270.jpeg?auto=compress&cs=tinysrgb&h=350',
      small: 'https://images.pexels.com/photos/2680270/pexels-photo-2680270.jpeg?auto=compress&cs=tinysrgb&h=130',
      portrait: 'https://images.pexels.com/photos/2680270/pexels-photo-2680270.jpeg?auto=compress&cs=tinysrgb&w=600',
      landscape: 'https://images.pexels.com/photos/2680270/pexels-photo-2680270.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tiny: 'https://images.pexels.com/photos/2680270/pexels-photo-2680270.jpeg?auto=compress&cs=tinysrgb&h=70&w=100'
    },
    categories: ['abstract', 'art', 'neon'],
    orientation: 'portrait'
  },

  // --- NATURE LANDSCAPE ---
  {
    id: 2001,
    width: 1920,
    height: 1280,
    url: 'https://www.pexels.com/photo/scenic-view-of-green-forest-15286/',
    photographer: 'Luis del Río',
    photographer_url: 'https://www.pexels.com/@luisdelrio',
    src: {
      original: 'https://images.pexels.com/photos/15286/pexels-photo.jpg',
      large2x: 'https://images.pexels.com/photos/15286/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1200',
      large: 'https://images.pexels.com/photos/15286/pexels-photo.jpg?auto=compress&cs=tinysrgb&h=650&w=940',
      medium: 'https://images.pexels.com/photos/15286/pexels-photo.jpg?auto=compress&cs=tinysrgb&h=350',
      small: 'https://images.pexels.com/photos/15286/pexels-photo.jpg?auto=compress&cs=tinysrgb&h=130',
      portrait: 'https://images.pexels.com/photos/15286/pexels-photo.jpg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
      landscape: 'https://images.pexels.com/photos/15286/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1200',
      tiny: 'https://images.pexels.com/photos/15286/pexels-photo.jpg?auto=compress&cs=tinysrgb&h=70&w=100'
    },
    categories: ['nature', 'forest', 'green'],
    orientation: 'landscape'
  },
  {
    id: 2002,
    width: 1920,
    height: 1280,
    url: 'https://www.pexels.com/photo/aurora-borealis-in-night-sky-3408744/',
    photographer: 'Stein Egil Liland',
    photographer_url: 'https://www.pexels.com/@lilandsteinegil',
    src: {
      original: 'https://images.pexels.com/photos/3408744/pexels-photo-3408744.jpeg',
      large2x: 'https://images.pexels.com/photos/3408744/pexels-photo-3408744.jpeg?auto=compress&cs=tinysrgb&w=1200',
      large: 'https://images.pexels.com/photos/3408744/pexels-photo-3408744.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      medium: 'https://images.pexels.com/photos/3408744/pexels-photo-3408744.jpeg?auto=compress&cs=tinysrgb&h=350',
      small: 'https://images.pexels.com/photos/3408744/pexels-photo-3408744.jpeg?auto=compress&cs=tinysrgb&h=130',
      portrait: 'https://images.pexels.com/photos/3408744/pexels-photo-3408744.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
      landscape: 'https://images.pexels.com/photos/3408744/pexels-photo-3408744.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tiny: 'https://images.pexels.com/photos/3408744/pexels-photo-3408744.jpeg?auto=compress&cs=tinysrgb&h=70&w=100'
    },
    categories: ['nature', 'space', 'neon', 'dark'],
    orientation: 'landscape'
  },
  {
    id: 2003,
    width: 1920,
    height: 1280,
    url: 'https://www.pexels.com/photo/misty-mountain-landscape-1666012/',
    photographer: 'Sven-Erik Arndt',
    photographer_url: 'https://www.pexels.com/@sven-erik-arndt-737751',
    src: {
      original: 'https://images.pexels.com/photos/1666012/pexels-photo-1666012.jpeg',
      large2x: 'https://images.pexels.com/photos/1666012/pexels-photo-1666012.jpeg?auto=compress&cs=tinysrgb&w=1200',
      large: 'https://images.pexels.com/photos/1666012/pexels-photo-1666012.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      medium: 'https://images.pexels.com/photos/1666012/pexels-photo-1666012.jpeg?auto=compress&cs=tinysrgb&h=350',
      small: 'https://images.pexels.com/photos/1666012/pexels-photo-1666012.jpeg?auto=compress&cs=tinysrgb&h=130',
      portrait: 'https://images.pexels.com/photos/1666012/pexels-photo-1666012.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
      landscape: 'https://images.pexels.com/photos/1666012/pexels-photo-1666012.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tiny: 'https://images.pexels.com/photos/1666012/pexels-photo-1666012.jpeg?auto=compress&cs=tinysrgb&h=70&w=100'
    },
    categories: ['nature', 'mountain', 'minimalist'],
    orientation: 'landscape'
  },

  // --- NATURE PORTRAIT ---
  {
    id: 2004,
    width: 1080,
    height: 1920,
    url: 'https://www.pexels.com/photo/pine-trees-on-mountain-358482/',
    photographer: 'Francesco Ungaro',
    photographer_url: 'https://www.pexels.com/@francesco-ungaro',
    src: {
      original: 'https://images.pexels.com/photos/358482/pexels-photo-358482.jpeg',
      large2x: 'https://images.pexels.com/photos/358482/pexels-photo-358482.jpeg?auto=compress&cs=tinysrgb&w=600',
      large: 'https://images.pexels.com/photos/358482/pexels-photo-358482.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      medium: 'https://images.pexels.com/photos/358482/pexels-photo-358482.jpeg?auto=compress&cs=tinysrgb&h=350',
      small: 'https://images.pexels.com/photos/358482/pexels-photo-358482.jpeg?auto=compress&cs=tinysrgb&h=130',
      portrait: 'https://images.pexels.com/photos/358482/pexels-photo-358482.jpeg?auto=compress&cs=tinysrgb&w=600',
      landscape: 'https://images.pexels.com/photos/358482/pexels-photo-358482.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tiny: 'https://images.pexels.com/photos/358482/pexels-photo-358482.jpeg?auto=compress&cs=tinysrgb&h=70&w=100'
    },
    categories: ['nature', 'mountain', 'forest'],
    orientation: 'portrait'
  },
  {
    id: 2005,
    width: 1080,
    height: 1920,
    url: 'https://www.pexels.com/photo/sea-waves-crashing-on-coast-2387873/',
    photographer: 'Adrien Olichon',
    photographer_url: 'https://www.pexels.com/@adrienolichon',
    src: {
      original: 'https://images.pexels.com/photos/2387873/pexels-photo-2387873.jpeg',
      large2x: 'https://images.pexels.com/photos/2387873/pexels-photo-2387873.jpeg?auto=compress&cs=tinysrgb&w=600',
      large: 'https://images.pexels.com/photos/2387873/pexels-photo-2387873.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      medium: 'https://images.pexels.com/photos/2387873/pexels-photo-2387873.jpeg?auto=compress&cs=tinysrgb&h=350',
      small: 'https://images.pexels.com/photos/2387873/pexels-photo-2387873.jpeg?auto=compress&cs=tinysrgb&h=130',
      portrait: 'https://images.pexels.com/photos/2387873/pexels-photo-2387873.jpeg?auto=compress&cs=tinysrgb&w=600',
      landscape: 'https://images.pexels.com/photos/2387873/pexels-photo-2387873.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tiny: 'https://images.pexels.com/photos/2387873/pexels-photo-2387873.jpeg?auto=compress&cs=tinysrgb&h=70&w=100'
    },
    categories: ['nature', 'ocean', 'dark', 'minimalist'],
    orientation: 'portrait'
  },

  // --- MINIMAL LANDSCAPE ---
  {
    id: 3001,
    width: 1920,
    height: 1280,
    url: 'https://www.pexels.com/photo/minimal-concrete-architecture-1732414/',
    photographer: 'Daniel Frank',
    photographer_url: 'https://www.pexels.com/@danielfrank',
    src: {
      original: 'https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg',
      large2x: 'https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=1200',
      large: 'https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      medium: 'https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&h=350',
      small: 'https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&h=130',
      portrait: 'https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
      landscape: 'https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tiny: 'https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&h=70&w=100'
    },
    categories: ['minimal', 'minimalist', 'architecture'],
    orientation: 'landscape'
  },
  {
    id: 3002,
    width: 1920,
    height: 1280,
    url: 'https://www.pexels.com/photo/minimal-lake-dock-2156881/',
    photographer: 'Janko Ferlič',
    photographer_url: 'https://www.pexels.com/@janko-ferlic-583842',
    src: {
      original: 'https://images.pexels.com/photos/2156881/pexels-photo-2156881.jpeg',
      large2x: 'https://images.pexels.com/photos/2156881/pexels-photo-2156881.jpeg?auto=compress&cs=tinysrgb&w=1200',
      large: 'https://images.pexels.com/photos/2156881/pexels-photo-2156881.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      medium: 'https://images.pexels.com/photos/2156881/pexels-photo-2156881.jpeg?auto=compress&cs=tinysrgb&h=350',
      small: 'https://images.pexels.com/photos/2156881/pexels-photo-2156881.jpeg?auto=compress&cs=tinysrgb&h=130',
      portrait: 'https://images.pexels.com/photos/2156881/pexels-photo-2156881.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
      landscape: 'https://images.pexels.com/photos/2156881/pexels-photo-2156881.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tiny: 'https://images.pexels.com/photos/2156881/pexels-photo-2156881.jpeg?auto=compress&cs=tinysrgb&h=70&w=100'
    },
    categories: ['minimal', 'minimalist', 'nature'],
    orientation: 'landscape'
  },

  // --- MINIMAL PORTRAIT ---
  {
    id: 3003,
    width: 1080,
    height: 1920,
    url: 'https://www.pexels.com/photo/minimal-staircase-design-1386604/',
    photographer: 'Dmitry Zvolskiy',
    photographer_url: 'https://www.pexels.com/@zvolskiy',
    src: {
      original: 'https://images.pexels.com/photos/1386604/pexels-photo-1386604.jpeg',
      large2x: 'https://images.pexels.com/photos/1386604/pexels-photo-1386604.jpeg?auto=compress&cs=tinysrgb&w=600',
      large: 'https://images.pexels.com/photos/1386604/pexels-photo-1386604.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      medium: 'https://images.pexels.com/photos/1386604/pexels-photo-1386604.jpeg?auto=compress&cs=tinysrgb&h=350',
      small: 'https://images.pexels.com/photos/1386604/pexels-photo-1386604.jpeg?auto=compress&cs=tinysrgb&h=130',
      portrait: 'https://images.pexels.com/photos/1386604/pexels-photo-1386604.jpeg?auto=compress&cs=tinysrgb&w=600',
      landscape: 'https://images.pexels.com/photos/1386604/pexels-photo-1386604.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tiny: 'https://images.pexels.com/photos/1386604/pexels-photo-1386604.jpeg?auto=compress&cs=tinysrgb&h=70&w=100'
    },
    categories: ['minimal', 'minimalist', 'architecture'],
    orientation: 'portrait'
  },
  {
    id: 3004,
    width: 1080,
    height: 1920,
    url: 'https://www.pexels.com/photo/lone-tree-under-foggy-sky-2101187/',
    photographer: 'Daniel Olah',
    photographer_url: 'https://www.pexels.com/@dannyolah',
    src: {
      original: 'https://images.pexels.com/photos/2101187/pexels-photo-2101187.jpeg',
      large2x: 'https://images.pexels.com/photos/2101187/pexels-photo-2101187.jpeg?auto=compress&cs=tinysrgb&w=600',
      large: 'https://images.pexels.com/photos/2101187/pexels-photo-2101187.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      medium: 'https://images.pexels.com/photos/2101187/pexels-photo-2101187.jpeg?auto=compress&cs=tinysrgb&h=350',
      small: 'https://images.pexels.com/photos/2101187/pexels-photo-2101187.jpeg?auto=compress&cs=tinysrgb&h=130',
      portrait: 'https://images.pexels.com/photos/2101187/pexels-photo-2101187.jpeg?auto=compress&cs=tinysrgb&w=600',
      landscape: 'https://images.pexels.com/photos/2101187/pexels-photo-2101187.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tiny: 'https://images.pexels.com/photos/2101187/pexels-photo-2101187.jpeg?auto=compress&cs=tinysrgb&h=70&w=100'
    },
    categories: ['minimal', 'minimalist', 'nature', 'dark'],
    orientation: 'portrait'
  },

  // --- SPACE LANDSCAPE ---
  {
    id: 4001,
    width: 1920,
    height: 1080,
    url: 'https://www.pexels.com/photo/milky-way-galaxy-116975/',
    photographer: 'Philippe Donn',
    photographer_url: 'https://www.pexels.com/@philippe-donn-27909',
    src: {
      original: 'https://images.pexels.com/photos/116975/pexels-photo-116975.jpeg',
      large2x: 'https://images.pexels.com/photos/116975/pexels-photo-116975.jpeg?auto=compress&cs=tinysrgb&w=1200',
      large: 'https://images.pexels.com/photos/116975/pexels-photo-116975.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      medium: 'https://images.pexels.com/photos/116975/pexels-photo-116975.jpeg?auto=compress&cs=tinysrgb&h=350',
      small: 'https://images.pexels.com/photos/116975/pexels-photo-116975.jpeg?auto=compress&cs=tinysrgb&h=130',
      portrait: 'https://images.pexels.com/photos/116975/pexels-photo-116975.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
      landscape: 'https://images.pexels.com/photos/116975/pexels-photo-116975.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tiny: 'https://images.pexels.com/photos/116975/pexels-photo-116975.jpeg?auto=compress&cs=tinysrgb&h=70&w=100'
    },
    categories: ['space', 'galaxy', 'dark'],
    orientation: 'landscape'
  },
  {
    id: 4002,
    width: 1920,
    height: 1080,
    url: 'https://www.pexels.com/photo/nebula-galaxy-sky-2150/',
    photographer: 'NASA',
    photographer_url: 'https://www.pexels.com/@nasa',
    src: {
      original: 'https://images.pexels.com/photos/2150/sky-space-dark-galaxy.jpg',
      large2x: 'https://images.pexels.com/photos/2150/sky-space-dark-galaxy.jpg?auto=compress&cs=tinysrgb&w=1200',
      large: 'https://images.pexels.com/photos/2150/sky-space-dark-galaxy.jpg?auto=compress&cs=tinysrgb&h=650&w=940',
      medium: 'https://images.pexels.com/photos/2150/sky-space-dark-galaxy.jpg?auto=compress&cs=tinysrgb&h=350',
      small: 'https://images.pexels.com/photos/2150/sky-space-dark-galaxy.jpg?auto=compress&cs=tinysrgb&h=130',
      portrait: 'https://images.pexels.com/photos/2150/sky-space-dark-galaxy.jpg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
      landscape: 'https://images.pexels.com/photos/2150/sky-space-dark-galaxy.jpg?auto=compress&cs=tinysrgb&w=1200',
      tiny: 'https://images.pexels.com/photos/2150/sky-space-dark-galaxy.jpg?auto=compress&cs=tinysrgb&h=70&w=100'
    },
    categories: ['space', 'galaxy', 'neon', 'colorful'],
    orientation: 'landscape'
  },

  // --- SPACE PORTRAIT ---
  {
    id: 4003,
    width: 1080,
    height: 1920,
    url: 'https://www.pexels.com/photo/person-standing-under-starry-sky-41951/',
    photographer: 'Egor Kamelev',
    photographer_url: 'https://www.pexels.com/@ekamelev',
    src: {
      original: 'https://images.pexels.com/photos/41951/tenge-semipalatinsk-steppe-wind-41951.jpeg',
      large2x: 'https://images.pexels.com/photos/41951/tenge-semipalatinsk-steppe-wind-41951.jpeg?auto=compress&cs=tinysrgb&w=600',
      large: 'https://images.pexels.com/photos/41951/tenge-semipalatinsk-steppe-wind-41951.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      medium: 'https://images.pexels.com/photos/41951/tenge-semipalatinsk-steppe-wind-41951.jpeg?auto=compress&cs=tinysrgb&h=350',
      small: 'https://images.pexels.com/photos/41951/tenge-semipalatinsk-steppe-wind-41951.jpeg?auto=compress&cs=tinysrgb&h=130',
      portrait: 'https://images.pexels.com/photos/41951/tenge-semipalatinsk-steppe-wind-41951.jpeg?auto=compress&cs=tinysrgb&w=600',
      landscape: 'https://images.pexels.com/photos/41951/tenge-semipalatinsk-steppe-wind-41951.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tiny: 'https://images.pexels.com/photos/41951/tenge-semipalatinsk-steppe-wind-41951.jpeg?auto=compress&cs=tinysrgb&h=70&w=100'
    },
    categories: ['space', 'starry', 'dark', 'nature'],
    orientation: 'portrait'
  },
  {
    id: 4004,
    width: 1080,
    height: 1920,
    url: 'https://www.pexels.com/photo/milkyway-galaxy-in-nightsky-956999/',
    photographer: 'Felix Mittermeier',
    photographer_url: 'https://www.pexels.com/@felixmittermeier',
    src: {
      original: 'https://images.pexels.com/photos/956999/milky-way-starry-sky-night-sky-star-956999.jpeg',
      large2x: 'https://images.pexels.com/photos/956999/milky-way-starry-sky-night-sky-star-956999.jpeg?auto=compress&cs=tinysrgb&w=600',
      large: 'https://images.pexels.com/photos/956999/milky-way-starry-sky-night-sky-star-956999.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      medium: 'https://images.pexels.com/photos/956999/milky-way-starry-sky-night-sky-star-956999.jpeg?auto=compress&cs=tinysrgb&h=350',
      small: 'https://images.pexels.com/photos/956999/milky-way-starry-sky-night-sky-star-956999.jpeg?auto=compress&cs=tinysrgb&h=130',
      portrait: 'https://images.pexels.com/photos/956999/milky-way-starry-sky-night-sky-star-956999.jpeg?auto=compress&cs=tinysrgb&w=600',
      landscape: 'https://images.pexels.com/photos/956999/milky-way-starry-sky-night-sky-star-956999.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tiny: 'https://images.pexels.com/photos/956999/milky-way-starry-sky-night-sky-star-956999.jpeg?auto=compress&cs=tinysrgb&h=70&w=100'
    },
    categories: ['space', 'galaxy', 'dark'],
    orientation: 'portrait'
  },

  // --- ARCHITECTURE LANDSCAPE ---
  {
    id: 5001,
    width: 1920,
    height: 1080,
    url: 'https://www.pexels.com/photo/architectural-design-of-a-modern-house-323780/',
    photographer: 'Pixabay',
    photographer_url: 'https://www.pexels.com/@pixabay',
    src: {
      original: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg',
      large2x: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1200',
      large: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      medium: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&h=350',
      small: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&h=130',
      portrait: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
      landscape: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tiny: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&h=70&w=100'
    },
    categories: ['architecture', 'minimalist', 'minimal'],
    orientation: 'landscape'
  },
  {
    id: 5002,
    width: 1920,
    height: 1280,
    url: 'https://www.pexels.com/photo/cityscape-at-nighttime-101808/',
    photographer: 'Egor Kamelev',
    photographer_url: 'https://www.pexels.com/@ekamelev',
    src: {
      original: 'https://images.pexels.com/photos/101808/pexels-photo-101808.jpeg',
      large2x: 'https://images.pexels.com/photos/101808/pexels-photo-101808.jpeg?auto=compress&cs=tinysrgb&w=1200',
      large: 'https://images.pexels.com/photos/101808/pexels-photo-101808.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      medium: 'https://images.pexels.com/photos/101808/pexels-photo-101808.jpeg?auto=compress&cs=tinysrgb&h=350',
      small: 'https://images.pexels.com/photos/101808/pexels-photo-101808.jpeg?auto=compress&cs=tinysrgb&h=130',
      portrait: 'https://images.pexels.com/photos/101808/pexels-photo-101808.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
      landscape: 'https://images.pexels.com/photos/101808/pexels-photo-101808.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tiny: 'https://images.pexels.com/photos/101808/pexels-photo-101808.jpeg?auto=compress&cs=tinysrgb&h=70&w=100'
    },
    categories: ['architecture', 'city', 'dark', 'neon'],
    orientation: 'landscape'
  },

  // --- ARCHITECTURE PORTRAIT ---
  {
    id: 5003,
    width: 1080,
    height: 1920,
    url: 'https://www.pexels.com/photo/abstract-building-facade-1525612/',
    photographer: 'Guenther Damm',
    photographer_url: 'https://www.pexels.com/@guenther-damm-590035',
    src: {
      original: 'https://images.pexels.com/photos/1525612/pexels-photo-1525612.jpeg',
      large2x: 'https://images.pexels.com/photos/1525612/pexels-photo-1525612.jpeg?auto=compress&cs=tinysrgb&w=600',
      large: 'https://images.pexels.com/photos/1525612/pexels-photo-1525612.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      medium: 'https://images.pexels.com/photos/1525612/pexels-photo-1525612.jpeg?auto=compress&cs=tinysrgb&h=350',
      small: 'https://images.pexels.com/photos/1525612/pexels-photo-1525612.jpeg?auto=compress&cs=tinysrgb&h=130',
      portrait: 'https://images.pexels.com/photos/1525612/pexels-photo-1525612.jpeg?auto=compress&cs=tinysrgb&w=600',
      landscape: 'https://images.pexels.com/photos/1525612/pexels-photo-1525612.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tiny: 'https://images.pexels.com/photos/1525612/pexels-photo-1525612.jpeg?auto=compress&cs=tinysrgb&h=70&w=100'
    },
    categories: ['architecture', 'minimal', 'minimalist'],
    orientation: 'portrait'
  },
  {
    id: 5004,
    width: 1080,
    height: 1920,
    url: 'https://www.pexels.com/photo/architectural-photography-of-high-rise-building-2590716/',
    photographer: 'Dmitry Limonov',
    photographer_url: 'https://www.pexels.com/@dmitry-limonov-1304561',
    src: {
      original: 'https://images.pexels.com/photos/2590716/pexels-photo-2590716.jpeg',
      large2x: 'https://images.pexels.com/photos/2590716/pexels-photo-2590716.jpeg?auto=compress&cs=tinysrgb&w=600',
      large: 'https://images.pexels.com/photos/2590716/pexels-photo-2590716.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      medium: 'https://images.pexels.com/photos/2590716/pexels-photo-2590716.jpeg?auto=compress&cs=tinysrgb&h=350',
      small: 'https://images.pexels.com/photos/2590716/pexels-photo-2590716.jpeg?auto=compress&cs=tinysrgb&h=130',
      portrait: 'https://images.pexels.com/photos/2590716/pexels-photo-2590716.jpeg?auto=compress&cs=tinysrgb&w=600',
      landscape: 'https://images.pexels.com/photos/2590716/pexels-photo-2590716.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tiny: 'https://images.pexels.com/photos/2590716/pexels-photo-2590716.jpeg?auto=compress&cs=tinysrgb&h=70&w=100'
    },
    categories: ['architecture', 'city', 'minimalist'],
    orientation: 'portrait'
  },

  // --- CYBERPUNK LANDSCAPE ---
  {
    id: 6001,
    width: 1920,
    height: 1080,
    url: 'https://www.pexels.com/photo/futuristic-street-in-neon-lights-3734153/',
    photographer: 'Mikhail Nilov',
    photographer_url: 'https://www.pexels.com/@mikhail-nilov',
    src: {
      original: 'https://images.pexels.com/photos/3734153/pexels-photo-3734153.jpeg',
      large2x: 'https://images.pexels.com/photos/3734153/pexels-photo-3734153.jpeg?auto=compress&cs=tinysrgb&w=1200',
      large: 'https://images.pexels.com/photos/3734153/pexels-photo-3734153.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      medium: 'https://images.pexels.com/photos/3734153/pexels-photo-3734153.jpeg?auto=compress&cs=tinysrgb&h=350',
      small: 'https://images.pexels.com/photos/3734153/pexels-photo-3734153.jpeg?auto=compress&cs=tinysrgb&h=130',
      portrait: 'https://images.pexels.com/photos/3734153/pexels-photo-3734153.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
      landscape: 'https://images.pexels.com/photos/3734153/pexels-photo-3734153.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tiny: 'https://images.pexels.com/photos/3734153/pexels-photo-3734153.jpeg?auto=compress&cs=tinysrgb&h=70&w=100'
    },
    categories: ['cyberpunk', 'neon', 'city', 'dark'],
    orientation: 'landscape'
  },
  {
    id: 6002,
    width: 1920,
    height: 1280,
    url: 'https://www.pexels.com/photo/rainy-night-in-neon-lighted-city-3052361/',
    photographer: 'Stefan K',
    photographer_url: 'https://www.pexels.com/@stefank',
    src: {
      original: 'https://images.pexels.com/photos/3052361/pexels-photo-3052361.jpeg',
      large2x: 'https://images.pexels.com/photos/3052361/pexels-photo-3052361.jpeg?auto=compress&cs=tinysrgb&w=1200',
      large: 'https://images.pexels.com/photos/3052361/pexels-photo-3052361.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      medium: 'https://images.pexels.com/photos/3052361/pexels-photo-3052361.jpeg?auto=compress&cs=tinysrgb&h=350',
      small: 'https://images.pexels.com/photos/3052361/pexels-photo-3052361.jpeg?auto=compress&cs=tinysrgb&h=130',
      portrait: 'https://images.pexels.com/photos/3052361/pexels-photo-3052361.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
      landscape: 'https://images.pexels.com/photos/3052361/pexels-photo-3052361.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tiny: 'https://images.pexels.com/photos/3052361/pexels-photo-3052361.jpeg?auto=compress&cs=tinysrgb&h=70&w=100'
    },
    categories: ['cyberpunk', 'neon', 'city', 'dark'],
    orientation: 'landscape'
  },

  // --- CYBERPUNK PORTRAIT ---
  {
    id: 6003,
    width: 1080,
    height: 1920,
    url: 'https://www.pexels.com/photo/neon-street-portrait-1615024/',
    photographer: 'Taran Singer',
    photographer_url: 'https://www.pexels.com/@taransinger',
    src: {
      original: 'https://images.pexels.com/photos/1615024/pexels-photo-1615024.jpeg',
      large2x: 'https://images.pexels.com/photos/1615024/pexels-photo-1615024.jpeg?auto=compress&cs=tinysrgb&w=600',
      large: 'https://images.pexels.com/photos/1615024/pexels-photo-1615024.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      medium: 'https://images.pexels.com/photos/1615024/pexels-photo-1615024.jpeg?auto=compress&cs=tinysrgb&h=350',
      small: 'https://images.pexels.com/photos/1615024/pexels-photo-1615024.jpeg?auto=compress&cs=tinysrgb&h=130',
      portrait: 'https://images.pexels.com/photos/1615024/pexels-photo-1615024.jpeg?auto=compress&cs=tinysrgb&w=600',
      landscape: 'https://images.pexels.com/photos/1615024/pexels-photo-1615024.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tiny: 'https://images.pexels.com/photos/1615024/pexels-photo-1615024.jpeg?auto=compress&cs=tinysrgb&h=70&w=100'
    },
    categories: ['cyberpunk', 'neon', 'dark'],
    orientation: 'portrait'
  },
  {
    id: 6004,
    width: 1080,
    height: 1920,
    url: 'https://www.pexels.com/photo/neon-alley-night-2885918/',
    photographer: 'Zhenya',
    photographer_url: 'https://www.pexels.com/@zhenya-1601666',
    src: {
      original: 'https://images.pexels.com/photos/2885918/pexels-photo-2885918.jpeg',
      large2x: 'https://images.pexels.com/photos/2885918/pexels-photo-2885918.jpeg?auto=compress&cs=tinysrgb&w=600',
      large: 'https://images.pexels.com/photos/2885918/pexels-photo-2885918.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      medium: 'https://images.pexels.com/photos/2885918/pexels-photo-2885918.jpeg?auto=compress&cs=tinysrgb&h=350',
      small: 'https://images.pexels.com/photos/2885918/pexels-photo-2885918.jpeg?auto=compress&cs=tinysrgb&h=130',
      portrait: 'https://images.pexels.com/photos/2885918/pexels-photo-2885918.jpeg?auto=compress&cs=tinysrgb&w=600',
      landscape: 'https://images.pexels.com/photos/2885918/pexels-photo-2885918.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tiny: 'https://images.pexels.com/photos/2885918/pexels-photo-2885918.jpeg?auto=compress&cs=tinysrgb&h=70&w=100'
    },
    categories: ['cyberpunk', 'neon', 'dark', 'city'],
    orientation: 'portrait'
  }
];
