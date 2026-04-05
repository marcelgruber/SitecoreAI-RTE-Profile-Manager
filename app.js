'use strict';

// ============================================
// Constants
// ============================================
const AUTH_URL = 'https://auth.sitecorecloud.io/oauth/token';
const API_BASE = 'https://xmapps-api.sitecorecloud.io';
const REPO_URL = 'https://github.com/marcelgruber/SitecoreAI-RTE-Profile-Manager';
const BLOG_URL = 'https://sitecore.marcelgruber.ca';
const BLOG_POST_RTE_PROFILES_URL = 'https://sitecore.marcelgruber.ca/posts/ck-editor-profiles-sitecoreai';


const AVAILABLE_ITEMS = {
  'Text Formatting': [
    { id: 'bold', label: 'Bold' },
    { id: 'italic', label: 'Italic' },
    { id: 'underline', label: 'Underline' },
    { id: 'emphasis', label: 'Emphasis' },
    { id: 'strikethrough', label: 'Strikethrough' },
    { id: 'subscript', label: 'Subscript' },
    { id: 'superscript', label: 'Superscript' },
    { id: 'removeFormat', label: 'Remove Format' },
  ],
  'Colors': [
    { id: 'fontColor', label: 'Font Color' },
    { id: 'fontBackgroundColor', label: 'BG Color' },
  ],
  'Block': [
    { id: 'heading', label: 'Heading' },
    { id: 'style', label: 'Styles' },
    { id: 'blockQuote', label: 'Block Quote' },
    { id: 'alignment', label: 'Alignment' },
  ],
  'Lists & Indent': [
    { id: 'bulletedList', label: 'Bulleted List' },
    { id: 'numberedList', label: 'Numbered List' },
    { id: 'outdent', label: 'Outdent' },
    { id: 'indent', label: 'Indent' },
  ],
  'Links': [
    { id: 'link', label: 'Link' },
    { id: 'internalLink', label: 'Internal Link' },
    { id: 'phoneLink', label: 'Phone Link' },
  ],
  'Insert': [
    { id: 'sitecoreSelectMedia', label: 'Select Media' },
    { id: 'insertTable', label: 'Insert Table' },
    { id: 'horizontalLine', label: 'Horizontal Line' },
  ],
  'Other': [
    { id: 'findAndReplace', label: 'Find & Replace' },
    { id: 'sourceEditing', label: 'Source Editing' },
    { id: 'sitecoreResetFieldValue', label: 'Reset Field' },
  ],
};

// Flatten available items for quick lookup
const ALL_ITEMS_MAP = {};
for (const items of Object.values(AVAILABLE_ITEMS)) {
  for (const item of items) {
    ALL_ITEMS_MAP[item.id] = item;
  }
}

const ITEM_VISUALS = {
  bold: {
    iconPath: 'icons/bold.jpg',
    description: 'Make the selected text bold.',
  },
  italic: {
    iconPath: 'icons/italic.jpg',
    description: 'Make the selected text italic.',
  },
  underline: {
    iconPath: 'icons/underline.jpg',
    description: 'Underline the selected text.',
  },
  strikethrough: {
    iconPath: 'icons/strikethrough.jpg',
    description: 'Strike through the selected text.',
  },
  subscript: {
    iconPath: 'icons/subscript.jpg',
    description: 'Format text as subscript.',
  },
  superscript: {
    iconPath: 'icons/superscript.jpg',
    description: 'Format text as superscript.',
  },
  removeFormat: {
    iconPath: 'icons/remove-format.jpg',
    description: 'Remove formatting from the selected text.',
  },
  fontColor: {
    iconPath: 'icons/font-color.png',
    description: 'Change the text color.',
  },
  fontBackgroundColor: {
    iconPath: 'icons/font-background-color.png',
    description: 'Change the text background color.',
  },
  style: {
    iconPath: 'icons/styles.jpg',
    description: 'Apply a predefined text style.',
  },
  blockQuote: {
    iconPath: 'icons/block-quote.jpg',
    description: 'Format the selection as a block quote.',
  },
  alignment: {
    iconPath: 'icons/alignment.jpg',
    description: 'Align the current paragraph or block.',
  },
  bulletedList: {
    iconPath: 'icons/bulleted-list.jpg',
    description: 'Start or toggle a bulleted list.',
  },
  numberedList: {
    iconPath: 'icons/numbered-list.jpg',
    description: 'Start or toggle a numbered list.',
  },
  outdent: {
    iconPath: 'icons/indentation.jpg',
    description: 'Decrease the indentation level.',
  },
  indent: {
    iconPath: 'icons/indentation.jpg',
    description: 'Increase the indentation level.',
  },
  link: {
    iconPath: 'icons/link.jpg',
    description: 'Insert or edit a hyperlink.',
  },
  internalLink: {
    iconPath: 'icons/insert-internal-link.jpg',
    description: 'Insert a link to internal Sitecore content.',
  },
  phoneLink: {
    iconPath: 'icons/add-phone-number.jpg',
    description: 'Insert a clickable phone number link.',
  },
  sitecoreSelectMedia: {
    iconPath: 'icons/select-media.jpg',
    description: 'Insert or select media from Sitecore.',
  },
  insertTable: {
    iconPath: 'icons/table.jpg',
    description: 'Insert a table.',
  },
  horizontalLine: {
    iconPath: 'icons/horizontal-line.jpg',
    description: 'Insert a horizontal divider line.',
  },
  sourceEditing: {
    iconPath: 'icons/edit-format-code.jpg',
    description: 'Edit the source markup directly.',
  },
  sitecoreResetFieldValue: {
    iconPath: 'icons/reset-field-value.png',
    description: 'Reset the field back to its inherited value.',
  },
};

// Starter templates for new profiles (value is full config JSON string)
const PROFILE_TEMPLATES = [
  {
    name: 'Minimal',
    description: 'Bold, italic, and link only.',
    value: '{"toolbar":{"items":["bold","italic","link"]}}',
  },
  {
    name: 'Marketing',
    description: 'Headings, lists, links, and media picker.',
    value: '{"toolbar":{"items":["bold","italic","underline","|","heading","|","bulletedList","numberedList","|","link","internalLink","|","horizonSelectMedia"]}}',
  },
  {
    name: 'Full with Custom Styles',
    description: 'Full toolbar with formatting group and custom style definitions.',
    value: '{"toolbar":{"items":["bold","italic","emphasis","underline","style","blockQuote",{"group":"formatting","label":"Formatting","icon":"text","items":["strikethrough","subscript","superscript","|","removeFormat"]},"fontColor","fontBackgroundColor","|","heading","|","alignment","bulletedList","numberedList","|","outdent","indent","|","link","internalLink","phoneLink","|",{"group":"insert","label":"Insert","withText":false,"icon":"plus","items":["sitecoreSelectMedia","insertTable","horizontalLine"]},"|","sourceEditing","|","sitecoreResetFieldValue"]},"style":{"definitions":[{"name":"Article category","element":"h3","classes":["category"]},{"name":"Info box","element":"p","classes":["info-box"]}]}}',
  },
];

// ============================================
// State
// ============================================
const MAX_API_LOG = 50;

const state = {
  credentials: { clientId: '', clientSecret: '', environmentId: 'main' },
  token: null,
  tokenExpiry: null,
  connected: false,
  activeTab: 'connect',
  profiles: [],
  sites: [],
  loading: false,
  // Toolbar builder state
  editingProfile: null,   // { id, name, toolbarItems, styleDefinitions } or null
  isNewProfile: false,
  showTemplatePicker: false,
  builderUndoStack: [],
  builderRedoStack: [],
  // API Inspector: recent request/response log
  apiLog: [],
};

// Countdown timer for token expiry (cleared when leaving Connect tab or disconnecting)
let tokenCountdownInterval = null;
let dragState = null;

// ============================================
// DOM References
// ============================================
const $content = () => document.getElementById('content');
const $nav = () => document.getElementById('nav');
const $connStatus = () => document.getElementById('connection-status');

// ============================================
// Storage (chrome.storage.local)
// ============================================
async function saveCredentials() {
  if (typeof chrome !== 'undefined' && chrome.storage) {
    await chrome.storage.local.set({
      rteCredentials: {
        clientId: state.credentials.clientId,
        clientSecret: state.credentials.clientSecret,
        environmentId: state.credentials.environmentId,
      }
    });
  }
}

