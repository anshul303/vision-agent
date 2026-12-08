import React from 'react';

export function Radio({ label, name, className = '', ...rest }) {
  return (
    <label className={['u-check', className].filter(Boolean).join(' ')}>
      <input type="radio" name={name} {...rest} />
      <span className="u-check__box u-check__box--radio"><span className="u-check__mark u-check__mark--dot" /></span>
      {label ? <span>{label}</span> : null}
    </label>
  );
}
