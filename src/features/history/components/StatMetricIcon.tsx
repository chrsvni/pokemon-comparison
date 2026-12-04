import type { SvgIconComponent } from '@mui/icons-material';
import Favorite from '@mui/icons-material/Favorite';
import GppGood from '@mui/icons-material/GppGood';
import Shield from '@mui/icons-material/Shield';
import Speed from '@mui/icons-material/Speed';
import SportsMma from '@mui/icons-material/SportsMma';
import AutoFixHigh from '@mui/icons-material/AutoFixHigh';
import type { PokemonStatName } from '../../pokemon/types';

interface StatMetricIconProps {
  statName: PokemonStatName;
  size?: number;
}

const STAT_ICONS: Record<PokemonStatName, SvgIconComponent> = {
  hp: Favorite, // hati
  attack: SportsMma, // sarung tinju (pengganti pedang)
  defense: Shield, // perisai
  'special-attack': AutoFixHigh, // tongkat sihir
  'special-defense': GppGood, // perisai + centang
  speed: Speed, // speedometer
};

export function StatMetricIcon({ statName, size = 16 }: StatMetricIconProps) {
  const Icon = STAT_ICONS[statName];

  return (
    <Icon
      aria-hidden="true"
      sx={{
        fontSize: size,
        display: 'block',
        flexShrink: 0,
        color: '#FFFFFF',
      }}
    />
  );
}
