import { Box } from '@mui/material';
import type { PokemonStatName } from '../../pokemon/types';

interface StatMetricIconProps {
  statName: PokemonStatName;
  size?: number;
}

export function StatMetricIcon({ statName, size = 16 }: StatMetricIconProps) {
  return (
    <Box
      component="svg"
      viewBox="0 0 24 24"
      aria-hidden="true"
      sx={{
        width: size,
        height: size,
        display: 'block',
        flexShrink: 0,
        color: '#FFFFFF',
      }}
    >
      {statName === 'hp' ? (
        <path
          d="M12 20.2C12 20.2 4.2 15.1 4.2 9.4C4.2 6.8 6.2 4.8 8.7 4.8C10.2 4.8 11.4 5.6 12 6.8C12.6 5.6 13.8 4.8 15.3 4.8C17.8 4.8 19.8 6.8 19.8 9.4C19.8 15.1 12 20.2 12 20.2Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : null}

      {statName === 'attack' ? (
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M19.5 4.5L15.6 5.2L8.4 12.4L11.6 15.6L18.8 8.4L19.5 4.5Z" />
          <path d="M6.8 10.8L13.2 17.2" />
          <path d="M8.5 15.5L5 19" />
          <path d="M4.2 18.2L5.8 19.8" />
        </g>
      ) : null}

      {statName === 'defense' ? (
        <path
          d="M12 3.8L18.6 6.4V11.6C18.6 15.9 15.7 19.1 12 20.6C8.3 19.1 5.4 15.9 5.4 11.6V6.4L12 3.8Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : null}

      {statName === 'special-attack' ? (
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M19.5 4.5L7.6 16.4" />
          <path d="M15.8 4.5H19.5V8.2" />
          <path d="M5.4 14.2L9.8 18.6" />
          <path d="M4.8 19.2L7.4 16.6" />
          <path d="M4.5 4.5L16.4 16.4" />
          <path d="M8.2 4.5H4.5V8.2" />
          <path d="M18.6 14.2L14.2 18.6" />
          <path d="M19.2 19.2L16.6 16.6" />
        </g>
      ) : null}

      {statName === 'special-defense' ? (
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 3.8L18.6 6.4V11.6C18.6 15.9 15.7 19.1 12 20.6C8.3 19.1 5.4 15.9 5.4 11.6V6.4L12 3.8Z" />
          <path d="M12 8.4L14.2 11.8L12 15.2L9.8 11.8Z" />
        </g>
      ) : null}

      {statName === 'speed' ? (
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4.5 16.5C4.5 15.5 5.2 14.8 6.1 14.5L9.2 13.4L10.8 8.2L13.8 9.2L15.1 12.2L18.6 13.1C19.6 13.4 20.2 14.3 20.2 15.3V16.8C20.2 17.5 19.6 18 19 18H5.6C5 18 4.5 17.3 4.5 16.5Z" />
          <path d="M4 10.2H7.6" />
          <path d="M3 12.6H6.2" />
        </g>
      ) : null}
    </Box>
  );
}
