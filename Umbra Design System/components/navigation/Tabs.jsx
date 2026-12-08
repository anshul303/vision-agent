import React from 'react';

export function Tabs({ items = [], value, onChange, variant = 'pill', className = '' }) {
  const active = value != null ? value : (typeof items[0] === 'string' ? items[0] : items[0] && items[0].value);
  return (
    <div className={['u-tabs', 'u-tabs--' + variant, className].filter(Boolean).join(' ')} role="tablist">
      {items.map(it => {
        const v = typeof it === 'string' ? it : it.value;
        const l = typeof it === 'string' ? it : it.label;
        return (
          <button key={v} role="tab" className="u-tab" aria-selected={v === active} onClick={() => onChange && onChange(v)}>{l}</button>
        );
      })}
    </div>
  );
}
