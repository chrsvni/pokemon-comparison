import { Box, Divider, Stack, Typography } from '@mui/material';
import pokeballImg from '../../../assets/pokeball.png';
import { COLORS } from '../../../app/theme';
import { formatPokemonName } from '../../comparison/utils';
import { POKEMON_STAT_ORDER, type PokemonStatName } from '../../pokemon/types';
import type { ComparisonHistoryItem, HistoryPokemonStats } from '../types';
import { StatMetricIcon } from './StatMetricIcon';

interface ComparisonHistoryProps {
  items: ComparisonHistoryItem[];
}

interface HistoryCardTheme {
  outerBg: string;
  innerBg: string;
  stripeBg: string;
}

const STAT_DISPLAY_LABELS: Record<PokemonStatName, string> = {
  hp: 'HP',
  attack: 'Attack',
  defense: 'Defense',
  'special-attack': 'Sp. Attack',
  'special-defense': 'Sp. Defense',
  speed: 'Speed',
};

const HISTORY_CARD_THEMES: Record<'shutoutWin' | 'standardWin' | 'draw', HistoryCardTheme> = {
  shutoutWin: {
    outerBg: '#980D9E',
    innerBg: '#941765',
    stripeBg: '#E95CC6',
  },
  standardWin: {
    outerBg: '#2150A1',
    innerBg: '#173A94',
    stripeBg: '#C3293D',
  },
  draw: {
    outerBg: '#555558',
    innerBg: '#404040',
    stripeBg: '#F0C03F',
  },
};

function getHistoryCardTheme(item: ComparisonHistoryItem): HistoryCardTheme {
  if (
    item.leftOutcome === 'Draw' ||
    item.rightOutcome === 'Draw' ||
    item.leftScore === item.rightScore
  ) {
    return HISTORY_CARD_THEMES.draw;
  }

  if (item.leftScore === 0 || item.rightScore === 0) {
    return HISTORY_CARD_THEMES.shutoutWin;
  }

  return HISTORY_CARD_THEMES.standardWin;
}

interface ParticipantSlotProps {
  name: string;
  image?: string | null;
  compact?: boolean;
}

function ParticipantSlot({ name, image, compact = false }: ParticipantSlotProps) {
  const displayName = formatPokemonName(name);
  const spriteSize = compact ? 58 : 72;
  const fallbackSize = compact ? 36 : 42;

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-end',
        minWidth: 0,
        pb: compact ? 0.25 : 0.75,
      }}
    >
      <Box
        sx={{
          width: spriteSize,
          height: spriteSize,
          mt: compact ? '-24px' : '-28px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        {image ? (
          <Box
            component="img"
            src={image}
            alt={displayName}
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              userSelect: 'none',
              pointerEvents: 'none',
            }}
          />
        ) : (
          <Box
            component="img"
            src={pokeballImg}
            alt=""
            aria-hidden="true"
            sx={{
              width: fallbackSize,
              height: fallbackSize,
              objectFit: 'contain',
              opacity: 0.72,
              userSelect: 'none',
              pointerEvents: 'none',
            }}
          />
        )}
      </Box>

      <Typography
        title={displayName}
        sx={{
          mt: 0.25,
          px: 1,
          maxWidth: '100%',
          fontSize: compact ? '0.8rem' : '0.84rem',
          fontWeight: 800,
          lineHeight: 1.15,
          color: COLORS.textPrimary,
          textShadow: compact ? '0 1px 4px rgba(8, 36, 60, 0.55)' : 'none',
          textAlign: 'center',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}
      >
        {displayName}
      </Typography>
    </Box>
  );
}

interface StatMetricsGroupProps {
  stats?: HistoryPokemonStats;
  compact?: boolean;
}

function StatMetricsGroup({ stats, compact = false }: StatMetricsGroupProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: 'repeat(6, minmax(0, 1fr))',
        alignItems: 'center',
        columnGap: compact ? 0.5 : 0.75,
        width: '100%',
      }}
    >
      {POKEMON_STAT_ORDER.map((statName) => {
        const value = stats?.[statName];
        const formattedValue = value !== undefined ? String(value) : '—';
        return (
          <Box
            key={statName}
            title={`${STAT_DISPLAY_LABELS[statName]}: ${formattedValue}`}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '3px',
              minWidth: 0,
            }}
          >
            <StatMetricIcon statName={statName} size={compact ? 14 : 15} />
            <Typography
              component="span"
              sx={{
                fontSize: compact ? '0.75rem' : '0.82rem',
                fontWeight: 800,
                lineHeight: 1.1,
                fontVariantNumeric: 'tabular-nums',
                color: COLORS.textPrimary,
                textAlign: 'center',
              }}
            >
              {formattedValue}
            </Typography>
          </Box>
        );
      })}
    </Box>
  );
}

