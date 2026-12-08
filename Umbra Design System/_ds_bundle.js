/* @ds-bundle: {"format":4,"namespace":"UmbraDesignSystem_07b315","components":[{"name":"Button","sourcePath":"components/actions/Button.jsx"},{"name":"IconButton","sourcePath":"components/actions/IconButton.jsx"},{"name":"Badge","sourcePath":"components/data/Badge.jsx"},{"name":"Card","sourcePath":"components/data/Card.jsx"},{"name":"Tag","sourcePath":"components/data/Tag.jsx"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Avatar","sourcePath":"components/media/Avatar.jsx"},{"name":"CodeBlock","sourcePath":"components/media/CodeBlock.jsx"},{"name":"Icon","sourcePath":"components/media/Icon.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/actions/Button.jsx":"0e2435287220","components/actions/IconButton.jsx":"6800fbf32498","components/data/Badge.jsx":"8521006cd075","components/data/Card.jsx":"bbb8db42f619","components/data/Tag.jsx":"c461b997a984","components/feedback/Dialog.jsx":"9a163a825b7f","components/feedback/Toast.jsx":"2e219047521d","components/feedback/Tooltip.jsx":"6bb76a3679b7","components/forms/Checkbox.jsx":"bbedfff13e65","components/forms/Input.jsx":"9ace8bac5987","components/forms/Radio.jsx":"54dfd2a4e94c","components/forms/Select.jsx":"d20cdda03467","components/forms/Switch.jsx":"29f0ddce470b","components/media/Avatar.jsx":"ee8e90cc60c6","components/media/CodeBlock.jsx":"03c988b786d3","components/media/Icon.jsx":"942e141a4020","components/navigation/Tabs.jsx":"803dcec0fe96","ui_kits/console/AgentView.jsx":"149f15dc62c2","ui_kits/console/AppShell.jsx":"762de703a751","ui_kits/console/OverviewView.jsx":"e3abfedfba8b","ui_kits/console/SettingsView.jsx":"b021b228c4a2","ui_kits/console/SignIn.jsx":"c510daf1d5d3","ui_kits/console/TracesView.jsx":"43a1146ac740","ui_kits/marketing/ChangelogPage.jsx":"b3cfa0f6505b","ui_kits/marketing/HomePage.jsx":"f8b34f287078","ui_kits/marketing/PricingPage.jsx":"5cf3afe3fa51","ui_kits/marketing/ProductCapture.jsx":"47b13ef642af","ui_kits/marketing/SiteFooter.jsx":"dd5d1653fc7d","ui_kits/marketing/TopNav.jsx":"8436b90b2ba3"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.UmbraDesignSystem_07b315 = window.UmbraDesignSystem_07b315 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/data/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Badge({
  tone = 'neutral',
  dot,
  children,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    className: ['u-badge', tone !== 'neutral' ? 'u-badge--' + tone : '', className].filter(Boolean).join(' ')
  }, rest), dot ? /*#__PURE__*/React.createElement("span", {
    className: "u-badge__dot"
  }) : null, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Badge.jsx", error: String((e && e.message) || e) }); }

// components/data/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Card({
  variant = 'default',
  eyebrow,
  title,
  interactive,
  flush,
  children,
  className = '',
  ...rest
}) {
  const cls = ['u-card', variant !== 'default' ? 'u-card--' + variant : '', flush ? 'u-card--flush' : '', interactive ? 'u-card--interactive' : '', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("div", _extends({
    className: cls
  }, rest), eyebrow ? /*#__PURE__*/React.createElement("p", {
    className: "u-card__eyebrow"
  }, eyebrow) : null, title ? /*#__PURE__*/React.createElement("h3", {
    className: "u-card__title"
  }, title) : null, children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Card.jsx", error: String((e && e.message) || e) }); }

// components/data/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Tag({
  mono,
  onRemove,
  children,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    className: ['u-tag', mono ? 'u-tag--mono' : '', className].filter(Boolean).join(' ')
  }, rest), children, onRemove ? /*#__PURE__*/React.createElement("button", {
    className: "u-tag__remove",
    "aria-label": "Remove",
    onClick: onRemove
  }) : null);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Tag.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
function Tooltip({
  label,
  children,
  className = ''
}) {
  return /*#__PURE__*/React.createElement("span", {
    className: ['u-tooltip', className].filter(Boolean).join(' '),
    tabIndex: -1
  }, children, /*#__PURE__*/React.createElement("span", {
    className: "u-tooltip__bubble",
    role: "tooltip"
  }, label));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Checkbox({
  label,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", {
    className: ['u-check', className].filter(Boolean).join(' ')
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox"
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "u-check__box"
  }, /*#__PURE__*/React.createElement("span", {
    className: "u-check__mark u-check__mark--tick"
  })), label ? /*#__PURE__*/React.createElement("span", null, label) : null);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Input({
  label,
  hint,
  error,
  multiline,
  id,
  className = '',
  ...rest
}) {
  const fid = id || 'u-in-' + Math.random().toString(36).slice(2, 8);
  const Tag = multiline ? 'textarea' : 'input';
  const cls = ['u-input', multiline ? 'u-input--textarea' : '', error ? 'u-input--invalid' : '', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("div", {
    className: "u-field"
  }, label ? /*#__PURE__*/React.createElement("label", {
    className: "u-label",
    htmlFor: fid
  }, label) : null, /*#__PURE__*/React.createElement(Tag, _extends({
    id: fid,
    className: cls,
    "aria-invalid": error ? true : undefined
  }, rest)), error ? /*#__PURE__*/React.createElement("span", {
    className: "u-hint u-hint--error"
  }, error) : hint ? /*#__PURE__*/React.createElement("span", {
    className: "u-hint"
  }, hint) : null);
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Radio({
  label,
  name,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", {
    className: ['u-check', className].filter(Boolean).join(' ')
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "radio",
    name: name
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "u-check__box u-check__box--radio"
  }, /*#__PURE__*/React.createElement("span", {
    className: "u-check__mark u-check__mark--dot"
  })), label ? /*#__PURE__*/React.createElement("span", null, label) : null);
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Select({
  label,
  hint,
  options = [],
  id,
  className = '',
  ...rest
}) {
  const fid = id || 'u-sel-' + Math.random().toString(36).slice(2, 8);
  return /*#__PURE__*/React.createElement("div", {
    className: "u-field"
  }, label ? /*#__PURE__*/React.createElement("label", {
    className: "u-label",
    htmlFor: fid
  }, label) : null, /*#__PURE__*/React.createElement("select", _extends({
    id: fid,
    className: ['u-input', 'u-select', className].filter(Boolean).join(' ')
  }, rest), options.map(o => {
    const v = typeof o === 'string' ? o : o.value;
    const l = typeof o === 'string' ? o : o.label;
    return /*#__PURE__*/React.createElement("option", {
      key: v,
      value: v
    }, l);
  })), hint ? /*#__PURE__*/React.createElement("span", {
    className: "u-hint"
  }, hint) : null);
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Switch({
  label,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", {
    className: ['u-switch', className].filter(Boolean).join(' ')
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    role: "switch"
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "u-switch__track"
  }, /*#__PURE__*/React.createElement("span", {
    className: "u-switch__thumb"
  })), label ? /*#__PURE__*/React.createElement("span", null, label) : null);
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/media/Avatar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Avatar({
  name = '',
  src,
  size = 32,
  variant = 'default',
  className = '',
  ...rest
}) {
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  return /*#__PURE__*/React.createElement("span", _extends({
    className: ['u-avatar', variant === 'accent' ? 'u-avatar--accent' : '', className].filter(Boolean).join(' '),
    style: {
      width: size,
      height: size,
      fontSize: Math.round(size * 0.36)
    },
    title: name
  }, rest), src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: name
  }) : initials);
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/media/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/media/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const BASE = 'https://unpkg.com/lucide-static@0.544.0/icons/';

