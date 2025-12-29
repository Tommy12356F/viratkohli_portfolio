
import { Milestone, Stat, MediaItem } from './types';

export const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'Journey', href: '#timeline' },
  { name: 'Records', href: '#stats' },
  { name: 'Gallery', href: '#media' },
  { name: 'Fans', href: '#fans' },
];

export const MILESTONES: Milestone[] = [
  {
    year: 2008,
    title: 'U-19 World Cup Win',
    description: 'Virat leads India to a historic Under-19 World Cup victory in Malaysia, announcing his arrival.',
    image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=800',
    category: 'Personal'
  },
  {
    year: 2011,
    title: 'World Cup Glory',
    description: 'Lifts the ICC Cricket World Cup at home, playing a crucial knock in the final against Sri Lanka.',
    image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=800',
    category: 'Social'
  },
  {
    year: 2014,
    title: 'Test Captaincy Debut',
    description: 'Takes over the reins of the Indian Test team in Australia, scoring twin centuries in Adelaide.',
    image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=800',
    category: 'F1' // Using existing category type for convenience, though it's 'Cricket'
  },
  {
    year: 2023,
    title: 'The 50th ODI Century',
    description: 'Surpasses Sachin Tendulkar for most ODI centuries in front of the master himself at Wankhede.',
    image: 'https://images.unsplash.com/photo-1624555130581-1d9cca783bc0?q=80&w=800',
    category: 'F1'
  },
  {
    year: 2024,
    title: 'T20 World Cup Champion',
    description: 'Named Player of the Match in the final as India wins the T20 World Cup in Barbados.',
    image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=800',
    category: 'F1'
  }
];

export const STATS: Stat[] = [
  { label: 'International Runs', value: 26942 },
  { label: 'Total Centuries', value: 80 },
  { label: 'ODI Average', value: 58 },
  { label: 'ICC Trophies', value: 3 },
  { label: 'Followers', value: 270, suffix: 'M+' },
];

export const MEDIA_GALLERY: MediaItem[] = [
  { id: '1', type: 'image', url: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=1200', title: 'The Cover Drive', category: 'Racing' },
  { id: '2', type: 'image', url: 'https://images.unsplash.com/photo-1624190209441-2f3b97b0a36e?q=80&w=1200', title: 'Fitness Regime', category: 'Personal' },
  { id: '3', type: 'image', url: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=1200', title: 'Stadium Atmosphere', category: 'Racing' },
  { id: '4', type: 'image', url: 'https://images.unsplash.com/photo-1512719994953-eabf50895df7?q=80&w=1200', title: 'Commercial Shoots', category: 'Fashion' },
  { id: '5', type: 'image', url: 'https://images.unsplash.com/photo-1589487391730-58f20eb2c308?q=80&w=1200', title: 'Training Session', category: 'Personal' },
  { id: '6', type: 'image', url: 'https://images.unsplash.com/photo-1606041008023-472dfb5e530f?q=80&w=1200', title: 'The Winning Moment', category: 'Racing' },
];
