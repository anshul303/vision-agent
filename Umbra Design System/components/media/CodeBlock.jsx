import React from 'react';
import { IconButton } from '../actions/IconButton.jsx';

const RULES = [
  [/(\/\/[^\n]*)/g, 'tok-com'],
  [/("[^"\n]*")/g, 'tok-str'],
  [/\b(const|let|await|import|from|export|return|async|function|new)\b/g, 'tok-key'],
];

export function CodeBlock({ code = '', filename, language = 'ts', copyable = true, className = '' }) {
  const html = RULES.reduce((acc, [re, cls]) =>
    acc.replace(re, (m) => '<span class="' + cls + '">' + m + '</span>'),
    code.replace(/&/g, '&amp;').replace(/</g, '&lt;'));
  return (
    <div className={['u-code', className].filter(Boolean).join(' ')}>
      {(filename || copyable) && (
        <div className="u-code__head">
          <span>{filename || language}</span>
          {copyable ? <IconButton icon="copy" size="sm" label="Copy code" onClick={() => navigator.clipboard && navigator.clipboard.writeText(code)} /> : null}
        </div>
      )}
      <pre className="u-code__pre"><code dangerouslySetInnerHTML={{ __html: html }} /></pre>
    </div>
  );
}
