import React from 'react';

export function Card({ variant = 'default', eyebrow, title, interactive, flush, children, className = '', ...rest }) {
  const cls = ['u-card', variant !== 'default' ? 'u-card--' + variant : '', flush ? 'u-card--flush' : '', interactive ? 'u-card--interactive' : '', className].filter(Boolean).join(' ');
  return (
    <div className={cls} {...rest}>
      {eyebrow ? <p className="u-card__eyebrow">{eyebrow}</p> : null}
      {title ? <h3 className="u-card__title">{title}</h3> : null}
      {children}
    </div>
  );
}
