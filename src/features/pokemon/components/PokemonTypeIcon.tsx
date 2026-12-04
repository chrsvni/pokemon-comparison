import type { SvgIconComponent } from '@mui/icons-material';
import AcUnit from '@mui/icons-material/AcUnit';
import AutoAwesome from '@mui/icons-material/AutoAwesome';
import Bolt from '@mui/icons-material/Bolt';
import Cyclone from '@mui/icons-material/Cyclone';
import DarkMode from '@mui/icons-material/DarkMode';
import Diamond from '@mui/icons-material/Diamond';
import Spa from '@mui/icons-material/Spa';
import FlutterDash from '@mui/icons-material/FlutterDash';
import LocalFireDepartment from '@mui/icons-material/LocalFireDepartment';
import PestControl from '@mui/icons-material/PestControl';
import RadioButtonChecked from '@mui/icons-material/RadioButtonChecked';
import Science from '@mui/icons-material/Science';
import Settings from '@mui/icons-material/Settings';
import SportsMma from '@mui/icons-material/SportsMma';
import Terrain from '@mui/icons-material/Terrain';
import TheaterComedy from '@mui/icons-material/TheaterComedy';
import Visibility from '@mui/icons-material/Visibility';
import WaterDrop from '@mui/icons-material/WaterDrop';

interface PokemonTypeIconProps {
  typeName: string;
  color: string;
}

const TYPE_ICONS: Record<string, SvgIconComponent> = {
  normal: RadioButtonChecked, // lingkaran + titik, sama seperti aslinya
  fire: LocalFireDepartment,
  water: WaterDrop,
  electric: Bolt,
  grass: Spa, // daun
  ice: AcUnit, // kristal salju
  fighting: SportsMma, // sarung tinju (pengganti kepalan)
  poison: Science, // labu kimia (MUI tidak punya ikon tengkorak)
  ground: Terrain, // pegunungan
  flying: FlutterDash, // burung (pengganti sayap)
  psychic: Visibility, // mata
  bug: PestControl, // serangga
  rock: Diamond, // bentuk bersudut
  ghost: TheaterComedy, // topeng
  dragon: Cyclone, // pusaran (pengganti naga)
  dark: DarkMode, // bulan sabit
  steel: Settings, // roda gigi
  fairy: AutoAwesome, // kilauan bintang
};

export function PokemonTypeIcon({ typeName, color }: PokemonTypeIconProps) {
  const normalized = typeName.trim().toLowerCase();
  const Icon = TYPE_ICONS[normalized] ?? RadioButtonChecked;

  return (
    <Icon
      aria-hidden="true"
      sx={{
        fontSize: { xs: 12, sm: 14 },
        color,
        display: 'block',
        flexShrink: 0,
      }}
    />
  );
}
