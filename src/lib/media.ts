const WHITE_CUTOUT_IMAGES = new Set([
  '/images/airfan/cat-heater-510.png',
  '/images/airfan/cat-cooling-pad-1.png',
  '/images/airfan/cat-bio-cooler-1.png',
]);

const LIGHT_STUDIO_IMAGES = new Set([
  '/images/airfan/aura-smart-air.png',
]);

const CONTAINED_PHOTO_IMAGES = new Set([
  '/images/airfan/cat-fan-1380.png',
  '/images/airfan/fan-1120.png',
  '/images/airfan/fan-600.png',
  '/images/airfan/heater-800.png',
  '/images/airfan/bio-cooler-2.png',
  '/images/airfan/cooling-pad-2.png',
]);

export function isCutoutImage(url: string): boolean {
  return WHITE_CUTOUT_IMAGES.has(url);
}

export function getProductImageFrameClass(url: string): string {
  if (isCutoutImage(url)) {
    return 'bg-gradient-to-br from-[#F4F7FB] via-white to-[#E6F1F8]';
  }
  if (LIGHT_STUDIO_IMAGES.has(url)) {
    return 'bg-gradient-to-br from-[#DDE5ED] via-[#CBD5E0] to-[#B7C5D3]';
  }
  if (CONTAINED_PHOTO_IMAGES.has(url)) {
    return 'bg-gradient-to-br from-[#1B2432] via-[#121A26] to-[#0B111A]';
  }
  return 'bg-gradient-to-br from-navy-900 via-graphite-800 to-navy-800';
}

export function getProductImageClass(url: string): string {
  if (isCutoutImage(url)) {
    return 'h-full w-full object-contain p-3 mix-blend-multiply drop-shadow-[0_10px_18px_rgba(6,13,26,0.12)] transition-transform duration-500 group-hover:scale-105';
  }
  if (LIGHT_STUDIO_IMAGES.has(url)) {
    return 'h-full w-full object-contain p-1 transition-transform duration-500 group-hover:scale-105';
  }
  if (CONTAINED_PHOTO_IMAGES.has(url)) {
    return 'h-full w-full object-contain p-2 transition-transform duration-500 group-hover:scale-105';
  }
  return 'h-full w-full object-cover transition-transform duration-500 group-hover:scale-105';
}

