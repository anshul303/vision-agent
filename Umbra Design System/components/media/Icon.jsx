import React from 'react';

const BASE = 'https://unpkg.com/lucide-static@0.544.0/icons/';

/** Lucide glyph rendered as a CSS mask so it inherits currentColor. */
export function Icon({ name, size = 14, strokeColor, className = '', style, ...rest }) {
  const url = 'url("' + BASE + name + '.svg")';
  return (
    <span
      className={['u-icon', className].filter(Boolean).join(' ')}
      aria-hidden="true"
      style={{ width: size, height: size, WebkitMask: url + ' center/contain no-repeat', mask: url + ' center/contain no-repeat', backgroundColor: strokeColor || 'currentColor', ...style }}
      {...rest}
    />
  );
}