async function loadCredentials() {
  if (typeof chrome !== 'undefined' && chrome.storage) {
    const data = await chrome.storage.local.get('rteCredentials');
    if (data.rteCredentials) {
      state.credentials = { ...state.credentials, ...data.rteCredentials };
    }
  }
}

async function clearCredentials() {
  if (typeof chrome !== 'undefined' && chrome.storage) {
    await chrome.storage.local.remove('rteCredentials');
  }
}

// ============================================
// API Layer
// ============================================
async function authenticate(clientId, clientSecret) {
  const resp = await fetch(AUTH_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      grant_type: 'client_credentials',
      audience: 'https://api.sitecorecloud.io',
    }),
  });
  if (!resp.ok) {
    const text = await resp.text();
    throw new Error(`Auth failed (${resp.status}): ${text}`);
  }
  return resp.json();
}

async function apiRequest(method, path, body = null) {
  if (!state.token) throw new Error('Not authenticated');

  // Check token expiry
  if (state.tokenExpiry && Date.now() > state.tokenExpiry) {
    showToast('Token expired. Please reconnect.', 'error');
    handleDisconnect();
    throw new Error('Token expired');
  }

  const opts = {
    method,
    headers: {
      'Authorization': `Bearer ${state.token}`,
      'Accept': 'application/json',
    },
  };

  if (body) {
    opts.headers['Content-Type'] = 'application/json';
    opts.body = JSON.stringify(body);
  }

  const reqBodyForLog = body ? JSON.stringify(body, null, 2) : null;
  const startedAt = Date.now();

  let resp;
  let rawResponse = '';
  let status = 0;
  try {
    resp = await fetch(`${API_BASE}${path}`, opts);
    status = resp.status;
    rawResponse = await resp.text();
  } catch (err) {
    pushApiLog({ method, path, requestBody: reqBodyForLog, status: 0, responseBody: null, error: String(err.message), duration: Date.now() - startedAt });
    throw err;
  }

  if (!resp.ok) {
    pushApiLog({ method, path, requestBody: reqBodyForLog, status, responseBody: rawResponse || null, error: `API error (${resp.status})`, duration: Date.now() - startedAt });
    throw new Error(`API error (${resp.status}): ${rawResponse}`);
  }

  pushApiLog({ method, path, requestBody: reqBodyForLog, status, responseBody: rawResponse || null, error: null, duration: Date.now() - startedAt });

  const contentType = resp.headers.get('content-type');
  if (contentType && contentType.includes('application/json') && rawResponse) {
    try {
      return JSON.parse(rawResponse);
    } catch {
      return null;
    }
  }
  return null;
}

function pushApiLog(entry) {
  state.apiLog.unshift({ ...entry, id: String(Date.now()) + Math.random().toString(36).slice(2), timestamp: new Date().toISOString() });
  if (state.apiLog.length > MAX_API_LOG) state.apiLog.length = MAX_API_LOG;
}

async function fetchProfiles() {
  const data = await apiRequest('GET', '/api/ui/v1/editorprofiles');
  // API may return an array directly or wrapped
  return Array.isArray(data) ? data : (data?.data || []);
}

async function createProfile(name, toolbarConfig) {
  // POST uses "value" field
  return apiRequest('POST', '/api/ui/v1/editorprofiles', {
    name,
    value: JSON.stringify(toolbarConfig),
  });
}

async function updateProfile(id, name, toolbarConfig) {
  // PATCH uses "profile" field (NOT "value"!)
  return apiRequest('PATCH', `/api/ui/v1/editorprofiles/${id}`, {
    name,
    profile: JSON.stringify(toolbarConfig),
  });
}

async function deleteProfile(id) {
  return apiRequest('DELETE', `/api/ui/v1/editorprofiles/${id}`);
}

async function fetchSites() {
  const data = await apiRequest('GET', '/api/v1/sites');
  return Array.isArray(data) ? data : (data?.data || data?.sites || []);
}

async function updateSiteProfiles(siteId, environmentId, profileIds) {
  return apiRequest('PATCH', `/api/v1/sites/${siteId}?environmentId=${environmentId}`, {
    editorProfiles: profileIds,
  });
}

// ============================================
// Toast Notifications
// ============================================
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 4000);
}

// ============================================
// Navigation
// ============================================
function switchTab(tab) {
  state.activeTab = tab;
  state.editingProfile = null;
  state.isNewProfile = false;
  state.showTemplatePicker = false;
  updateNav();
  render();
}

function updateNav() {
  document.querySelectorAll('.nav-item').forEach(btn => {
    const tab = btn.dataset.tab;
    btn.classList.toggle('active', tab === state.activeTab);
    if (tab !== 'connect' && tab !== 'about') {
      btn.disabled = !state.connected;
    }
    // Show profile count next to Profiles tab
    if (tab === 'profiles' && state.connected && state.profiles.length > 0) {
      btn.textContent = `Profiles (${state.profiles.length})`;
    } else if (tab === 'profiles') {
      btn.textContent = 'Profiles';
    }
  });

  const status = $connStatus();
  if (status) {
    status.className = `status ${state.connected ? 'connected' : 'disconnected'}`;
    status.innerHTML = `<span class="status-dot"></span>${state.connected ? 'Connected' : 'Disconnected'}`;
  }
}

// ============================================
// Rendering: Main
// ============================================
function render() {
  const content = $content();
  if (!content) return;

  if (state.activeTab !== 'connect') stopTokenCountdown();

  switch (state.activeTab) {
    case 'connect': renderConnect(content); break;
    case 'profiles': renderProfiles(content); break;
    case 'sites': renderSites(content); break;
    case 'api-inspector': renderApiInspector(content); break;
    case 'about': renderAbout(content); break;
  }
}

// ============================================
// Token countdown
// ============================================
function formatTimeLeft(ms) {
  if (ms <= 0) return 'Expired';
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const parts = [];
  if (hours > 0) parts.push(`${hours}h`);
  if (minutes > 0 || hours > 0) parts.push(`${minutes}m`);
  parts.push(`${seconds}s`);
  return parts.join(' ');
}

function updateTokenCountdown() {
  const el = document.getElementById('token-countdown');
  if (!el || !state.tokenExpiry) return;
  const left = state.tokenExpiry - Date.now();
  el.textContent = formatTimeLeft(left);
  if (left <= 0) {
    stopTokenCountdown();
    el.classList.add('token-expired');
  }
}

function startTokenCountdown() {
  stopTokenCountdown();
  updateTokenCountdown();
  tokenCountdownInterval = setInterval(updateTokenCountdown, 1000);
}

function stopTokenCountdown() {
  if (tokenCountdownInterval) {
    clearInterval(tokenCountdownInterval);
    tokenCountdownInterval = null;
  }
}

