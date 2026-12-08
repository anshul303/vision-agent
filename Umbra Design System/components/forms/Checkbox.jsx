import React from 'react';

export function Checkbox({ label, className = '', ...rest }) {
  return (
    <label className={['u-check', className].filter(Boolean).join(' ')}>
      <input type="checkbox" {...rest} />
      <span className="u-check__box"><span className="u-check__mark u-check__mark--tick" /></span>
      {label ? <span>{label}</span> : null}
    </label>
  );
}
