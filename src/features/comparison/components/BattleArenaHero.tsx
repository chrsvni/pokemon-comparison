import { Box, CircularProgress, Stack, Typography } from '@mui/material';
import pokeballImg from '../../../assets/pokeball.png';
import { COLORS } from '../../../app/theme';
import { PokemonTypeIcon } from '../../pokemon/components/PokemonTypeIcon';
import { getPokemonTypeTheme } from '../../pokemon/typeColors';
import type { PokemonDetail } from '../../pokemon/types';
import type { ComparisonStatus } from '../comparisonSlice';
import type { ComparisonOutcome } from '../types';
import { formatPokemonName } from '../utils';

interface BattleArenaHeroProps {
  leftPokemon: PokemonDetail | undefined;
  rightPokemon: PokemonDetail | undefined;
  isLoadingLeft: boolean;
  isLoadingRight: boolean;
  status: ComparisonStatus;
  outcome: ComparisonOutcome | null;
}

interface FighterSlotProps {
  side: 'left' | 'right';
  pokemon: PokemonDetail | undefined;
  isLoading: boolean;
  isWinner: boolean;
  isLoser: boolean;
}

function SideAccentLine({ side }: { side: 'left' | 'right' }) {
  return (
    <Box
      aria-hidden="true"
      sx={{
        display: { xs: 'none', sm: 'flex' },
        flexDirection: 'column',
        alignItems: 'center',
        position: 'absolute',
        top: { sm: 22, md: 28 },
        bottom: { sm: 120, md: 168 },
        ...(side === 'left' ? { left: '2.15%' } : { right: '2.15%' }),
        zIndex: 2,
        pointerEvents: 'none',
      }}
    >
      <Box sx={{ width: '3px', flex: 1, backgroundColor: '#000000' }} />
      <Stack spacing="7px" sx={{ my: '10px', alignItems: 'center' }}>
        <Box sx={{ width: '3px', height: '9px', backgroundColor: '#000000' }} />
        <Box sx={{ width: '3px', height: '9px', backgroundColor: '#000000' }} />
        <Box sx={{ width: '3px', height: '9px', backgroundColor: '#000000' }} />
      </Stack>
      <Box sx={{ width: '3px', flex: 0.9, backgroundColor: '#000000' }} />
    </Box>
  );
}

function FighterName({
  side,
  pokemon,
  isLoser,
}: Pick<FighterSlotProps, 'side' | 'pokemon' | 'isLoser'>) {
  return (
    <Typography
      component="h2"
      sx={{
        gridColumn: side === 'left' ? 1 : 3,
        gridRow: 1,
        justifySelf: 'center',
        alignSelf: 'center',
        mr: side === 'left' ? { md: '6%' } : 0,
        ml: side === 'right' ? { md: '6%' } : 0,
        fontFamily: "'Montserrat', sans-serif",
        fontWeight: 900,
        fontSize: { xs: '1.15rem', sm: '1.95rem', md: '2.75rem' },
        lineHeight: 1.08,
        letterSpacing: '0.01em',
        textTransform: 'uppercase',
        textAlign: 'center',
        color: pokemon ? '#000000' : 'rgba(0, 0, 0, 0.56)',
        maxWidth: '100%',
        px: 1,
        wordBreak: 'break-word',
        opacity: isLoser ? 0.72 : 1,
        transition: 'opacity 300ms ease',
      }}
    >
      {pokemon ? formatPokemonName(pokemon.name) : side === 'left' ? 'POKEMON 1' : 'POKEMON 2'}
    </Typography>
  );
}