// ============================================
// Rendering: Connect
// ============================================
function renderConnect(container) {
  // Stop countdown if we're re-rendering (e.g. after disconnect)
  if (!state.connected) stopTokenCountdown();

  container.innerHTML = `
    <h2 class="page-title">Connect to SitecoreAI</h2>
    <p class="page-subtitle">Enter your client credentials from the SitecoreAI Deploy Portal.</p>
    <div class="card credentials-help-card">
      <h3 class="section-title">How to get client credentials</h3>
      <p class="mb-8">
        <a href="https://deploy.sitecorecloud.io/credentials/environment" target="_blank" rel="noopener noreferrer" class="credentials-link">
          Open SitecoreAI Deploy → Credentials
          <svg class="credentials-link-external-icon" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        </a>
      </p>
      <ol class="credentials-steps">
        <li>In the Sitecore Cloud Portal, open <strong>SitecoreAI Deploy</strong>.</li>
        <li>Click <strong>Credentials</strong> → <strong>Environment</strong> → <strong>Create credentials</strong> → <strong>Automation</strong>.</li>
        <li>Fill out the automation client details, then click <strong>Create</strong>.</li>
        <li>Copy the client ID and the client secret and paste them in here.</li>
      </ol>
    </div>
    <div class="card connect-card">
      <form id="connect-form">
        <div class="form-group">
          <label for="client-id">Client ID</label>
          <input type="text" id="client-id" placeholder="Your client ID" value="${escHtml(state.credentials.clientId)}">
        </div>
        <div class="form-group">
          <label for="client-secret">Client Secret</label>
          <input type="password" id="client-secret" placeholder="Your client secret" value="${escHtml(state.credentials.clientSecret)}">
        </div>
        <div class="form-group">
          <label for="env-id">Environment ID</label>
          <input type="text" id="env-id" placeholder="main" value="${escHtml(state.credentials.environmentId)}">
          <div class="hint">Used when assigning profiles to sites. Usually "main".</div>
        </div>
        <div class="form-group">
          <label class="checkbox-row">
            <input type="checkbox" id="save-creds" checked>
            Remember credentials in extension storage
          </label>
        </div>
        ${state.connected
          ? `<div style="display:flex;gap:8px;">
               <button type="button" class="btn btn-danger" id="disconnect-btn">Disconnect</button>
             </div>
             <div class="token-info">
               Connected. Token expires in <strong id="token-countdown">—</strong>
               <span class="token-expiry-absolute">(${state.tokenExpiry ? new Date(state.tokenExpiry).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }) : '—'})</span>
             </div>`
          : `<button type="submit" class="btn btn-primary" id="connect-btn">
               Connect
             </button>`
        }
      </form>
    </div>
  `;

  const form = document.getElementById('connect-form');
  form.addEventListener('submit', handleConnect);

  const disconnectBtn = document.getElementById('disconnect-btn');
  if (disconnectBtn) disconnectBtn.addEventListener('click', handleDisconnect);

  if (state.connected && state.tokenExpiry) startTokenCountdown();
}

// ============================================
// Rendering: Profiles
// ============================================
function renderProfiles(container) {
  if (state.showTemplatePicker) {
    renderTemplatePicker(container);
    return;
  }
  if (state.editingProfile) {
    renderToolbarBuilder(container);
    return;
  }

  const profileCards = state.profiles.map(p => {
    let toolbarPreview = '';
    try {
      const config = JSON.parse(p.profile || '{}');
      const items = config?.toolbar?.items || [];
      toolbarPreview = items.map(item => {
        if (item === '|') return '<span class="preview-separator"></span>';
        if (typeof item === 'object') return `<span class="preview-group">${escHtml(item.label || item.group)}</span>`;
        return renderProfilePreviewItem(item);
      }).join('');
    } catch (e) {
      toolbarPreview = '<span class="text-muted text-sm">Unable to parse config</span>';
    }

    return `
      <div class="card profile-card" data-id="${escHtml(p.id)}">
        <div class="card-header">
          <h3>${escHtml(p.name)}</h3>
          <div class="card-actions">
            <button class="btn btn-sm btn-secondary edit-profile-btn" data-id="${escHtml(p.id)}">Edit</button>
            <button class="btn btn-sm btn-secondary duplicate-profile-btn" data-id="${escHtml(p.id)}">Duplicate</button>
            <button class="btn-icon danger delete-profile-btn" data-id="${escHtml(p.id)}" title="Delete">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
            </button>
          </div>
        </div>
        <div class="toolbar-preview">${toolbarPreview}</div>
        <div class="text-mono text-sm text-muted">ID: ${escHtml(p.id)}</div>
      </div>
    `;
  }).join('');

  container.innerHTML = `
    <div class="profiles-header">
      <div>
        <h2 class="page-title">Editor Profiles</h2>
        <p class="page-subtitle">${state.profiles.length} profile${state.profiles.length !== 1 ? 's' : ''} found</p>
      </div>
      <div style="display:flex;gap:8px;">
        <button class="btn btn-secondary" id="refresh-profiles-btn">Refresh</button>
        <button class="btn btn-primary" id="new-profile-btn">+ New Profile</button>
      </div>
    </div>
    ${state.loading
      ? '<div class="loading-skeleton"></div><div class="loading-skeleton"></div>'
      : state.profiles.length === 0
        ? `<div class="empty-state">
             <h3>No editor profiles</h3>
             <p>Create your first RTE profile to customize the CKEditor toolbar.</p>
             <button class="btn btn-primary" id="empty-new-btn">+ New Profile</button>
           </div>`
        : profileCards
    }
  `;

  // Event listeners
  bindClick('new-profile-btn', handleNewProfile);
  bindClick('empty-new-btn', handleNewProfile);
  bindClick('refresh-profiles-btn', handleRefreshProfiles);

  container.querySelectorAll('.edit-profile-btn').forEach(btn => {
    btn.addEventListener('click', () => handleEditProfile(btn.dataset.id));
  });
  container.querySelectorAll('.duplicate-profile-btn').forEach(btn => {
    btn.addEventListener('click', () => handleDuplicateProfile(btn.dataset.id));
  });
  container.querySelectorAll('.delete-profile-btn').forEach(btn => {
    btn.addEventListener('click', () => handleDeleteProfile(btn.dataset.id));
  });
}

// ============================================
// Rendering: Template Picker (new profile)
// ============================================
function renderTemplatePicker(container) {
  const templatesHtml = PROFILE_TEMPLATES.map((t, idx) => `
    <button type="button" class="card template-card" data-template-idx="${idx}">
      <div class="template-name">${escHtml(t.name)}</div>
      <div class="template-desc text-muted text-sm">${escHtml(t.description)}</div>
    </button>
  `).join('');

  container.innerHTML = `
    <div class="template-picker">
      <div class="template-picker-header">
        <button type="button" class="btn btn-secondary btn-sm" id="template-picker-back">← Back</button>
        <h2 class="page-title">New Profile</h2>
        <p class="page-subtitle">Start from a template or create an empty profile.</p>
      </div>
      <div class="template-options">
        <button type="button" class="card template-card template-card-blank" id="template-blank">
          <div class="template-name">Start from scratch</div>
          <div class="template-desc text-muted text-sm">Empty toolbar — add items manually.</div>
        </button>
        ${templatesHtml}
      </div>
    </div>
  `;

  bindClick('template-picker-back', handleTemplatePickerBack);
  bindClick('template-blank', handleStartFromBlank);
  container.querySelectorAll('.template-card[data-template-idx]').forEach(btn => {
    btn.addEventListener('click', () => handleSelectTemplate(parseInt(btn.dataset.templateIdx, 10)));
  });
}

