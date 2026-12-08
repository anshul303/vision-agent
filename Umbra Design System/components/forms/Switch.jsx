import React from 'react';

export function Switch({ label, className = '', ...rest }) {
  return (
    <label className={['u-switch', className].filter(Boolean).join(' ')}>
      <input type="checkbox" role="switch" {...rest} />
      <span className="u-switch__track"><span className="u-switch__thumb" /></span>
      {label ? <span>{label}</span> : null}
    </label>
  );
}
