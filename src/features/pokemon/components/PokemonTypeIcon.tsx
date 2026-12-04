import { Box } from '@mui/material';

interface PokemonTypeIconProps {
  typeName: string;
  color: string;
}

function renderTypeGlyph(type: string, color: string) {
  switch (type) {
    case 'electric':
      return <path d="M13.6 2.2 6.2 13h5.1l-1.9 8.8L17.8 11h-5.2l1-8.8Z" fill={color} />;
    case 'fire':
      return (
        <path
          d="M12.6 2.4c.5 3-1.4 4.8-2.6 6.2-1.7 1.9-3 3.7-3 6.1a5.5 5.5 0 0 0 11 0c0-3.5-2.1-6.5-5.4-12.3Zm-.6 15.8a2.6 2.6 0 0 1-2.5-2.6c0-1.4 1.1-2.5 2.4-3.7 1.2 1.2 2.6 2.3 2.6 3.7a2.5 2.5 0 0 1-2.5 2.6Z"
          fill={color}
        />
      );
    case 'water':
      return (
        <path
          d="M12 2.6C9 7.2 6 10.6 6 14.3a6 6 0 0 0 12 0c0-3.7-3-7.1-6-11.7Zm-1.9 14.6a2.7 2.7 0 0 1-1.9-2.8c0-.5.4-.9.9-.9s.9.4.9.9c0 .7.4 1.2 1.1 1.4.5.1.8.6.6 1.1-.1.4-.6.6-1.6.3Z"
          fill={color}
        />
      );
    case 'grass':
      return (
        <path
          d="M19.5 4.5C12.2 4.5 6.3 8.2 5.2 15.4c-.2 1.2.1 2.2.7 3l4.7-4.7-1.6-1.6 1.2-1.2 1.6 1.6 3.8-3.8 1.2 1.2-3.8 3.8 1.8 1.8-1.2 1.2-1.8-1.8-4.4 4.4c1.2.4 2.4.5 3.8.3 6.2-.9 9.3-6.6 8.3-15.1Z"
          fill={color}
        />
      );
    case 'ice':
      return (
        <path
          d="M12 2.4v19.2M3.7 7.2l16.6 9.6M20.3 7.2 3.7 16.8M9.3 4.8 12 7.5l2.7-2.7M9.3 19.2 12 16.5l2.7 2.7M4.6 10.7l3.4-.9-.9-3.4M19.4 13.3l-3.4.9.9 3.4M19.4 10.7l-3.4-.9.9-3.4M4.6 13.3l3.4.9-.9 3.4"
          stroke={color}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      );
    case 'fighting':
      return (
        <path
          d="M7 9.5a2 2 0 0 1 2-2h.3V6.8a1.7 1.7 0 0 1 3.4 0v.5h.4a1.7 1.7 0 0 1 3.2.8v.4h.5A1.8 1.8 0 0 1 18.6 10v3.2c0 3-2 5.4-5.1 5.8h-2.7c-2.6 0-4.8-2-4.8-4.7v-2.7c0-1.1.4-2.1 1-2.1Zm-1.4 3.4a1.3 1.3 0 1 0 0 2.6h1.2v-2.6H5.6Z"
          fill={color}
        />
      );
    case 'poison':
      return (
        <path
          d="M12 3.4a7.4 7.4 0 0 0-7.4 7.4c0 2.5 1.3 4.8 3.3 6.1v2.3c0 .8.6 1.4 1.4 1.4h5.4c.8 0 1.4-.6 1.4-1.4v-2.3a7.4 7.4 0 0 0 3.3-6.1A7.4 7.4 0 0 0 12 3.4Zm-2.8 8.8a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4Zm5.6 0a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4ZM12 15.6c-1 0-1.8-.6-1.8-1.3h3.6c0 .7-.8 1.3-1.8 1.3Z"
          fill={color}
        />
      );
    case 'ground':
      return (
        <path
          d="M2.8 18.4 8.2 7.2h4.2l4.8 11.2H2.8Zm11.7-7.4 2.4-3.8h2.5l2.2 11.2h-4L14.5 11Z"
          fill={color}
        />
      );
    case 'flying':
      return (
        <path
          d="M20.8 5.2c-4.7.3-8.6 2-11.5 5-2.6 2.6-4.1 5.6-4.7 8.4 2.8-.4 5.8-1.2 8.7-2.6-.7-1-.9-1.6-1.1-2.3 2.4-.4 4.6-1.3 6.6-2.9-1.1-.6-1.7-1.1-2.2-1.8 1.8-.8 3.2-2.1 4.2-3.8Z"
          fill={color}
        />
      );
    case 'psychic':
      return (
        <path
          d="M12 5.4c-4.6 0-8.2 3-9.5 6.6 1.3 3.6 4.9 6.6 9.5 6.6s8.2-3 9.5-6.6c-1.3-3.6-4.9-6.6-9.5-6.6Zm0 10.2a3.6 3.6 0 1 1 0-7.2 3.6 3.6 0 0 1 0 7.2Zm0-5.4a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6Z"
          fill={color}
        />
      );
    case 'bug':
      return (
        <path
          d="M8.4 4.2 10 6.4A4.6 4.6 0 0 1 12 6c.7 0 1.4.1 2 .4l1.6-2.2 1.4 1-1.3 1.9c.7.7 1.2 1.6 1.4 2.7h2.4v1.8h-2.2v1.6h2.2V15h-2.3c-.5 2.7-2.6 4.8-5.2 4.8S7.3 17.7 6.8 15H4.5v-1.8h2.2v-1.6H4.5V9.8h2.4c.2-1.1.7-2 1.4-2.7L7 5.2l1.4-1ZM11.2 10v7.6h1.6V10h-1.6Z"
          fill={color}
        />
      );
    case 'rock':
      return (
        <>
          <polygon points="10.2,3.4 17.6,5.4 15.8,13.6 7.8,14.8 4.4,9.2" fill={color} />
          <polygon points="18.8,7.8 21.2,13.8 17.2,19.4 14.8,15.6" fill={color} />
          <polygon points="7.4,16.4 13.4,15.6 15.4,20.2 6.8,20.4 3.4,16.8" fill={color} />
        </>
      );
    case 'ghost':
      return (
        <path
          d="M12 3.6a7.2 7.2 0 0 0-7.2 7.2v7.8c0 .8.9 1.3 1.6.8l2-1.5 1.8 1.5c.4.3 1 .3 1.4 0l.4-.3.4.3c.4.3 1 .3 1.4 0l1.8-1.5 2 1.5c.7.5 1.6 0 1.6-.8v-7.8A7.2 7.2 0 0 0 12 3.6Zm-2.6 8.3a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm5.2 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z"
          fill={color}
        />
      );
    case 'dragon':
      return (
        <path
          d="M18.4 5.2c-2.6-1.9-6.6-1.9-9.4.3-2.5 2-3.7 5.1-3.1 8.1.5 2.7 2.6 5 5.4 5.7 3 .8 6.4-.4 7.7-3.1.8-1.7.6-4.1-.7-5.5-1.4-1.4-3.7-1.7-5.4-.7-1.2.7-1.9 2.1-1.5 3.4.3 1.1 1.5 1.8 2.6 1.5 1-.3 1.5-1.3 1.2-2.2-.3.5-.9.7-1.4.4-.5-.3-.6-1-.2-1.5.6-.7 1.8-.7 2.6 0 1 .8 1.2 2.4.5 3.5-1 1.6-3.3 2.1-5.1 1.5-2-.7-3.4-2.7-3.5-4.8-.1-2.5 1.4-4.9 3.7-5.7 2.1-.8 4.4-.3 6 .9L16 8.6l4.6.2-1.4-4.5-.8.9Z"
          fill={color}
        />
      );
    case 'dark':
      return (
        <path
          d="M15.4 4.2A7.8 7.8 0 1 0 19.8 17a6.6 6.6 0 0 1-8.8-8.8 6.5 6.5 0 0 1 4.4-4Z"
          fill={color}
        />
      );
    case 'steel':
      return (
        <path
          d="M12 3.2 19.6 7.6v8.8L12 20.8l-7.6-4.4V7.6L12 3.2Zm0 4.6a4.2 4.2 0 1 0 0 8.4 4.2 4.2 0 0 0 0-8.4Z"
          fill={color}
        />
      );
    case 'fairy':
      return (
        <path
          d="M12 2.6 14.3 9l6.7 3-6.7 3-2.3 6.4L9.7 15 3 12l6.7-3L12 2.6Zm0 6.1L10.7 12l1.3 3.3 1.3-3.3L12 8.7Z"
          fill={color}
        />
      );
    case 'normal':
    default:
      return (
        <>
          <circle cx="12" cy="12" r="7.4" stroke={color} strokeWidth="3.2" fill="none" />
          <circle cx="12" cy="12" r="3.1" fill={color} />
        </>
      );
  }
}

export function PokemonTypeIcon({ typeName, color }: PokemonTypeIconProps) {
  const normalized = typeName.trim().toLowerCase();

  return (
    <Box
      component="svg"
      viewBox="0 0 24 24"
      aria-hidden="true"
      sx={{
        width: { xs: 12, sm: 14 },
        height: { xs: 12, sm: 14 },
        display: 'block',
        flexShrink: 0,
      }}
    >
      {renderTypeGlyph(normalized, color)}
    </Box>
  );
}