// ============================================
// Rendering: Toolbar Builder
// ============================================
function renderToolbarBuilder(container) {
  const ep = state.editingProfile;
  const canUndo = state.builderUndoStack.length > 0;
  const canRedo = state.builderRedoStack.length > 0;

  // Determine which items are already in the toolbar (for dimming in available panel)
  const usedIds = new Set();
  for (const item of ep.toolbarItems) {
    if (typeof item === 'string' && item !== '|') usedIds.add(item);
    if (typeof item === 'object' && item.items) {
      item.items.forEach(i => { if (typeof i === 'string' && i !== '|') usedIds.add(i); });
    }
  }

  // Available items panel
  const categoriesHtml = Object.entries(AVAILABLE_ITEMS).map(([cat, items]) => {
    const itemsHtml = items.map(item => {
      const used = usedIds.has(item.id);
      const tooltip = getItemTooltip(item.id);
      return `<span
        class="available-item ${used ? 'in-toolbar' : ''}"
        data-id="${item.id}"
        title="${escHtml(tooltip)}"
        aria-label="${escHtml(tooltip)}"
        draggable="${used ? 'false' : 'true'}"
      >${renderToolbarItemVisual(item.id)}</span>`;
    }).join('');
    return `
      <div class="category-section">
        <div class="category-header" data-category="${escHtml(cat)}">
          ${escHtml(cat)}
          <span class="arrow">&#9660;</span>
        </div>
        <div class="category-items" data-category-items="${escHtml(cat)}">${itemsHtml}</div>
      </div>
    `;
  }).join('');

  // Toolbar items
  const toolbarHtml = ep.toolbarItems.map((item, idx) => {
    if (item === '|') {
      return `<div class="toolbar-separator" draggable="true" data-idx="${idx}" title="Toolbar separator">
        <span class="remove-btn" data-idx="${idx}">&times;</span>
      </div>`;
    }
    if (typeof item === 'object') {
      const count = item.items ? item.items.length : 0;
      const groupTooltip = `${item.label || item.group}: contains ${count} item${count === 1 ? '' : 's'}.`;
      return `<div class="toolbar-group" draggable="true" data-idx="${idx}" title="${escHtml(groupTooltip)}">
        <span class="group-label">${escHtml(item.label || item.group)}</span>
        <span class="group-items-count">(${count})</span>
        <span class="remove-btn" data-idx="${idx}">&times;</span>
      </div>`;
    }
    return `<div class="toolbar-item" draggable="true" data-idx="${idx}" title="${escHtml(getItemTooltip(item))}" aria-label="${escHtml(getItemTooltip(item))}">
      ${renderToolbarItemVisual(item)}
      <span class="remove-btn" data-idx="${idx}">&times;</span>
    </div>`;
  }).join('');

  // JSON preview
  // Check if 'style' item is in the toolbar
  const hasStyleItem = ep.toolbarItems.some(item =>
    item === 'style' ||
    (typeof item === 'object' && item.items && item.items.includes('style'))
  );
  const styleDefs = ep.styleDefinitions || [];

  const styleDefsHtml = hasStyleItem ? `
        <div class="style-definitions-zone">
          <div class="panel-header">
            Style Definitions
            <button class="btn btn-sm btn-secondary" id="add-style-def-btn">+ Add Style</button>
          </div>
          <p class="style-defs-hint">Define custom styles for the Styles dropdown. Each style maps to an HTML element with CSS classes.</p>
          ${styleDefs.length === 0
            ? '<div class="style-defs-empty">No styles defined. Add one to populate the Styles dropdown.</div>'
            : styleDefs.map((def, i) => `
              <div class="style-def-row" data-style-idx="${i}">
                <div class="style-def-fields">
                  <div class="form-group form-group-inline">
                    <label>Name</label>
                    <input type="text" class="style-def-name" data-style-idx="${i}" value="${escHtml(def.name)}" placeholder="e.g. Article category">
                  </div>
                  <div class="form-group form-group-inline">
                    <label>Element</label>
                    <select class="style-def-element" data-style-idx="${i}">
                      ${['p','h2','h3','h4','h5','h6','span','div','blockquote','pre'].map(el =>
                        `<option value="${el}" ${def.element === el ? 'selected' : ''}>${el}</option>`
                      ).join('')}
                    </select>
                  </div>
                  <div class="form-group form-group-inline">
                    <label>CSS Classes</label>
                    <input type="text" class="style-def-classes" data-style-idx="${i}" value="${escHtml((def.classes || []).join(' '))}" placeholder="e.g. category heading">
                  </div>
                </div>
                <button class="btn-icon danger remove-style-def-btn" data-style-idx="${i}" title="Remove style">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                </button>
              </div>
            `).join('')
          }
        </div>` : '';

  const jsonConfig = buildToolbarJSON(ep.toolbarItems, ep.styleDefinitions);
  const jsonStr = JSON.stringify(jsonConfig, null, 2);
  container.innerHTML = `
    <div class="builder-header">
      <div class="form-group">
        <label for="profile-name">Profile Name</label>
        <input type="text" id="profile-name" placeholder="e.g. Full, Minimal, Blog" value="${escHtml(ep.name)}">
      </div>
      <div class="builder-actions">
        <button class="btn btn-secondary" id="builder-undo" ${canUndo ? '' : 'disabled'}>Undo</button>
        <button class="btn btn-secondary" id="builder-redo" ${canRedo ? '' : 'disabled'}>Redo</button>
        <button class="btn btn-secondary" id="builder-cancel">Cancel</button>
        <button class="btn btn-success" id="builder-save">
          ${state.isNewProfile ? 'Create Profile' : 'Save Changes'}
        </button>
      </div>
    </div>
    <div class="builder-layout">
      <div class="builder-available">
        <div class="panel-header">Available Items</div>
        ${categoriesHtml}
      </div>
      <div class="builder-main">
        <div class="toolbar-zone">
          <div class="panel-header">
            Toolbar Configuration
            <div class="toolbar-zone-actions">
              <button class="btn btn-sm btn-secondary" id="add-separator-btn">Add |</button>
              <button class="btn btn-sm btn-secondary" id="add-group-btn">Add Group</button>
            </div>
          </div>
          <div class="toolbar-items ${ep.toolbarItems.length === 0 ? 'empty' : ''}" id="toolbar-drop-zone">
            ${toolbarHtml}
          </div>
        </div>
        ${styleDefsHtml}
        <div class="json-preview">
          <div class="panel-header">
            JSON Preview
            <button class="btn btn-sm btn-secondary" id="copy-json-btn">Copy</button>
            <button class="btn btn-sm btn-secondary" id="import-json-btn">Import from JSON</button>
          </div>
          <pre id="json-output">${escHtml(jsonStr)}</pre>
        </div>
      </div>
    </div>
  `;

  // Event listeners
  bindClick('builder-undo', handleUndoBuilder);
  bindClick('builder-redo', handleRedoBuilder);
  bindClick('builder-cancel', handleCancelEdit);
  bindClick('builder-save', handleSaveProfile);
  bindClick('add-separator-btn', handleAddSeparator);
  bindClick('add-group-btn', handleOpenGroupModal);
  bindClick('copy-json-btn', handleCopyJSON);
  bindClick('import-json-btn', handleOpenImportJSON);

  const profileNameInput = document.getElementById('profile-name');
  if (profileNameInput) {
    profileNameInput.addEventListener('change', () => {
      handleProfileNameChange(profileNameInput.value);
    });
  }

  // Category toggles
  container.querySelectorAll('.category-header').forEach(header => {
    header.addEventListener('click', () => {
      header.classList.toggle('collapsed');
      const items = container.querySelector(`[data-category-items="${header.dataset.category}"]`);
      if (items) items.classList.toggle('hidden');
    });
  });

  // Available item clicks
  container.querySelectorAll('.available-item:not(.in-toolbar)').forEach(el => {
    el.addEventListener('click', () => handleAddItem(el.dataset.id));
  });

  // Remove buttons
  container.querySelectorAll('.remove-btn').forEach(el => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      handleRemoveItem(parseInt(el.dataset.idx, 10));
    });
  });

  // Style definitions event listeners
  bindClick('add-style-def-btn', handleAddStyleDef);
  container.querySelectorAll('.remove-style-def-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      handleRemoveStyleDef(parseInt(btn.dataset.styleIdx, 10));
    });
  });
  container.querySelectorAll('.style-def-name, .style-def-element, .style-def-classes').forEach(input => {
    input.addEventListener('change', () => {
      handleUpdateStyleDef(parseInt(input.dataset.styleIdx, 10));
    });
  });

  // Drag and drop
  initDragDrop();
}

// ============================================
// Rendering: Sites
// ============================================
function renderSites(container) {
  const siteCards = state.sites.map(site => {
    const assignedProfiles = site.editorProfiles || [];
    const profileTags = assignedProfiles.map(pid => {
      const profile = state.profiles.find(p => p.id === pid);
      const label = profile ? profile.name : pid.substring(0, 8) + '...';
      return `<span class="site-profile-tag">
        ${escHtml(label)}
        <span class="remove-tag" data-site-id="${escHtml(site.id)}" data-profile-id="${escHtml(pid)}">&times;</span>
      </span>`;
    }).join('');

    const profileOptions = state.profiles
      .filter(p => !assignedProfiles.includes(p.id))
      .map(p => `<option value="${escHtml(p.id)}">${escHtml(p.name)}</option>`)
      .join('');

    return `
      <div class="card site-card" data-site-id="${escHtml(site.id)}">
        <div class="site-name">${escHtml(site.name || 'Unnamed Site')}</div>
        <div class="site-id">${escHtml(site.id)}</div>
        ${assignedProfiles.length > 0
          ? `<div class="site-profiles">${profileTags}</div>`
          : '<div class="text-sm text-muted mt-8">No profiles assigned (using default toolbar)</div>'
        }
        ${profileOptions
          ? `<div class="site-assign-row">
               <select class="assign-select" data-site-id="${escHtml(site.id)}">
                 <option value="">-- Assign a profile --</option>
                 ${profileOptions}
               </select>
               <button class="btn btn-sm btn-primary assign-btn" data-site-id="${escHtml(site.id)}">Assign</button>
             </div>`
          : ''
        }
      </div>
    `;
  }).join('');

  container.innerHTML = `
    <div class="profiles-header">
      <div>
        <h2 class="page-title">Sites</h2>
        <p class="page-subtitle">${state.sites.length} site${state.sites.length !== 1 ? 's' : ''} found</p>
      </div>
      <button class="btn btn-secondary" id="refresh-sites-btn">Refresh</button>
    </div>
    ${state.loading
      ? '<div class="loading-skeleton"></div><div class="loading-skeleton"></div>'
      : state.sites.length === 0
        ? '<div class="empty-state"><h3>No sites found</h3><p>Make sure you are connected with valid credentials.</p></div>'
        : siteCards
    }
  `;

  bindClick('refresh-sites-btn', handleRefreshSites);

  // Assign buttons
  container.querySelectorAll('.assign-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const siteId = btn.dataset.siteId;
      const select = container.querySelector(`.assign-select[data-site-id="${siteId}"]`);
      if (select && select.value) handleAssignProfile(siteId, select.value);
    });
  });

  // Remove profile from site
  container.querySelectorAll('.remove-tag').forEach(tag => {
    tag.addEventListener('click', () => {
      handleUnassignProfile(tag.dataset.siteId, tag.dataset.profileId);
    });
  });
}

