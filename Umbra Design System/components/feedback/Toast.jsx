import React from 'react';
import { Icon } from '../media/Icon.jsx';
import { IconButton } from '../actions/IconButton.jsx';

const GLYPH = { info: 'info', success: 'check-circle', warning: 'alert-triangle', danger: 'alert-octagon' };

export function Toast({ tone = 'info', title, description, onDismiss, className = '' }) {
  return (
    <div className={['u-toast', 'u-toast--' + tone, className].filter(Boolean).join(' ')} role="status">
      <Icon name={GLYPH[tone]} size={14} className="u-toast__icon" />
      <div style={{ flex: 1 }}>
        <p className="u-toast__title">{title}</p>
        {description ? <p className="u-toast__desc">{description}</p> : null}
      </div>
      {onDismiss ? <IconButton icon="x" size="sm" label="Dismiss" onClick={onDismiss} /> : null}
    </div>
  );
}
