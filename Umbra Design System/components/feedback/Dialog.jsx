import React from 'react';
import { IconButton } from '../actions/IconButton.jsx';

export function Dialog({ open = true, title, description, footer, onClose, children, className = '' }) {
  if (!open) return null;
  return (
    <div className="u-scrim" onClick={onClose}>
      <div className={['u-dialog', className].filter(Boolean).join(' ')} role="dialog" aria-modal="true" onClick={e => e.stopPropagation()}>
        <div className="u-dialog__head">
          <h2 className="u-dialog__title">{title}</h2>
          {onClose ? <IconButton icon="x" size="sm" label="Close" onClick={onClose} /> : null}
        </div>
        <div className="u-dialog__body">{description}{children}</div>
        {footer ? <div className="u-dialog__foot">{footer}</div> : null}
      </div>
    </div>
  );
}
