(function() {
  if (window.__cssPicker) {
    window.__cssPicker.destroy();
    delete window.__cssPicker;
    return;
  }

  const state = { hoveredEl: null, selectedEl: null, isActive: true };

  const styles = document.createElement('style');
  styles.id = '__css-picker-styles';
  styles.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&display=swap');

    .__picker-highlight {
      outline: 1px dashed #0f0 !important;
      outline-offset: 2px !important;
      cursor: crosshair !important;
    }

    .__picker-selected {
      outline: 1px solid #0f0 !important;
      outline-offset: 2px !important;
    }

    .__picker-panel {
      position: fixed;
      bottom: 12px;
      right: 12px;
      width: 420px;
      max-height: calc(100vh - 24px);
      background: rgba(0, 0, 0, 0.95);
      border: 1px solid #333;
      font-family: 'IBM Plex Mono', monospace;
      font-size: 11px;
      color: #888;
      z-index: 2147483647;
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }

    .__picker-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 8px 12px;
      background: #111;
      border-bottom: 1px solid #333;
      flex-shrink: 0;
    }

    .__picker-title {
      color: #0f0;
      font-size: 10px;
      letter-spacing: 0.05em;
    }

    .__picker-title::before {
      content: '> ';
      opacity: 0.5;
    }

    .__picker-close {
      background: none;
      border: 1px solid #333;
      color: #666;
      width: 20px;
      height: 20px;
      cursor: pointer;
      font-family: inherit;
      font-size: 12px;
      line-height: 1;
    }

    .__picker-close:hover {
      color: #f00;
      border-color: #f00;
    }

    .__picker-body {
      padding: 12px;
      overflow-y: auto;
      flex: 1;
    }

    .__picker-section {
      margin-bottom: 12px;
    }

    .__picker-section:last-child {
      margin-bottom: 0;
    }

    .__picker-label {
      color: #555;
      font-size: 9px;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      margin-bottom: 4px;
    }

    .__picker-value {
      color: #0f0;
      word-break: break-all;
      line-height: 1.4;
    }

    .__picker-value.dim {
      color: #666;
    }

    .__picker-row {
      display: flex;
      gap: 16px;
      margin-bottom: 8px;
    }

    .__picker-row > div {
      flex: 1;
    }

    .__picker-tag {
      display: inline-block;
      background: #1a1a1a;
      border: 1px solid #333;
      padding: 2px 6px;
      margin: 2px 4px 2px 0;
      font-size: 10px;
    }

    .__picker-tag.class {
      color: #0af;
    }

    .__picker-tag.attr {
      color: #fa0;
    }

    .__picker-styles-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4px 12px;
    }

    .__picker-style-item {
      display: flex;
      justify-content: space-between;
      padding: 2px 0;
      border-bottom: 1px solid #1a1a1a;
    }

    .__picker-style-key {
      color: #666;
    }

    .__picker-style-val {
      color: #0f0;
      text-align: right;
    }

    .__picker-color-swatch {
      display: inline-block;
      width: 10px;
      height: 10px;
      border: 1px solid #333;
      margin-right: 4px;
      vertical-align: middle;
    }

    .__picker-textarea {
      width: 100%;
      height: 48px;
      background: #0a0a0a;
      border: 1px solid #333;
      padding: 8px;
      color: #0f0;
      font-family: inherit;
      font-size: 11px;
      resize: none;
      outline: none;
    }

    .__picker-textarea:focus {
      border-color: #0f0;
    }

    .__picker-textarea::placeholder {
      color: #444;
    }

    .__picker-actions {
      display: flex;
      gap: 8px;
      margin-top: 8px;
    }

    .__picker-btn {
      flex: 1;
      padding: 8px;
      background: #111;
      border: 1px solid #333;
      color: #888;
      font-family: inherit;
      font-size: 10px;
      cursor: pointer;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .__picker-btn:hover {
      background: #1a1a1a;
      color: #fff;
      border-color: #555;
    }

    .__picker-btn-primary {
      border-color: #0f0;
      color: #0f0;
    }

    .__picker-btn-primary:hover {
      background: #0f0;
      color: #000;
    }

    .__picker-toast {
      position: fixed;
      bottom: 60px;
      left: 50%;
      transform: translateX(-50%) translateY(10px);
      background: #000;
      border: 1px solid #0f0;
      color: #0f0;
      padding: 8px 16px;
      font-family: 'IBM Plex Mono', monospace;
      font-size: 11px;
      z-index: 2147483647;
      opacity: 0;
      transition: all 0.15s;
    }

    .__picker-toast.show {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }

    .__picker-hint {
      position: fixed;
      top: 12px;
      left: 50%;
      transform: translateX(-50%);
      background: rgba(0, 0, 0, 0.9);
      border: 1px solid #333;
      color: #888;
      padding: 8px 12px;
      font-family: 'IBM Plex Mono', monospace;
      font-size: 11px;
      z-index: 2147483647;
    }

    .__picker-hint kbd {
      color: #0f0;
      margin: 0 2px;
    }

    .__picker-path {
      color: #555;
      font-size: 10px;
      word-break: break-all;
    }

    .__picker-path span {
      color: #0f0;
    }
  `;
  document.head.appendChild(styles);

  function getSelector(el) {
    if (el.id) return `#${el.id}`;
    const parts = [];
    let current = el;
    while (current && current !== document.body && parts.length < 4) {
      let sel = current.tagName.toLowerCase();
      if (current.id) {
        parts.unshift(`#${current.id}`);
        break;
      }
      if (current.className && typeof current.className === 'string') {
        const classes = current.className.split(/\s+/).filter(c => c && !c.startsWith('__picker')).slice(0, 2);
        if (classes.length) sel += '.' + classes.join('.');
      }
      const parent = current.parentElement;
      if (parent) {
        const siblings = Array.from(parent.children).filter(c => c.tagName === current.tagName);
        if (siblings.length > 1) sel += `:nth-child(${siblings.indexOf(current) + 1})`;
      }
      parts.unshift(sel);
      current = current.parentElement;
    }
    return parts.join(' > ');
  }

  function getPath(el) {
    const parts = [];
    let current = el;
    while (current && current !== document.body) {
      let name = current.tagName.toLowerCase();
      if (current.id) name += `#${current.id}`;
      else if (current.className && typeof current.className === 'string') {
        const cls = current.className.split(/\s+/).filter(c => c && !c.startsWith('__picker'))[0];
        if (cls) name += `.${cls}`;
      }
      parts.unshift(name);
      current = current.parentElement;
    }
    return parts;
  }

  function getVisibleText(el) {
    const text = (el.innerText || el.textContent || '').replace(/\s+/g, ' ').trim();
    return text.length > 80 ? text.slice(0, 80) + '...' : text;
  }

  function getClasses(el) {
    if (!el.className || typeof el.className !== 'string') return [];
    return el.className.split(/\s+/).filter(c => c && !c.startsWith('__picker'));
  }

  function getAttributes(el) {
    const skip = ['class', 'id', 'style'];
    const attrs = [];
    for (const attr of el.attributes) {
      if (!skip.includes(attr.name) && !attr.name.startsWith('__')) {
        attrs.push({ name: attr.name, value: attr.value.slice(0, 50) });
      }
    }
    return attrs;
  }

  function getComputedStyles(el) {
    const cs = window.getComputedStyle(el);
    return {
      color: cs.color,
      background: cs.backgroundColor,
      font: `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily.split(',')[0]}`,
      padding: cs.padding,
      margin: cs.margin,
      border: cs.border,
      display: cs.display,
      position: cs.position,
      zIndex: cs.zIndex,
      opacity: cs.opacity
    };
  }

  function rgbToHex(rgb) {
    const match = rgb.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (!match) return rgb;
    const hex = (x) => parseInt(x).toString(16).padStart(2, '0');
    return `#${hex(match[1])}${hex(match[2])}${hex(match[3])}`;
  }

  function createPanel() {
    const panel = document.createElement('div');
    panel.className = '__picker-panel';
    panel.innerHTML = `
      <div class="__picker-header">
        <span class="__picker-title">element_picker</span>
        <button class="__picker-close">x</button>
      </div>
      <div class="__picker-body">
        <div class="__picker-section">
          <div class="__picker-label">selector</div>
          <div class="__picker-value __picker-selector"></div>
        </div>

        <div class="__picker-section">
          <div class="__picker-label">path</div>
          <div class="__picker-path"></div>
        </div>

        <div class="__picker-row">
          <div>
            <div class="__picker-label">tag</div>
            <div class="__picker-value __picker-tag-name"></div>
          </div>
          <div>
            <div class="__picker-label">size</div>
            <div class="__picker-value __picker-size"></div>
          </div>
          <div>
            <div class="__picker-label">position</div>
            <div class="__picker-value __picker-pos"></div>
          </div>
        </div>

        <div class="__picker-section __picker-classes-section">
          <div class="__picker-label">classes</div>
          <div class="__picker-classes"></div>
        </div>

        <div class="__picker-section __picker-attrs-section">
          <div class="__picker-label">attributes</div>
          <div class="__picker-attrs"></div>
        </div>

        <div class="__picker-section">
          <div class="__picker-label">computed styles</div>
          <div class="__picker-styles-grid __picker-styles"></div>
        </div>

        <div class="__picker-section __picker-text-section">
          <div class="__picker-label">text content</div>
          <div class="__picker-value dim __picker-text"></div>
        </div>

        <div class="__picker-section">
          <div class="__picker-label">note</div>
          <textarea class="__picker-textarea" placeholder="describe the issue or change..."></textarea>
        </div>

        <div class="__picker-actions">
          <button class="__picker-btn __picker-btn-secondary">reselect</button>
          <button class="__picker-btn __picker-btn-primary">copy</button>
        </div>
      </div>
    `;
    return panel;
  }

  function updatePanel(panel, el) {
    const selector = getSelector(el);
    const path = getPath(el);
    const rect = el.getBoundingClientRect();
    const text = getVisibleText(el);
    const classes = getClasses(el);
    const attrs = getAttributes(el);
    const styles = getComputedStyles(el);

    panel.querySelector('.__picker-selector').textContent = selector;

    const pathEl = panel.querySelector('.__picker-path');
    pathEl.innerHTML = path.map((p, i) => i === path.length - 1 ? `<span>${p}</span>` : p).join(' > ');

    panel.querySelector('.__picker-tag-name').textContent = `<${el.tagName.toLowerCase()}>`;
    panel.querySelector('.__picker-size').textContent = `${Math.round(rect.width)}x${Math.round(rect.height)}`;
    panel.querySelector('.__picker-pos').textContent = `${Math.round(rect.left)},${Math.round(rect.top)}`;

    const classesEl = panel.querySelector('.__picker-classes');
    const classesSec = panel.querySelector('.__picker-classes-section');
    if (classes.length) {
      classesSec.style.display = '';
      classesEl.innerHTML = classes.map(c => `<span class="__picker-tag class">.${c}</span>`).join('');
    } else {
      classesSec.style.display = 'none';
    }

    const attrsEl = panel.querySelector('.__picker-attrs');
    const attrsSec = panel.querySelector('.__picker-attrs-section');
    if (attrs.length) {
      attrsSec.style.display = '';
      attrsEl.innerHTML = attrs.map(a => `<span class="__picker-tag attr">${a.name}="${a.value}"</span>`).join('');
    } else {
      attrsSec.style.display = 'none';
    }

    const stylesEl = panel.querySelector('.__picker-styles');
    stylesEl.innerHTML = Object.entries(styles).map(([k, v]) => {
      let val = v;
      if (k === 'color' || k === 'background') {
        const hex = rgbToHex(v);
        val = `<span class="__picker-color-swatch" style="background:${v}"></span>${hex}`;
      }
      return `<div class="__picker-style-item"><span class="__picker-style-key">${k}</span><span class="__picker-style-val">${val}</span></div>`;
    }).join('');

    const textEl = panel.querySelector('.__picker-text');
    const textSec = panel.querySelector('.__picker-text-section');
    if (text) {
      textSec.style.display = '';
      textEl.textContent = text;
    } else {
      textSec.style.display = 'none';
    }
  }

  function generateOutput(el, note) {
    const selector = getSelector(el);
    const path = getPath(el);
    const rect = el.getBoundingClientRect();
    const text = getVisibleText(el);
    const classes = getClasses(el);
    const attrs = getAttributes(el);
    const styles = getComputedStyles(el);
    const tag = el.tagName.toLowerCase();

    let out = '';
    out += `ELEMENT: ${selector}\n`;
    out += `TAG: <${tag}>\n`;
    out += `PATH: ${path.join(' > ')}\n`;
    out += `SIZE: ${Math.round(rect.width)}x${Math.round(rect.height)}px\n`;
    out += `POSITION: ${Math.round(rect.left)}, ${Math.round(rect.top)}\n`;

    if (classes.length) out += `CLASSES: ${classes.join(', ')}\n`;
    if (attrs.length) out += `ATTRS: ${attrs.map(a => `${a.name}="${a.value}"`).join(', ')}\n`;

    out += `\nSTYLES:\n`;
    for (const [k, v] of Object.entries(styles)) {
      out += `  ${k}: ${v}\n`;
    }

    if (text) out += `\nTEXT: "${text}"\n`;

    out += `\nPAGE: ${window.location.href}\n`;

    if (note.trim()) out += `\nNOTE: ${note.trim()}\n`;

    return out;
  }

  function createHint() {
    const hint = document.createElement('div');
    hint.className = '__picker-hint';
    hint.innerHTML = '<kbd>click</kbd> select | <kbd>esc</kbd> cancel';
    return hint;
  }

  function showToast(msg) {
    let toast = document.querySelector('.__picker-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = '__picker-toast';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2000);
  }

  const hint = createHint();
  document.body.appendChild(hint);

  let panel = null;

  function handleMouseOver(e) {
    if (!state.isActive || state.selectedEl) return;
    const el = e.target;
    if (el.closest('.__picker-panel') || el.closest('.__picker-hint')) return;
    if (state.hoveredEl && state.hoveredEl !== el) state.hoveredEl.classList.remove('__picker-highlight');
    el.classList.add('__picker-highlight');
    state.hoveredEl = el;
  }

  function handleMouseOut(e) {
    if (!state.isActive || state.selectedEl) return;
    if (e.target === state.hoveredEl) {
      e.target.classList.remove('__picker-highlight');
      state.hoveredEl = null;
    }
  }

  function handleClick(e) {
    if (!state.isActive) return;
    const el = e.target;
    if (el.closest('.__picker-panel')) return;
    e.preventDefault();
    e.stopPropagation();
    if (state.hoveredEl) state.hoveredEl.classList.remove('__picker-highlight');
    state.selectedEl = el;
    el.classList.add('__picker-selected');
    hint.style.display = 'none';

    if (!panel) {
      panel = createPanel();
      document.body.appendChild(panel);
      panel.querySelector('.__picker-close').onclick = destroy;
      panel.querySelector('.__picker-btn-secondary').onclick = () => {
        if (state.selectedEl) state.selectedEl.classList.remove('__picker-selected');
        state.selectedEl = null;
        hint.style.display = 'block';
        panel.style.display = 'none';
      };
      panel.querySelector('.__picker-btn-primary').onclick = () => {
        const note = panel.querySelector('.__picker-textarea').value;
        const output = generateOutput(state.selectedEl, note);
        navigator.clipboard.writeText(output).then(() => {
          showToast('copied to clipboard');
          setTimeout(destroy, 1200);
        }).catch(() => showToast('copy failed'));
      };
      setTimeout(() => panel.querySelector('.__picker-textarea').focus(), 50);
    }
    panel.style.display = 'flex';
    updatePanel(panel, el);
  }

  function handleKeyDown(e) {
    if (e.key === 'Escape') destroy();
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && state.selectedEl && panel) {
      panel.querySelector('.__picker-btn-primary').click();
    }
  }

  function destroy() {
    state.isActive = false;
    if (state.hoveredEl) state.hoveredEl.classList.remove('__picker-highlight');
    if (state.selectedEl) state.selectedEl.classList.remove('__picker-selected');
    document.removeEventListener('mouseover', handleMouseOver, true);
    document.removeEventListener('mouseout', handleMouseOut, true);
    document.removeEventListener('click', handleClick, true);
    document.removeEventListener('keydown', handleKeyDown, true);
    styles.remove();
    hint.remove();
    if (panel) panel.remove();
    const toast = document.querySelector('.__picker-toast');
    if (toast) toast.remove();
    delete window.__cssPicker;
  }

  document.addEventListener('mouseover', handleMouseOver, true);
  document.addEventListener('mouseout', handleMouseOut, true);
  document.addEventListener('click', handleClick, true);
  document.addEventListener('keydown', handleKeyDown, true);

  window.__cssPicker = { destroy };
})();