function FighterPortrait({ side, pokemon, isLoading, isWinner, isLoser }: FighterSlotProps) {
  return (
    <Box
      sx={{
        gridColumn: side === 'left' ? 1 : 3,
        gridRow: 2,
        justifySelf: 'center',
        alignSelf: 'center',
        mr: side === 'left' ? { md: '6%' } : 0,
        ml: side === 'right' ? { md: '6%' } : 0,
        width: { xs: 120, sm: 185, md: 224 },
        height: { xs: 120, sm: 185, md: 224 },
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: isLoser ? 0.78 : 1,
        transform: isWinner ? 'scale(1.06)' : 'scale(1)',
        transition: 'opacity 300ms ease, transform 300ms ease',
      }}
    >
      {isLoading ? (
        <CircularProgress size={42} sx={{ color: '#000000' }} />
      ) : pokemon?.image ? (
        <Box
          component="img"
          src={pokemon.image}
          alt={formatPokemonName(pokemon.name)}
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            userSelect: 'none',
            filter: isWinner ? 'drop-shadow(0 12px 22px rgba(0, 0, 0, 0.34))' : 'none',
          }}
        />
      ) : (
        <Box
          component="img"
          src={pokeballImg}
          alt=""
          aria-hidden="true"
          sx={{
            width: { xs: 56, sm: 76, md: 90 },
            height: { xs: 56, sm: 76, md: 90 },
            opacity: 0.28,
            filter: 'brightness(0.2)',
            userSelect: 'none',
          }}
        />
      )}
    </Box>
  );
}