/** Lucide glyph rendered as a CSS mask so it inherits currentColor. */
function Icon({
  name,
  size = 14,
  strokeColor,
  className = '',
  style,
  ...rest
}) {
  const url = 'url("' + BASE + name + '.svg")';
  return /*#__PURE__*/React.createElement("span", _extends({
    className: ['u-icon', className].filter(Boolean).join(' '),
    "aria-hidden": "true",
    style: {
      width: size,
      height: size,
      WebkitMask: url + ' center/contain no-repeat',
      mask: url + ' center/contain no-repeat',
      backgroundColor: strokeColor || 'currentColor',
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/media/Icon.jsx", error: String((e && e.message) || e) }); }

// components/actions/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Button({
  variant = 'primary',
  size = 'md',
  icon,
  iconEnd,
  block,
  as = 'button',
  children,
  className = '',
  ...rest
}) {
  const Tag = as;
  const cls = ['u-btn', 'u-btn--' + variant, 'u-btn--' + size, block ? 'u-btn--block' : '', className].filter(Boolean).join(' ');
  const glyph = size === 'lg' ? 15 : 13;
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: cls
  }, rest), icon ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: glyph
  }) : null, children, iconEnd ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: iconEnd,
    size: glyph
  }) : null);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/Button.jsx", error: String((e && e.message) || e) }); }

