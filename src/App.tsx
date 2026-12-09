import { Alert, Box, Button, Stack, Typography } from '@mui/material';
import { useAppDispatch, useAppSelector } from './app/hooks';
import { COLORS, FONT_HEADING } from './app/theme';
import {
  resetSelection,
  selectLeftPokemon,
  selectRightPokemon,
} from './features/comparison/comparisonSlice';
import { BattleArenaHero } from './features/comparison/components/BattleArenaHero';
import { ComparisonControls } from './features/comparison/components/ComparisonControls';
import { StatsComparisonPanel } from './features/comparison/components/StatsComparisonPanel';
import { useCompareRunner } from './features/comparison/hooks/useCompareRunner';
import { ComparisonHistory } from './features/history/components/ComparisonHistory';
import { resetHistory } from './features/history/historySlice';
import { usePokemonDetail, usePokemonList } from './features/pokemon/hooks';
import { selectActiveStatIndex, selectScores } from './features/comparison/selectors';

const ACTION_BUTTON_SX = {
  flex: { xs: 1, sm: '0 0 auto' },
  minWidth: { xs: 0, sm: 215, md: 258 },
  height: { xs: 46, sm: 50, md: 54 },
  px: { xs: 2, sm: 3 },
  borderRadius: '8px',
  backgroundColor: COLORS.resetRed,
  border: `3px solid ${COLORS.resetRedBorder}`,
  color: COLORS.textPrimary,
  fontFamily: FONT_HEADING,
  fontWeight: 900,
  fontSize: { xs: '0.84rem', sm: '1.05rem', md: '1.15rem' },
  letterSpacing: '0.03em',
  textTransform: 'uppercase',
  transition: 'background-color 150ms ease, transform 150ms ease',
  '&:hover': {
    backgroundColor: COLORS.resetRedHover,
    borderColor: '#991B1B',
    transform: 'translateY(-1px)',
  },
  '&:active': {
    transform: 'translateY(1px)',
  },
} as const;

function App() {
  const dispatch = useAppDispatch();
  const { leftPokemonName, rightPokemonName, status, statResults, outcome } = useAppSelector(
    (state) => state.comparison,
  );
  const { leftScore, rightScore } = useAppSelector(selectScores);
  const activeStatIndex = useAppSelector(selectActiveStatIndex);
  const historyItems = useAppSelector((state) => state.history.items);

  const pokemonListQuery = usePokemonList();
  const leftDetailQuery = usePokemonDetail(leftPokemonName);
  const rightDetailQuery = usePokemonDetail(rightPokemonName);
  const { runComparison, cancelComparison } = useCompareRunner();

  const pokemonList = pokemonListQuery.data ?? [];
  const leftPokemon = leftDetailQuery.data;
  const rightPokemon = rightDetailQuery.data;

  const isLoadingLeft = Boolean(leftPokemonName) && leftDetailQuery.isPending;
  const isLoadingRight = Boolean(rightPokemonName) && rightDetailQuery.isPending;
  const hasAnySelection = Boolean(leftPokemonName || rightPokemonName);

  const canCompare =
    Boolean(leftPokemon && rightPokemon) &&
    leftPokemonName !== rightPokemonName &&
    !isLoadingLeft &&
    !isLoadingRight &&
    status !== 'comparing';

  const handleSelectLeft = (name: string | null) => {
    cancelComparison();
    dispatch(selectLeftPokemon(name));
  };

  const handleSelectRight = (name: string | null) => {
    cancelComparison();
    dispatch(selectRightPokemon(name));
  };

  const handleStartFight = () => {
    if (!leftPokemon || !rightPokemon || leftPokemon.name === rightPokemon.name) {
      return;
    }
    runComparison(leftPokemon, rightPokemon);
  };

  const handleResetSelection = () => {
    cancelComparison();
    dispatch(resetSelection());
  };

  const handleResetHistory = () => {
    dispatch(resetHistory());
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: COLORS.pageBg,
        color: COLORS.textPrimary,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <BattleArenaHero
        leftPokemon={leftPokemon}
        rightPokemon={rightPokemon}
        isLoadingLeft={isLoadingLeft}
        isLoadingRight={isLoadingRight}
        status={status}
        outcome={outcome}
      />

      <Box
        component="main"
        sx={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          maxWidth: 1360,
          mx: 'auto',
          px: { xs: 2, sm: 3.5, md: 5 },
          mt: { xs: -1.5, md: -2.5 },
          pb: { xs: 6, md: 9 },
          flex: 1,
        }}
      >
        <Stack spacing={{ xs: 3.5, md: 4.5 }}>
          {pokemonListQuery.error ? (
            <Alert severity="error" variant="filled" sx={{ borderRadius: '14px' }}>
              Failed to load Pokemon list: {pokemonListQuery.error.message}
            </Alert>
          ) : null}

          <ComparisonControls
            pokemonList={pokemonList}
            isLoadingList={pokemonListQuery.isPending}
            leftPokemonName={leftPokemonName}
            rightPokemonName={rightPokemonName}
            leftPokemon={leftPokemon}
            rightPokemon={rightPokemon}
            status={status}
            outcome={outcome}
            leftScore={leftScore}
            rightScore={rightScore}
            activeStatIndex={activeStatIndex}
            comparedCount={statResults.length}
            canCompare={canCompare}
            onSelectLeft={handleSelectLeft}
            onSelectRight={handleSelectRight}
            onStartFight={handleStartFight}
          />

          {hasAnySelection ? (
            <StatsComparisonPanel
              leftPokemon={leftPokemon}
              rightPokemon={rightPokemon}
              isLoadingLeft={isLoadingLeft}
              isLoadingRight={isLoadingRight}
              leftError={leftDetailQuery.error}
              rightError={rightDetailQuery.error}
              status={status}
              statResults={statResults}
              activeStatIndex={activeStatIndex}
            />
          ) : null}

          <Box>
            <Box
              component="section"
              aria-label="Reset controls"
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr 1fr', sm: 'auto 1fr auto' },
                alignItems: 'center',
                gap: { xs: 1.5, sm: 2 },
              }}
            >
              <Button
                type="button"
                variant="contained"
                disableElevation
                onClick={handleResetSelection}
                sx={ACTION_BUTTON_SX}
              >
                RESET BATTLE
              </Button>

              <Typography
                component="h2"
                sx={{
                  gridColumn: { xs: '1 / -1', sm: 'auto' },
                  order: { xs: 3, sm: 0 },
                  mt: { xs: 1, sm: 0 },
                  textAlign: 'center',
                  fontFamily: FONT_HEADING,
                  fontWeight: 900,
                  fontSize: { xs: '1.75rem', sm: '2.1rem', md: '2.5rem' },
                  lineHeight: 1.1,
                  letterSpacing: '0.02em',
                  color: COLORS.textPrimary,
                }}
              >
                History
              </Typography>

              <Button
                type="button"
                variant="contained"
                disableElevation
                onClick={handleResetHistory}
                sx={ACTION_BUTTON_SX}
              >
                RESET HISTORY
              </Button>
            </Box>

            <Box sx={{ mt: { xs: 1.5, md: 2 } }}>
              <ComparisonHistory items={historyItems} />
            </Box>
          </Box>
        </Stack>
      </Box>
    </Box>
  );
}

export default App;
