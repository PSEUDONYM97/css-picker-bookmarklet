# CSS Picker Bookmarklet

A slick element picker for grabbing CSS selectors and adding notes for AI consumption.

## Installation

**Drag this to your bookmarks bar:**

```
javascript:(function(){if(window.__cssPicker)return window.__cssPicker.destroy(),void delete window.__cssPicker;const e={hoveredEl:null,selectedEl:null,isActive:!0},n=document.createElement("style");function t(e){if(e.id)return`#${e.id}`;const n=[];let t=e;for(;t&&t!==document.body&&n.length<4;){let e=t.tagName.toLowerCase();if(t.id){e=`#${t.id}`,n.unshift(e);break}if(t.className&&"string"==typeof t.className){const n=t.className.split(/\s+/).filter(e=>e&&!e.startsWith("__picker")).slice(0,2);n.length&&(e+="."+n.join("."))}const o=t.parentElement;if(o){const n=Array.from(o.children).filter(e=>e.tagName===t.tagName);if(n.length>1){e+=`:nth-child(${n.indexOf(t)+1})`}}n.unshift(e),t=t.parentElement}return n.join(" > ")}function o(e){const n=(e.innerText||e.textContent||"").replace(/\s+/g," ").trim();return n.length>60?n.slice(0,60)+"...":n}function r(e){let n=document.querySelector(".__picker-toast");n||(n=document.createElement("div"),n.className="__picker-toast",document.body.appendChild(n)),n.textContent=e,n.classList.add("show"),setTimeout(()=>n.classList.remove("show"),2e3)}n.id="__css-picker-styles",n.textContent="\n    .__picker-highlight {\n      outline: 2px solid #3b82f6 !important;\n      outline-offset: 2px !important;\n      cursor: crosshair !important;\n    }\n\n    .__picker-selected {\n      outline: 3px solid #10b981 !important;\n      outline-offset: 2px !important;\n    }\n\n    .__picker-overlay {\n      position: fixed;\n      top: 0;\n      left: 0;\n      right: 0;\n      bottom: 0;\n      z-index: 2147483646;\n      pointer-events: none;\n    }\n\n    .__picker-panel {\n      position: fixed;\n      bottom: 20px;\n      right: 20px;\n      width: 380px;\n      background: #1a1a2e;\n      border-radius: 12px;\n      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);\n      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\n      z-index: 2147483647;\n      pointer-events: auto;\n      overflow: hidden;\n      animation: __picker-slide-in 0.2s ease-out;\n    }\n\n    @keyframes __picker-slide-in {\n      from {\n        opacity: 0;\n        transform: translateY(20px) scale(0.95);\n      }\n      to {\n        opacity: 1;\n        transform: translateY(0) scale(1);\n      }\n    }\n\n    .__picker-header {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      padding: 16px 20px;\n      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\n      color: white;\n    }\n\n    .__picker-title {\n      font-size: 14px;\n      font-weight: 600;\n      letter-spacing: 0.5px;\n    }\n\n    .__picker-close {\n      background: rgba(255,255,255,0.2);\n      border: none;\n      color: white;\n      width: 28px;\n      height: 28px;\n      border-radius: 6px;\n      cursor: pointer;\n      font-size: 18px;\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      transition: background 0.15s;\n    }\n\n    .__picker-close:hover {\n      background: rgba(255,255,255,0.3);\n    }\n\n    .__picker-body {\n      padding: 20px;\n    }\n\n    .__picker-info {\n      background: #252542;\n      border-radius: 8px;\n      padding: 14px;\n      margin-bottom: 16px;\n      font-size: 12px;\n      color: #a0a0b0;\n    }\n\n    .__picker-selector {\n      font-family: 'SF Mono', Monaco, 'Cascadia Code', monospace;\n      color: #60a5fa;\n      word-break: break-all;\n      font-size: 13px;\n      margin-bottom: 10px;\n    }\n\n    .__picker-meta {\n      display: flex;\n      gap: 16px;\n      color: #6b7280;\n      font-size: 11px;\n    }\n\n    .__picker-meta span {\n      display: flex;\n      align-items: center;\n      gap: 4px;\n    }\n\n    .__picker-label {\n      display: block;\n      font-size: 11px;\n      font-weight: 600;\n      color: #9ca3af;\n      text-transform: uppercase;\n      letter-spacing: 0.5px;\n      margin-bottom: 8px;\n    }\n\n    .__picker-textarea {\n      width: 100%;\n      height: 80px;\n      background: #252542;\n      border: 2px solid #3f3f5a;\n      border-radius: 8px;\n      padding: 12px;\n      color: #e5e5e5;\n      font-size: 14px;\n      font-family: inherit;\n      resize: none;\n      outline: none;\n      transition: border-color 0.15s;\n      box-sizing: border-box;\n    }\n\n    .__picker-textarea:focus {\n      border-color: #667eea;\n    }\n\n    .__picker-textarea::placeholder {\n      color: #6b7280;\n    }\n\n    .__picker-actions {\n      display: flex;\n      gap: 10px;\n      margin-top: 16px;\n    }\n\n    .__picker-btn {\n      flex: 1;\n      padding: 12px 16px;\n      border-radius: 8px;\n      font-size: 13px;\n      font-weight: 600;\n      cursor: pointer;\n      transition: all 0.15s;\n      border: none;\n      font-family: inherit;\n    }\n\n    .__picker-btn-primary {\n      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\n      color: white;\n    }\n\n    .__picker-btn-primary:hover {\n      transform: translateY(-1px);\n      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);\n    }\n\n    .__picker-btn-secondary {\n      background: #252542;\n      color: #a0a0b0;\n      border: 2px solid #3f3f5a;\n    }\n\n    .__picker-btn-secondary:hover {\n      background: #2f2f4a;\n      color: #e5e5e5;\n    }\n\n    .__picker-toast {\n      position: fixed;\n      bottom: 100px;\n      left: 50%;\n      transform: translateX(-50%) translateY(20px);\n      background: #10b981;\n      color: white;\n      padding: 12px 24px;\n      border-radius: 8px;\n      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\n      font-size: 14px;\n      font-weight: 500;\n      z-index: 2147483647;\n      opacity: 0;\n      transition: all 0.2s ease-out;\n      box-shadow: 0 10px 40px rgba(16, 185, 129, 0.3);\n    }\n\n    .__picker-toast.show {\n      opacity: 1;\n      transform: translateX(-50%) translateY(0);\n    }\n\n    .__picker-hint {\n      position: fixed;\n      top: 20px;\n      left: 50%;\n      transform: translateX(-50%);\n      background: #1a1a2e;\n      color: #a0a0b0;\n      padding: 10px 20px;\n      border-radius: 8px;\n      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\n      font-size: 13px;\n      z-index: 2147483647;\n      pointer-events: none;\n      box-shadow: 0 10px 40px rgba(0,0,0,0.3);\n    }\n\n    .__picker-hint kbd {\n      background: #252542;\n      padding: 2px 6px;\n      border-radius: 4px;\n      font-family: inherit;\n      margin: 0 2px;\n    }\n  ",document.head.appendChild(n);const i=document.createElement("div");i.className="__picker-overlay",document.body.appendChild(i);const a=function(){const e=document.createElement("div");return e.className="__picker-hint",e.innerHTML="<kbd>Click</kbd> to select &nbsp;&bull;&nbsp; <kbd>Esc</kbd> to cancel",e}();document.body.appendChild(a);let c=null;function s(n){if(!e.isActive||e.selectedEl)return;const t=n.target;t.closest(".__picker-panel")||t.closest(".__picker-hint")||(e.hoveredEl&&e.hoveredEl!==t&&e.hoveredEl.classList.remove("__picker-highlight"),t.classList.add("__picker-highlight"),e.hoveredEl=t)}function l(n){if(!e.isActive||e.selectedEl)return;const t=n.target;t===e.hoveredEl&&(t.classList.remove("__picker-highlight"),e.hoveredEl=null)}function p(n){if(!e.isActive)return;const i=n.target;i.closest(".__picker-panel")||(n.preventDefault(),n.stopPropagation(),e.hoveredEl&&e.hoveredEl.classList.remove("__picker-highlight"),e.selectedEl=i,i.classList.add("__picker-selected"),a.style.display="none",c||(c=function(){const e=document.createElement("div");return e.className="__picker-panel",e.innerHTML='\n      <div class="__picker-header">\n        <span class="__picker-title">Element Picker</span>\n        <button class="__picker-close">&times;</button>\n      </div>\n      <div class="__picker-body">\n        <div class="__picker-info">\n          <div class="__picker-selector"></div>\n          <div class="__picker-meta">\n            <span class="__picker-size"></span>\n            <span class="__picker-text"></span>\n          </div>\n        </div>\n        <label class="__picker-label">Your Note</label>\n        <textarea class="__picker-textarea" placeholder="What should change about this element?"></textarea>\n        <div class="__picker-actions">\n          <button class="__picker-btn __picker-btn-secondary">Pick Another</button>\n          <button class="__picker-btn __picker-btn-primary">Copy to Clipboard</button>\n        </div>\n      </div>\n    ',e}(),document.body.appendChild(c),c.querySelector(".__picker-close").onclick=_,c.querySelector(".__picker-btn-secondary").onclick=()=>{e.selectedEl&&e.selectedEl.classList.remove("__picker-selected"),e.selectedEl=null,a.style.display="block",c.querySelector(".__picker-textarea").value=""},c.querySelector(".__picker-btn-primary").onclick=()=>{const n=c.querySelector(".__picker-textarea").value,i=function(e,n){const r=t(e),i=e.getBoundingClientRect(),a=o(e),c=e.tagName.toLowerCase(),s=window.location.href;let l=`[Element] ${r}\n`;return l+=`[Tag] <${c}>\n`,l+=`[Size] ${Math.round(i.width)} x ${Math.round(i.height)}px\n`,a&&(l+=`[Text] "${a}"\n`),l+=`[Page] ${s}\n`,n.trim()&&(l+=`[Note] ${n.trim()}\n`),l}(e.selectedEl,n);navigator.clipboard.writeText(i).then(()=>{r("Copied to clipboard!"),setTimeout(_,1500)}).catch(()=>{r("Failed to copy")})},setTimeout(()=>{c.querySelector(".__picker-textarea").focus()},100)),function(e,n){const r=t(n),i=n.getBoundingClientRect(),a=o(n);e.querySelector(".__picker-selector").textContent=r,e.querySelector(".__picker-size").textContent=`${Math.round(i.width)} x ${Math.round(i.height)}px`,e.querySelector(".__picker-text").textContent=a?`"${a}"`:"(no text)"}(c,i))}function d(n){"Escape"===n.key&&_(),"Enter"===n.key&&n.ctrlKey&&e.selectedEl&&c&&c.querySelector(".__picker-btn-primary").click()}function _(){e.isActive=!1,e.hoveredEl&&e.hoveredEl.classList.remove("__picker-highlight"),e.selectedEl&&e.selectedEl.classList.remove("__picker-selected"),document.removeEventListener("mouseover",s,!0),document.removeEventListener("mouseout",l,!0),document.removeEventListener("click",p,!0),document.removeEventListener("keydown",d,!0),n.remove(),i.remove(),a.remove(),c&&c.remove();const t=document.querySelector(".__picker-toast");t&&t.remove(),delete window.__cssPicker}document.addEventListener("mouseover",s,!0),document.addEventListener("mouseout",l,!0),document.addEventListener("click",p,!0),document.addEventListener("keydown",d,!0),window.__cssPicker={destroy:_}}());
```

## Usage

1. Click the bookmarklet on any page
2. Hover over elements (blue outline shows what you're targeting)
3. Click to select (turns green)
4. Add your note in the panel
5. Click "Copy to Clipboard" or press `Ctrl+Enter`
6. Paste to your AI

## Output Format

```
[Element] button.btn-primary
[Tag] <button>
[Size] 120 x 40px
[Text] "Sign Up Now"
[Page] https://example.com/pricing
[Note] This button should be more prominent and use the brand color
```

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Esc` | Cancel and close picker |
| `Ctrl+Enter` | Copy and close |

## Features

- **Toggle behavior**: Click bookmarklet again to deactivate
- **Smart selectors**: Uses IDs when available, otherwise builds readable path
- **Non-destructive**: Cleans up all injected styles on close
- **Works everywhere**: High z-index, captures events properly

## Files

- `picker.js` - Source code (readable)
- `picker.min.js` - Minified version
- `test.html` - Test page with various UI elements
- `README.md` - This file

## Development

To regenerate the minified bookmarklet:

```bash
npx terser picker.js --compress --mangle -o picker.min.js
```

Then wrap in `javascript:(...code...)` for the bookmarklet.