// components/actions/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function IconButton({
  icon,
  size = 'md',
  variant = 'ghost',
  label,
  className = '',
  ...rest
}) {
  const cls = ['u-iconbtn', 'u-iconbtn--' + size, variant !== 'ghost' ? 'u-iconbtn--' + variant : '', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("button", _extends({
    className: cls,
    "aria-label": label,
    title: label
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: size === 'lg' ? 16 : size === 'sm' ? 12 : 14
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
function Dialog({
  open = true,
  title,
  description,
  footer,
  onClose,
  children,
  className = ''
}) {
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    className: "u-scrim",
    onClick: onClose
  }, /*#__PURE__*/React.createElement("div", {
    className: ['u-dialog', className].filter(Boolean).join(' '),
    role: "dialog",
    "aria-modal": "true",
    onClick: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement("div", {
    className: "u-dialog__head"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "u-dialog__title"
  }, title), onClose ? /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    icon: "x",
    size: "sm",
    label: "Close",
    onClick: onClose
  }) : null), /*#__PURE__*/React.createElement("div", {
    className: "u-dialog__body"
  }, description, children), footer ? /*#__PURE__*/React.createElement("div", {
    className: "u-dialog__foot"
  }, footer) : null));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
const GLYPH = {
  info: 'info',
  success: 'check-circle',
  warning: 'alert-triangle',
  danger: 'alert-octagon'
};
function Toast({
  tone = 'info',
  title,
  description,
  onDismiss,
  className = ''
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: ['u-toast', 'u-toast--' + tone, className].filter(Boolean).join(' '),
    role: "status"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: GLYPH[tone],
    size: 14,
    className: "u-toast__icon"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "u-toast__title"
  }, title), description ? /*#__PURE__*/React.createElement("p", {
    className: "u-toast__desc"
  }, description) : null), onDismiss ? /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    icon: "x",
    size: "sm",
    label: "Dismiss",
    onClick: onDismiss
  }) : null);
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/media/CodeBlock.jsx
try { (() => {
const RULES = [[/(\/\/[^\n]*)/g, 'tok-com'], [/("[^"\n]*")/g, 'tok-str'], [/\b(const|let|await|import|from|export|return|async|function|new)\b/g, 'tok-key']];
function CodeBlock({
  code = '',
  filename,
  language = 'ts',
  copyable = true,
  className = ''
}) {
  const html = RULES.reduce((acc, [re, cls]) => acc.replace(re, m => '<span class="' + cls + '">' + m + '</span>'), code.replace(/&/g, '&amp;').replace(/</g, '&lt;'));
  return /*#__PURE__*/React.createElement("div", {
    className: ['u-code', className].filter(Boolean).join(' ')
  }, (filename || copyable) && /*#__PURE__*/React.createElement("div", {
    className: "u-code__head"
  }, /*#__PURE__*/React.createElement("span", null, filename || language), copyable ? /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    icon: "copy",
    size: "sm",
    label: "Copy code",
    onClick: () => navigator.clipboard && navigator.clipboard.writeText(code)
  }) : null), /*#__PURE__*/React.createElement("pre", {
    className: "u-code__pre"
  }, /*#__PURE__*/React.createElement("code", {
    dangerouslySetInnerHTML: {
      __html: html
    }
  })));
}
Object.assign(__ds_scope, { CodeBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/media/CodeBlock.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function Tabs({
  items = [],
  value,
  onChange,
  variant = 'pill',
  className = ''
}) {
  const active = value != null ? value : typeof items[0] === 'string' ? items[0] : items[0] && items[0].value;
  return /*#__PURE__*/React.createElement("div", {
    className: ['u-tabs', 'u-tabs--' + variant, className].filter(Boolean).join(' '),
    role: "tablist"
  }, items.map(it => {
    const v = typeof it === 'string' ? it : it.value;
    const l = typeof it === 'string' ? it : it.label;
    return /*#__PURE__*/React.createElement("button", {
      key: v,
      role: "tab",
      className: "u-tab",
      "aria-selected": v === active,
      onClick: () => onChange && onChange(v)
    }, l);
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/console/AgentView.jsx
try { (() => {
const {
  Button,
  IconButton,
  Badge,
  Tag,
  Avatar,
  Icon,
  Select,
  CodeBlock,
  Tooltip
} = window.UmbraDesignSystem_07b315;
const SEED = [{
  role: 'user',
  text: 'A customer says they were charged twice for the July invoice. What should the agent do?'
}, {
  role: 'agent',
  text: 'I checked the ledger for invoice NW-7741. There are two successful charges 4 seconds apart — the second is a client retry. I opened a refund for the duplicate and drafted a reply for approval.',
  tools: ['ledger.search', 'refunds.create', 'draft.reply']
}];
function Message({
  m
}) {
  const isUser = m.role === 'user';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      padding: '18px 0',
      borderBottom: '1px solid var(--hairline)'
    }
  }, isUser ? /*#__PURE__*/React.createElement(Avatar, {
    name: "Ada Ling",
    size: 26
  }) : /*#__PURE__*/React.createElement(Avatar, {
    name: "Umbra",
    size: 26,
    variant: "accent"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-body-sm)',
      fontWeight: 500
    }
  }, isUser ? 'Ada Ling' : 'Billing triage'), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--ink-tertiary)'
    }
  }, isUser ? '10:41' : '10:41'), !isUser ? /*#__PURE__*/React.createElement(Badge, {
    tone: "success",
    dot: true
  }, "Passed guardrails") : null), /*#__PURE__*/React.createElement("p", {
    className: "u-body-sm",
    style: {
      margin: 0,
      color: isUser ? 'var(--ink-muted)' : 'var(--ink)',
      textWrap: 'pretty'
    }
  }, m.text), m.tools ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 12,
      flexWrap: 'wrap'
    }
  }, m.tools.map(t => /*#__PURE__*/React.createElement(Tag, {
    key: t,
    mono: true
  }, t))) : null, !isUser ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 2,
      marginTop: 10
    }
  }, /*#__PURE__*/React.createElement(Tooltip, {
    label: "Re-run with the same input"
  }, /*#__PURE__*/React.createElement(IconButton, {
    icon: "rotate-ccw",
    size: "sm",
    label: "Re-run"
  })), /*#__PURE__*/React.createElement(Tooltip, {
    label: "Open trace"
  }, /*#__PURE__*/React.createElement(IconButton, {
    icon: "activity",
    size: "sm",
    label: "Trace"
  })), /*#__PURE__*/React.createElement(Tooltip, {
    label: "Save as eval case"
  }, /*#__PURE__*/React.createElement(IconButton, {
    icon: "flask-conical",
    size: "sm",
    label: "Save eval"
  }))) : null));
}
function AgentView({
  agent
}) {
  const [msgs, setMsgs] = React.useState(SEED);
  const [draft, setDraft] = React.useState('');
  const [busy, setBusy] = React.useState(false);
  const send = () => {
    if (!draft.trim()) return;
    setMsgs(m => [...m, {
      role: 'user',
      text: draft
    }]);
    setDraft('');
    setBusy(true);
    setTimeout(() => {
      setMsgs(m => [...m, {
        role: 'agent',
        text: 'Understood — I applied the same rule to the two other duplicated charges from July and logged all three refunds under one trace.',
        tools: ['ledger.search', 'refunds.create']
      }]);
      setBusy(false);
    }, 900);
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flex: 1,
      minHeight: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto',
      padding: '0 28px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 720,
      margin: '0 auto'
    }
  }, msgs.map((m, i) => /*#__PURE__*/React.createElement(Message, {
    key: i,
    m: m
  })), busy ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '18px 0',
      color: 'var(--ink-subtle)',
      font: 'var(--text-caption)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "loader",
    size: 13,
    style: {
      animation: 'u-spin 900ms linear infinite'
    }
  }), "generating\u2026") : null)), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid var(--hairline)',
      padding: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 720,
      margin: '0 auto',
      background: 'var(--surface-1)',
      border: '1px solid var(--hairline)',
      borderRadius: 'var(--radius-lg)',
      padding: 12
    }
  }, /*#__PURE__*/React.createElement("textarea", {
    className: "u-input",
    style: {
      border: 0,
      background: 'transparent',
      padding: 0,
      minHeight: 52,
      resize: 'none'
    },
    placeholder: 'Message ' + agent + '…',
    value: draft,
    onChange: e => setDraft(e.target.value),
    onKeyDown: e => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        send();
      }
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    mono: true
  }, "umbra-core"), /*#__PURE__*/React.createElement(Tag, null, "pii guardrail"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement(IconButton, {
    icon: "paperclip",
    size: "sm",
    label: "Attach"
  }), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    icon: "send",
    onClick: send,
    disabled: !draft.trim()
  }, "Send"))))), /*#__PURE__*/React.createElement("aside", {
    style: {
      width: 280,
      flex: 'none',
      borderLeft: '1px solid var(--hairline)',
      padding: 20,
      overflow: 'auto'
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "u-eyebrow",
    style: {
      margin: '0 0 12px'
    }
  }, "Configuration"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Select, {
    label: "Model",
    options: ['umbra-core', 'umbra-fast', 'umbra-reason']
  }), /*#__PURE__*/React.createElement(Select, {
    label: "Environment",
    options: ['production', 'preview/pr-482']
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    className: "u-label",
    style: {
      marginBottom: 6
    }
  }, "Tools"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 6
    }
  }, ['ledger.search', 'refunds.create', 'draft.reply'].map(t => /*#__PURE__*/React.createElement(Tag, {
    key: t,
    mono: true,
    onRemove: () => {}
  }, t)))), /*#__PURE__*/React.createElement("div", {
    style: {
      paddingTop: 14,
      borderTop: '1px solid var(--hairline)'
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "u-eyebrow",
    style: {
      margin: '0 0 10px'
    }
  }, "Last 24h"), [['Runs', '1,284'], ['p95 latency', '380ms'], ['Guardrail blocks', '3'], ['Spend', '$18.40']].map(([k, v]) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      font: 'var(--text-caption)',
      padding: '4px 0'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--ink-subtle)'
    }
  }, k), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      color: 'var(--ink-muted)'
    }
  }, v)))), /*#__PURE__*/React.createElement(CodeBlock, {
    filename: "revision 14",
    copyable: false,
    code: 'guardrails: ["pii", "tone"]\nretries: 2\ntimeout: 30s'
  }))));
}
Object.assign(window, {
  AgentView
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/console/AgentView.jsx", error: String((e && e.message) || e) }); }

// ui_kits/console/AppShell.jsx
try { (() => {
const {
  Icon,
  Avatar,
  Badge,
  IconButton,
  Tabs,
  Tooltip,
  Button
} = window.UmbraDesignSystem_07b315;
const NAV = [['layout-grid', 'Overview'], ['bot', 'Agents'], ['activity', 'Traces'], ['flask-conical', 'Evals'], ['settings', 'Settings']];
const AGENTS = ['Billing triage', 'Support digest', 'Release notes', 'Security intake'];
function Sidebar({
  nav,
  setNav,
  agent,
  setAgent
}) {
  return /*#__PURE__*/React.createElement("aside", {
    style: {
      width: 224,
      flex: 'none',
      borderRight: '1px solid var(--hairline)',
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--canvas)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 48,
      borderBottom: '1px solid var(--hairline)',
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '0 12px'
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: "Northwind",
    size: 22,
    variant: "accent"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-body-sm)',
      fontWeight: 500,
      flex: 1
    }
  }, "northwind"), /*#__PURE__*/React.createElement(Icon, {
    name: "chevrons-up-down",
    size: 13,
    style: {
      color: 'var(--ink-tertiary)'
    }
  })), /*#__PURE__*/React.createElement("nav", {
    style: {
      padding: 8,
      display: 'flex',
      flexDirection: 'column',
      gap: 2
    }
  }, NAV.map(([ic, label]) => /*#__PURE__*/React.createElement("button", {
    key: label,
    onClick: () => setNav(label),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 9,
      padding: '6px 8px',
      border: 0,
      borderRadius: 'var(--radius-sm)',
      cursor: 'pointer',
      font: 'var(--text-body-sm)',
      textAlign: 'left',
      background: nav === label ? 'var(--surface-2)' : 'transparent',
      color: nav === label ? 'var(--ink)' : 'var(--ink-subtle)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 13
  }), label))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 8px 8px',
      borderTop: '1px solid var(--hairline)',
      margin: '8px 0 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 8px 8px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "u-eyebrow"
  }, "Agents"), /*#__PURE__*/React.createElement(IconButton, {
    icon: "plus",
    size: "sm",
    label: "New agent"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2
    }
  }, AGENTS.map(a => /*#__PURE__*/React.createElement("button", {
    key: a,
    onClick: () => {
      setAgent(a);
      setNav('Agents');
    },
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '5px 8px',
      border: 0,
      borderRadius: 'var(--radius-sm)',
      cursor: 'pointer',
      font: 'var(--text-caption)',
      textAlign: 'left',
      background: agent === a ? 'var(--surface-2)' : 'transparent',
      color: agent === a ? 'var(--ink)' : 'var(--ink-subtle)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 5,
      height: 5,
      borderRadius: 9999,
      background: a === 'Release notes' ? 'var(--ink-tertiary)' : 'var(--success)'
    }
  }), a)))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid var(--hairline)',
      padding: 10,
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: "Ada Ling",
    size: 24
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-caption)',
      margin: 0,
      color: 'var(--ink)'
    }
  }, "Ada Ling"), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-caption)',
      margin: 0,
      color: 'var(--ink-tertiary)'
    }
  }, "Team plan")), /*#__PURE__*/React.createElement(Tooltip, {
    label: "Help & docs"
  }, /*#__PURE__*/React.createElement(IconButton, {
    icon: "circle-help",
    size: "sm",
    label: "Help"
  }))));
}
function TopBar({
  title,
  tabs,
  tab,
  setTab,
  right
}) {
  return /*#__PURE__*/React.createElement("header", {
    style: {
      borderBottom: '1px solid var(--hairline)',
      padding: '0 20px',
      display: 'flex',
      alignItems: 'center',
      gap: 20,
      height: 48,
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-body-sm)',
      fontWeight: 500
    }
  }, title), tabs ? /*#__PURE__*/React.createElement("div", {
    style: {
      alignSelf: 'stretch',
      display: 'flex',
      alignItems: 'flex-end'
    }
  }, /*#__PURE__*/React.createElement(Tabs, {
    variant: "underline",
    items: tabs,
    value: tab,
    onChange: setTab
  })) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), right);
}
Object.assign(window, {
  Sidebar,
  TopBar
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/console/AppShell.jsx", error: String((e && e.message) || e) }); }

// ui_kits/console/OverviewView.jsx
try { (() => {
const {
  Card,
  Badge,
  Tag,
  Button,
  Icon
} = window.UmbraDesignSystem_07b315;
const STATS = [['Runs today', '1,284', '+12%'], ['p95 latency', '380ms', '-40ms'], ['Guardrail blocks', '3', '—'], ['Spend today', '$18.40', '+$2.10']];
const ACTIVITY = [['Billing triage promoted to production', 'revision 14', 'success', '6m ago'], ['Eval suite passed on preview/pr-482', '142 cases', 'success', '24m ago'], ['Security intake blocked a run', 'pii guardrail', 'warning', '1h ago'], ['Release notes agent still in draft', 'no revision', 'neutral', '3h ago']];
function OverviewView() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto',
      padding: 28
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 12
    }
  }, STATS.map(([k, v, d]) => /*#__PURE__*/React.createElement(Card, {
    key: k,
    style: {
      padding: 18
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "u-card__eyebrow",
    style: {
      margin: '0 0 10px'
    }
  }, k), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-headline)',
      letterSpacing: 'var(--track-headline)',
      margin: 0
    }
  }, v), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--ink-tertiary)',
      margin: '6px 0 0',
      fontFamily: 'var(--font-mono)'
    }
  }, d, " vs yesterday")))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.4fr 1fr',
      gap: 16,
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement(Card, {
    flush: true
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 18px',
      borderBottom: '1px solid var(--hairline)',
      display: 'flex',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-body-sm)',
      fontWeight: 500
    }
  }, "Recent activity"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "tertiary",
    size: "sm",
    iconEnd: "arrow-right"
  }, "All events")), ACTIVITY.map(([title, meta, tone, when], i) => /*#__PURE__*/React.createElement("div", {
    key: title,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '13px 18px',
      borderBottom: i === ACTIVITY.length - 1 ? 'none' : '1px solid var(--hairline)'
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: tone,
    dot: true
  }, tone === 'success' ? 'ok' : tone === 'warning' ? 'blocked' : 'draft'), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-body-sm)',
      color: 'var(--ink)',
      flex: 1
    }
  }, title), /*#__PURE__*/React.createElement(Tag, {
    mono: true
  }, meta), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--ink-tertiary)',
      width: 60,
      textAlign: 'right'
    }
  }, when)))), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("p", {
    className: "u-card__eyebrow"
  }, "Latency, last 24h"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      gap: 4,
      height: 120,
      marginTop: 8
    }
  }, [38, 44, 30, 52, 61, 48, 40, 57, 72, 66, 51, 44, 39, 47, 58, 63, 55, 42, 36, 49].map((h, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      flex: 1,
      height: h + '%',
      background: i === 8 ? 'var(--accent)' : 'var(--surface-4)',
      borderRadius: 2
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      font: 'var(--text-caption)',
      color: 'var(--ink-tertiary)',
      marginTop: 10,
      fontFamily: 'var(--font-mono)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "00:00"), /*#__PURE__*/React.createElement("span", null, "12:00"), /*#__PURE__*/React.createElement("span", null, "now")))));
}
Object.assign(window, {
  OverviewView
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/console/OverviewView.jsx", error: String((e && e.message) || e) }); }

// ui_kits/console/SettingsView.jsx
try { (() => {
const {
  Button,
  Card,
  Input,
  Select,
  Switch,
  Checkbox,
  Radio,
  Dialog,
  Toast,
  Badge
} = window.UmbraDesignSystem_07b315;
function SettingsView() {
  const [confirm, setConfirm] = React.useState(false);
  const [toast, setToast] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto',
      padding: '28px 28px 64px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 640,
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("h3", {
    className: "u-card__title"
  }, "Workspace"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Name",
    defaultValue: "Northwind"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Slug",
    defaultValue: "northwind",
    hint: "Used in URLs and the API."
  }), /*#__PURE__*/React.createElement(Select, {
    label: "Default model",
    options: ['umbra-core', 'umbra-fast', 'umbra-reason']
  }))), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("h3", {
    className: "u-card__title"
  }, "Runtime"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement(Switch, {
    label: "Stream tokens to the client",
    defaultChecked: true
  }), /*#__PURE__*/React.createElement(Switch, {
    label: "Retain traces for 30 days",
    defaultChecked: true
  }), /*#__PURE__*/React.createElement(Switch, {
    label: "Block deploys when evals fail",
    defaultChecked: true
  }), /*#__PURE__*/React.createElement(Switch, {
    label: "Share anonymised failures with support"
  }))), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("h3", {
    className: "u-card__title"
  }, "Guardrails"), /*#__PURE__*/React.createElement("p", {
    className: "u-card__body",
    style: {
      marginBottom: 16
    }
  }, "Checks run before and after every generation."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Checkbox, {
    label: "PII redaction",
    defaultChecked: true
  }), /*#__PURE__*/React.createElement(Checkbox, {
    label: "Tone and policy review",
    defaultChecked: true
  }), /*#__PURE__*/React.createElement(Checkbox, {
    label: "Prompt-injection screen"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 20,
      marginTop: 20,
      paddingTop: 16,
      borderTop: '1px solid var(--hairline)'
    }
  }, /*#__PURE__*/React.createElement(Radio, {
    name: "onfail",
    label: "Block the run",
    defaultChecked: true
  }), /*#__PURE__*/React.createElement(Radio, {
    name: "onfail",
    label: "Flag and continue"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 20
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    onClick: () => setToast(true)
  }, "Save changes"))), /*#__PURE__*/React.createElement(Card, {
    style: {
      borderColor: 'rgba(229,72,77,0.35)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("h3", {
    className: "u-card__title",
    style: {
      margin: 0
    }
  }, "Danger zone"), /*#__PURE__*/React.createElement(Badge, {
    tone: "danger"
  }, "Irreversible")), /*#__PURE__*/React.createElement("p", {
    className: "u-card__body",
    style: {
      margin: '10px 0 16px'
    }
  }, "Deleting the workspace removes every agent, trace and eval case."), /*#__PURE__*/React.createElement(Button, {
    variant: "danger",
    size: "sm",
    icon: "trash-2",
    onClick: () => setConfirm(true)
  }, "Delete workspace"))), /*#__PURE__*/React.createElement(Dialog, {
    open: confirm,
    title: "Delete northwind?",
    description: "This removes 4 agents, 128k traces and every eval case. Type the workspace slug to confirm.",
    onClose: () => setConfirm(false),
    footer: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
      variant: "tertiary",
      size: "sm",
      onClick: () => setConfirm(false)
    }, "Cancel"), /*#__PURE__*/React.createElement(Button, {
      variant: "danger",
      size: "sm",
      onClick: () => setConfirm(false)
    }, "Delete forever"))
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement(Input, {
    placeholder: "northwind"
  }))), toast ? /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      bottom: 20,
      right: 20,
      zIndex: 80
    }
  }, /*#__PURE__*/React.createElement(Toast, {
    tone: "success",
    title: "Settings saved",
    description: "Guardrail policy applied to 4 agents.",
    onDismiss: () => setToast(false)
  })) : null);
}
Object.assign(window, {
  SettingsView
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/console/SettingsView.jsx", error: String((e && e.message) || e) }); }

// ui_kits/console/SignIn.jsx
try { (() => {
const {
  Button,
  Card,
  Input,
  Icon
} = window.UmbraDesignSystem_07b315;
function SignIn({
  onSignIn
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: '100vh',
      display: 'grid',
      placeItems: 'center',
      padding: 24,
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: -200,
      left: '50%',
      width: 700,
      height: 420,
      transform: 'translateX(-50%)',
      background: 'radial-gradient(closest-side, rgba(110,92,246,0.22), transparent 70%)',
      filter: 'blur(40px)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 360,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      font: '600 22px/1 var(--font-display)',
      letterSpacing: '-0.9px',
      textAlign: 'center',
      margin: '0 0 8px'
    }
  }, "Umbra"), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body-sm)',
      color: 'var(--ink-subtle)',
      textAlign: 'center',
      margin: '0 0 24px'
    }
  }, "Sign in to your workspace"), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    icon: "building-2",
    block: true
  }, "Continue with SSO"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      color: 'var(--ink-tertiary)',
      font: 'var(--text-caption)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      height: 1,
      background: 'var(--hairline)'
    }
  }), "or", /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      height: 1,
      background: 'var(--hairline)'
    }
  })), /*#__PURE__*/React.createElement(Input, {
    label: "Work email",
    placeholder: "you@acme.com",
    defaultValue: "ada@northwind.dev"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Password",
    type: "password",
    defaultValue: "\xB7\xB7\xB7\xB7\xB7\xB7\xB7\xB7\xB7\xB7\xB7\xB7"
  }), /*#__PURE__*/React.createElement(Button, {
    block: true,
    onClick: onSignIn,
    iconEnd: "arrow-right"
  }, "Sign in"))), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--ink-tertiary)',
      textAlign: 'center',
      marginTop: 16
    }
  }, "No account? ", /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: 'var(--accent-hover)'
    }
  }, "Create a workspace"))));
}
Object.assign(window, {
  SignIn
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/console/SignIn.jsx", error: String((e && e.message) || e) }); }

// ui_kits/console/TracesView.jsx
try { (() => {
const {
  Badge,
  Tag,
  Icon,
  IconButton,
  Input,
  Button,
  Card
} = window.UmbraDesignSystem_07b315;
const RUNS = [['run_8f21ac', 'Billing triage', 'Passed', 'success', '1.4s', '$0.014', '10:41:02'], ['run_8f2199', 'Support digest', 'Passed', 'success', '0.9s', '$0.006', '10:38:55'], ['run_8f2181', 'Security intake', 'Blocked', 'warning', '2.2s', '$0.021', '10:31:10'], ['run_8f2172', 'Billing triage', 'Failed', 'danger', '30.0s', '$0.048', '10:22:47'], ['run_8f2160', 'Release notes', 'Passed', 'success', '3.1s', '$0.033', '09:58:04']];
const SPANS = [['agent.plan', 8, 22], ['ledger.search', 26, 34], ['model.generate', 58, 30], ['refunds.create', 88, 8]];
function TracesView() {
  const [sel, setSel] = React.useState('run_8f21ac');
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      minHeight: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0,
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      padding: '12px 20px',
      borderBottom: '1px solid var(--hairline)',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 260
    }
  }, /*#__PURE__*/React.createElement(Input, {
    placeholder: "Filter runs\u2026"
  })), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "sm",
    icon: "filter"
  }, "Status"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "sm",
    icon: "clock"
  }, "Last 24h"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement(IconButton, {
    icon: "refresh-cw",
    label: "Refresh"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      overflow: 'auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '150px 1fr 110px 70px 70px 80px',
      padding: '10px 20px',
      font: 'var(--text-caption)',
      color: 'var(--ink-subtle)',
      borderBottom: '1px solid var(--hairline)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "Run"), /*#__PURE__*/React.createElement("span", null, "Agent"), /*#__PURE__*/React.createElement("span", null, "Status"), /*#__PURE__*/React.createElement("span", null, "Latency"), /*#__PURE__*/React.createElement("span", null, "Cost"), /*#__PURE__*/React.createElement("span", null, "Time")), RUNS.map(([id, agent, status, tone, lat, cost, time]) => /*#__PURE__*/React.createElement("div", {
    key: id,
    onClick: () => setSel(id),
    style: {
      display: 'grid',
      gridTemplateColumns: '150px 1fr 110px 70px 70px 80px',
      alignItems: 'center',
      padding: '11px 20px',
      borderBottom: '1px solid var(--hairline)',
      cursor: 'pointer',
      background: sel === id ? 'var(--surface-1)' : 'transparent',
      font: 'var(--text-caption)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      color: sel === id ? 'var(--ink)' : 'var(--ink-muted)'
    }
  }, id), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--ink-muted)'
    }
  }, agent), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement(Badge, {
    tone: tone,
    dot: true
  }, status)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      color: 'var(--ink-subtle)'
    }
  }, lat), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      color: 'var(--ink-subtle)'
    }
  }, cost), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      color: 'var(--ink-tertiary)'
    }
  }, time))))), /*#__PURE__*/React.createElement("aside", {
    style: {
      width: 320,
      flex: 'none',
      borderLeft: '1px solid var(--hairline)',
      padding: 20,
      overflow: 'auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    mono: true
  }, sel), /*#__PURE__*/React.createElement(Badge, {
    tone: "success",
    dot: true
  }, "Passed")), /*#__PURE__*/React.createElement("p", {
    className: "u-eyebrow",
    style: {
      margin: '24px 0 10px'
    }
  }, "Span waterfall"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, SPANS.map(([name, left, width]) => /*#__PURE__*/React.createElement("div", {
    key: name
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      font: 'var(--text-caption)',
      color: 'var(--ink-subtle)',
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)'
    }
  }, name), /*#__PURE__*/React.createElement("span", null, Math.round(width * 14), "ms")), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 6,
      background: 'var(--surface-2)',
      borderRadius: 9999,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: left + '%',
      width: width + '%',
      top: 0,
      bottom: 0,
      background: 'var(--accent)',
      borderRadius: 9999
    }
  }))))), /*#__PURE__*/React.createElement("p", {
    className: "u-eyebrow",
    style: {
      margin: '24px 0 10px'
    }
  }, "Metadata"), [['Model', 'umbra-core'], ['Environment', 'production'], ['Tokens', '1,842 in / 311 out'], ['Revision', '14'], ['Guardrails', 'pii, tone']].map(([k, v]) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      font: 'var(--text-caption)',
      padding: '5px 0',
      borderBottom: '1px solid var(--hairline)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--ink-subtle)'
    }
  }, k), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      color: 'var(--ink-muted)'
    }
  }, v)))));
}
Object.assign(window, {
  TracesView
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/console/TracesView.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/ChangelogPage.jsx
try { (() => {
const {
  Badge,
  Tag,
  Icon
} = window.UmbraDesignSystem_07b315;
const ENTRIES = [['3.4', 'Aug 12, 2026', 'Eval gating on preview branches', 'Preview environments now run the full eval suite before a promote is allowed. Failures link straight to the offending trace.', ['Evals', 'Environments'], 'accent'], ['3.3', 'Jul 29, 2026', 'Cost attribution per tool call', 'Traces break spend down by tool call, not just by run. Budgets can now be set per team and per agent.', ['Traces', 'Gateway'], 'neutral'], ['3.2', 'Jul 08, 2026', 'Guardrail policy editor', 'Write pre- and post-generation checks in the console, version them, and roll back without a deploy.', ['Guardrails'], 'neutral'], ['3.1', 'Jun 20, 2026', 'Provider failover', 'The gateway retries across providers on 5xx and rate limits, keeping the trace as a single run.', ['Gateway'], 'neutral']];
function ChangelogPage() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 760,
      margin: '0 auto',
      padding: '80px 24px 96px'
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "u-eyebrow",
    style: {
      margin: 0
    }
  }, "Changelog"), /*#__PURE__*/React.createElement("h1", {
    className: "u-display-md",
    style: {
      margin: '12px 0 8px'
    }
  }, "What we shipped"), /*#__PURE__*/React.createElement("p", {
    className: "u-body",
    style: {
      color: 'var(--ink-subtle)'
    }
  }, "Every release, in order. Subscribe for the weekly digest."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 40
    }
  }, ENTRIES.map(([v, date, title, body, tags, tone]) => /*#__PURE__*/React.createElement("article", {
    key: v,
    style: {
      padding: '24px 0',
      borderBottom: '1px solid var(--hairline)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    mono: true
  }, "v", v), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--ink-tertiary)'
    }
  }, date), tone === 'accent' ? /*#__PURE__*/React.createElement(Badge, {
    tone: "accent"
  }, "Latest") : null), /*#__PURE__*/React.createElement("h2", {
    className: "u-card-title",
    style: {
      margin: '12px 0 8px'
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    className: "u-body",
    style: {
      color: 'var(--ink-subtle)',
      margin: 0,
      textWrap: 'pretty'
    }
  }, body), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 16
    }
  }, tags.map(t => /*#__PURE__*/React.createElement(Tag, {
    key: t
  }, t)))))));
}
Object.assign(window, {
  ChangelogPage
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/ChangelogPage.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/HomePage.jsx
try { (() => {
const {
  Button,
  Card,
  Badge,
  Tag,
  CodeBlock,
  Icon,
  Avatar
} = window.UmbraDesignSystem_07b315;
const FEATURES = [['bot', 'Agents', 'Define behaviour once, run it on every model. Versioned revisions, instant rollback.'], ['activity', 'Traces', 'Every tool call, token and retry on one timeline. Filter by latency, cost or failure.'], ['flask-conical', 'Evals', 'Freeze a failure as a test case. Regressions block the deploy, not the customer.'], ['shield', 'Guardrails', 'Policy checks run before and after generation, with a full audit trail.'], ['gauge', 'Gateway', 'One endpoint, provider failover, per-team budgets and rate limits.'], ['git-branch', 'Environments', 'Preview branches per pull request. Promote when the evals are green.']];
function Section({
  children,
  pad = 96
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: `${pad}px 24px`
    }
  }, children);
}
function HomePage() {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      overflow: 'hidden',
      borderBottom: '1px solid var(--hairline)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: -260,
      left: '50%',
      width: 900,
      height: 500,
      transform: 'translateX(-50%)',
      background: 'radial-gradient(closest-side, rgba(110,92,246,0.30), transparent 70%)',
      filter: 'blur(40px)',
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement(Section, {
    pad: 80
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      textAlign: 'center',
      maxWidth: 780,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      marginBottom: 24
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "accent"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 11
  }), "Umbra 3 is out")), /*#__PURE__*/React.createElement("h1", {
    className: "u-display-lg",
    style: {
      margin: 0
    }
  }, "Ship agents you can actually trust"), /*#__PURE__*/React.createElement("p", {
    className: "u-body-lg",
    style: {
      color: 'var(--ink-subtle)',
      maxWidth: 560,
      margin: '20px auto 0',
      textWrap: 'pretty'
    }
  }, "Umbra is the platform for building, evaluating and operating AI agents \u2014 with the traces, evals and guardrails production work demands."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      justifyContent: 'center',
      marginTop: 32
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    iconEnd: "arrow-right"
  }, "Start building"), /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    variant: "secondary"
  }, "Book a walkthrough")), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--ink-tertiary)',
      marginTop: 16
    }
  }, "Free for two seats. No credit card.")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 64
    }
  }, /*#__PURE__*/React.createElement(Card, {
    variant: "screenshot",
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(ProductCapture, null))))), /*#__PURE__*/React.createElement(Section, {
    pad: 48
  }, /*#__PURE__*/React.createElement("p", {
    className: "u-eyebrow",
    style: {
      textAlign: 'center',
      margin: 0
    }
  }, "Trusted by engineering teams at"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      gap: 48,
      flexWrap: 'wrap',
      marginTop: 24,
      color: 'var(--ink-tertiary)'
    }
  }, ['NORTHWIND', 'Lumen', 'Fieldwork', 'Arcpoint', 'Verity', 'Tessellate'].map(n => /*#__PURE__*/React.createElement("span", {
    key: n,
    style: {
      font: '500 15px/1 var(--font-display)',
      letterSpacing: '-0.3px'
    }
  }, n)))), /*#__PURE__*/React.createElement(Section, null, /*#__PURE__*/React.createElement("p", {
    className: "u-eyebrow",
    style: {
      margin: 0
    }
  }, "Platform"), /*#__PURE__*/React.createElement("h2", {
    className: "u-display-md",
    style: {
      margin: '12px 0 0',
      maxWidth: 560
    }
  }, "Everything between a prompt and production"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 16,
      marginTop: 40
    }
  }, FEATURES.map(([ic, title, body]) => /*#__PURE__*/React.createElement(Card, {
    key: title,
    interactive: true
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 18,
    style: {
      color: 'var(--accent-hover)',
      marginBottom: 14
    }
  }), /*#__PURE__*/React.createElement("h3", {
    className: "u-card__title"
  }, title), /*#__PURE__*/React.createElement("p", {
    className: "u-card__body"
  }, body))))), /*#__PURE__*/React.createElement(Section, {
    pad: 0
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 48,
      alignItems: 'center',
      padding: '96px 0'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    className: "u-eyebrow",
    style: {
      margin: 0
    }
  }, "SDK"), /*#__PURE__*/React.createElement("h2", {
    className: "u-display-md",
    style: {
      margin: '12px 0 16px'
    }
  }, "Four lines to a traced run"), /*#__PURE__*/React.createElement("p", {
    className: "u-body",
    style: {
      color: 'var(--ink-subtle)',
      maxWidth: 420
    }
  }, "Typed SDKs for TypeScript and Python. Runs stream by default, and every call lands in your trace view with cost and latency attached."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 20
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    mono: true
  }, "@umbra/sdk"), /*#__PURE__*/React.createElement(Tag, {
    mono: true
  }, "umbra-py"))), /*#__PURE__*/React.createElement(CodeBlock, {
    filename: "triage.ts",
    code: 'import { umbra } from "@umbra/sdk"\n\n// every run is traced and billed to the team budget\nconst run = await umbra.agents.run("triage", {\n  input: ticket.body,\n  guardrails: ["pii", "tone"]\n})\n\nconsole.log(run.output, run.trace.url)'
  }))), /*#__PURE__*/React.createElement(Section, {
    pad: 0
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 16,
      paddingBottom: 96
    }
  }, [['We moved from three notebooks and a spreadsheet to one platform. Evals now gate every deploy, and nobody argues about whether a change helped.', 'Ada Ling', 'Staff engineer, Northwind'], ['The trace view paid for itself the first week. We found a retry loop that was quietly doubling our inference bill.', 'Marcus Oyelaran', 'Head of platform, Lumen']].map(([q, n, r]) => /*#__PURE__*/React.createElement(Card, {
    key: n,
    style: {
      padding: 32
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "u-body-lg",
    style: {
      margin: 0,
      color: 'var(--ink-muted)',
      textWrap: 'pretty'
    }
  }, "\u201C", q, "\u201D"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      marginTop: 24
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: n,
    size: 36
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body-sm)',
      margin: 0
    }
  }, n), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--ink-tertiary)',
      margin: 0
    }
  }, r))))))), /*#__PURE__*/React.createElement(Section, {
    pad: 0
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 96
    }
  }, /*#__PURE__*/React.createElement(Card, {
    style: {
      padding: 48,
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    className: "u-headline",
    style: {
      margin: 0
    }
  }, "Put your first agent in production today"), /*#__PURE__*/React.createElement("p", {
    className: "u-body",
    style: {
      color: 'var(--ink-subtle)',
      margin: '12px 0 24px'
    }
  }, "Two seats free, forever. Bring your own keys or use the gateway."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "lg"
  }, "Start building"), /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    variant: "tertiary",
    iconEnd: "arrow-up-right"
  }, "Read the docs"))))));
}
Object.assign(window, {
  HomePage
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/HomePage.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/PricingPage.jsx
try { (() => {
const {
  Button,
  Card,
  Tabs,
  Badge,
  Icon
} = window.UmbraDesignSystem_07b315;
const TIERS = [['Free', {
  Monthly: '$0',
  Annual: '$0'
}, 'For a first agent and a weekend spike.', ['2 seats', '1 environment', '10k traced runs / mo', 'Community support'], 'secondary'], ['Team', {
  Monthly: '$24',
  Annual: '$19'
}, 'For product teams shipping agents weekly.', ['Unlimited seats', 'Preview environments', '1M traced runs / mo', 'Eval gating on deploy', 'Email support'], 'primary'], ['Enterprise', {
  Monthly: 'Custom',
  Annual: 'Custom'
}, 'For regulated teams and private deployments.', ['SSO + SCIM', 'Private gateway region', 'Audit log export', 'Custom guardrail policies', 'Dedicated engineer'], 'secondary']];
const MATRIX = [['Traced runs', '10k / mo', '1M / mo', 'Unlimited'], ['Environments', '1', 'Unlimited', 'Unlimited'], ['Eval gating', '—', 'Yes', 'Yes'], ['Guardrail policies', 'Defaults', 'Custom', 'Custom + review'], ['Data retention', '7 days', '30 days', 'Configurable'], ['Support', 'Community', 'Email', 'Dedicated']];
function PricingPage() {
  const [cycle, setCycle] = React.useState('Annual');
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '80px 24px 96px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "u-eyebrow",
    style: {
      margin: 0
    }
  }, "Pricing"), /*#__PURE__*/React.createElement("h1", {
    className: "u-display-md",
    style: {
      margin: '12px 0 16px'
    }
  }, "Priced per seat, not per surprise"), /*#__PURE__*/React.createElement("p", {
    className: "u-body",
    style: {
      color: 'var(--ink-subtle)',
      maxWidth: 480,
      margin: '0 auto'
    }
  }, "Traced runs are included at every tier. Inference is billed at cost through the gateway."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      marginTop: 28,
      padding: 3,
      border: '1px solid var(--hairline)',
      borderRadius: 9999
    }
  }, /*#__PURE__*/React.createElement(Tabs, {
    items: ['Monthly', 'Annual'],
    value: cycle,
    onChange: setCycle
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 16,
      marginTop: 40,
      alignItems: 'start'
    }
  }, TIERS.map(([name, price, blurb, feats, cta]) => /*#__PURE__*/React.createElement(Card, {
    key: name,
    variant: cta === 'primary' ? 'featured' : 'default'
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("h2", {
    className: "u-card__title",
    style: {
      margin: 0
    }
  }, name), cta === 'primary' ? /*#__PURE__*/React.createElement(Badge, {
    tone: "accent"
  }, "Recommended") : null), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-headline)',
      letterSpacing: 'var(--track-headline)',
      margin: '16px 0 4px'
    }
  }, price[cycle], /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--ink-tertiary)'
    }
  }, price[cycle].startsWith('$') && price[cycle] !== '$0' ? ' / seat / mo' : '')), /*#__PURE__*/React.createElement("p", {
    className: "u-card__body",
    style: {
      marginBottom: 20
    }
  }, blurb), /*#__PURE__*/React.createElement(Button, {
    variant: cta,
    block: true
  }, name === 'Enterprise' ? 'Contact sales' : 'Start with ' + name), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      marginTop: 20,
      paddingTop: 20,
      borderTop: '1px solid var(--hairline)'
    }
  }, feats.map(ft => /*#__PURE__*/React.createElement("div", {
    key: ft,
    style: {
      display: 'flex',
      gap: 8,
      alignItems: 'center',
      font: 'var(--text-body-sm)',
      color: 'var(--ink-muted)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 13,
    style: {
      color: 'var(--accent-hover)'
    }
  }), ft)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 64
    }
  }, /*#__PURE__*/React.createElement("h2", {
    className: "u-card-title",
    style: {
      margin: '0 0 16px'
    }
  }, "Compare tiers"), /*#__PURE__*/React.createElement(Card, {
    flush: true
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.6fr 1fr 1fr 1fr',
      font: 'var(--text-caption)',
      color: 'var(--ink-subtle)',
      padding: '12px 20px',
      borderBottom: '1px solid var(--hairline)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "Capability"), /*#__PURE__*/React.createElement("span", null, "Free"), /*#__PURE__*/React.createElement("span", null, "Team"), /*#__PURE__*/React.createElement("span", null, "Enterprise")), MATRIX.map((row, i) => /*#__PURE__*/React.createElement("div", {
    key: row[0],
    style: {
      display: 'grid',
      gridTemplateColumns: '1.6fr 1fr 1fr 1fr',
      font: 'var(--text-body-sm)',
      color: 'var(--ink-muted)',
      padding: '14px 20px',
      borderBottom: i === MATRIX.length - 1 ? 'none' : '1px solid var(--hairline)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--ink)'
    }
  }, row[0]), /*#__PURE__*/React.createElement("span", null, row[1]), /*#__PURE__*/React.createElement("span", null, row[2]), /*#__PURE__*/React.createElement("span", null, row[3]))))));
}
Object.assign(window, {
  PricingPage
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/PricingPage.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/ProductCapture.jsx
try { (() => {
const {
  Badge,
  Tag,
  Avatar,
  Icon
} = window.UmbraDesignSystem_07b315;
const ROWS = [['Route billing questions to finance', 'Live', 'success', 'umbra-core', '380ms'], ['Summarise support threads nightly', 'Live', 'success', 'umbra-fast', '210ms'], ['Draft release notes from commits', 'Draft', 'neutral', 'umbra-reason', '—'], ['Classify inbound security reports', 'Degraded', 'warning', 'umbra-core', '1.9s']];

/** In-page recreation of the console, used as the marketing "product screenshot". */
function ProductCapture({
  height = 340
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      height,
      background: 'var(--canvas)',
      border: '1px solid var(--hairline)',
      borderRadius: 'var(--radius-md)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("aside", {
    style: {
      width: 168,
      borderRight: '1px solid var(--hairline)',
      padding: 12,
      display: 'flex',
      flexDirection: 'column',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '4px 6px 12px'
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: "Acme Research",
    size: 20,
    variant: "accent"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--ink-muted)'
    }
  }, "acme-research")), [['layout-grid', 'Overview'], ['bot', 'Agents'], ['activity', 'Traces'], ['flask-conical', 'Evals'], ['settings', 'Settings']].map(([ic, l], i) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '5px 6px',
      borderRadius: 'var(--radius-sm)',
      background: i === 1 ? 'var(--surface-2)' : 'transparent',
      color: i === 1 ? 'var(--ink)' : 'var(--ink-subtle)',
      font: 'var(--text-caption)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 12
  }), l))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 40,
      borderBottom: '1px solid var(--hairline)',
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '0 14px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-body-sm)',
      fontWeight: 500
    }
  }, "Agents"), /*#__PURE__*/React.createElement(Badge, {
    tone: "accent"
  }, "4 active"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement(Tag, {
    mono: true
  }, "p95 420ms")), ROWS.map(([name, status, tone, model, lat]) => /*#__PURE__*/React.createElement("div", {
    key: name,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '11px 14px',
      borderBottom: '1px solid var(--hairline)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "bot",
    size: 13,
    style: {
      color: 'var(--ink-tertiary)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--ink)',
      flex: 1,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, name), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      fontFamily: 'var(--font-mono)',
      color: 'var(--ink-tertiary)'
    }
  }, model), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      fontFamily: 'var(--font-mono)',
      color: 'var(--ink-subtle)',
      width: 48,
      textAlign: 'right'
    }
  }, lat), /*#__PURE__*/React.createElement(Badge, {
    tone: tone,
    dot: true
  }, status)))));
}
Object.assign(window, {
  ProductCapture
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/ProductCapture.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/SiteFooter.jsx
try { (() => {
const {
  Icon
} = window.UmbraDesignSystem_07b315;
const COLS = [['Product', ['Agents', 'Evals', 'Traces', 'Gateway', 'Changelog']], ['Developers', ['Documentation', 'SDK reference', 'Status', 'Security']], ['Company', ['About', 'Careers', 'Customers', 'Contact sales']]];
function SiteFooter() {
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      borderTop: '1px solid var(--hairline)',
      padding: '64px 24px',
      background: 'var(--canvas)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: '1.4fr repeat(3, 1fr)',
      gap: 32
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    style: {
      font: '600 18px/1 var(--font-display)',
      letterSpacing: '-0.7px',
      margin: 0
    }
  }, "Umbra"), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--ink-tertiary)',
      marginTop: 12,
      maxWidth: 220
    }
  }, "The agent platform for teams that ship. \xA9 2026 Umbra Labs.")), COLS.map(([head, items]) => /*#__PURE__*/React.createElement("div", {
    key: head
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--ink-subtle)',
      margin: '0 0 12px'
    }
  }, head), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, items.map(i => /*#__PURE__*/React.createElement("a", {
    key: i,
    href: "#",
    style: {
      font: 'var(--text-caption)',
      color: 'var(--ink-tertiary)'
    }
  }, i)))))));
}
Object.assign(window, {
  SiteFooter
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/SiteFooter.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/TopNav.jsx
try { (() => {
const {
  Button,
  Icon
} = window.UmbraDesignSystem_07b315;
function TopNav({
  route,
  go
}) {
  const links = [['home', 'Product'], ['pricing', 'Pricing'], ['changelog', 'Changelog']];
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 20,
      height: 56,
      borderBottom: '1px solid var(--hairline)',
      background: 'rgba(8,9,10,0.72)',
      backdropFilter: 'blur(12px)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '0 24px',
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      gap: 32
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      go('home');
    },
    style: {
      font: '600 18px/1 var(--font-display)',
      letterSpacing: '-0.7px',
      color: 'var(--ink)'
    }
  }, "Umbra"), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 4,
      flex: 1
    }
  }, links.map(([r, l]) => /*#__PURE__*/React.createElement("a", {
    key: r,
    href: "#",
    onClick: e => {
      e.preventDefault();
      go(r);
    },
    style: {
      font: 'var(--text-body-sm)',
      padding: '6px 10px',
      borderRadius: 'var(--radius-md)',
      color: route === r ? 'var(--ink)' : 'var(--ink-subtle)'
    }
  }, l)), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      font: 'var(--text-body-sm)',
      padding: '6px 10px',
      color: 'var(--ink-subtle)'
    }
  }, "Docs")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      font: 'var(--text-body-sm)',
      color: 'var(--ink-subtle)'
    }
  }, "Sign in"), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    iconEnd: "arrow-right"
  }, "Get started"))));
}
Object.assign(window, {
  TopNav
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/TopNav.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.CodeBlock = __ds_scope.CodeBlock;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
