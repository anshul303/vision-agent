import React from 'react';

export function Avatar({ name = '', src, size = 32, variant = 'default', className = '', ...rest }) {
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  return (
    <span className={['u-avatar', variant === 'accent' ? 'u-avatar--accent' : '', className].filter(Boolean).join(' ')}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.36) }} title={name} {...rest}>
      {src ? <img src={src} alt={name} /> : initials}
    </span>
  );
}
