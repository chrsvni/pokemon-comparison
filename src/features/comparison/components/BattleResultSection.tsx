import { Box, Button, Stack, Typography } from '@mui/material';
import { COLORS } from '../../../app/theme';
import { getPokemonTypeTheme } from '../../pokemon/typeColors';
import type { PokemonDetail } from '../../pokemon/types';
import type { ComparisonStatus } from '../comparisonSlice';
import type { ComparisonOutcome } from '../types';
import { formatPokemonName } from '../utils';

interface BattleResultSectionProps {
  status: ComparisonStatus;
  outcome: ComparisonOutcome | null;
  leftPokemon: PokemonDetail | undefined;
  rightPokemon: PokemonDetail | undefined;
  leftScore: number;
  rightScore: number;
  onResetSelection: () => void;
}

export function BattleResultSection({
  status,
  outcome,
  leftPokemon,
  rightPokemon,
  leftScore,
  rightScore,
  onResetSelection,
}: BattleResultSectionProps) {
  const showBanner = status === 'completed' && outcome !== null;

  const winnerPokemon =
    outcome === 'left' ? leftPokemon : outcome === 'right' ? rightPokemon : undefined;

  const bannerBg =
    outcome === 'draw'
      ? COLORS.drawYellow
      : getPokemonTypeTheme(winnerPokemon?.types[0], outcome === 'right' ? 'right' : 'left').accent;

  const bannerText =
    outcome === 'draw'
      ? 'DRAW!'
      : winnerPokemon
        ? `${formatPokemonName(winnerPokemon.name).toUpperCase()} WIN`
        : 'BATTLE COMPLETE';

  return (
    <Stack spacing={2} sx={{ alignItems: 'center', py: 0.5 }}>
      {showBanner ? (
        <Box
          role="status"
          aria-live="polite"
          sx={{
            position: 'relative',
            overflow: 'hidden',
            minWidth: { xs: '100%', sm: 290 },
            maxWidth: '100%',
            px: 4.5,
            py: 1.75,
            borderRadius: '22px',
            backgroundColor: bannerBg,
            textAlign: 'center',
            boxShadow: '0 10px 28px rgba(4, 18, 32, 0.42)',
          }}
        >
          <Box
            component="svg"
            viewBox="0 0 36 28"
            aria-hidden="true"
            sx={{
              position: 'absolute',
              top: 7,
              left: 10,
              width: 30,
              height: 22,
              pointerEvents: 'none',
              opacity: 0.85,
            }}
          >
            <path
              d="M4 16 C4 7, 10 3, 21 3"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <circle cx="4.5" cy="23" r="2.2" fill="#FFFFFF" />
          </Box>

          <Typography
            sx={{
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 900,
              fontSize: { xs: '1.5rem', sm: '1.9rem' },
              lineHeight: 1.1,
              letterSpacing: '0.02em',
              color: COLORS.textPrimary,
              textShadow: '0 2px 6px rgba(8, 36, 60, 0.45)',
            }}
          >
            {bannerText}
          </Typography>

          <Typography
            sx={{
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 800,
              fontSize: '0.82rem',
              letterSpacing: '0.08em',
              fontVariantNumeric: 'tabular-nums',
              color: '#08243C',
              mt: 0.4,
            }}
          >
            FINAL SCORE {leftScore} — {rightScore}
          </Typography>
        </Box>
      ) : null}

      <Button
        type="button"
        variant="contained"
        onClick={onResetSelection}
        sx={{
          minWidth: 196,
          height: 46,
          px: 4,
          borderRadius: '9999px',
          backgroundColor: COLORS.resetRed,
          color: COLORS.textPrimary,
          fontFamily: "'Montserrat', sans-serif",
          fontWeight: 900,
          fontSize: '1.05rem',
          letterSpacing: '0.04em',
          transition: 'transform 160ms ease, background-color 160ms ease',
          '&:hover': {
            backgroundColor: COLORS.resetRedHover,
            transform: 'translateY(-1px)',
          },
          '&:active': {
            transform: 'translateY(1px)',
          },
        }}
      >
        RESET
      </Button>
    </Stack>
  );
}
