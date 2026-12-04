import { useMemo, useRef, useState } from 'react';
import {
  Box,
  ButtonBase,
  CircularProgress,
  ClickAwayListener,
  InputBase,
  Paper,
  Popper,
  Typography,
} from '@mui/material';
import pokeballImg from '../../../assets/pokeball.png';
import { COLORS } from '../../../app/theme';
import { formatPokemonName } from '../../comparison/utils';
import type { PokemonListItem } from '../types';

interface PokemonAutocompleteProps {
  side: 'left' | 'right';
  label: string;
  placeholder: string;
  options: PokemonListItem[];
  value: string | null;
  excludedName: string | null;
  loading: boolean;
  disabled?: boolean;
  onChange: (pokemonName: string | null) => void;
}

const MAX_VISIBLE_OPTIONS = 80;

function getPokemonSpriteUrl(url: string): string | null {
  const match = /\/pokemon\/(\d+)\/?$/.exec(url);
  if (!match) return null;
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${match[1]}.png`;
}

function DropdownCaretIcon() {
  return (
    <Box
      component="svg"
      viewBox="0 0 12 9"
      aria-hidden="true"
      sx={{
        width: 11,
        height: 8,
        display: 'block',
        flexShrink: 0,
      }}
    >
      <path d="M1 1.2h10L6 8.2 1 1.2Z" fill="#FFFFFF" />
    </Box>
  );
}

function PokemonOptionSprite({ url }: { url: string }) {
  const spriteUrl = getPokemonSpriteUrl(url);
  const [failed, setFailed] = useState(false);

  return (
    <Box
      sx={{
        width: 30,
        height: 30,
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Box
        component="img"
        src={!failed && spriteUrl ? spriteUrl : pokeballImg}
        alt=""
        loading="lazy"
        onError={() => setFailed(true)}
        sx={{
          width: !failed && spriteUrl ? 30 : 20,
          height: !failed && spriteUrl ? 30 : 20,
          objectFit: 'contain',
          opacity: !failed && spriteUrl ? 1 : 0.65,
          userSelect: 'none',
        }}
      />
    </Box>
  );
}

export function PokemonAutocomplete({
  side,
  label,
  placeholder,
  options,
  value,
  excludedName,
  loading,
  disabled = false,
  onChange,
}: PokemonAutocompleteProps) {
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const [anchorEl, setAnchorEl] = useState<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [menuWidth, setMenuWidth] = useState(230);

  const filteredOptions = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const list = excludedName ? options.filter((item) => item.name !== excludedName) : options;

    if (!normalizedQuery) {
      return list;
    }

    return list.filter((item) => {
      const displayName = formatPokemonName(item.name).toLowerCase();
      return (
        item.name.toLowerCase().includes(normalizedQuery) || displayName.includes(normalizedQuery)
      );
    });
  }, [options, excludedName, query]);

  const visibleOptions = useMemo(
    () => filteredOptions.slice(0, MAX_VISIBLE_OPTIONS),
    [filteredOptions],
  );

  const selectedLabel = value ? formatPokemonName(value) : placeholder;
  const triggerSkew = side === 'left' ? '-34deg' : '34deg';
  const contentUnskew = side === 'left' ? '34deg' : '-34deg';

  const handleToggle = () => {
    if (disabled) return;
    setOpen((prev) => {
      const next = !prev;
      if (next) {
        if (anchorEl) {
          setMenuWidth(Math.max(anchorEl.offsetWidth, 210));
        }
        setQuery('');
        setHighlightedIndex(0);
        window.requestAnimationFrame(() => {
          searchInputRef.current?.focus();
        });
      }
      return next;
    });
  };

  const handleClose = () => {
    setOpen(false);
    setQuery('');
  };

  const handleSelectOption = (pokemonName: string) => {
    onChange(pokemonName);
    handleClose();
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      handleClose();
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setHighlightedIndex((prev) =>
        visibleOptions.length === 0 ? 0 : Math.min(prev + 1, visibleOptions.length - 1),
      );
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setHighlightedIndex((prev) => Math.max(prev - 1, 0));
      return;
    }

    if (event.key === 'Enter' && visibleOptions[highlightedIndex]) {
      event.preventDefault();
      handleSelectOption(visibleOptions[highlightedIndex].name);
    }
  };

  return (
    <ClickAwayListener onClickAway={handleClose}>
      <Box ref={setAnchorEl} sx={{ position: 'relative', width: '100%' }}>
        <ButtonBase
          type="button"
          disabled={disabled}
          aria-label={label}
          aria-haspopup="listbox"
          aria-expanded={open}
          onClick={handleToggle}
          sx={{
            width: '100%',
            height: 50,
            borderRadius: '8px',
            backgroundColor: COLORS.dropdownBg,
            border: `5px solid ${COLORS.panelBg}`,
            transform: { xs: 'none', md: `skewX(${triggerSkew})` },
            px: { xs: 2, md: 3 },
            transition: 'background-color 150ms ease, opacity 150ms ease',
            '&:hover': {
              backgroundColor: COLORS.dropdownHover,
            },
            '&.Mui-focusVisible': {
              outline: `2px solid ${COLORS.drawYellow}`,
              outlineOffset: 2,
            },
            '&.Mui-disabled': {
              opacity: 0.58,
              cursor: 'not-allowed',
            },
          }}
        >
          <Box
            sx={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexDirection: { xs: 'row', md: side === 'left' ? 'row' : 'row-reverse' },
              gap: 1.5,
              transform: { xs: 'none', md: `skewX(${contentUnskew})` },
            }}
          >
            <Typography
              component="span"
              sx={{
                flex: 1,
                textAlign: 'center',
                fontSize: '0.95rem',
                fontWeight: value ? 600 : 500,
                color: value ? COLORS.textPrimary : 'rgba(255, 255, 255, 0.84)',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {selectedLabel}
            </Typography>

            {loading ? (
              <CircularProgress size={14} sx={{ color: COLORS.textPrimary, flexShrink: 0 }} />
            ) : (
              <DropdownCaretIcon />
            )}
          </Box>
        </ButtonBase>

        <Popper
          open={open && !disabled}
          anchorEl={anchorEl}
          placement={side === 'left' ? 'bottom-start' : 'bottom-end'}
          style={{ zIndex: 1300 }}
        >
          <Paper
            elevation={0}
            sx={{
              mt: '6px',
              width: menuWidth,
              borderRadius: '8px',
              backgroundColor: COLORS.inputBg,
              color: COLORS.inputText,
              boxShadow: '0 14px 32px rgba(4, 18, 32, 0.5)',
              overflow: 'hidden',
            }}
            onKeyDown={handleKeyDown}
          >
            <Box
              sx={{
                px: 1.75,
                py: 1,
                borderBottom: '1px solid #EEF2F6',
              }}
            >
              <InputBase
                inputRef={searchInputRef}
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setHighlightedIndex(0);
                }}
                placeholder="Search Pokemon..."
                inputProps={{ 'aria-label': `Search ${label}` }}
                fullWidth
                sx={{
                  fontSize: '0.88rem',
                  fontWeight: 500,
                  color: COLORS.inputText,
                  '& input::placeholder': {
                    color: '#64748B',
                    opacity: 1,
                  },
                }}
              />
            </Box>

            <Box
              role="listbox"
              aria-label={`${label} options`}
              sx={{
                maxHeight: 224,
                overflowY: 'auto',
                py: 0.75,
              }}
            >
              {loading ? (
                <Typography
                  sx={{
                    px: 2,
                    py: 1.5,
                    fontSize: '0.88rem',
                    color: '#64748B',
                    textAlign: 'center',
                  }}
                >
                  Loading Pokemon...
                </Typography>
              ) : visibleOptions.length === 0 ? (
                <Typography
                  sx={{
                    px: 2,
                    py: 1.5,
                    fontSize: '0.88rem',
                    color: '#64748B',
                    textAlign: 'center',
                  }}
                >
                  No Pokemon found
                </Typography>
              ) : (
                <>
                  {visibleOptions.map((option, index) => {
                    const isSelected = option.name === value;
                    const isHighlighted = index === highlightedIndex;
                    const displayName = formatPokemonName(option.name);

                    return (
                      <Box
                        key={option.name}
                        role="option"
                        aria-selected={isSelected}
                        onMouseEnter={() => setHighlightedIndex(index)}
                        onClick={() => handleSelectOption(option.name)}
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1.75,
                          px: 2,
                          py: 0.75,
                          cursor: 'pointer',
                          backgroundColor: isSelected
                            ? '#EEF2FF'
                            : isHighlighted
                              ? '#F4F6FA'
                              : COLORS.inputBg,
                          transition: 'background-color 110ms ease',
                        }}
                      >
                        <PokemonOptionSprite url={option.url} />
                        <Typography
                          component="span"
                          sx={{
                            fontSize: '0.94rem',
                            fontWeight: isSelected ? 700 : 500,
                            color: COLORS.inputText,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {displayName}
                        </Typography>
                      </Box>
                    );
                  })}

                  {filteredOptions.length > MAX_VISIBLE_OPTIONS ? (
                    <Typography
                      sx={{
                        px: 2,
                        py: 0.75,
                        fontSize: '0.76rem',
                        color: '#64748B',
                        textAlign: 'center',
                      }}
                    >
                      Type to search {filteredOptions.length - MAX_VISIBLE_OPTIONS} more Pokemon...
                    </Typography>
                  ) : null}
                </>
              )}
            </Box>
          </Paper>
        </Popper>
      </Box>
    </ClickAwayListener>
  );
}
