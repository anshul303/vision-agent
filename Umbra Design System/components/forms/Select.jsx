import React from 'react';

export function Select({ label, hint, options = [], id, className = '', ...rest }) {
  const fid = id || 'u-sel-' + Math.random().toString(36).slice(2, 8);
  return (
    <div className="u-field">
      {label ? <label className="u-label" htmlFor={fid}>{label}</label> : null}
      <select id={fid} className={['u-input', 'u-select', className].filter(Boolean).join(' ')} {...rest}>
        {options.map(o => {
          const v = typeof o === 'string' ? o : o.value;
          const l = typeof o === 'string' ? o : o.label;
          return <option key={v} value={v}>{l}</option>;
        })}
      </select>
      {hint ? <span className="u-hint">{hint}</span> : null}
    </div>
  );
}
