import { Alert, Box, Skeleton, Stack, Typography } from '@mui/material';
import { COLORS } from '../../../app/theme';
import { getPokemonTypeTheme } from '../../pokemon/typeColors';
import { POKEMON_STAT_ORDER, type PokemonDetail, type PokemonStatName } from '../../pokemon/types';
import type { ComparisonStatus } from '../comparisonSlice';
import type { StatComparisonResult } from '../types';
import { formatPokemonName } from '../utils';

interface StatsComparisonPanelProps {
  leftPokemon: PokemonDetail | undefined;
  rightPokemon: PokemonDetail | undefined;
  isLoadingLeft: boolean;
  isLoadingRight: boolean;
  leftError: Error | null;
  rightError: Error | null;
  status: ComparisonStatus;
  statResults: StatComparisonResult[];
  activeStatIndex: number | null;
}

const STAT_LABELS: Record<PokemonStatName, string> = {
  hp: 'Hp',
  attack: 'Attack',
  defense: 'Defense',
  'special-attack': 'Sp. Attack',
  'special-defense': 'Sp. Defense',
  speed: 'Speed',
};

const MAX_STAT_SCALE = 200;

function WinnerStarIcon({ color }: { color: string }) {
  return (
    <Box
      component="svg"
      viewBox="0 0 24 24"
      aria-label="Stat winner"
      sx={{
        width: 18,
        height: 18,
        flexShrink: 0,
        display: 'block',
        filter: 'drop-shadow(0 1px 4px rgba(4, 18, 32, 0.35))',
      }}
    >
      <path
        d="M12 2.2l2.92 5.92 6.53.95-4.73 4.61 1.12 6.5L12 17.1l-5.84 3.08 1.12-6.5-4.73-4.61 6.53-.95L12 2.2z"
        fill={color}
      />
    </Box>
  );
}

interface PokemonStatColumnProps {
  side: 'left' | 'right';
  pokemon: PokemonDetail | undefined;
  isLoading: boolean;
  error: Error | null;
  status: ComparisonStatus;
  statResultMap: Map<PokemonStatName, StatComparisonResult>;
  activeStatIndex: number | null;
}

