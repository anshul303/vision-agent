import React from 'react';
import { Icon } from '../media/Icon.jsx';

export function Button({ variant = 'primary', size = 'md', icon, iconEnd, block, as = 'button', children, className = '', ...rest }) {
  const Tag = as;
  const cls = ['u-btn', 'u-btn--' + variant, 'u-btn--' + size, block ? 'u-btn--block' : '', className].filter(Boolean).join(' ');
  const glyph = size === 'lg' ? 15 : 13;
  return (
    <Tag className={cls} {...rest}>
      {icon ? <Icon name={icon} size={glyph} /> : null}
      {children}
      {iconEnd ? <Icon name={iconEnd} size={glyph} /> : null}
    </Tag>
  );
}
