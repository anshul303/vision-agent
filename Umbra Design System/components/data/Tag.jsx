import React from 'react';

export function Tag({ mono, onRemove, children, className = '', ...rest }) {
  return (
    <span className={['u-tag', mono ? 'u-tag--mono' : '', className].filter(Boolean).join(' ')} {...rest}>
      {children}
      {onRemove ? <button className="u-tag__remove" aria-label="Remove" onClick={onRemove} /> : null}
    </span>
  );
}
