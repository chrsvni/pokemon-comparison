import { useQuery } from '@tanstack/react-query';
import { getPokemonDetail, getPokemonList } from './api';

export const pokemonKeys = {
  all: ['pokemon'] as const,
  list: () => [...pokemonKeys.all, 'list'] as const,
  detail: (name: string) => [...pokemonKeys.all, 'detail', name.toLowerCase()] as const,
};

export function usePokemonList() {
  return useQuery({
    queryKey: pokemonKeys.list(),
    queryFn: getPokemonList,
    staleTime: Infinity,
    gcTime: Infinity,
  });
}

export function usePokemonDetail(pokemonName: string | null) {
  return useQuery({
    queryKey: pokemonKeys.detail(pokemonName ?? ''),
    queryFn: () => getPokemonDetail(pokemonName!),
    enabled: Boolean(pokemonName),
    staleTime: Infinity,
  });
}
