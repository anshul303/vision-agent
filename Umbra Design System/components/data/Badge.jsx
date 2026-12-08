import React from 'react';

export function Badge({ tone = 'neutral', dot, children, className = '', ...rest }) {
  return (
    <span className={['u-badge', tone !== 'neutral' ? 'u-badge--' + tone : '', className].filter(Boolean).join(' ')} {...rest}>
      {dot ? <span className="u-badge__dot" /> : null}
      {children}
    </span>
  );
}