// ============================================
// Rendering: API Inspector
// ============================================
function formatJsonForDisplay(str) {
  if (str == null || str === '') return '(empty)';
  try {
    const parsed = typeof str === 'string' ? JSON.parse(str) : str;
    return JSON.stringify(parsed, null, 2);
  } catch {
    return str;
  }
}

function renderAbout(container) {
  container.innerHTML = `
    <h2 class="page-title">About</h2>
    <p class="page-subtitle">SitecoreAI RTE Profile Manager helps you manage CKEditor rich-text editor profiles for SitecoreAI.</p>
    <div class="card about-card">
      <h3 class="section-title">Source code</h3>
      <p class="mb-8">The code for this extension can be inspected on GitHub:</p>
      <p class="mb-16">
        <a href="${REPO_URL}" target="_blank" rel="noopener noreferrer" class="credentials-link">
          ${REPO_URL}
          <svg class="credentials-link-external-icon" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        </a>
      </p>
      <h3 class="section-title">Blog</h3>
      <p class="mb-8">For a better understanding of how this all fits together—including authentication, the REST API, and practical tips—see:</p>
      <p> <a href="${BLOG_POST_RTE_PROFILES_URL}" target="_blank" rel="noopener noreferrer" class="credentials-link">Managing Rich Text Editor Profiles in SitecoreAI<svg class="credentials-link-external-icon" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg></a>
      </p>
      </br>
      <p class="mb-8">Sitecore articles and updates on my blog:</p>
      <p>
        <a href="${BLOG_URL}" target="_blank" rel="noopener noreferrer" class="credentials-link">
          sitecore.marcelgruber.ca
          <svg class="credentials-link-external-icon" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        </a>
      </p>
    </div>
  `;
}

function renderApiInspector(container) {
  const log = state.apiLog;
  const entries = log.length === 0
    ? '<p class="api-inspector-empty">No API calls yet. Connect and use Profiles or Sites to see request/response JSON here.</p>'
    : log.map(entry => {
        const statusClass = entry.status >= 200 && entry.status < 300 ? 'success' : entry.error ? 'error' : 'warning';
        const reqBody = entry.requestBody != null ? formatJsonForDisplay(entry.requestBody) : '(none)';
        const resBody = entry.responseBody != null ? formatJsonForDisplay(entry.responseBody) : (entry.error ? escHtml(entry.error) : '(empty)');
        return `
          <details class="api-log-entry" data-id="${escHtml(entry.id)}">
            <summary class="api-log-summary api-log-summary--${statusClass}">
              <span class="api-log-method">${escHtml(entry.method)}</span>
              <span class="api-log-path">${escHtml(entry.path)}</span>
              <span class="api-log-status">${entry.status || '—'}</span>
              <span class="api-log-duration">${entry.duration != null ? entry.duration + ' ms' : ''}</span>
              <span class="api-log-time">${escHtml(entry.timestamp || '')}</span>
            </summary>
            <div class="api-log-details">
              <div class="api-log-section">
                <strong>Request body</strong>
                <pre class="api-log-pre">${escHtml(reqBody)}</pre>
              </div>
              <div class="api-log-section">
                <strong>Response body (raw JSON)</strong>
                <pre class="api-log-pre">${escHtml(resBody)}</pre>
              </div>
            </div>
          </details>`;
      }).join('');

  container.innerHTML = `
    <h2 class="page-title">API Inspector</h2>
    <p class="page-subtitle">Raw request/response JSON for calls made by this extension to <code>xmapps-api.sitecorecloud.io</code>.</p>
    <div class="api-inspector-actions">
      <button type="button" class="btn btn-secondary" id="api-inspector-clear">Clear log</button>
    </div>
    <div class="api-log-list">${entries}</div>
  `;

  bindClick('api-inspector-clear', () => {
    state.apiLog.length = 0;
    render();
  });
}

// ============================================
// Toolbar Builder: JSON Conversion
// ============================================
function buildToolbarJSON(items, styleDefinitions) {
  const config = {
    toolbar: {
      items: items.map(item => {
        if (typeof item === 'string') return item;
        // Group object
        const group = { group: item.group, label: item.label };
        if (item.icon) group.icon = item.icon;
        if (item.withText !== undefined) group.withText = item.withText;
        if (item.items) group.items = [...item.items];
        return group;
      }),
    },
  };

  // Include style definitions when 'style' is in the toolbar
  const hasStyle = items.some(item =>
    item === 'style' ||
    (typeof item === 'object' && item.items && item.items.includes('style'))
  );
  if (hasStyle && styleDefinitions && styleDefinitions.length > 0) {
    config.style = { definitions: styleDefinitions };
  }

  return config;
}

function parseToolbarItems(profileStr) {
  try {
    const config = JSON.parse(profileStr || '{}');
    return config?.toolbar?.items || [];
  } catch {
    return [];
  }
}

function parseStyleDefinitions(profileStr) {
  try {
    const config = JSON.parse(profileStr || '{}');
    return config?.style?.definitions || [];
  } catch {
    return [];
  }
}

