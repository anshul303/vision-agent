import React from 'react';

export function Input({ label, hint, error, multiline, id, className = '', ...rest }) {
  const fid = id || 'u-in-' + Math.random().toString(36).slice(2, 8);
  const Tag = multiline ? 'textarea' : 'input';
  const cls = ['u-input', multiline ? 'u-input--textarea' : '', error ? 'u-input--invalid' : '', className].filter(Boolean).join(' ');
  return (
    <div className="u-field">
      {label ? <label className="u-label" htmlFor={fid}>{label}</label> : null}
      <Tag id={fid} className={cls} aria-invalid={error ? true : undefined} {...rest} />
      {error ? <span className="u-hint u-hint--error">{error}</span> : hint ? <span className="u-hint">{hint}</span> : null}
    </div>
  );
}
