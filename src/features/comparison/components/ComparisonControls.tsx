import { Box, ButtonBase, Typography } from '@mui/material';
import { COLORS } from '../../../app/theme';
import { PokemonAutocomplete } from '../../pokemon/components/PokemonAutocomplete';
import {
  POKEMON_STAT_ORDER,
  type PokemonDetail,
  type PokemonListItem,
  type PokemonStatName,
} from '../../pokemon/types';
import type { ComparisonStatus } from '../comparisonSlice';
import type { ComparisonOutcome } from '../types';
import { formatPokemonName } from '../utils';

interface ComparisonControlsProps {
  pokemonList: PokemonListItem[];
  isLoadingList: boolean;
  leftPokemonName: string | null;
  rightPokemonName: string | null;
  leftPokemon: PokemonDetail | undefined;
  rightPokemon: PokemonDetail | undefined;
  status: ComparisonStatus;
  outcome: ComparisonOutcome | null;
  leftScore: number;
  rightScore: number;
  activeStatIndex: number | null;
  comparedCount: number;
  canCompare: boolean;
  onSelectLeft: (name: string | null) => void;
  onSelectRight: (name: string | null) => void;
  onStartFight: () => void;
}

const STAT_SHORT_LABELS: Record<PokemonStatName, string> = {
  hp: 'HP',
  attack: 'ATTACK',
  defense: 'DEFENSE',
  'special-attack': 'SP. ATK',
  'special-defense': 'SP. DEF',
  speed: 'SPEED',
};

function PlayBattleButton({
  disabled,
  isComparing,
  comparedCount,
  onClick,
}: {
  disabled: boolean;
  isComparing: boolean;
  comparedCount: number;
  onClick: () => void;
}) {
  return (
    <ButtonBase
      type="button"
      disabled={disabled}
      onClick={onClick}
      sx={{
        position: 'absolute',
        top: { xs: -22, md: -26 },
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 5,
        width: { xs: 186, sm: 214, md: 228 },
        height: { xs: 46, sm: 50, md: 54 },
        color: COLORS.textPrimary,
        transition: 'transform 150ms ease, filter 150ms ease',
        '& .play-btn-shape': {
          fill: disabled ? '#8D2C2C' : COLORS.playBattleRed,
          stroke: COLORS.playBattleBorder,
          transition: 'fill 150ms ease',
        },
        '&:hover': {
          transform: 'translateX(-50%) translateY(-1px)',
          '& .play-btn-shape': {
            fill: COLORS.playBattleRedHover,
          },
        },
        '&:active': {
          transform: 'translateX(-50%) translateY(1px)',
        },
        '&.Mui-disabled': {
          color: 'rgba(255, 255, 255, 0.65)',
          cursor: 'not-allowed',
        },
        '&.Mui-focusVisible': {
          outline: `2px solid ${COLORS.drawYellow}`,
          outlineOffset: 3,
          borderRadius: '10px',
        },
      }}
    >
      <Box
        component="svg"
        viewBox="0 0 228 54"
        preserveAspectRatio="none"
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
        }}
      >
        <path
          className="play-btn-shape"
          d="M14 2 H214 Q223 2 221 11 L215 44 Q213 52 204 52 H24 Q15 52 13 44 L7 11 Q5 2 14 2 Z"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
      </Box>

      <Typography
        component="span"
        sx={{
          position: 'relative',
          zIndex: 1,
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontWeight: 700,
          fontSize: { xs: '0.95rem', sm: '1.05rem', md: '1.1rem' },
          letterSpacing: '0.01em',
          textTransform: 'none',
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {isComparing ? `Comparing ${comparedCount}/6` : 'Play Battle'}
      </Typography>
    </ButtonBase>
  );
}

function CenterResultScoreboard({
  status,
  outcome,
  leftPokemon,
  rightPokemon,
  leftScore,
  rightScore,
  activeStatIndex,
}: Pick<
  ComparisonControlsProps,
  | 'status'
  | 'outcome'
  | 'leftPokemon'
  | 'rightPokemon'
  | 'leftScore'
  | 'rightScore'
  | 'activeStatIndex'
>) {
  const showResult = status === 'comparing' || status === 'completed';

  if (!showResult) {
    return <Box sx={{ minHeight: { xs: 0, md: 44 } }} />;
  }

  let centerLabel = 'VS';

  if (status === 'comparing') {
    const activeStatName =
      activeStatIndex !== null ? POKEMON_STAT_ORDER[activeStatIndex] : undefined;
    centerLabel = activeStatName ? STAT_SHORT_LABELS[activeStatName] : 'FIGHT';
  } else if (outcome === 'draw') {
    centerLabel = 'DRAW';
  } else if (outcome === 'left') {
    centerLabel = leftPokemon
      ? `${formatPokemonName(leftPokemon.name).toUpperCase()} WIN`
      : 'LEFT WIN';
  } else if (outcome === 'right') {
    centerLabel = rightPokemon
      ? `${formatPokemonName(rightPokemon.name).toUpperCase()} WIN`
      : 'RIGHT WIN';
  }

  return (
    <Box
      role="status"
      aria-live="polite"
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: { xs: 2.5, sm: 4, md: 5 },
        minHeight: 44,
        px: { xs: 1, md: 2 },
        minWidth: 0,
      }}
    >
      <Typography
        component="span"
        sx={{
          fontFamily: "'Montserrat', sans-serif",
          fontWeight: 900,
          fontSize: { xs: '1.45rem', sm: '1.75rem', md: '2rem' },
          lineHeight: 1,
          color: COLORS.textPrimary,
          fontVariantNumeric: 'tabular-nums',
          flexShrink: 0,
        }}
      >
        {leftScore}
      </Typography>

      <Typography
        component="span"
        title={centerLabel}
        sx={{
          fontFamily: "'Montserrat', sans-serif",
          fontWeight: 900,
          fontSize: { xs: '0.92rem', sm: '1.12rem', md: '1.25rem' },
          lineHeight: 1.1,
          letterSpacing: '0.03em',
          textTransform: 'uppercase',
          color: COLORS.textPrimary,
          textAlign: 'center',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          maxWidth: { xs: 165, sm: 240, md: 300 },
        }}
      >
        {centerLabel}
      </Typography>

      <Typography
        component="span"
        sx={{
          fontFamily: "'Montserrat', sans-serif",
          fontWeight: 900,
          fontSize: { xs: '1.45rem', sm: '1.75rem', md: '2rem' },
          lineHeight: 1,
          color: COLORS.textPrimary,
          fontVariantNumeric: 'tabular-nums',
          flexShrink: 0,
        }}
      >
        {rightScore}
      </Typography>
    </Box>
  );
}