// ============================================
// Drag and Drop
// ============================================
function initDragDrop() {
  const zone = document.getElementById('toolbar-drop-zone');
  if (!zone) return;
  const indicator = document.createElement('div');
  indicator.className = 'drop-indicator';
  let currentDropIdx = null;

  const getItemEls = () => [...zone.querySelectorAll('.toolbar-item, .toolbar-separator, .toolbar-group')]
    .filter(el => !el.classList.contains('dragging'));

  const clearDropIndicator = () => {
    if (indicator.parentNode) indicator.parentNode.removeChild(indicator);
    currentDropIdx = null;
  };

  const placeDropIndicator = (targetEl, insertBefore) => {
    if (!targetEl) {
      zone.appendChild(indicator);
      const items = getItemEls();
      const lastIdx = items.length ? parseInt(items[items.length - 1].dataset.idx, 10) : -1;
      currentDropIdx = lastIdx + 1;
      return;
    }

    const targetIdx = parseInt(targetEl.dataset.idx, 10);
    if (insertBefore) {
      zone.insertBefore(indicator, targetEl);
      currentDropIdx = targetIdx;
      return;
    }

    if (targetEl.nextSibling) {
      zone.insertBefore(indicator, targetEl.nextSibling);
    } else {
      zone.appendChild(indicator);
    }
    currentDropIdx = targetIdx + 1;
  };

  const updateDropIndicator = (clientX, clientY) => {
    const items = getItemEls();
    if (items.length === 0) {
      zone.appendChild(indicator);
      currentDropIdx = 0;
      return;
    }

    const hovered = document.elementFromPoint(clientX, clientY);
    const hoveredItem = hovered ? hovered.closest('.toolbar-item, .toolbar-separator, .toolbar-group') : null;
    if (hoveredItem && zone.contains(hoveredItem)) {
      const rect = hoveredItem.getBoundingClientRect();
      let insertBefore = false;
      if (clientY < rect.top) {
        insertBefore = true;
      } else if (clientY > rect.bottom) {
        insertBefore = false;
      } else {
        insertBefore = clientX < (rect.left + rect.width / 2);
      }
      placeDropIndicator(hoveredItem, insertBefore);
      return;
    }

    const zoneRect = zone.getBoundingClientRect();
    if (clientY <= zoneRect.top) {
      placeDropIndicator(items[0], true);
      return;
    }
    if (clientY >= zoneRect.bottom) {
      placeDropIndicator(items[items.length - 1], false);
      return;
    }

    const closest = items.reduce((acc, el) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const score = Math.abs(cy - clientY) * 2 + Math.abs(cx - clientX);
      if (!acc || score < acc.score) return { el, rect, score };
      return acc;
    }, null);

    if (!closest) {
      placeDropIndicator(items[items.length - 1], false);
      return;
    }

    let insertBefore = false;
    if (clientY < closest.rect.top) {
      insertBefore = true;
    } else if (clientY > closest.rect.bottom) {
      insertBefore = false;
    } else {
      insertBefore = clientX < (closest.rect.left + closest.rect.width / 2);
    }
    placeDropIndicator(closest.el, insertBefore);
  };

  const zoneDraggables = zone.querySelectorAll('[draggable="true"]');
  zoneDraggables.forEach(el => {
    el.addEventListener('dragstart', (e) => {
      dragState = {
        type: 'toolbar',
        idx: parseInt(el.dataset.idx, 10),
      };
      el.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'move';
      zone.classList.add('drag-over');
      updateDropIndicator(e.clientX, e.clientY);
    });
    el.addEventListener('dragend', () => {
      el.classList.remove('dragging');
      dragState = null;
      zone.classList.remove('drag-over');
      clearDropIndicator();
    });
  });

  const availableDraggables = document.querySelectorAll('.available-item[draggable="true"]');
  availableDraggables.forEach(el => {
    el.addEventListener('dragstart', (e) => {
      dragState = {
        type: 'available',
        itemId: el.dataset.id,
      };
      el.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'copyMove';
      zone.classList.add('drag-over');
      updateDropIndicator(e.clientX, e.clientY);
    });
    el.addEventListener('dragend', () => {
      el.classList.remove('dragging');
      dragState = null;
      zone.classList.remove('drag-over');
      clearDropIndicator();
    });
  });

  zone.addEventListener('dragover', (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = dragState?.type === 'available' ? 'copy' : 'move';
    if (!dragState) return;
    zone.classList.add('drag-over');
    updateDropIndicator(e.clientX, e.clientY);
  });

  zone.addEventListener('dragleave', (e) => {
    const rect = zone.getBoundingClientRect();
    const outside = e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom;
    if (outside) {
      zone.classList.remove('drag-over');
      clearDropIndicator();
    }
  });

  zone.addEventListener('drop', (e) => {
    e.preventDefault();
    zone.classList.remove('drag-over');

    if (!dragState || !state.editingProfile) return;
    const dropIdx = currentDropIdx;
    clearDropIndicator();
    if (dropIdx === null) return;

    const arr = state.editingProfile.toolbarItems;
    if (dragState.type === 'toolbar') {
      const dragIdx = dragState.idx;
      const insertAt = dropIdx > dragIdx ? dropIdx - 1 : dropIdx;
      const safeInsertAt = Math.max(0, Math.min(insertAt, arr.length - 1));
      if (safeInsertAt === dragIdx) return;
      pushBuilderHistory();
      const [moved] = arr.splice(dragIdx, 1);
      arr.splice(safeInsertAt, 0, moved);
    } else if (dragState.type === 'available') {
      const safeInsertAt = Math.max(0, Math.min(dropIdx, arr.length));
      if (arr.includes(dragState.itemId)) return;
      pushBuilderHistory();
      arr.splice(safeInsertAt, 0, dragState.itemId);
    }

    renderToolbarBuilder($content());
  });
}

// ============================================
// Event Handlers
// ============================================
async function handleConnect(e) {
  e.preventDefault();
  const clientId = document.getElementById('client-id').value.trim();
  const clientSecret = document.getElementById('client-secret').value.trim();
  const envId = document.getElementById('env-id').value.trim() || 'main';
  const saveCreds = document.getElementById('save-creds').checked;

  if (!clientId || !clientSecret) {
    showToast('Client ID and Secret are required.', 'error');
    return;
  }

  const btn = document.getElementById('connect-btn');
  btn.disabled = true;
  btn.innerHTML = '<span class="spinner"></span> Connecting...';

  try {
    const authData = await authenticate(clientId, clientSecret);
    state.token = authData.access_token;
    state.tokenExpiry = Date.now() + (authData.expires_in * 1000);
    state.connected = true;
    state.credentials = { clientId, clientSecret, environmentId: envId };

    if (saveCreds) await saveCredentials();

    showToast('Connected successfully!', 'success');
    updateNav();
    render();
  } catch (err) {
    showToast(`Connection failed: ${err.message}`, 'error');
    btn.disabled = false;
    btn.innerHTML = 'Connect';
  }
}

function handleDisconnect() {
  if (!confirm('Are you sure you want to disconnect?')) return;
  stopTokenCountdown();
  state.token = null;
  state.tokenExpiry = null;
  state.connected = false;
  state.profiles = [];
  state.sites = [];
  state.editingProfile = null;
  state.activeTab = 'connect';
  updateNav();
  render();
  showToast('Disconnected.', 'info');
}

function handleNewProfile() {
  state.showTemplatePicker = true;
  state.editingProfile = null;
  state.isNewProfile = true;
  render();
}

function handleTemplatePickerBack() {
  state.showTemplatePicker = false;
  state.isNewProfile = false;
  render();
}

function handleStartFromBlank() {
  state.editingProfile = {
    id: null,
    name: '',
    toolbarItems: [],
    styleDefinitions: [],
  };
  resetBuilderHistory();
  state.showTemplatePicker = false;
  render();
}

function handleSelectTemplate(templateIdx) {
  const template = PROFILE_TEMPLATES[templateIdx];
  if (!template) return;
  const toolbarItems = parseToolbarItems(template.value);
  const styleDefinitions = parseStyleDefinitions(template.value) || [];
  state.editingProfile = {
    id: null,
    name: template.name,
    toolbarItems,
    styleDefinitions,
  };
  resetBuilderHistory();
  state.showTemplatePicker = false;
  render();
}

function handleEditProfile(id) {
  const profile = state.profiles.find(p => p.id === id);
  if (!profile) return;

  state.editingProfile = {
    id: profile.id,
    name: profile.name,
    toolbarItems: parseToolbarItems(profile.profile),
    styleDefinitions: parseStyleDefinitions(profile.profile),
  };
  resetBuilderHistory();
  state.isNewProfile = false;
  render();
}

function handleDuplicateProfile(id) {
  const profile = state.profiles.find(p => p.id === id);
  if (!profile) return;

  state.editingProfile = {
    id: null,
    name: `${profile.name} (Copy)`,
    toolbarItems: parseToolbarItems(profile.profile),
    styleDefinitions: parseStyleDefinitions(profile.profile),
  };
  resetBuilderHistory();
  state.isNewProfile = true;
  render();
}

async function handleDeleteProfile(id) {
  const profile = state.profiles.find(p => p.id === id);
  if (!profile) return;

  if (!confirm(`Delete profile "${profile.name}"? This cannot be undone.`)) return;

  try {
    await deleteProfile(id);
    state.profiles = state.profiles.filter(p => p.id !== id);
    showToast(`Deleted "${profile.name}".`, 'success');
    render();
  } catch (err) {
    showToast(`Delete failed: ${err.message}`, 'error');
  }
}

async function handleSaveProfile() {
  const ep = state.editingProfile;
  if (!ep) return;

  const name = document.getElementById('profile-name').value.trim();
  if (!name) {
    showToast('Profile name is required.', 'error');
    return;
  }

  const toolbarConfig = buildToolbarJSON(ep.toolbarItems, ep.styleDefinitions);
  const saveBtn = document.getElementById('builder-save');
  saveBtn.disabled = true;
  saveBtn.innerHTML = '<span class="spinner"></span> Saving...';

  try {
    if (state.isNewProfile) {
      const created = await createProfile(name, toolbarConfig);
      showToast(`Profile "${name}" created!`, 'success');
    } else {
      await updateProfile(ep.id, name, toolbarConfig);
      showToast(`Profile "${name}" updated!`, 'success');
    }

    // Refresh profiles list
    state.profiles = await fetchProfiles();
    state.editingProfile = null;
    state.isNewProfile = false;
    resetBuilderHistory();
    render();
  } catch (err) {
    showToast(`Save failed: ${err.message}`, 'error');
    saveBtn.disabled = false;
    saveBtn.innerHTML = state.isNewProfile ? 'Create Profile' : 'Save Changes';
  }
}

