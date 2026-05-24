/* ================================================================
   DevTools - 12-in-1 Developer Toolbox
   All tools run locally. Zero data sent to any server.
   i18n: Chinese (zh) / English (en)
   ================================================================ */

// ============================
//  I18N DATA
// ============================

const I18N = {
  en: {
    // Nav
    'nav.title': 'DevTools',
    'nav.subtitle': '12 free online tools for developers',
    'nav.section.encoding': 'Encoding',
    'nav.section.converters': 'Converters',
    'nav.section.development': 'Development',
    'nav.section.generators': 'Generators',
    'nav.footer': 'All tools run locally in your browser. No data is ever sent to any server.',
    'nav.json': 'JSON Formatter',
    'nav.base64': 'Base64 Encode/Decode',
    'nav.url': 'URL Encode/Decode',
    'nav.timestamp': 'Timestamp Converter',
    'nav.color': 'Color Converter',
    'nav.regex': 'Regex Tester',
    'nav.jwt': 'JWT Decoder',
    'nav.diff': 'Diff Checker',
    'nav.markdown': 'Markdown Preview',
    'nav.uuid': 'UUID Generator',
    'nav.hash': 'Hash Generator',
    'nav.qrcode': 'QR Code Generator',

    // Tool descriptions
    'tool.json': 'JSON Formatter',
    'tool.json.desc': 'Format, validate, and minify JSON data.',
    'tool.base64': 'Base64 Encode/Decode',
    'tool.base64.desc': 'Encode text to Base64 or decode Base64 back to text. Supports UTF-8.',
    'tool.url': 'URL Encode/Decode',
    'tool.url.desc': 'Encode or decode URL-encoded strings (percent-encoding).',
    'tool.timestamp': 'Timestamp Converter',
    'tool.timestamp.desc': 'Convert between Unix timestamps and human-readable dates.',
    'tool.regex': 'Regex Tester',
    'tool.regex.desc': 'Test regular expressions with real-time matching and group extraction.',
    'tool.jwt': 'JWT Decoder',
    'tool.jwt.desc': 'Decode and inspect the header and payload of a JSON Web Token.',
    'tool.uuid': 'UUID Generator',
    'tool.uuid.desc': 'Generate random UUIDs (v4) using crypto.randomUUID().',
    'tool.hash': 'Hash Generator',
    'tool.hash.desc': 'Generate MD5, SHA-1, SHA-256, SHA-512 hashes from text.',
    'tool.qrcode': 'QR Code Generator',
    'tool.qrcode.desc': 'Generate QR codes from text or URLs.',
    'tool.color': 'Color Converter',
    'tool.color.desc': 'Convert colors between HEX, RGB, and HSL formats with a live preview.',
    'tool.markdown': 'Markdown Preview',
    'tool.markdown.desc': 'Write Markdown and see a live HTML preview.',
    'tool.diff': 'Diff Checker',
    'tool.diff.desc': 'Compare two texts and find the differences line by line.',

    // Common
    'common.copy': 'Copy',
    'common.copied': 'Copied!',
    'common.input': 'Input',
    'common.output': 'Output',
    'common.generate': 'Generate',
    'common.download': 'Download',
    'common.compare': 'Compare',
    'common.encode': 'Encode',
    'common.decode': 'Decode',
    'common.format': 'Format',
    'common.minify': 'Minify',
    'common.validate': 'Validate',
    'common.copyAll': 'Copy All',
    'common.error': 'Error',
    'common.noData': 'No data',

    // JSON
    'json.input': 'Input JSON',
    'json.valid': 'Valid JSON!',
    'json.invalid': 'Invalid JSON',

    // Base64
    'base64.input': 'Input',
    'base64.invalid': 'Invalid Base64 string',
    'base64.encode': 'Encode',
    'base64.decode': 'Decode',

    // URL
    'url.input': 'Input',
    'url.encode': 'Encode',
    'url.decode': 'Decode',
    'url.encodeComponent': 'Encode Component',
    'url.invalid': 'Invalid URL encoding',
    'url.failed': 'Encoding failed',

    // Timestamp
    'ts.current': 'Current Unix timestamp (seconds)',
    'ts.toDate': 'Timestamp to Date',
    'ts.toTs': 'Date to Timestamp',
    'ts.invalidTs': 'Invalid timestamp',
    'ts.invalidDate': 'Invalid date',

    // Regex
    'rx.pattern': 'Regular Expression',
    'rx.testStr': 'Test String',
    'rx.noMatch': 'No matches found.',
    'rx.matches': 'matches found',
    'rx.match': 'Match',
    'rx.atIndex': 'at index',
    'rx.group': 'Group',
    'rx.flags.global': 'global',
    'rx.flags.caseInsensitive': 'case-insensitive',
    'rx.flags.multiline': 'multiline',
    'rx.flags.dotall': 'dotall',
    'rx.flags.unicode': 'unicode',

    // JWT
    'jwt.input': 'Paste JWT Token',
    'jwt.header': 'Header',
    'jwt.payload': 'Payload',
    'jwt.invalid': 'Invalid JWT: must have 3 parts separated by dots',
    'jwt.decodeFail': 'Failed to decode',
    'jwt.expired': 'Token expired at',
    'jwt.expires': 'Token expires at',

    // UUID
    'uuid.gen1': 'Generate 1',
    'uuid.gen5': 'Generate 5',
    'uuid.gen10': 'Generate 10',
    'uuid.gen50': 'Generate 50',

    // Hash
    'hash.input': 'Input Text',
    'hash.algo': 'Algorithm',
    'hash.output': 'Hash (hex)',

    // QR Code
    'qr.input': 'Text or URL',
    'qr.size': 'Size',
    'qr.generate': 'Generate',
    'qr.download': 'Download PNG',
    'qr.empty': 'Please enter text or URL',
    'qr.failed': 'Failed to load QR code. Check your internet connection.',
    'qr.downloadFail': 'Download failed. Right-click the QR image and save instead.',

    // Color
    'color.picker': 'Pick a Color',
    'color.manual': 'Or Enter Color Value',
    'color.hex': 'HEX',
    'color.rgb': 'RGB',
    'color.hsl': 'HSL',
    'color.copyHex': 'Copy HEX',
    'color.copyRgb': 'Copy RGB',
    'color.copyHsl': 'Copy HSL',
    'color.invalid': 'Invalid color format',

    // Markdown
    'md.input': 'Markdown Input',
    'md.preview': 'Preview',
    'md.placeholder': '# Hello Markdown\n\nWrite your **markdown** here and see the preview on the right.\n\n## Features\n\n- **Bold** and *italic* text\n- `inline code`\n- [Links](https://example.com)\n- Code blocks\n- Tables\n- And more!',

    // Diff
    'diff.original': 'Original Text',
    'diff.modified': 'Modified Text',
    'diff.result': 'Differences',
    'diff.empty': 'Both texts are empty.',
    'diff.identical': 'Texts are identical.',
    'diff.added': 'added',
    'diff.removed': 'removed',
  },

  zh: {
    // Nav
    'nav.title': '开发者工具箱',
    'nav.subtitle': '12 款免费在线开发工具',
    'nav.section.encoding': '编码转换',
    'nav.section.converters': '格式转换',
    'nav.section.development': '开发工具',
    'nav.section.generators': '生成器',
    'nav.footer': '所有工具均在浏览器本地运行，不会向任何服务器发送数据。',
    'nav.json': 'JSON 格式化',
    'nav.base64': 'Base64 编解码',
    'nav.url': 'URL 编解码',
    'nav.timestamp': '时间戳转换',
    'nav.color': '颜色转换',
    'nav.regex': '正则测试器',
    'nav.jwt': 'JWT 解码器',
    'nav.diff': '文本差异对比',
    'nav.markdown': 'Markdown 预览',
    'nav.uuid': 'UUID 生成器',
    'nav.hash': '哈希生成器',
    'nav.qrcode': '二维码生成器',

    // Tool descriptions
    'tool.json': 'JSON 格式化',
    'tool.json.desc': '格式化、压缩和验证 JSON 数据。',
    'tool.base64': 'Base64 编解码',
    'tool.base64.desc': '将文本编码为 Base64，或将 Base64 解码为文本。支持 UTF-8。',
    'tool.url': 'URL 编解码',
    'tool.url.desc': '对 URL 字符串进行编码或解码（百分号编码）。',
    'tool.timestamp': '时间戳转换',
    'tool.timestamp.desc': '在 Unix 时间戳和可读日期之间互相转换。',
    'tool.regex': '正则测试器',
    'tool.regex.desc': '实时测试正则表达式，支持分组提取。',
    'tool.jwt': 'JWT 解码器',
    'tool.jwt.desc': '解码并查看 JSON Web Token 的 Header 和 Payload。',
    'tool.uuid': 'UUID 生成器',
    'tool.uuid.desc': '使用 crypto.randomUUID() 生成随机 UUID（v4）。',
    'tool.hash': '哈希生成器',
    'tool.hash.desc': '生成文本的 MD5、SHA-1、SHA-256、SHA-512 哈希值。',
    'tool.qrcode': '二维码生成器',
    'tool.qrcode.desc': '根据文本或链接生成二维码。',
    'tool.color': '颜色转换',
    'tool.color.desc': '在 HEX、RGB、HSL 格式之间转换颜色，实时预览。',
    'tool.markdown': 'Markdown 预览',
    'tool.markdown.desc': '编写 Markdown 并实时预览 HTML 效果。',
    'tool.diff': '文本差异对比',
    'tool.diff.desc': '逐行对比两段文本，找出差异。',

    // Common
    'common.copy': '复制',
    'common.copied': '已复制！',
    'common.input': '输入',
    'common.output': '输出',
    'common.generate': '生成',
    'common.download': '下载',
    'common.compare': '对比',
    'common.encode': '编码',
    'common.decode': '解码',
    'common.format': '格式化',
    'common.minify': '压缩',
    'common.validate': '验证',
    'common.copyAll': '复制全部',
    'common.error': '错误',
    'common.noData': '无数据',

    // JSON
    'json.input': '输入 JSON',
    'json.valid': 'JSON 格式正确！',
    'json.invalid': 'JSON 格式错误',

    // Base64
    'base64.input': '输入文本',
    'base64.invalid': '无效的 Base64 字符串',
    'base64.encode': '编码',
    'base64.decode': '解码',

    // URL
    'url.input': '输入文本',
    'url.encode': '编码',
    'url.decode': '解码',
    'url.encodeComponent': '编码组件',
    'url.invalid': '无效的 URL 编码',
    'url.failed': '编码失败',

    // Timestamp
    'ts.current': '当前 Unix 时间戳（秒）',
    'ts.toDate': '时间戳 → 日期',
    'ts.toTs': '日期 → 时间戳',
    'ts.invalidTs': '无效的时间戳',
    'ts.invalidDate': '无效的日期',

    // Regex
    'rx.pattern': '正则表达式',
    'rx.testStr': '测试文本',
    'rx.noMatch': '未找到匹配。',
    'rx.matches': '个匹配',
    'rx.match': '匹配',
    'rx.atIndex': '位置',
    'rx.group': '分组',
    'rx.flags.global': '全局',
    'rx.flags.caseInsensitive': '忽略大小写',
    'rx.flags.multiline': '多行',
    'rx.flags.dotall': '点全匹配',
    'rx.flags.unicode': 'Unicode',

    // JWT
    'jwt.input': '粘贴 JWT Token',
    'jwt.header': 'Header',
    'jwt.payload': 'Payload',
    'jwt.invalid': '无效的 JWT：必须由点号分隔为 3 部分',
    'jwt.decodeFail': '解码失败',
    'jwt.expired': 'Token 已过期',
    'jwt.expires': 'Token 有效期至',

    // UUID
    'uuid.gen1': '生成 1 个',
    'uuid.gen5': '生成 5 个',
    'uuid.gen10': '生成 10 个',
    'uuid.gen50': '生成 50 个',

    // Hash
    'hash.input': '输入文本',
    'hash.algo': '算法',
    'hash.output': '哈希值（十六进制）',

    // QR Code
    'qr.input': '文本或链接',
    'qr.size': '尺寸',
    'qr.generate': '生成二维码',
    'qr.download': '下载 PNG',
    'qr.empty': '请输入文本或链接',
    'qr.failed': '加载二维码失败，请检查网络连接。',
    'qr.downloadFail': '下载失败，请右键保存二维码图片。',

    // Color
    'color.picker': '取色器',
    'color.manual': '或手动输入颜色值',
    'color.hex': 'HEX',
    'color.rgb': 'RGB',
    'color.hsl': 'HSL',
    'color.copyHex': '复制 HEX',
    'color.copyRgb': '复制 RGB',
    'color.copyHsl': '复制 HSL',
    'color.invalid': '无效的颜色格式',

    // Markdown
    'md.input': 'Markdown 输入',
    'md.preview': '预览',
    'md.placeholder': '# 你好，Markdown\n\n在这里编写 **Markdown**，右侧实时预览。\n\n## 功能\n\n- **粗体** 和 *斜体* 文字\n- `行内代码`\n- [链接](https://example.com)\n- 代码块\n- 表格\n- 更多！',

    // Diff
    'diff.original': '原始文本',
    'diff.modified': '修改后文本',
    'diff.result': '差异结果',
    'diff.empty': '两段文本均为空。',
    'diff.identical': '两段文本完全相同。',
    'diff.added': '新增',
    'diff.removed': '删除',
  }
};

