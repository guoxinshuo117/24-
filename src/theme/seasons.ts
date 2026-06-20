import type { SeasonId, SeasonPalette } from '@/data/jieqi';

export interface SeasonTheme {
  id: SeasonId;
  label: string;
  title: string;
  particle: 'petal' | 'glow' | 'leaf' | 'snow';
  palette: SeasonPalette;
}

export const SEASON_THEMES: Record<SeasonId, SeasonTheme> = {
  spring: {
    id: 'spring',
    label: '春',
    title: '万物生长',
    particle: 'petal',
    palette: {
      primary: '#7BA17D',
      accent: '#E8A0BF',
      deep: '#3F5E4E',
      light: '#F4F7F0',
      ink: '#2C3A30',
      g1: '#DCE8D5',
      g2: '#A8C6A0'
    }
  },
  summer: {
    id: 'summer',
    label: '夏',
    title: '繁盛炽烈',
    particle: 'glow',
    palette: {
      primary: '#3E8B7E',
      accent: '#E0879A',
      deep: '#1F4E46',
      light: '#EEF4EE',
      ink: '#1C3A33',
      g1: '#BFE0D2',
      g2: '#4C9C86'
    }
  },
  autumn: {
    id: 'autumn',
    label: '秋',
    title: '清朗丰收',
    particle: 'leaf',
    palette: {
      primary: '#C77B3B',
      accent: '#8A9A5B',
      deep: '#6E3D1F',
      light: '#F7F2E9',
      ink: '#3A2A1C',
      g1: '#EBD9B8',
      g2: '#C9893E'
    }
  },
  winter: {
    id: 'winter',
    label: '冬',
    title: '静谧收藏',
    particle: 'snow',
    palette: {
      primary: '#4A6B8A',
      accent: '#B23A48',
      deep: '#1E2A3A',
      light: '#F2F5F8',
      ink: '#20303F',
      g1: '#D6E2EC',
      g2: '#5A7894'
    }
  }
};

export const SEASON_ORDER: SeasonId[] = [
  'spring',
  'summer',
  'autumn',
  'winter'
];

export function applySeasonTheme(seasonId?: SeasonId): void {
  const root = document.documentElement;
  if (seasonId) {
    root.dataset.season = seasonId;
  } else {
    delete root.dataset.season;
  }
}

export function getSeasonTheme(seasonId: SeasonId): SeasonTheme {
  return SEASON_THEMES[seasonId];
}
