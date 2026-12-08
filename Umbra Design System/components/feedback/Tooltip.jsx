import React from 'react';

export function Tooltip({ label, children, className = '' }) {
  return (
    <span className={['u-tooltip', className].filter(Boolean).join(' ')} tabIndex={-1}>
      {children}
      <span className="u-tooltip__bubble" role="tooltip">{label}</span>
    </span>
  );
}