// ============================
//  I18N FUNCTIONS
// ============================

let currentLang = localStorage.getItem('devtools-lang') || 'zh';

function t(key) {
  return I18N[currentLang][key] || I18N['en'][key] || key;
}

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('devtools-lang', lang);

  // Update DOM elements with data-i18n attributes
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (I18N[lang][key]) {
      el.textContent = I18N[lang][key];
    }
  });

  // Update lang switcher button text
  const btn = $('#lang-switch');
  if (btn) btn.textContent = lang === 'zh' ? 'EN' : '中';

  // Re-render current tool
  const toolId = window.location.hash.slice(1) || 'json';
  renderTool(toolId);
}

// ============================
//  UTILITIES
// ============================

function $(sel) { return document.querySelector(sel); }
function $$(sel) { return document.querySelectorAll(sel); }

function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => toast(t('common.copied')));
}

function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._tid);
  el._tid = setTimeout(() => el.classList.remove('show'), 1800);
}

function escapeHtml(s) {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// ============================
//  ROUTER
// ============================

const tools = {};

function register(id, nameKey, descKey, render) {
  tools[id] = { nameKey, descKey, render };
}

function navigate(id) {
  if (!tools[id]) id = 'json';
  window.location.hash = id;
}

function renderTool(id) {
  const main = $('#main-content');
  const tool = tools[id] || tools['json'];
  main.innerHTML = `
    <div class="tool-header">
      <h2>${t(tool.nameKey)}</h2>
      <p>${t(tool.descKey)}</p>
    </div>
    <div id="tool-body"></div>
  `;
  tool.render($('#tool-body'));

  // Update sidebar active state
  $$('.nav-item').forEach(el => el.classList.remove('active'));
  const navItem = document.querySelector(`[data-tool="${id}"]`);
  if (navItem) navItem.classList.add('active');
}

window.addEventListener('hashchange', () => {
  const id = window.location.hash.slice(1) || 'json';
  renderTool(id);
});

// ============================
//  TOOL 1: JSON FORMATTER
// ============================

register('json', 'tool.json', 'tool.json.desc', (body) => {
  body.innerHTML = `
    <div class="form-group">
      <label>${t('json.input')}</label>
      <textarea id="json-input" class="large" placeholder='{"hello":"world","arr":[1,2,3]}'></textarea>
    </div>
    <div class="btn-group" style="margin-bottom:12px;">
      <button class="btn btn-primary" id="json-format">${t('common.format')}</button>
      <button class="btn" id="json-minify">${t('common.minify')}</button>
      <button class="btn" id="json-validate">${t('common.validate')}</button>
    </div>
    <div id="json-error"></div>
    <div id="json-output-container" style="display:none;">
      <div class="form-group">
        <label>${t('common.output')}</label>
        <div class="result-area" id="json-output"></div>
      </div>
      <button class="btn btn-sm" id="json-copy">${t('common.copy')}</button>
    </div>
  `;

  const input = $('#json-input');
  const errorDiv = $('#json-error');
  const outputContainer = $('#json-output-container');
  const output = $('#json-output');

  function process(fn) {
    errorDiv.textContent = '';
    outputContainer.style.display = 'none';
    try {
      const parsed = JSON.parse(input.value);
      const result = fn(parsed);
      output.textContent = result;
      outputContainer.style.display = '';
    } catch (e) {
      errorDiv.innerHTML = '<span class="error">' + escapeHtml(e.message) + '</span>';
    }
  }

  $('#json-format').onclick = () => process(obj => JSON.stringify(obj, null, 2));
  $('#json-minify').onclick = () => process(obj => JSON.stringify(obj));
  $('#json-validate').onclick = () => {
    errorDiv.textContent = '';
    try {
      JSON.parse(input.value);
      errorDiv.innerHTML = '<span class="success-msg">' + t('json.valid') + '</span>';
    } catch (e) {
      errorDiv.innerHTML = '<span class="error">' + escapeHtml(e.message) + '</span>';
    }
  };
  $('#json-copy').onclick = () => copyToClipboard(output.textContent);
});

// ============================
//  TOOL 2: BASE64
// ============================

register('base64', 'tool.base64', 'tool.base64.desc', (body) => {
  body.innerHTML = `
    <div class="form-group">
      <label>${t('base64.input')}</label>
      <textarea id="b64-input" class="large" placeholder="${t('base64.input')}..."></textarea>
    </div>
    <div class="btn-group" style="margin-bottom:12px;">
      <button class="btn btn-primary" id="b64-encode">${t('base64.encode')}</button>
      <button class="btn" id="b64-decode">${t('base64.decode')}</button>
    </div>
    <div id="b64-error"></div>
    <div id="b64-output-container" style="display:none;">
      <div class="form-group">
        <label>${t('common.output')}</label>
        <div class="result-area" id="b64-output"></div>
      </div>
      <button class="btn btn-sm" id="b64-copy">${t('common.copy')}</button>
    </div>
  `;

  const input = $('#b64-input');
  const errorDiv = $('#b64-error');
  const container = $('#b64-output-container');
  const output = $('#b64-output');

  function utf8ToBase64(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = '';
    bytes.forEach(b => bin += String.fromCharCode(b));
    return btoa(bin);
  }

  function base64ToUtf8(b64) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  $('#b64-encode').onclick = () => {
    errorDiv.textContent = '';
    container.style.display = '';
    try {
      output.textContent = utf8ToBase64(input.value);
    } catch (e) {
      errorDiv.innerHTML = '<span class="error">' + escapeHtml(e.message) + '</span>';
    }
  };

  $('#b64-decode').onclick = () => {
    errorDiv.textContent = '';
    try {
      output.textContent = base64ToUtf8(input.value.trim());
      container.style.display = '';
    } catch (e) {
      errorDiv.innerHTML = '<span class="error">' + t('base64.invalid') + '</span>';
      container.style.display = 'none';
    }
  };

  $('#b64-copy').onclick = () => copyToClipboard(output.textContent);
});

// ============================
//  TOOL 3: URL ENCODE/DECODE
// ============================

register('url', 'tool.url', 'tool.url.desc', (body) => {
  body.innerHTML = `
    <div class="form-group">
      <label>${t('url.input')}</label>
      <textarea id="url-input" class="large" placeholder="${t('url.input')}..."></textarea>
    </div>
    <div class="btn-group" style="margin-bottom:12px;">
      <button class="btn btn-primary" id="url-encode">${t('url.encode')}</button>
      <button class="btn" id="url-decode">${t('url.decode')}</button>
      <button class="btn" id="url-encode-component">${t('url.encodeComponent')}</button>
    </div>
    <div id="url-error"></div>
    <div id="url-output-container" style="display:none;">
      <div class="form-group">
        <label>${t('common.output')}</label>
        <div class="result-area" id="url-output"></div>
      </div>
      <button class="btn btn-sm" id="url-copy">${t('common.copy')}</button>
    </div>
  `;

  const input = $('#url-input');
  const errorDiv = $('#url-error');
  const container = $('#url-output-container');
  const output = $('#url-output');

  function show(result) {
    errorDiv.textContent = '';
    output.textContent = result;
    container.style.display = '';
  }

  $('#url-encode').onclick = () => {
    try { show(encodeURI(input.value)); } catch(e) { errorDiv.innerHTML = '<span class="error">' + t('url.failed') + '</span>'; }
  };
  $('#url-decode').onclick = () => {
    try { show(decodeURI(input.value)); } catch(e) { errorDiv.innerHTML = '<span class="error">' + t('url.invalid') + '</span>'; }
  };
  $('#url-encode-component').onclick = () => {
    try { show(encodeURIComponent(input.value)); } catch(e) { errorDiv.innerHTML = '<span class="error">' + t('url.failed') + '</span>'; }
  };
  $('#url-copy').onclick = () => copyToClipboard(output.textContent);
});

// ============================
//  TOOL 4: TIMESTAMP CONVERTER
// ============================

register('timestamp', 'tool.timestamp', 'tool.timestamp.desc', (body) => {
  body.innerHTML = `
    <div class="timestamp-current">
      <div class="ts-value" id="ts-now">-</div>
      <div class="ts-label">${t('ts.current')}</div>
    </div>
    <div class="two-col">
      <div>
        <div class="form-group">
          <label>${t('ts.toDate')}</label>
          <input type="number" id="ts-input" placeholder="e.g. 1716585600" />
        </div>
        <div id="ts-date-result" class="result-area" style="display:none;"></div>
        <button class="btn btn-sm" id="ts-date-copy" style="display:none;margin-top:8px;">${t('common.copy')}</button>
      </div>
      <div>
        <div class="form-group">
          <label>${t('ts.toTs')}</label>
          <input type="text" id="ts-date-input" placeholder="e.g. 2024-05-25 00:00:00" />
        </div>
        <div id="ts-ts-result" class="result-area" style="display:none;"></div>
        <button class="btn btn-sm" id="ts-ts-copy" style="display:none;margin-top:8px;">${t('common.copy')}</button>
      </div>
    </div>
  `;

  function updateNow() {
    $('#ts-now').textContent = Math.floor(Date.now() / 1000);
  }
  updateNow();
  setInterval(updateNow, 1000);

  const tsInput = $('#ts-input');
  const tsDateResult = $('#ts-date-result');
  const tsDateCopy = $('#ts-date-copy');

  tsInput.oninput = () => {
    const v = tsInput.value.trim();
    if (!v) { tsDateResult.style.display = 'none'; tsDateCopy.style.display = 'none'; return; }
    const ts = parseInt(v);
    if (isNaN(ts)) { tsDateResult.textContent = t('ts.invalidTs'); tsDateResult.style.display = ''; tsDateCopy.style.display = 'none'; return; }
    const ms = ts > 9999999999 ? ts : ts * 1000;
    const d = new Date(ms);
    tsDateResult.textContent = d.toISOString().replace('T',' ').slice(0,19) + ' UTC\n' + d.toString();
    tsDateResult.style.display = '';
    tsDateCopy.style.display = '';
  };
  tsDateCopy.onclick = () => copyToClipboard(tsDateResult.textContent);

  const dateInput = $('#ts-date-input');
  const tsTsResult = $('#ts-ts-result');
  const tsTsCopy = $('#ts-ts-copy');

  dateInput.oninput = () => {
    const v = dateInput.value.trim();
    if (!v) { tsTsResult.style.display = 'none'; tsTsCopy.style.display = 'none'; return; }
    const d = new Date(v);
    if (isNaN(d.getTime())) { tsTsResult.textContent = t('ts.invalidDate'); tsTsResult.style.display = ''; tsTsCopy.style.display = 'none'; return; }
    const sec = Math.floor(d.getTime() / 1000);
    tsTsResult.textContent = sec + '\n(ms: ' + d.getTime() + ')';
    tsTsResult.style.display = '';
    tsTsCopy.style.display = '';
  };
  tsTsCopy.onclick = () => copyToClipboard(tsTsResult.textContent);
});

// ============================
//  TOOL 5: REGEX TESTER
// ============================

register('regex', 'tool.regex', 'tool.regex.desc', (body) => {
  body.innerHTML = `
    <div class="form-group">
      <label>${t('rx.pattern')}</label>
      <input type="text" id="rx-pattern" placeholder="/pattern/flags or just pattern" style="font-family:var(--font-mono);" />
    </div>
    <div style="margin-bottom:12px;display:flex;gap:12px;flex-wrap:wrap;">
      <label class="cb-label"><input type="checkbox" id="rx-flag-g" checked /> ${t('rx.flags.global')}</label>
      <label class="cb-label"><input type="checkbox" id="rx-flag-i" /> ${t('rx.flags.caseInsensitive')}</label>
      <label class="cb-label"><input type="checkbox" id="rx-flag-m" /> ${t('rx.flags.multiline')}</label>
      <label class="cb-label"><input type="checkbox" id="rx-flag-s" /> ${t('rx.flags.dotall')}</label>
      <label class="cb-label"><input type="checkbox" id="rx-flag-u" /> ${t('rx.flags.unicode')}</label>
    </div>
    <div class="form-group">
      <label>${t('rx.testStr')}</label>
      <textarea id="rx-test" class="large" placeholder="${t('rx.testStr')}..."></textarea>
    </div>
    <div id="rx-error"></div>
    <div id="rx-result" style="display:none;">
      <div class="form-group">
        <label>${t('common.output')}</label>
        <div class="result-area" id="rx-output"></div>
      </div>
    </div>
  `;

  const patternEl = $('#rx-pattern');
  const testEl = $('#rx-test');
  const errorEl = $('#rx-error');
  const resultEl = $('#rx-result');
  const outputEl = $('#rx-output');

  function buildFlags() {
    let f = '';
    if ($('#rx-flag-g').checked) f += 'g';
    if ($('#rx-flag-i').checked) f += 'i';
    if ($('#rx-flag-m').checked) f += 'm';
    if ($('#rx-flag-s').checked) f += 's';
    if ($('#rx-flag-u').checked) f += 'u';
    return f;
  }

  function runRegex() {
    errorEl.textContent = '';
    resultEl.style.display = 'none';
    const patternStr = patternEl.value;
    const testStr = testEl.value;
    if (!patternStr) return;

    let actualPattern = patternStr;
    let flags = buildFlags();
    const slashMatch = patternStr.match(/^\/(.+)\/([gimsuy]*)$/);
    if (slashMatch) {
      actualPattern = slashMatch[1];
      if (slashMatch[2]) flags = slashMatch[2];
    }

    try {
      const reFlags = flags.includes('g') ? flags : flags + 'g';
      const re = new RegExp(actualPattern, reFlags);
      const matches = [...testStr.matchAll(re)];

      if (matches.length === 0) {
        outputEl.innerHTML = '<span class="info-text">' + t('rx.noMatch') + '</span>';
        resultEl.style.display = '';
        return;
      }

      let html = '<div class="info-text" style="margin-bottom:8px;">' + matches.length + ' ' + t('rx.matches') + '</div>';
      matches.forEach((m, i) => {
        html += `<div class="regex-match-item">
          <strong>${t('rx.match')} ${i}:</strong> <code>${escapeHtml(m[0])}</code>
          ${m.index !== undefined ? ' ' + t('rx.atIndex') + ' ' + m.index : ''}
        </div>`;
        if (m.length > 1) {
          html += '<div style="font-size:0.75rem;color:var(--text-muted);margin-left:16px;">';
          for (let g = 1; g < m.length; g++) {
            html += `${t('rx.group')} ${g}: <code>${escapeHtml(m[g] !== undefined ? m[g] : '(undefined)')}</code><br>`;
          }
          html += '</div>';
        }
      });

      outputEl.innerHTML = html;
      resultEl.style.display = '';
    } catch (e) {
      errorEl.innerHTML = '<span class="error">' + escapeHtml(e.message) + '</span>';
    }
  }

  patternEl.oninput = runRegex;
  testEl.oninput = runRegex;
  $$('#rx-flag-g, #rx-flag-i, #rx-flag-m, #rx-flag-s, #rx-flag-u').forEach(el => el.onchange = runRegex);
});

// ============================
//  TOOL 6: JWT DECODER
// ============================

register('jwt', 'tool.jwt', 'tool.jwt.desc', (body) => {
  body.innerHTML = `
    <div class="form-group">
      <label>${t('jwt.input')}</label>
      <textarea id="jwt-input" class="small" placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0.dozjgNryP4J3jVmNHl0w5N_XgL0n3I9PlFUP0THsR8U"></textarea>
    </div>
    <div id="jwt-error"></div>
    <div id="jwt-result" style="display:none;">
      <div class="jwt-part">
        <h4>${t('jwt.header')}</h4>
        <div class="result-area" id="jwt-header"></div>
      </div>
      <div class="jwt-part">
        <h4>${t('jwt.payload')}</h4>
        <div class="result-area" id="jwt-payload"></div>
      </div>
      <div id="jwt-exp-warning"></div>
    </div>
  `;

  $('#jwt-input').oninput = function() {
    const v = this.value.trim();
    $('#jwt-error').textContent = '';
    $('#jwt-result').style.display = 'none';
    if (!v) return;

    const parts = v.split('.');
    if (parts.length !== 3) {
      $('#jwt-error').innerHTML = '<span class="error">' + t('jwt.invalid') + '</span>';
      return;
    }

    function decodeB64Url(str) {
      str = str.replace(/-/g, '+').replace(/_/g, '/');
      while (str.length % 4) str += '=';
      const bin = atob(str);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return new TextDecoder().decode(bytes);
    }

    try {
      const header = JSON.parse(decodeB64Url(parts[0]));
      const payload = JSON.parse(decodeB64Url(parts[1]));
      $('#jwt-header').textContent = JSON.stringify(header, null, 2);
      $('#jwt-payload').textContent = JSON.stringify(payload, null, 2);
      $('#jwt-result').style.display = '';

      const expWarn = $('#jwt-exp-warning');
      if (payload.exp) {
        const expDate = new Date(payload.exp * 1000);
        const now = new Date();
        if (expDate < now) {
          expWarn.innerHTML = '<span class="error" style="display:block;margin-top:12px;">' + t('jwt.expired') + ' ' + expDate.toISOString() + '</span>';
        } else {
          expWarn.innerHTML = '<span class="success-msg" style="display:block;margin-top:12px;">' + t('jwt.expires') + ' ' + expDate.toISOString() + '</span>';
        }
      } else {
        expWarn.textContent = '';
      }
    } catch (e) {
      $('#jwt-error').innerHTML = '<span class="error">' + t('jwt.decodeFail') + ': ' + escapeHtml(e.message) + '</span>';
    }
  };
});

// ============================
//  TOOL 7: UUID GENERATOR
// ============================

register('uuid', 'tool.uuid', 'tool.uuid.desc', (body) => {
  body.innerHTML = `
    <div class="btn-group" style="margin-bottom:16px;">
      <button class="btn btn-primary" id="uuid-gen-1">${t('uuid.gen1')}</button>
      <button class="btn" id="uuid-gen-5">${t('uuid.gen5')}</button>
      <button class="btn" id="uuid-gen-10">${t('uuid.gen10')}</button>
      <button class="btn" id="uuid-gen-50">${t('uuid.gen50')}</button>
    </div>
    <div id="uuid-list-container"></div>
  `;

  function genUUIDs(n) {
    const uuids = [];
    for (let i = 0; i < n; i++) uuids.push(crypto.randomUUID());
    return uuids;
  }

  function renderList(uuids) {
    const container = $('#uuid-list-container');
    let html = '<ul class="uuid-list">';
    uuids.forEach(u => {
      html += `<li><span>${escapeHtml(u)}</span><button class="btn btn-xs uuid-copy-btn" data-uuid="${escapeHtml(u)}">${t('common.copy')}</button></li>`;
    });
    html += '</ul>';
    if (uuids.length > 1) {
      html += `<button class="btn btn-sm" id="uuid-copy-all" style="margin-top:8px;">${t('common.copyAll')}</button>`;
    }
    container.innerHTML = html;

    container.querySelectorAll('.uuid-copy-btn').forEach(btn => {
      btn.onclick = () => copyToClipboard(btn.dataset.uuid);
    });
    const copyAllBtn = container.querySelector('#uuid-copy-all');
    if (copyAllBtn) copyAllBtn.onclick = () => copyToClipboard(uuids.join('\n'));
  }

  $('#uuid-gen-1').onclick = () => renderList(genUUIDs(1));
  $('#uuid-gen-5').onclick = () => renderList(genUUIDs(5));
  $('#uuid-gen-10').onclick = () => renderList(genUUIDs(10));
  $('#uuid-gen-50').onclick = () => renderList(genUUIDs(50));
  renderList(genUUIDs(1));
});

// ============================
//  TOOL 8: HASH GENERATOR
// ============================

register('hash', 'tool.hash', 'tool.hash.desc', (body) => {
  body.innerHTML = `
    <div class="form-group">
      <label>${t('hash.input')}</label>
      <textarea id="hash-input" class="large" placeholder="${t('hash.input')}..."></textarea>
    </div>
    <div style="margin-bottom:12px;">
      <label>${t('hash.algo')}</label>
      <select id="hash-algo">
        <option value="SHA-256">SHA-256</option>
        <option value="SHA-512">SHA-512</option>
        <option value="SHA-1">SHA-1</option>
        <option value="MD5">MD5</option>
      </select>
    </div>
    <div id="hash-output-container" style="display:none;">
      <div class="form-group">
        <label>${t('hash.output')}</label>
        <div class="result-area" id="hash-output"></div>
      </div>
      <button class="btn btn-sm" id="hash-copy">${t('common.copy')}</button>
    </div>
    <div id="hash-error"></div>
  `;

  const input = $('#hash-input');
  const algo = $('#hash-algo');
  const output = $('#hash-output');
  const container = $('#hash-output-container');
  const errorDiv = $('#hash-error');

  function md5(string) {
    function rot(e,t){return(e<<t)|(e>>>(32-t));}
    function q(e,t){var n,o,i,r,a;return i=2147483648&e,r=2147483648&t,a=(1073741823&e)+(1073741823&t),(n=1073741824&e)&(o=1073741824&t)?2147483648^a^i^r:n|o?1073741824&a?3221225472^a^i^r:1073741824^a^i^r:a^i^r;}
    function s(e,t,n,o,i,r,a){return e=q(e,q(q(t&n|~t&o,i),a)),q(rot(e,r),t);}
    function c(e,t,n,o,i,r,a){return e=q(e,q(q(t&o|n&~o,i),a)),q(rot(e,r),t);}
    function u(e,t,n,o,i,r,a){return e=q(e,q(q(t^n^o,i),a)),q(rot(e,r),t);}
    function l(e,t,n,o,i,r,a){return e=q(e,q(q(n^(t|~o),i),a)),q(rot(e,r),t);}
    function f(e){for(var t,n=e.length,o=n+8,i=(o-o%64)/64,r=16*(i+1),a=new Array(r-1),s=0,c=0;c<n;)t=(c-c%4)/4,s=c%4*8,a[t]=a[t]|e.charCodeAt(c)<<s,c++;return t=(c-c%4)/4,a[t]=a[t]|128<<c%4*8,a[r-2]=n<<3,a[r-1]=n>>>29,a;}
    function h(e){var t,n,o="",i="";for(n=0;n<=3;n++)t=e>>>8*n&255,i="0"+t.toString(16),o+=i.substr(i.length-2,2);return o;}
    var d,f,m,g,_,p,C,b,A,v=[],y=7,E=12,S=17,T=22,R=5,w=9,O=14,k=20,I=4,D=11,B=16,x=23,M=6,P=10,U=15,H=21;
    for(f=f(string),v=[1732584193,4023233417,2562383102,271733878],d=0;d<f.length;d+=16){
      m=v[0],g=v[1],_=v[2],p=v[3];
      m=s(m,g,_,p,f[d+0],y,3614090360);p=s(p,m,g,_,f[d+1],E,3905402710);_=s(_,p,m,g,f[d+2],S,606105819);g=s(g,_,p,m,f[d+3],T,3250441966);
      m=s(m,g,_,p,f[d+4],y,4118548399);p=s(p,m,g,_,f[d+5],E,1200080426);_=s(_,p,m,g,f[d+6],S,2821735955);g=s(g,_,p,m,f[d+7],T,4249261313);
      m=s(m,g,_,p,f[d+8],y,1770035416);p=s(p,m,g,_,f[d+9],E,2336552879);_=s(_,p,m,g,f[d+10],S,4294925233);g=s(g,_,p,m,f[d+11],T,2304563134);
      m=s(m,g,_,p,f[d+12],y,1804603682);p=s(p,m,g,_,f[d+13],E,4254626195);_=s(_,p,m,g,f[d+14],S,2792965006);g=s(g,_,p,m,f[d+15],T,1236535329);
      m=c(m,g,_,p,f[d+1],R,4129170786);p=c(p,m,g,_,f[d+6],w,3225465664);_=c(_,p,m,g,f[d+11],O,643717713);g=c(g,_,p,m,f[d+0],k,3921069994);
      m=c(m,g,_,p,f[d+5],R,3593408605);p=c(p,m,g,_,f[d+10],w,38016083);_=c(_,p,m,g,f[d+15],O,3634488961);g=c(g,_,p,m,f[d+4],k,3889429448);
      m=c(m,g,_,p,f[d+9],R,568446438);p=c(p,m,g,_,f[d+14],w,3275163606);_=c(_,p,m,g,f[d+3],O,4107603335);g=c(g,_,p,m,f[d+8],k,1163531501);
      m=c(m,g,_,p,f[d+13],R,2850285829);p=c(p,m,g,_,f[d+2],w,4243563512);_=c(_,p,m,g,f[d+7],O,1735328473);g=c(g,_,p,m,f[d+12],k,2368359562);
      m=u(m,g,_,p,f[d+5],I,4294588738);p=u(p,m,g,_,f[d+8],D,2272392833);_=u(_,p,m,g,f[d+11],B,1839030562);g=u(g,_,p,m,f[d+14],x,4259657740);
      m=u(m,g,_,p,f[d+1],I,2763975236);p=u(p,m,g,_,f[d+4],D,1272893353);_=u(_,p,m,g,f[d+7],B,4139469664);g=u(g,_,p,m,f[d+10],x,3200236656);
      m=u(m,g,_,p,f[d+13],I,681279174);p=u(p,m,g,_,f[d+0],D,3936430074);_=u(_,p,m,g,f[d+3],B,3572445317);g=u(g,_,p,m,f[d+6],x,76029189);
      m=u(m,g,_,p,f[d+9],I,3654602809);p=u(p,m,g,_,f[d+12],D,3873151461);_=u(_,p,m,g,f[d+15],B,530742520);g=u(g,_,p,m,f[d+2],x,3299628645);
      m=l(m,g,_,p,f[d+0],M,4096336452);p=l(p,m,g,_,f[d+7],P,1126891415);_=l(_,p,m,g,f[d+14],U,2878612391);g=l(g,_,p,m,f[d+2],H,4237533241);
      m=l(m,g,_,p,f[d+5],M,1700485571);p=l(p,m,g,_,f[d+12],P,2399980690);_=l(_,p,m,g,f[d+3],U,4293915773);g=l(g,_,p,m,f[d+10],H,2240044497);
      m=l(m,g,_,p,f[d+1],M,1873313359);p=l(p,m,g,_,f[d+8],P,4264355552);_=l(_,p,m,g,f[d+15],U,2734768916);g=l(g,_,p,m,f[d+6],H,1309151649);
      m=l(m,g,_,p,f[d+13],M,4149444226);p=l(p,m,g,_,f[d+4],P,3174756917);_=l(_,p,m,g,f[d+11],U,718787259);g=l(g,_,p,m,f[d+2],H,3951481745);
      v[0]=q(m,v[0]);v[1]=q(g,v[1]);v[2]=q(_,v[2]);v[3]=q(p,v[3]);
    }
    return h(v[0])+h(v[1])+h(v[2])+h(v[3]);
  }

  async function generateHash() {
    errorDiv.textContent = '';
    container.style.display = 'none';
    const text = input.value;
    if (!text) return;
    const algorithm = algo.value;

    try {
      let hash;
      if (algorithm === 'MD5') {
        hash = md5(text);
      } else {
        const encoder = new TextEncoder();
        const data = encoder.encode(text);
        const hashBuffer = await crypto.subtle.digest(algorithm, data);
        hash = Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('');
      }
      output.textContent = hash;
      container.style.display = '';
    } catch (e) {
      errorDiv.innerHTML = '<span class="error">' + escapeHtml(e.message) + '</span>';
    }
  }

  input.oninput = generateHash;
  algo.onchange = generateHash;
  $('#hash-copy').onclick = () => copyToClipboard(output.textContent);
});

// ============================
//  TOOL 9: QR CODE GENERATOR
// ============================

register('qrcode', 'tool.qrcode', 'tool.qrcode.desc', (body) => {
  body.innerHTML = `
    <div class="form-group">
      <label>${t('qr.input')}</label>
      <input type="text" id="qr-input" placeholder="${t('qr.input')}..." />
    </div>
    <div style="margin-bottom:16px;display:flex;gap:16px;align-items:end;flex-wrap:wrap;">
      <div>
        <label>${t('qr.size')}</label>
        <select id="qr-size">
          <option value="150">150x150</option>
          <option value="200" selected>200x200</option>
          <option value="300">300x300</option>
          <option value="400">400x400</option>
        </select>
      </div>
      <button class="btn btn-primary" id="qr-generate">${t('qr.generate')}</button>
    </div>
    <div id="qr-result" style="display:none;">
      <div class="qr-container"><img id="qr-image" src="" alt="QR Code" /></div>
      <div class="btn-group" style="justify-content:center;">
        <button class="btn btn-sm" id="qr-download">${t('qr.download')}</button>
      </div>
    </div>
    <div id="qr-error"></div>
  `;

  $('#qr-generate').onclick = () => {
    const text = $('#qr-input').value.trim();
    const size = $('#qr-size').value;
    $('#qr-error').textContent = '';
    if (!text) {
      $('#qr-error').innerHTML = '<span class="error">' + t('qr.empty') + '</span>';
      return;
    }
    const url = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(text)}`;
    const img = $('#qr-image');
    img.src = url;
    img.onerror = () => {
      $('#qr-error').innerHTML = '<span class="error">' + t('qr.failed') + '</span>';
      $('#qr-result').style.display = 'none';
    };
    img.onload = () => { $('#qr-result').style.display = ''; };
  };

  $('#qr-download').onclick = () => {
    const img = $('#qr-image');
    if (!img.src) return;
    fetch(img.src).then(r => r.blob()).then(blob => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'qrcode.png';
      a.click();
      URL.revokeObjectURL(a.href);
    }).catch(() => toast(t('qr.downloadFail')));
  };

  let qrTimer;
  $('#qr-input').oninput = function() {
    clearTimeout(qrTimer);
    qrTimer = setTimeout(() => $('#qr-generate').click(), 500);
  };
});

// ============================
//  TOOL 10: COLOR CONVERTER
// ============================

register('color', 'tool.color', 'tool.color.desc', (body) => {
  body.innerHTML = `
    <div class="two-col">
      <div>
        <div class="form-group">
          <label>${t('color.picker')}</label>
          <input type="color" id="color-picker" value="#58a6ff" style="width:100%;height:48px;cursor:pointer;padding:2px;" />
        </div>
        <div class="color-swatch" id="color-swatch" style="background:#58a6ff;"></div>
      </div>
      <div>
        <div class="form-group">
          <label>${t('color.manual')}</label>
          <input type="text" id="color-input" placeholder="#58a6ff / rgb(88,166,255) / hsl(210,100%,67%)" />
        </div>
        <div id="color-error"></div>
      </div>
    </div>
    <div style="margin-top:20px;">
      <div class="form-group"><label>${t('color.hex')}</label><div class="result-area" id="color-hex"></div></div>
      <div class="form-group"><label>${t('color.rgb')}</label><div class="result-area" id="color-rgb"></div></div>
      <div class="form-group"><label>${t('color.hsl')}</label><div class="result-area" id="color-hsl"></div></div>
      <div class="btn-group">
        <button class="btn btn-sm" id="color-copy-hex">${t('color.copyHex')}</button>
        <button class="btn btn-sm" id="color-copy-rgb">${t('color.copyRgb')}</button>
        <button class="btn btn-sm" id="color-copy-hsl">${t('color.copyHsl')}</button>
      </div>
    </div>
  `;

  function updateFromColor(colorStr) {
    $('#color-error').textContent = '';
    const temp = document.createElement('div');
    temp.style.color = colorStr;
    if (!temp.style.color) {
      $('#color-error').innerHTML = '<span class="error">' + t('color.invalid') + '</span>';
      return;
    }
    const ctx = document.createElement('canvas').getContext('2d');
    ctx.fillStyle = colorStr;
    updateAll(ctx.fillStyle);
  }

  function updateAll(hex) {
    const ctx = document.createElement('canvas').getContext('2d');
    ctx.fillStyle = hex;
    const fill = ctx.fillStyle;
    const r = parseInt(fill.slice(1,3), 16);
    const g = parseInt(fill.slice(3,5), 16);
    const b = parseInt(fill.slice(5,7), 16);
    const rr = r/255, gg = g/255, bb = b/255;
    const max = Math.max(rr,gg,bb), min = Math.min(rr,gg,bb);
    let h = 0, s = 0, l = (max+min)/2;
    if (max !== min) {
      const d = max-min;
      s = l > 0.5 ? d/(2-max-min) : d/(max+min);
      if (max === rr) h = ((gg-bb)/d + (gg<bb?6:0)) / 6;
      else if (max === gg) h = ((bb-rr)/d + 2) / 6;
      else h = ((rr-gg)/d + 4) / 6;
    }
    const hexOut = '#' + [r,g,b].map(x => x.toString(16).padStart(2,'0')).join('');
    const rgbOut = `rgb(${r}, ${g}, ${b})`;
    const hslOut = `hsl(${Math.round(h*360)}, ${Math.round(s*100)}%, ${Math.round(l*100)}%)`;

    $('#color-hex').textContent = hexOut;
    $('#color-rgb').textContent = rgbOut;
    $('#color-hsl').textContent = hslOut;
    $('#color-swatch').style.background = hexOut;
    $('#color-picker').value = hexOut;
  }

  $('#color-picker').oninput = function() { updateAll(this.value); };
  $('#color-input').oninput = function() { updateFromColor(this.value.trim()); };
  $('#color-copy-hex').onclick = () => copyToClipboard($('#color-hex').textContent);
  $('#color-copy-rgb').onclick = () => copyToClipboard($('#color-rgb').textContent);
  $('#color-copy-hsl').onclick = () => copyToClipboard($('#color-hsl').textContent);
  updateAll('#58a6ff');
});

// ============================
//  TOOL 11: MARKDOWN PREVIEW
// ============================

register('markdown', 'tool.markdown', 'tool.markdown.desc', (body) => {
  body.innerHTML = `
    <div class="two-col">
      <div>
        <div class="form-group">
          <label>${t('md.input')}</label>
          <textarea id="md-input" class="large">${t('md.placeholder')}</textarea>
        </div>
      </div>
      <div>
        <div class="form-group">
          <label>${t('md.preview')}</label>
          <div class="md-preview" id="md-preview"></div>
        </div>
      </div>
    </div>
  `;

  function parseMD(md) {
    let html = escapeHtml(md);
    html = html.replace(/```(\w*)\n([\s\S]*?)```/g, (_, lang, code) => `<pre><code>${code.trim()}</code></pre>`);
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
    html = html.replace(/^#### (.+)$/gm, '<h4>$1</h4>');
    html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>');
    html = html.replace(/^## (.+)$/gm, '<h2>$1</h2>');
    html = html.replace(/^# (.+)$/gm, '<h1>$1</h1>');
    html = html.replace(/^(---|\*\*\*|___)$/gm, '<hr>');
    html = html.replace(/^&gt; (.+)$/gm, '<blockquote>$1</blockquote>');
    html = html.replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>');
    html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
    html = html.replace(/___(.+?)___/g, '<strong><em>$1</em></strong>');
    html = html.replace(/__(.+?)__/g, '<strong>$1</strong>');
    html = html.replace(/_(.+?)_/g, '<em>$1</em>');
    html = html.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1">');
    html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    html = html.replace(/^[\-\*] (.+)$/gm, '<li>$1</li>');
    html = html.replace(/((?:<li>.*<\/li>\n?)+)/g, (match) => match.startsWith('<ul>') ? match : '<ul>\n' + match + '</ul>\n');
    const lines = html.split('\n');
    const result = [];
    for (let line of lines) {
      const trimmed = line.trim();
      if (!trimmed) { result.push(''); continue; }
      if (trimmed.startsWith('<')) { result.push(line); continue; }
      result.push('<p>' + line + '</p>');
    }
    return result.join('\n');
  }

  const input = $('#md-input');
  const preview = $('#md-preview');
  input.oninput = () => { preview.innerHTML = parseMD(input.value); };
  preview.innerHTML = parseMD(input.value);
});

// ============================
//  TOOL 12: DIFF CHECKER
// ============================

register('diff', 'tool.diff', 'tool.diff.desc', (body) => {
  body.innerHTML = `
    <div class="two-col">
      <div>
        <div class="form-group">
          <label>${t('diff.original')}</label>
          <textarea id="diff-left" class="large" placeholder="${t('diff.original')}..."></textarea>
        </div>
      </div>
      <div>
        <div class="form-group">
          <label>${t('diff.modified')}</label>
          <textarea id="diff-right" class="large" placeholder="${t('diff.modified')}..."></textarea>
        </div>
      </div>
    </div>
    <button class="btn btn-primary" id="diff-compare" style="margin-bottom:16px;">${t('common.compare')}</button>
    <div id="diff-result" style="display:none;">
      <div class="form-group">
        <label>${t('diff.result')}</label>
        <div class="result-area" id="diff-output" style="max-height:500px;"></div>
      </div>
    </div>
  `;

  function lcs(a, b) {
    const m = a.length, n = b.length;
    const dp = Array.from({length: m+1}, () => new Array(n+1).fill(0));
    for (let i = 1; i <= m; i++)
      for (let j = 1; j <= n; j++)
        dp[i][j] = a[i-1] === b[j-1] ? dp[i-1][j-1] + 1 : Math.max(dp[i-1][j], dp[i][j-1]);
    const result = [];
    let i = m, j = n;
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && a[i-1] === b[j-1]) { result.unshift({type:'same', line:a[i-1]}); i--; j--; }
      else if (j > 0 && (i === 0 || dp[i][j-1] >= dp[i-1][j])) { result.unshift({type:'added', line:b[j-1]}); j--; }
      else { result.unshift({type:'removed', line:a[i-1]}); i--; }
    }
    return result;
  }

  $('#diff-compare').onclick = () => {
    const left = $('#diff-left').value.split('\n');
    const right = $('#diff-right').value.split('\n');
    const result = $('#diff-result');
    const output = $('#diff-output');

    if (left.length === 0 && right.length === 0) {
      output.innerHTML = '<span class="info-text">' + t('diff.empty') + '</span>';
      result.style.display = '';
      return;
    }

    const diffs = lcs(left, right);
    let html = '';
    let addedCount = 0, removedCount = 0;
    for (const d of diffs) {
      if (d.type === 'added') { html += `<div class="diff-line diff-added">+ ${escapeHtml(d.line)}</div>`; addedCount++; }
      else if (d.type === 'removed') { html += `<div class="diff-line diff-removed">- ${escapeHtml(d.line)}</div>`; removedCount++; }
      else { html += `<div class="diff-line diff-unchanged">  ${escapeHtml(d.line)}</div>`; }
    }

    if (addedCount === 0 && removedCount === 0) {
      output.innerHTML = '<span class="success-msg">' + t('diff.identical') + '</span>';
    } else {
      output.innerHTML = `<div class="info-text" style="margin-bottom:8px;"><span class="diff-added">+${addedCount} ${t('diff.added')}</span>, <span class="diff-removed">-${removedCount} ${t('diff.removed')}</span></div>` + html;
    }
    result.style.display = '';
  };
});

// ============================
//  INITIALIZATION
// ============================

(function init() {
  // Apply i18n to static DOM elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (I18N[currentLang][key]) el.textContent = I18N[currentLang][key];
  });

  // Set lang switcher text
  const btn = $('#lang-switch');
  if (btn) btn.textContent = currentLang === 'zh' ? 'EN' : '中';

  // Render initial tool
  const hash = window.location.hash.slice(1) || 'json';
  renderTool(hash);
})();