function FighterTypeBadges({
  side,
  pokemon,
  isLoser,
}: Pick<FighterSlotProps, 'side' | 'pokemon' | 'isLoser'>) {
  return (
    <Stack
      direction="row"
      spacing={1.25}
      sx={{
        gridColumn: side === 'left' ? 1 : 3,
        gridRow: 3,
        justifySelf: 'center',
        alignSelf: 'start',
        mr: side === 'left' ? { md: '6%' } : 0,
        ml: side === 'right' ? { md: '6%' } : 0,
        flexWrap: 'wrap',
        justifyContent: 'center',
        rowGap: 1.25,
        minHeight: { xs: 36, sm: 44 },
        opacity: isLoser ? 0.78 : 1,
        transition: 'opacity 300ms ease',
      }}
    >
      {pokemon && pokemon.types.length > 0 ? (
        pokemon.types.map((typeName) => {
          const badgeTheme = getPokemonTypeTheme(typeName, side);
          return (
            <Box
              key={typeName}
              sx={{
                position: 'relative',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                minWidth: { xs: 112, sm: 158 },
                height: { xs: 30, sm: 36 },
                pl: { xs: 4.5, sm: 5.75 },
                pr: { xs: 1.75, sm: 2.5 },
                borderRadius: '9999px',
                backgroundColor: badgeTheme.pillBg,
              }}
            >
              <Box
                sx={{
                  position: 'absolute',
                  left: -2,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: { xs: 36, sm: 44 },
                  height: { xs: 36, sm: 44 },
                  borderRadius: '50%',
                  backgroundColor: badgeTheme.accent,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <PokemonTypeIcon typeName={typeName} color={badgeTheme.iconColor} />
              </Box>

              <Typography
                component="span"
                sx={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: 900,
                  fontSize: { xs: '0.74rem', sm: '0.96rem' },
                  letterSpacing: '0.03em',
                  textTransform: 'uppercase',
                  color: COLORS.textPrimary,
                  lineHeight: 1,
                }}
              >
                {typeName}
              </Typography>
            </Box>
          );
        })
      ) : (
        <Typography
          variant="caption"
          sx={{
            color: 'rgba(255, 255, 255, 0.76)',
            fontSize: { xs: '0.76rem', sm: '0.88rem' },
            fontWeight: 600,
            textAlign: 'center',
            alignSelf: 'center',
          }}
        >
          Choose below
        </Typography>
      )}
    </Stack>
  );
}

export function BattleArenaHero({
  leftPokemon,
  rightPokemon,
  isLoadingLeft,
  isLoadingRight,
  status,
  outcome,
}: BattleArenaHeroProps) {
  const leftTheme = getPokemonTypeTheme(leftPokemon?.types[0], 'left');
  const rightTheme = getPokemonTypeTheme(rightPokemon?.types[0], 'right');

  const leftWinner = status === 'completed' && outcome === 'left';
  const rightWinner = status === 'completed' && outcome === 'right';
  const leftLoser = status === 'completed' && outcome === 'right';
  const rightLoser = status === 'completed' && outcome === 'left';

  return (
    <Box
      component="header"
      sx={{
        position: 'relative',
        width: '100%',
        overflow: 'hidden',
        pt: { xs: 4, sm: 5.5, md: 7 },
        pb: { xs: 9.5, sm: 13, md: 17 },
      }}
    >
      {/* 50/50 vertical split background fading down into page dark navy */}
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          pointerEvents: 'none',
        }}
      >
        <Box
          sx={{
            width: '50%',
            height: '100%',
            background: `linear-gradient(180deg, ${leftTheme.accent} 0%, ${leftTheme.accent} 18%, ${COLORS.pageBg} 100%)`,
            transition: 'background 320ms ease',
          }}
        />
        <Box
          sx={{
            width: '50%',
            height: '100%',
            background: `linear-gradient(180deg, ${rightTheme.accent} 0%, ${rightTheme.accent} 18%, ${COLORS.pageBg} 100%)`,
            transition: 'background 320ms ease',
          }}
        />
      </Box>

      {/* Upward-pointing dark navy center triangle from revisi3 */}
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          bottom: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: { xs: '72%', sm: '56%', md: '44%' },
          height: { xs: 88, sm: 126, md: 168 },
          backgroundColor: COLORS.pageBg,
          clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      {/* Decorative outer vertical black segmented borders */}
      <SideAccentLine side="left" />
      <SideAccentLine side="right" />

      {/* Main Fighter Grid */}
      <Box
        sx={{
          position: 'relative',
          zIndex: 2,
          maxWidth: 1360,
          mx: 'auto',
          px: { xs: 2, sm: 5, md: 7 },
          display: 'grid',
          gridTemplateColumns: '1fr auto 1fr',
          gridTemplateRows: 'auto auto auto',
          alignItems: 'center',
          columnGap: { xs: 1, sm: 2.5, md: 3 },
          rowGap: { xs: 2.25, sm: 3.25, md: 4 },
        }}
      >
        <FighterName side="left" pokemon={leftPokemon} isLoser={leftLoser} />
        <FighterPortrait
          side="left"
          pokemon={leftPokemon}
          isLoading={isLoadingLeft}
          isWinner={leftWinner}
          isLoser={leftLoser}
        />
        <FighterTypeBadges side="left" pokemon={leftPokemon} isLoser={leftLoser} />

        {/* Center VS split cleanly across the 50% vertical seam */}
        <Box
          aria-label="versus"
          sx={{
            gridColumn: 2,
            gridRow: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: { xs: 2.25, sm: 5, md: 7.5 },
            userSelect: 'none',
          }}
        >
          <Typography
            component="span"
            sx={{
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 900,
              fontSize: { xs: '1.35rem', sm: '2.1rem', md: '2.75rem' },
              lineHeight: 1,
              color: '#000000',
            }}
          >
            V
          </Typography>
          <Typography
            component="span"
            sx={{
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 900,
              fontSize: { xs: '1.35rem', sm: '2.1rem', md: '2.75rem' },
              lineHeight: 1,
              color: '#000000',
            }}
          >
            S
          </Typography>
        </Box>

        <FighterName side="right" pokemon={rightPokemon} isLoser={rightLoser} />
        <FighterPortrait
          side="right"
          pokemon={rightPokemon}
          isLoading={isLoadingRight}
          isWinner={rightWinner}
          isLoser={rightLoser}
        />
        <FighterTypeBadges side="right" pokemon={rightPokemon} isLoser={rightLoser} />
      </Box>
    </Box>
  );
}