function HistoryMatchCard({ item }: { item: ComparisonHistoryItem }) {
  const cardTheme = getHistoryCardTheme(item);
  const leftDisplayName = formatPokemonName(item.leftPokemonName);
  const rightDisplayName = formatPokemonName(item.rightPokemonName);

  return (
    <Box
      role="article"
      aria-label={`${leftDisplayName} (${item.leftOutcome}) vs ${rightDisplayName} (${item.rightOutcome}), score ${item.leftScore} - ${item.rightScore}`}
      sx={{
        position: 'relative',
        borderRadius: '18px',
        overflow: 'visible',
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: 0,
          borderRadius: 'inherit',
          overflow: 'hidden',
          backgroundColor: cardTheme.outerBg,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            top: -6,
            bottom: -6,
            left: { xs: '54%', sm: '62%', md: '78.5%' },
            width: { xs: 24, md: 34 },
            backgroundColor: cardTheme.stripeBg,
            transform: { xs: 'skewX(-28deg)', md: 'skewX(-36deg)' },
          }}
        />
      </Box>

      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          display: { xs: 'none', md: 'grid' },
          gridTemplateColumns: '128px minmax(0, 1fr) 128px',
          alignItems: 'center',
          minHeight: 78,
          px: 1.5,
        }}
      >
        <ParticipantSlot name={item.leftPokemonName} image={item.leftPokemonImage} />

        <Box
          sx={{
            backgroundColor: cardTheme.innerBg,
            borderRadius: '11px',
            minHeight: 48,
            px: { md: 2, lg: 3 },
            py: 0.75,
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1fr) auto minmax(0, 1fr)',
            alignItems: 'center',
            columnGap: { md: 1.5, lg: 3 },
          }}
        >
          <StatMetricsGroup stats={item.leftStats} />

          <Typography
            component="span"
            sx={{
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 900,
              fontSize: { md: '1.35rem', lg: '1.55rem' },
              lineHeight: 1,
              fontVariantNumeric: 'tabular-nums',
              color: COLORS.textPrimary,
              whiteSpace: 'nowrap',
              textAlign: 'center',
              px: { md: 1.25, lg: 2.25 },
            }}
          >
            {item.leftScore} - {item.rightScore}
          </Typography>

          <StatMetricsGroup stats={item.rightStats} />
        </Box>

        <ParticipantSlot name={item.rightPokemonName} image={item.rightPokemonImage} />
      </Box>

      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          display: { xs: 'flex', md: 'none' },
          flexDirection: 'column',
          gap: 1.25,
          px: 1.75,
          pt: 0.75,
          pb: 1.75,
        }}
      >
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1fr) auto minmax(0, 1fr)',
            alignItems: 'center',
            columnGap: 1,
          }}
        >
          <ParticipantSlot name={item.leftPokemonName} image={item.leftPokemonImage} compact />

          <Box
            sx={{
              px: 1.75,
              py: 0.65,
              borderRadius: '10px',
              backgroundColor: cardTheme.innerBg,
            }}
          >
            <Typography
              component="span"
              sx={{
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 900,
                fontSize: '1.25rem',
                lineHeight: 1,
                fontVariantNumeric: 'tabular-nums',
                color: COLORS.textPrimary,
                whiteSpace: 'nowrap',
              }}
            >
              {item.leftScore} - {item.rightScore}
            </Typography>
          </Box>

          <ParticipantSlot name={item.rightPokemonName} image={item.rightPokemonImage} compact />
        </Box>

        <Box
          sx={{
            backgroundColor: cardTheme.innerBg,
            borderRadius: '11px',
            px: 1.25,
            py: 1,
            display: 'flex',
            flexDirection: 'column',
            gap: 0.85,
          }}
        >
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
            <Typography
              sx={{
                fontSize: '0.68rem',
                fontWeight: 700,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                color: 'rgba(255, 255, 255, 0.76)',
                px: 0.5,
              }}
            >
              {leftDisplayName}
            </Typography>
            <StatMetricsGroup stats={item.leftStats} compact />
          </Box>

          <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.16)' }} />

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
            <Typography
              sx={{
                fontSize: '0.68rem',
                fontWeight: 700,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                color: 'rgba(255, 255, 255, 0.76)',
                px: 0.5,
              }}
            >
              {rightDisplayName}
            </Typography>
            <StatMetricsGroup stats={item.rightStats} compact />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export function ComparisonHistory({ items }: ComparisonHistoryProps) {
  return (
    <Box component="section" aria-label="Battle history">
      {items.length === 0 ? (
        <Box
          sx={{
            minHeight: { xs: 160, sm: 200, md: 240 },
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            px: 2,
          }}
        >
          <Typography
            component="p"
            sx={{
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 900,
              fontSize: { xs: '1.75rem', sm: '2.5rem', md: '3.25rem' },
              lineHeight: 1.1,
              letterSpacing: '0.02em',
              textTransform: 'uppercase',
              color: COLORS.textPrimary,
            }}
          >
            NO HISTORY FOUND
          </Typography>
        </Box>
      ) : (
        <Stack spacing={{ xs: 4, md: 4 }} sx={{ pt: { xs: 2.5, md: 3 } }}>
          {items.map((item) => (
            <HistoryMatchCard key={item.id} item={item} />
          ))}
        </Stack>
      )}
    </Box>
  );
}