function handleCancelEdit() {
  state.editingProfile = null;
  state.isNewProfile = false;
  resetBuilderHistory();
  render();
}

function handleAddItem(itemId) {
  if (!state.editingProfile) return;
  pushBuilderHistory();
  state.editingProfile.toolbarItems.push(itemId);
  renderToolbarBuilder($content());
}

function handleRemoveItem(idx) {
  if (!state.editingProfile) return;
  pushBuilderHistory();
  state.editingProfile.toolbarItems.splice(idx, 1);
  renderToolbarBuilder($content());
}

function handleAddSeparator() {
  if (!state.editingProfile) return;
  pushBuilderHistory();
  state.editingProfile.toolbarItems.push('|');
  renderToolbarBuilder($content());
}

function handleAddStyleDef() {
  if (!state.editingProfile) return;
  if (!state.editingProfile.styleDefinitions) state.editingProfile.styleDefinitions = [];
  pushBuilderHistory();
  state.editingProfile.styleDefinitions.push({ name: '', element: 'p', classes: [] });
  renderToolbarBuilder($content());
}

function handleRemoveStyleDef(idx) {
  if (!state.editingProfile) return;
  pushBuilderHistory();
  state.editingProfile.styleDefinitions.splice(idx, 1);
  renderToolbarBuilder($content());
}

function handleUpdateStyleDef(idx) {
  if (!state.editingProfile) return;
  const nameInput = document.querySelector(`.style-def-name[data-style-idx="${idx}"]`);
  const elementSelect = document.querySelector(`.style-def-element[data-style-idx="${idx}"]`);
  const classesInput = document.querySelector(`.style-def-classes[data-style-idx="${idx}"]`);
  if (!nameInput || !elementSelect || !classesInput) return;

  const nextValue = {
    name: nameInput.value.trim(),
    element: elementSelect.value,
    classes: classesInput.value.trim().split(/\s+/).filter(Boolean),
  };
  const currentValue = state.editingProfile.styleDefinitions[idx] || { name: '', element: 'p', classes: [] };
  if (JSON.stringify(currentValue) === JSON.stringify(nextValue)) return;

  pushBuilderHistory();
  state.editingProfile.styleDefinitions[idx] = {
    name: nextValue.name,
    element: nextValue.element,
    classes: nextValue.classes,
  };

  renderToolbarBuilder($content());
}

function handleOpenGroupModal() {
  const overlay = document.getElementById('modal-overlay');
  overlay.classList.remove('hidden');

  // Populate checklist with available items not currently in toolbar
  const ep = state.editingProfile;
  const usedIds = new Set();
  for (const item of ep.toolbarItems) {
    if (typeof item === 'string' && item !== '|') usedIds.add(item);
    if (typeof item === 'object' && item.items) {
      item.items.forEach(i => { if (typeof i === 'string') usedIds.add(i); });
    }
  }

  const checklistEl = document.getElementById('group-items-list');
  const allItems = Object.values(AVAILABLE_ITEMS).flat();
  checklistEl.innerHTML = allItems.map(item => `
    <label>
      <input type="checkbox" value="${item.id}" ${usedIds.has(item.id) ? 'disabled' : ''}>
      ${escHtml(item.label)}
      ${usedIds.has(item.id) ? '<span class="text-muted">(in use)</span>' : ''}
    </label>
  `).join('');

  // Clear inputs
  document.getElementById('group-name').value = '';
  document.getElementById('group-label').value = '';
  document.getElementById('group-icon').value = 'text';

  // Bind modal buttons
  document.getElementById('modal-cancel').onclick = () => overlay.classList.add('hidden');
  document.getElementById('modal-save').onclick = handleCreateGroup;
}

function handleCreateGroup() {
  const name = document.getElementById('group-name').value.trim();
  const label = document.getElementById('group-label').value.trim();
  const icon = document.getElementById('group-icon').value;

  if (!name || !label) {
    showToast('Group ID and label are required.', 'error');
    return;
  }

  const checkedItems = [...document.querySelectorAll('#group-items-list input:checked')]
    .map(cb => cb.value);

  if (checkedItems.length === 0) {
    showToast('Select at least one item for the group.', 'error');
    return;
  }

  // Remove selected items from toolbar (if they were there individually)
  const ep = state.editingProfile;
  pushBuilderHistory();
  ep.toolbarItems = ep.toolbarItems.filter(item => {
    if (typeof item === 'string') return !checkedItems.includes(item);
    return true;
  });

  // Add group
  ep.toolbarItems.push({
    group: name,
    label: label,
    icon: icon,
    withText: false,
    items: checkedItems,
  });

  document.getElementById('modal-overlay').classList.add('hidden');
  renderToolbarBuilder($content());
}

async function handleRefreshProfiles() {
  state.loading = true;
  render();
  try {
    state.profiles = await fetchProfiles();
    showToast('Profiles refreshed.', 'success');
  } catch (err) {
    showToast(`Failed to load profiles: ${err.message}`, 'error');
  }
  state.loading = false;
  render();
}

async function handleRefreshSites() {
  state.loading = true;
  render();
  try {
    state.sites = await fetchSites();
    showToast('Sites refreshed.', 'success');
  } catch (err) {
    showToast(`Failed to load sites: ${err.message}`, 'error');
  }
  state.loading = false;
  render();
}

async function handleAssignProfile(siteId, profileId) {
  const site = state.sites.find(s => s.id === siteId);
  if (!site) return;

  const currentProfiles = [...(site.editorProfiles || [])];
  if (currentProfiles.includes(profileId)) return;
  currentProfiles.push(profileId);

  try {
    await updateSiteProfiles(siteId, state.credentials.environmentId, currentProfiles);
    site.editorProfiles = currentProfiles;
    showToast('Profile assigned!', 'success');
    render();
  } catch (err) {
    showToast(`Assign failed: ${err.message}`, 'error');
  }
}

async function handleUnassignProfile(siteId, profileId) {
  const site = state.sites.find(s => s.id === siteId);
  if (!site) return;

  const currentProfiles = (site.editorProfiles || []).filter(id => id !== profileId);

  try {
    await updateSiteProfiles(siteId, state.credentials.environmentId, currentProfiles);
    site.editorProfiles = currentProfiles;
    showToast('Profile removed from site.', 'success');
    render();
  } catch (err) {
    showToast(`Unassign failed: ${err.message}`, 'error');
  }
}

function handleCopyJSON() {
  const jsonEl = document.getElementById('json-output');
  if (!jsonEl) return;
  navigator.clipboard.writeText(jsonEl.textContent).then(() => {
    showToast('JSON copied to clipboard.', 'success');
  });
}

function handleOpenImportJSON() {
  const overlay = document.getElementById('json-import-overlay');
  const textarea = document.getElementById('json-import-input');
  if (!overlay || !textarea) return;
  // Pre-fill with current profile JSON so user can edit or replace
  if (state.editingProfile) {
    const config = buildToolbarJSON(state.editingProfile.toolbarItems, state.editingProfile.styleDefinitions);
    textarea.value = JSON.stringify(config, null, 2);
  } else {
    textarea.value = '';
  }
  overlay.classList.remove('hidden');
  textarea.focus();
}

function handleApplyImportJSON() {
  const overlay = document.getElementById('json-import-overlay');
  const textarea = document.getElementById('json-import-input');
  if (!overlay || !textarea || !state.editingProfile) return;

  const raw = textarea.value.trim();
  if (!raw) {
    showToast('Paste or enter JSON first.', 'error');
    return;
  }

  let profileStr;
  try {
    const parsed = JSON.parse(raw);
    profileStr = typeof parsed === 'string' ? parsed : JSON.stringify(parsed);
  } catch (e) {
    showToast('Invalid JSON: ' + (e.message || 'parse error'), 'error');
    return;
  }

  const toolbarItems = parseToolbarItems(profileStr);
  const styleDefinitions = parseStyleDefinitions(profileStr);

  pushBuilderHistory();
  state.editingProfile.toolbarItems = toolbarItems;
  state.editingProfile.styleDefinitions = styleDefinitions || [];

  overlay.classList.add('hidden');
  showToast('JSON applied. Toolbar and styles updated.', 'success');
  renderToolbarBuilder($content());
}