export function ComparisonControls({
  pokemonList,
  isLoadingList,
  leftPokemonName,
  rightPokemonName,
  leftPokemon,
  rightPokemon,
  status,
  outcome,
  leftScore,
  rightScore,
  activeStatIndex,
  comparedCount,
  canCompare,
  onSelectLeft,
  onSelectRight,
  onStartFight,
}: ComparisonControlsProps) {
  const isComparing = status === 'comparing';

  return (
    <Box
      component="section"
      aria-label="Pokemon selection and battle controls"
      sx={{
        position: 'relative',
        backgroundColor: COLORS.panelBg,
        borderRadius: { xs: '20px', md: '26px' },
        pt: { xs: 5, sm: 5.5, md: '52px' },
        pb: { xs: 1.75, md: '14px' },
        px: { xs: 1.5, sm: 3, md: '30px' },
      }}
    >
      <PlayBattleButton
        disabled={!canCompare}
        isComparing={isComparing}
        comparedCount={comparedCount}
        onClick={onStartFight}
      />

      <Box
        sx={{
          position: 'relative',
          minHeight: { xs: 'auto', md: 64 },
          borderRadius: { xs: '14px', md: 0 },
          backgroundColor: { xs: COLORS.innerBarBg, md: 'transparent' },
          px: { xs: 1.5, sm: 2, md: 0 },
          py: { xs: 1.5, md: 0 },
        }}
      >
        <Box
          component="svg"
          viewBox="0 0 1280 64"
          preserveAspectRatio="none"
          aria-hidden="true"
          sx={{
            display: { xs: 'none', md: 'block' },
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
          }}
        >
          <path
            d="M38 0 H1242 Q1254 0 1258 11 L1276 52 Q1280 64 1266 64 H14 Q0 64 4 52 L22 11 Q26 0 38 0 Z"
            fill={COLORS.innerBarBg}
          />
        </Box>

        <Box
          sx={{
            position: 'relative',
            zIndex: 2,
            display: { xs: 'none', md: 'grid' },
            gridTemplateColumns: 'minmax(220px, 275px) 1fr minmax(220px, 275px)',
            alignItems: 'center',
            minHeight: 64,
            px: '58px',
            columnGap: 3,
          }}
        >
          <Box sx={{ alignSelf: 'start', mt: '-15px' }}>
            <PokemonAutocomplete
              side="left"
              label="Left Pokemon"
              placeholder="Select Pokemon"
              options={pokemonList}
              value={leftPokemonName}
              excludedName={rightPokemonName}
              loading={isLoadingList}
              disabled={isComparing}
              onChange={onSelectLeft}
            />
          </Box>

          <CenterResultScoreboard
            status={status}
            outcome={outcome}
            leftPokemon={leftPokemon}
            rightPokemon={rightPokemon}
            leftScore={leftScore}
            rightScore={rightScore}
            activeStatIndex={activeStatIndex}
          />

          <Box sx={{ alignSelf: 'start', mt: '-15px' }}>
            <PokemonAutocomplete
              side="right"
              label="Right Pokemon"
              placeholder="Select Pokemon"
              options={pokemonList}
              value={rightPokemonName}
              excludedName={leftPokemonName}
              loading={isLoadingList}
              disabled={isComparing}
              onChange={onSelectRight}
            />
          </Box>
        </Box>

        <Box
          sx={{
            display: { xs: 'flex', md: 'none' },
            flexDirection: 'column',
            gap: 1.5,
          }}
        >
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
              gap: 1.25,
            }}
          >
            <PokemonAutocomplete
              side="left"
              label="Left Pokemon"
              placeholder="Select Pokemon 1"
              options={pokemonList}
              value={leftPokemonName}
              excludedName={rightPokemonName}
              loading={isLoadingList}
              disabled={isComparing}
              onChange={onSelectLeft}
            />

            <PokemonAutocomplete
              side="right"
              label="Right Pokemon"
              placeholder="Select Pokemon 2"
              options={pokemonList}
              value={rightPokemonName}
              excludedName={leftPokemonName}
              loading={isLoadingList}
              disabled={isComparing}
              onChange={onSelectRight}
            />
          </Box>

          {status === 'comparing' || status === 'completed' ? (
            <Box
              sx={{
                pt: 0.75,
                borderTop: '1px solid rgba(255, 255, 255, 0.1)',
              }}
            >
              <CenterResultScoreboard
                status={status}
                outcome={outcome}
                leftPokemon={leftPokemon}
                rightPokemon={rightPokemon}
                leftScore={leftScore}
                rightScore={rightScore}
                activeStatIndex={activeStatIndex}
              />
            </Box>
          ) : null}
        </Box>
      </Box>
    </Box>
  );
}
