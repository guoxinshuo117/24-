import indexData from '../../content/index.json';

export type SeasonId = 'spring' | 'summer' | 'autumn' | 'winter';

export interface TermMeta {
  id: string;
  name: string;
  pinyin: string;
  order: number;
  season: SeasonId;
  solarDate: string;
  sunLongitude: number;
}

export interface TermSection {
  key: string;
  title: string;
  content: string;
}

export interface Poem {
  text: string;
  author?: string;
  title?: string;
}

export interface Term extends TermMeta {
  title: string;
  subtitle: string;
  summary: string;
  sections: TermSection[];
  phenology: string[];
  customs: string[];
  foods: string[];
  poems: Poem[];
  visualKeywords: string[];
}

export interface SeasonPalette {
  primary: string;
  accent: string;
  deep: string;
  light: string;
  ink: string;
  g1: string;
  g2: string;
}

export interface Season {
  id: SeasonId;
  name: string;
  title: string;
  terms: string[];
  palette: SeasonPalette;
  intro: string;
}

export interface ContentIndex {
  terms: TermMeta[];
  seasons: Season[];
}

type TermModule = {
  default: Term;
};

const termModules = import.meta.glob<TermModule>('../../content/terms/*.json', {
  eager: true
});

export const CONTENT_INDEX = indexData as ContentIndex;

export const ALL_TERMS: Term[] = Object.values(termModules)
  .map((mod) => mod.default)
  .sort((a, b) => a.order - b.order);

export const TERM_META: TermMeta[] = [...CONTENT_INDEX.terms].sort(
  (a, b) => a.order - b.order
);

export const SEASONS: Season[] = CONTENT_INDEX.seasons;

const termMap = new Map(ALL_TERMS.map((term) => [term.id, term]));
const seasonMap = new Map(SEASONS.map((season) => [season.id, season]));

export function getSeason(id: string | undefined): Season | undefined {
  if (!id) return undefined;
  return seasonMap.get(id as SeasonId);
}

export function getTerm(id: string | undefined): Term | undefined {
  if (!id) return undefined;
  return termMap.get(id);
}

export function getTermsBySeason(id: string | undefined): Term[] {
  const season = getSeason(id);
  if (!season) return [];
  return season.terms
    .map((termId) => termMap.get(termId))
    .filter((term): term is Term => Boolean(term))
    .sort((a, b) => a.order - b.order);
}

export function prevTerm(order: number): Term {
  const index = ALL_TERMS.findIndex((term) => term.order === order);
  const safeIndex = index >= 0 ? index : 0;
  return ALL_TERMS[(safeIndex - 1 + ALL_TERMS.length) % ALL_TERMS.length];
}

export function nextTerm(order: number): Term {
  const index = ALL_TERMS.findIndex((term) => term.order === order);
  const safeIndex = index >= 0 ? index : 0;
  return ALL_TERMS[(safeIndex + 1) % ALL_TERMS.length];
}

export function getAdjacentSeason(
  id: SeasonId,
  direction: 'prev' | 'next'
): Season {
  const index = SEASONS.findIndex((season) => season.id === id);
  const offset = direction === 'prev' ? -1 : 1;
  return SEASONS[(index + offset + SEASONS.length) % SEASONS.length];
}

export function publicAsset(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
}
