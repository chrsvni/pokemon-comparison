import { useCallback, useEffect, useRef } from 'react';
import { useAppDispatch } from '../../../app/hooks';
import { addHistoryItem } from '../../history/historySlice';
import type { HistoryPokemonStats } from '../../history/types';
import type { PokemonDetail } from '../../pokemon/types';
import { finishComparison, recordStatResult, startComparison } from '../comparisonSlice';
import { buildStatComparisons, calculateComparisonSummary, outcomeToHistoryLabels } from '../utils';

const STAT_COMPARE_DELAY_MS = 1000;

export function useCompareRunner() {
  const dispatch = useAppDispatch();
  const timersRef = useRef<number[]>([]);
  const runIdRef = useRef(0);

  const cancelComparison = useCallback(() => {
    runIdRef.current += 1;
    for (const timerId of timersRef.current) {
      window.clearTimeout(timerId);
    }
    timersRef.current = [];
  }, []);

  useEffect(() => cancelComparison, [cancelComparison]);

  const runComparison = useCallback(
    (leftPokemon: PokemonDetail, rightPokemon: PokemonDetail) => {
      cancelComparison();

      const currentRunId = runIdRef.current;
      const results = buildStatComparisons(leftPokemon, rightPokemon);

      dispatch(startComparison());

      results.forEach((result, index) => {
        const timerId = window.setTimeout(
          () => {
            if (runIdRef.current !== currentRunId) return;

            dispatch(recordStatResult(result));

            if (index === results.length - 1) {
              const summary = calculateComparisonSummary(results);
              const { leftOutcome, rightOutcome } = outcomeToHistoryLabels(summary.outcome);
              const leftStats = Object.fromEntries(
                results.map((item) => [item.statName, item.leftValue]),
              ) as HistoryPokemonStats;
              const rightStats = Object.fromEntries(
                results.map((item) => [item.statName, item.rightValue]),
              ) as HistoryPokemonStats;

              dispatch(finishComparison(summary.outcome));
              dispatch(
                addHistoryItem({
                  id:
                    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
                      ? crypto.randomUUID()
                      : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
                  leftPokemonName: leftPokemon.name,
                  rightPokemonName: rightPokemon.name,
                  leftPokemonImage: leftPokemon.image,
                  rightPokemonImage: rightPokemon.image,
                  leftStats,
                  rightStats,
                  leftOutcome,
                  rightOutcome,
                  leftScore: summary.leftScore,
                  rightScore: summary.rightScore,
                  createdAt: new Date().toISOString(),
                }),
              );
              timersRef.current = [];
            }
          },
          (index + 1) * STAT_COMPARE_DELAY_MS,
        );

        timersRef.current.push(timerId);
      });
    },
    [cancelComparison, dispatch],
  );

  return { runComparison, cancelComparison };
}