function PokemonStatColumn({
  side,
  pokemon,
  isLoading,
  error,
  status,
  statResultMap,
  activeStatIndex,
}: PokemonStatColumnProps) {
  const typeTheme = getPokemonTypeTheme(pokemon?.types[0], side);
  const statValueMap = new Map(pokemon?.stats.map((item) => [item.name, item.baseStat]) ?? []);

  return (
    <Stack spacing={1.25}>
      <Typography
        sx={{
          display: { xs: 'block', md: 'none' },
          fontFamily: "'Montserrat', sans-serif",
          fontWeight: 800,
          fontSize: '0.9rem',
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          color: typeTheme.accent,
          mb: 0.5,
        }}
      >
        {pokemon ? formatPokemonName(pokemon.name) : side === 'left' ? 'Pokemon 1' : 'Pokemon 2'}
      </Typography>

      {error ? (
        <Alert severity="error" variant="filled" sx={{ borderRadius: '14px' }}>
          {error.message}
        </Alert>
      ) : (
        POKEMON_STAT_ORDER.map((statName, index) => {
          const statValue = pokemon ? (statValueMap.get(statName) ?? 0) : null;
          const result = statResultMap.get(statName);
          const isStatWinner = result?.winner === side;
          const isStatDraw = result?.winner === 'draw';
          const isCurrentlyComparing = status === 'comparing' && activeStatIndex === index;
          const barPercent =
            statValue !== null ? Math.min(Math.round((statValue / MAX_STAT_SCALE) * 100), 100) : 0;

          return (
            <Box
              key={statName}
              sx={{
                display: 'grid',
                gridTemplateColumns: '94px 1fr 56px',
                alignItems: 'center',
                gap: { xs: 1.25, sm: 2 },
                px: 1.25,
                py: 0.65,
                borderRadius: '12px',
                backgroundColor: isCurrentlyComparing
                  ? 'rgba(255, 255, 255, 0.14)'
                  : isStatWinner
                    ? 'rgba(255, 255, 255, 0.06)'
                    : 'transparent',
                transition: 'background-color 260ms ease',
              }}
            >
              <Typography
                component="span"
                sx={{
                  fontSize: { xs: '0.9rem', sm: '0.96rem' },
                  fontWeight: isCurrentlyComparing ? 700 : 500,
                  color: COLORS.textPrimary,
                  whiteSpace: 'nowrap',
                }}
              >
                {STAT_LABELS[statName]}
              </Typography>

              {isLoading ? (
                <Skeleton
                  variant="rounded"
                  height={14}
                  sx={{
                    borderRadius: '9999px',
                    bgcolor: 'rgba(255, 255, 255, 0.16)',
                  }}
                />
              ) : (
                <Box
                  sx={{
                    width: '100%',
                    height: 14,
                    borderRadius: '9999px',
                    backgroundColor: COLORS.trackBg,
                    overflow: 'hidden',
                  }}
                >
                  <Box
                    sx={{
                      width: `${barPercent}%`,
                      height: '100%',
                      borderRadius: '9999px',
                      backgroundColor: typeTheme.accent,
                      transition: 'width 460ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  />
                </Box>
              )}

              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'flex-start',
                  gap: 0.75,
                }}
              >
                {isLoading ? (
                  <Skeleton
                    variant="text"
                    width={28}
                    sx={{ bgcolor: 'rgba(255, 255, 255, 0.16)' }}
                  />
                ) : (
                  <>
                    <Typography
                      component="span"
                      sx={{
                        fontSize: { xs: '0.95rem', sm: '1rem' },
                        fontWeight: isStatWinner ? 800 : 500,
                        fontVariantNumeric: 'tabular-nums',
                        color: statValue !== null ? COLORS.textPrimary : 'rgba(255, 255, 255, 0.4)',
                        minWidth: 30,
                      }}
                    >
                      {statValue !== null ? statValue : '—'}
                    </Typography>

                    {isStatWinner ? <WinnerStarIcon color={COLORS.starSilver} /> : null}

                    {isStatDraw ? (
                      <Typography
                        component="span"
                        aria-label="Stat draw"
                        sx={{
                          fontSize: '0.82rem',
                          fontWeight: 700,
                          color: 'rgba(255, 255, 255, 0.65)',
                        }}
                      >
                        =
                      </Typography>
                    ) : null}
                  </>
                )}
              </Box>
            </Box>
          );
        })
      )}
    </Stack>
  );
}

export function StatsComparisonPanel({
  leftPokemon,
  rightPokemon,
  isLoadingLeft,
  isLoadingRight,
  leftError,
  rightError,
  status,
  statResults,
  activeStatIndex,
}: StatsComparisonPanelProps) {
  const statResultMap = new Map(statResults.map((result) => [result.statName, result]));

  return (
    <Box
      component="section"
      aria-label="Pokemon stats comparison"
      sx={{
        backgroundColor: COLORS.panelBg,
        borderRadius: { xs: '20px', md: '26px' },
        border: `1px solid ${COLORS.panelBorder}`,
        px: { xs: 2.5, sm: 4, md: 5 },
        py: { xs: 3, md: 4 },
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
        columnGap: { md: 7 },
        rowGap: 3.5,
      }}
    >
      <PokemonStatColumn
        side="left"
        pokemon={leftPokemon}
        isLoading={isLoadingLeft}
        error={leftError}
        status={status}
        statResultMap={statResultMap}
        activeStatIndex={activeStatIndex}
      />

      <PokemonStatColumn
        side="right"
        pokemon={rightPokemon}
        isLoading={isLoadingRight}
        error={rightError}
        status={status}
        statResultMap={statResultMap}
        activeStatIndex={activeStatIndex}
      />
    </Box>
  );
}
