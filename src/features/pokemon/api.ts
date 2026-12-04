import {
  POKEMON_STAT_ORDER,
  type PokemonDetail,
  type PokemonDetailResponse,
  type PokemonListItem,
  type PokemonListResponse,
  type PokemonStat,
} from './types';

export const POKEMON_LIST_STORAGE_KEY = 'pokemon_list';
const POKEMON_LIST_URL = 'https://pokeapi.co/api/v2/pokemon/?limit=1302&offset=0';
const POKEMON_DETAIL_BASE_URL = 'https://pokeapi.co/api/v2/pokemon';

function isValidPokemonList(data: unknown): data is PokemonListItem[] {
  return (
    Array.isArray(data) &&
    data.length > 0 &&
    data.every(
      (item) =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as PokemonListItem).name === 'string' &&
        typeof (item as PokemonListItem).url === 'string',
    )
  );
}

function readCachedPokemonList(): PokemonListItem[] | null {
  try {
    const raw = localStorage.getItem(POKEMON_LIST_STORAGE_KEY);
    if (!raw) return null;

    const parsed: unknown = JSON.parse(raw);
    if (isValidPokemonList(parsed)) {
      return parsed;
    }

    localStorage.removeItem(POKEMON_LIST_STORAGE_KEY);
    return null;
  } catch {
    return null;
  }
}

function savePokemonListToStorage(list: PokemonListItem[]): void {
  try {
    localStorage.setItem(POKEMON_LIST_STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Abaikan jika localStorage penuh atau tidak tersedia
  }
}

export async function getPokemonList(): Promise<PokemonListItem[]> {
  const cached = readCachedPokemonList();
  if (cached) {
    return cached;
  }

  const response = await fetch(POKEMON_LIST_URL);
  if (!response.ok) {
    throw new Error(`Failed to fetch pokemon list (status ${response.status})`);
  }

  const data = (await response.json()) as PokemonListResponse;
  savePokemonListToStorage(data.results);
  return data.results;
}

export async function getPokemonDetail(pokemonName: string): Promise<PokemonDetail> {
  const normalizedName = pokemonName.trim().toLowerCase();
  const response = await fetch(`${POKEMON_DETAIL_BASE_URL}/${encodeURIComponent(normalizedName)}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch pokemon "${pokemonName}" (status ${response.status})`);
  }

  const data = (await response.json()) as PokemonDetailResponse;
  const statMap = new Map(data.stats.map((item) => [item.stat.name, item.base_stat]));

  const stats: PokemonStat[] = POKEMON_STAT_ORDER.map((statName) => ({
    name: statName,
    baseStat: statMap.get(statName) ?? 0,
  }));

  const image =
    data.sprites.other?.['official-artwork']?.front_default ??
    data.sprites.other?.home?.front_default ??
    data.sprites.front_default ??
    null;

  const types = [...data.types].sort((a, b) => a.slot - b.slot).map((entry) => entry.type.name);

  return {
    id: data.id,
    name: data.name,
    image,
    types,
    stats,
  };
}
