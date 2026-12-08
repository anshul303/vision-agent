import React from 'react';
import { Icon } from '../media/Icon.jsx';

export function IconButton({ icon, size = 'md', variant = 'ghost', label, className = '', ...rest }) {
  const cls = ['u-iconbtn', 'u-iconbtn--' + size, variant !== 'ghost' ? 'u-iconbtn--' + variant : '', className].filter(Boolean).join(' ');
  return (
    <button className={cls} aria-label={label} title={label} {...rest}>
      <Icon name={icon} size={size === 'lg' ? 16 : size === 'sm' ? 12 : 14} />
    </button>
  );
}