// ============================================
// Utilities
// ============================================
function escHtml(str) {
  const div = document.createElement('div');
  div.textContent = str || '';
  return div.innerHTML;
}

function cloneEditingProfile(profile = state.editingProfile) {
  return profile ? JSON.parse(JSON.stringify(profile)) : null;
}

function resetBuilderHistory() {
  state.builderUndoStack = [];
  state.builderRedoStack = [];
}

function pushBuilderHistory() {
  if (!state.editingProfile) return;
  state.builderUndoStack.push(cloneEditingProfile());
  if (state.builderUndoStack.length > 100) state.builderUndoStack.shift();
  state.builderRedoStack = [];
}

function handleUndoBuilder() {
  if (!state.editingProfile || state.builderUndoStack.length === 0) return;
  state.builderRedoStack.push(cloneEditingProfile());
  state.editingProfile = state.builderUndoStack.pop();
  renderToolbarBuilder($content());
}

function handleRedoBuilder() {
  if (!state.editingProfile || state.builderRedoStack.length === 0) return;
  state.builderUndoStack.push(cloneEditingProfile());
  state.editingProfile = state.builderRedoStack.pop();
  renderToolbarBuilder($content());
}

function handleProfileNameChange(nextName) {
  if (!state.editingProfile) return;
  if (state.editingProfile.name === nextName) return;
  pushBuilderHistory();
  state.editingProfile.name = nextName;
  renderToolbarBuilder($content());
}

function getItemMeta(itemId) {
  return ALL_ITEMS_MAP[itemId] || { id: itemId, label: itemId };
}

function getItemVisual(itemId) {
  const meta = getItemMeta(itemId);
  const visual = ITEM_VISUALS[itemId] || {};
  return {
    ...meta,
    iconPath: visual.iconPath || '',
    description: visual.description || `Use ${meta.label.toLowerCase()} in the toolbar.`,
  };
}

function getItemTooltip(itemId) {
  const visual = getItemVisual(itemId);
  return `${visual.label}: ${visual.description}`;
}

function renderProfilePreviewItem(itemId) {
  const visual = getItemVisual(itemId);
  const iconHtml = visual.iconPath
    ? `<img class="preview-icon" src="${escHtml(visual.iconPath)}" alt="">`
    : '';

  return `<span class="preview-item" title="${escHtml(getItemTooltip(itemId))}">
    ${iconHtml}
    <span class="preview-label">${escHtml(visual.label)}</span>
  </span>`;
}

function getPreviewText(itemId) {
  const visual = getItemVisual(itemId);
  const previewText = {
    heading: 'Heading 4',
    emphasis: 'Em',
    sourceEditing: '<> HTML',
    findAndReplace: 'Find',
  };
  return previewText[itemId] || visual.label;
}

function getGroupPreviewLabel(groupItem) {
  const iconLabel = {
    text: 'T',
    plus: '+',
    paragraph: 'P',
    threeVerticalDots: '...',
  };
  if (groupItem.withText === false && groupItem.icon && iconLabel[groupItem.icon]) {
    return iconLabel[groupItem.icon];
  }
  return groupItem.label || groupItem.group || 'Group';
}

// Reserved for a future read-only toolbar preview.
function renderToolbarPreviewControl(item) {
  if (item === '|') {
    return '<span class="toolbar-preview-separator" aria-hidden="true"></span>';
  }

  if (typeof item === 'object') {
    const label = getGroupPreviewLabel(item);
    const count = Array.isArray(item.items) ? item.items.length : 0;
    const title = `${item.label || item.group || 'Group'}: contains ${count} item${count === 1 ? '' : 's'}.`;
    return `<span class="toolbar-preview-control toolbar-preview-control--select" title="${escHtml(title)}">
      <span class="toolbar-preview-text">${escHtml(label)}</span>
      <span class="toolbar-preview-caret" aria-hidden="true">&#9662;</span>
    </span>`;
  }

  const visual = getItemVisual(item);
  const hasIcon = Boolean(visual.iconPath);
  const controlClass = hasIcon ? 'toolbar-preview-control--icon' : 'toolbar-preview-control--text';
  const innerHtml = hasIcon
    ? `<img class="toolbar-preview-icon" src="${escHtml(visual.iconPath)}" alt="">`
    : `<span class="toolbar-preview-text">${escHtml(getPreviewText(item))}</span>`;

  return `<span class="toolbar-preview-control ${controlClass}" title="${escHtml(getItemTooltip(item))}">
    ${innerHtml}
  </span>`;
}

// Reserved for a future read-only toolbar preview.
function renderToolbarPreview(items, options = {}) {
  const classes = ['toolbar-preview', options.compact ? 'toolbar-preview--compact' : 'toolbar-preview--full'];

  if (!items || items.length === 0) {
    return `<div class="${classes.join(' ')} toolbar-preview--empty">
      <span class="toolbar-preview-empty">No toolbar items yet.</span>
    </div>`;
  }

  return `<div class="${classes.join(' ')}">
    <div class="toolbar-preview-strip">
      ${items.map(renderToolbarPreviewControl).join('')}
    </div>
  </div>`;
}

function renderToolbarItemVisual(itemId) {
  const visual = getItemVisual(itemId);
  const iconHtml = visual.iconPath
    ? `<img class="item-rte-icon" src="${escHtml(visual.iconPath)}" alt="" draggable="false">`
    : '';

  return `<span class="toolbar-item-visual ${visual.iconPath ? 'has-icon' : 'text-only'}">
    ${iconHtml}
    <span class="item-label">${escHtml(visual.label)}</span>
  </span>`;
}

function bindClick(id, handler) {
  const el = document.getElementById(id);
  if (el) el.addEventListener('click', handler);
}

// ============================================
// Init
// ============================================
async function init() {
  // Load saved credentials
  await loadCredentials();

  // Navigation
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!btn.disabled) switchTab(btn.dataset.tab);
    });
  });

  // JSON import modal (static HTML)
  bindClick('json-import-cancel', () => {
    document.getElementById('json-import-overlay')?.classList.add('hidden');
  });
  bindClick('json-import-apply', handleApplyImportJSON);

  // Auto-fetch data when switching to profiles or sites tab
  const origSwitchTab = switchTab;
  switchTab = async function(tab) {
    origSwitchTab(tab);
    if (tab === 'profiles' && state.connected && state.profiles.length === 0) {
      await handleRefreshProfiles();
    }
    if (tab === 'sites' && state.connected) {
      // Always refresh sites + profiles (for assignment dropdown)
      if (state.profiles.length === 0) {
        try { state.profiles = await fetchProfiles(); } catch {}
      }
      await handleRefreshSites();
    }
  };

  updateNav();
  render();

  // Auto-connect if saved credentials are available
  if (state.credentials.clientId && state.credentials.clientSecret) {
    // Show loading state on connect page
    const connectBtn = document.getElementById('connect-btn');
    if (connectBtn) {
      connectBtn.disabled = true;
      connectBtn.innerHTML = '<span class="spinner"></span> Auto-connecting...';
    }

    try {
      const authData = await authenticate(state.credentials.clientId, state.credentials.clientSecret);
      state.token = authData.access_token;
      state.tokenExpiry = Date.now() + (authData.expires_in * 1000);
      state.connected = true;
      showToast('Auto-connected successfully!', 'success');
      updateNav();
      render();

      // Auto-fetch profiles and sites in the background
      try {
        const [profiles, sites] = await Promise.all([fetchProfiles(), fetchSites()]);
        state.profiles = profiles;
        state.sites = sites;
        updateNav();
      } catch (fetchErr) {
        // Non-critical
      }
    } catch (err) {
      // Auto-connect failed — just show the normal form
      if (connectBtn) {
        connectBtn.disabled = false;
        connectBtn.innerHTML = 'Connect';
      }
    }
  }
}

document.addEventListener('DOMContentLoaded', init);
