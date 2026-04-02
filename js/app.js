// ============================================================
// NEC Reference & Electrical Engineering Toolkit – React App
// ============================================================
import React from 'https://esm.sh/react@18';
import { createRoot } from 'https://esm.sh/react-dom@18/client';
import htm from 'https://esm.sh/htm@3';

import {
  DEFAULT_ARTICLES, CHAPTER_LABELS, CONDUCTOR_SIZES, TABLE_310_16,
  CONDUIT_DATA, CONDUCTOR_AREAS, BOX_FILL_ALLOWANCES, BOX_TYPES,
  STANDARD_OCPD_SIZES, COLOR_CODES, RESISTANCE_TABLE, CM_TABLE,
} from './data.js';
import { sizeConductor, calcConduitFill, calcBoxFill, calcVoltageDrop } from './calcs.js';

const html = htm.bind(React.createElement);
const { useState, useEffect, useCallback, useMemo, useRef } = React;

// ── LocalStorage hook ─────────────────────────────────────────────────────────
function useLocalStorage(key, initialValue) {
  const [stored, setStored] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch { return initialValue; }
  });
  const setValue = useCallback((value) => {
    try {
      const v = typeof value === 'function' ? value(stored) : value;
      setStored(v);
      window.localStorage.setItem(key, JSON.stringify(v));
    } catch (e) { console.error(e); }
  }, [stored, key]);
  return [stored, setValue];
}

// ── SVG Icons ─────────────────────────────────────────────────────────────────
const Icon = ({ d, size = 18, className = '' }) => html`
  <svg xmlns="http://www.w3.org/2000/svg" width=${size} height=${size}
    viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    className=${className}>
    <path d=${d} />
  </svg>`;

const ICONS = {
  star:        'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
  starEmpty:   'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
  search:      'M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z',
  tag:         'M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82zM7 7h.01',
  book:        'M4 19.5A2.5 2.5 0 0 1 6.5 17H20M4 19.5A2.5 2.5 0 0 0 6.5 22H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15z',
  calculator:  'M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h8M8 18h8',
  table:       'M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18',
  menu:        'M3 12h18M3 6h18M3 18h18',
  x:           'M18 6L6 18M6 6l12 12',
  chevRight:   'M9 18l6-6-6-6',
  chevDown:    'M6 9l6 6 6-6',
  download:    'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3',
  edit:        'M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z',
  trash:       'M3 6h18M8 6V4h8v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6',
  plus:        'M12 5v14M5 12h14',
  check:       'M20 6L9 17l-5-5',
  zap:         'M13 2L3 14h9l-1 8 10-12h-9l1-8z',
  info:        'M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zM12 8h.01M11 12h1v4h1',
  alert:       'M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0zM12 9v4M12 17h.01',
};

// ── Shared UI primitives ──────────────────────────────────────────────────────
const Badge = ({ label, color = 'gray', onRemove }) => {
  const colors = {
    gray:   'bg-gray-700 text-gray-300',
    amber:  'bg-amber-900/60 text-amber-300',
    blue:   'bg-blue-900/60 text-blue-300',
    green:  'bg-green-900/60 text-green-300',
    red:    'bg-red-900/60 text-red-300',
  };
  return html`
    <span className=${`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${colors[color] || colors.gray}`}>
      ${label}
      ${onRemove && html`
        <button onClick=${onRemove} className="opacity-60 hover:opacity-100 ml-0.5">
          <${Icon} d=${ICONS.x} size=${10} />
        </button>`}
    </span>`;
};

const Input = ({ label, unit, className = '', ...props }) => html`
  <div className="flex flex-col gap-1">
    ${label && html`<label className="text-xs font-medium text-gray-400 uppercase tracking-wide">${label}${unit ? html` <span className="text-gray-500 normal-case">(${unit})</span>` : ''}</label>`}
    <input
      className=${`bg-gray-900 border border-gray-700 rounded px-3 py-2 text-gray-100 text-sm
        focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/40
        placeholder-gray-600 ${className}`}
      ...${props}
    />
  </div>`;

const Select = ({ label, unit, children, className = '', ...props }) => html`
  <div className="flex flex-col gap-1">
    ${label && html`<label className="text-xs font-medium text-gray-400 uppercase tracking-wide">${label}${unit ? html` <span className="text-gray-500 normal-case">(${unit})</span>` : ''}</label>`}
    <select
      className=${`bg-gray-900 border border-gray-700 rounded px-3 py-2 text-gray-100 text-sm
        focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/40 ${className}`}
      ...${props}>
      ${children}
    </select>
  </div>`;

const ResultCard = ({ label, value, unit, status }) => {
  const statusCls = status === 'pass' ? 'text-green-400' : status === 'fail' ? 'text-red-400' : 'text-amber-400';
  return html`
    <div className="bg-gray-900/60 rounded-lg p-4 border border-gray-700/50">
      <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">${label}</div>
      <div className=${`font-mono text-2xl font-semibold ${statusCls}`}>
        ${value}${unit ? html` <span className="text-sm text-gray-500">${unit}</span>` : ''}
      </div>
    </div>`;
};

const SectionHeader = ({ title, subtitle }) => html`
  <div className="mb-6">
    <h1 className="text-xl font-semibold text-gray-100">${title}</h1>
    ${subtitle && html`<p className="text-sm text-gray-500 mt-1">${subtitle}</p>`}
  </div>`;

// ── Sidebar ───────────────────────────────────────────────────────────────────
const NAV = [
  {
    id: 'reference', label: 'NEC Reference', icon: ICONS.book,
    children: null,
  },
  {
    id: 'calculators', label: 'Calculators', icon: ICONS.calculator,
    children: [
      { id: 'conductor', label: 'Conductor Sizing (310)' },
      { id: 'conduit',   label: 'Conduit Fill (Ch. 9)' },
      { id: 'boxfill',   label: 'Box Fill (314.16)' },
      { id: 'vdrop',     label: 'Voltage Drop' },
    ],
  },
  {
    id: 'quickref', label: 'Quick Reference', icon: ICONS.table,
    children: [
      { id: 'table31016', label: 'Table 310.16 Ampacity' },
      { id: 'conduitTables', label: 'Conduit Fill Tables' },
      { id: 'colorCodes', label: 'Conductor Color Codes' },
      { id: 'breakerRules', label: 'Breaker Sizing Rules' },
      { id: 'ocpdBasics', label: 'OCPD Coordination' },
    ],
  },
];

function Sidebar({ section, subSection, setNav, open, setOpen, onExport }) {
  const [expanded, setExpanded] = useState({ calculators: true, quickref: true });

  return html`
    <${React.Fragment}>
      ${open && html`<div className="fixed inset-0 bg-black/60 z-20 lg:hidden" onClick=${() => setOpen(false)} />`}
      <aside className=${`fixed top-0 left-0 h-screen w-64 bg-gray-900 border-r border-gray-800
        flex flex-col z-30 transition-transform duration-200
        ${open ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:flex`}>

        <!-- Logo -->
        <div className="px-5 py-4 border-b border-gray-800 flex items-center gap-3">
          <div className="w-8 h-8 bg-amber-500 rounded flex items-center justify-center shrink-0">
            <${Icon} d=${ICONS.zap} size=${16} className="text-gray-950" />
          </div>
          <div>
            <div className="text-sm font-semibold text-gray-100 leading-tight">NEC Toolkit</div>
            <div className="text-xs text-gray-500">Power Distribution Ref.</div>
          </div>
          <button className="ml-auto lg:hidden text-gray-400" onClick=${() => setOpen(false)}>
            <${Icon} d=${ICONS.x} size=${18} />
          </button>
        </div>

        <!-- Nav -->
        <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
          ${NAV.map(item => html`
            <${React.Fragment} key=${item.id}>
              <button
                onClick=${() => {
                  if (item.children) {
                    setExpanded(e => ({ ...e, [item.id]: !e[item.id] }));
                    setNav(item.id, item.children[0].id);
                  } else {
                    setNav(item.id, null);
                    setOpen(false);
                  }
                }}
                className=${`w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm
                  transition-colors duration-100
                  ${section === item.id
                    ? 'bg-amber-500/15 text-amber-400'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800'}`}>
                <${Icon} d=${item.icon} size=${16} />
                <span className="flex-1 text-left font-medium">${item.label}</span>
                ${item.children && html`<${Icon} d=${expanded[item.id] ? ICONS.chevDown : ICONS.chevRight} size=${14} />`}
              </button>

              ${item.children && expanded[item.id] && item.children.map(child => html`
                <button
                  key=${child.id}
                  onClick=${() => { setNav(item.id, child.id); setOpen(false); }}
                  className=${`w-full flex items-center gap-2 pl-9 pr-3 py-1.5 rounded-md text-sm
                    transition-colors duration-100
                    ${subSection === child.id
                      ? 'text-amber-400 bg-amber-500/10'
                      : 'text-gray-500 hover:text-gray-300 hover:bg-gray-800'}`}>
                  <span className="w-1 h-1 rounded-full bg-current opacity-60 shrink-0"></span>
                  ${child.label}
                </button>`)}
            </${React.Fragment}>`)}
        </nav>

        <!-- Export -->
        <div className="p-3 border-t border-gray-800">
          <button
            onClick=${onExport}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-md text-sm text-gray-500 hover:text-gray-300 hover:bg-gray-800 transition-colors">
            <${Icon} d=${ICONS.download} size=${15} />
            Export Notes & Favorites
          </button>
          <div className="text-xs text-gray-700 text-center mt-2">NEC 2023 Reference</div>
        </div>
      </aside>
    </${React.Fragment}>`;
}

// ── NEC Reference Section ─────────────────────────────────────────────────────
function ArticleModal({ article, onClose, onUpdate, allTags }) {
  const [local, setLocal] = useState(article);
  const [newTag, setNewTag] = useState('');

  function save() { onUpdate(local); onClose(); }
  function addTag() {
    const t = newTag.trim();
    if (t && !local.tags.includes(t)) {
      setLocal(a => ({ ...a, tags: [...a.tags, t] }));
    }
    setNewTag('');
  }

  return html`
    <div className="fixed inset-0 bg-black/70 z-50 flex items-start justify-center p-4 pt-12 overflow-y-auto"
      onClick=${(e) => e.target === e.currentTarget && save()}>
      <div className="bg-gray-900 border border-gray-700 rounded-xl w-full max-w-2xl shadow-2xl">

        <!-- Header -->
        <div className="flex items-start gap-3 p-5 border-b border-gray-800">
          <div>
            <div className="text-xs font-mono text-amber-500 uppercase tracking-wider mb-1">Article ${article.articleNumber}</div>
            <h2 className="text-lg font-semibold text-gray-100">${article.title}</h2>
            <div className="text-xs text-gray-500 mt-0.5">${CHAPTER_LABELS[article.chapter] || 'General'}</div>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <button
              onClick=${() => setLocal(a => ({ ...a, favorite: !a.favorite }))}
              className=${`p-2 rounded-lg transition-colors ${local.favorite ? 'text-amber-400 bg-amber-500/15' : 'text-gray-600 hover:text-amber-400 hover:bg-amber-500/10'}`}>
              <${Icon} d=${ICONS.star} size=${18} />
            </button>
            <button onClick=${save} className="p-2 text-gray-400 hover:text-gray-200">
              <${Icon} d=${ICONS.x} size=${18} />
            </button>
          </div>
        </div>

        <div className="p-5 space-y-5">
          <!-- Summary -->
          <div>
            <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">Plain-English Summary</div>
            <p className="text-sm text-gray-300 leading-relaxed">${article.summary}</p>
          </div>

          <!-- Full text notes -->
          <div>
            <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">Full Code Text / Notes</div>
            <textarea
              value=${local.fullText}
              onChange=${e => setLocal(a => ({ ...a, fullText: e.target.value }))}
              placeholder="Paste the actual NEC code language here, or add detailed notes..."
              rows="6"
              className="w-full bg-gray-950 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200
                font-mono resize-y focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/40
                placeholder-gray-700"
            />
          </div>

          <!-- Project Notes / Lessons Learned -->
          <div>
            <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">Project Notes & Lessons Learned</div>
            <textarea
              value=${local.notes}
              onChange=${e => setLocal(a => ({ ...a, notes: e.target.value }))}
              placeholder="Add project-specific context, senior engineer tips, lessons learned, AHJ interpretations..."
              rows="4"
              className="w-full bg-gray-950 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-300
                resize-y focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/40
                placeholder-gray-700"
            />
          </div>

          <!-- Tags -->
          <div>
            <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">Tags</div>
            <div className="flex flex-wrap gap-1.5 mb-2">
              ${local.tags.map(tag => html`
                <${Badge} key=${tag} label=${tag} color="blue"
                  onRemove=${() => setLocal(a => ({ ...a, tags: a.tags.filter(t => t !== tag) }))} />`)}
              ${local.tags.length === 0 && html`<span className="text-xs text-gray-600">No tags yet</span>`}
            </div>
            <div className="flex gap-2">
              <input
                value=${newTag}
                onChange=${e => setNewTag(e.target.value)}
                onKeyDown=${e => e.key === 'Enter' && addTag()}
                placeholder="Add tag (e.g. commercial, solar, industrial)..."
                list="tag-suggestions"
                className="flex-1 bg-gray-950 border border-gray-700 rounded px-3 py-1.5 text-sm text-gray-200
                  focus:outline-none focus:border-amber-500 placeholder-gray-600"
              />
              <datalist id="tag-suggestions">
                ${allTags.map(t => html`<option key=${t} value=${t} />`)}
              </datalist>
              <button onClick=${addTag}
                className="px-3 py-1.5 bg-amber-500/15 text-amber-400 rounded text-sm hover:bg-amber-500/25 transition-colors">
                Add
              </button>
            </div>
          </div>
        </div>

        <div className="flex gap-3 p-5 border-t border-gray-800">
          <button onClick=${save}
            className="flex-1 bg-amber-500 text-gray-950 font-semibold rounded-lg py-2 text-sm hover:bg-amber-400 transition-colors">
            Save Changes
          </button>
          <button onClick=${() => { onClose(); }}
            className="px-4 py-2 rounded-lg text-sm text-gray-400 hover:text-gray-200 hover:bg-gray-800 transition-colors">
            Cancel
          </button>
        </div>
      </div>
    </div>`;
}

function ArticleCard({ article, onSelect, onToggleFavorite }) {
  return html`
    <div
      className="bg-gray-800 border border-gray-700/60 rounded-xl p-4 hover:border-gray-600
        cursor-pointer transition-all duration-150 hover:shadow-lg hover:shadow-black/30 group"
      onClick=${() => onSelect(article)}>
      <div className="flex items-start gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-mono text-xs text-amber-500 font-semibold tracking-wide">§${article.articleNumber}</span>
            ${article.chapter && html`
              <span className="text-xs text-gray-600">Ch. ${article.chapter}</span>`}
          </div>
          <h3 className="text-sm font-semibold text-gray-200 group-hover:text-white transition-colors leading-tight">
            ${article.title}
          </h3>
          <p className="text-xs text-gray-500 mt-1.5 line-clamp-2 leading-relaxed">${article.summary}</p>
          ${(article.notes || article.fullText) && html`
            <div className="flex items-center gap-1 mt-2">
              <${Icon} d=${ICONS.edit} size=${11} className="text-blue-500" />
              <span className="text-xs text-blue-500">Has notes</span>
            </div>`}
          ${article.tags.length > 0 && html`
            <div className="flex flex-wrap gap-1 mt-2">
              ${article.tags.map(t => html`<${Badge} key=${t} label=${t} color="blue" />`)}
            </div>`}
        </div>
        <button
          onClick=${(e) => { e.stopPropagation(); onToggleFavorite(article.id); }}
          className=${`p-1.5 rounded-lg shrink-0 transition-colors
            ${article.favorite ? 'text-amber-400' : 'text-gray-700 hover:text-gray-500'}`}>
          <${Icon} d=${ICONS.star} size=${15} />
        </button>
      </div>
    </div>`;
}

function NECReference({ articles, setArticles }) {
  const [query, setQuery]             = useState('');
  const [selectedArticle, setSelected] = useState(null);
  const [filterChapter, setFilterChapter] = useState('all');
  const [filterTag, setFilterTag]     = useState('all');
  const [filterFav, setFilterFav]     = useState(false);

  const allTags = useMemo(() =>
    [...new Set(articles.flatMap(a => a.tags))].sort(), [articles]);

  const chapters = useMemo(() =>
    [...new Set(articles.map(a => a.chapter))].sort((a, b) => a - b), [articles]);

  const filtered = useMemo(() => {
    let res = articles;
    if (filterFav) res = res.filter(a => a.favorite);
    if (filterChapter !== 'all') res = res.filter(a => String(a.chapter) === filterChapter);
    if (filterTag !== 'all') res = res.filter(a => a.tags.includes(filterTag));
    if (query) {
      const q = query.toLowerCase();
      res = res.filter(a =>
        a.articleNumber.includes(q) ||
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.notes.toLowerCase().includes(q) ||
        a.fullText.toLowerCase().includes(q) ||
        a.tags.some(t => t.toLowerCase().includes(q))
      );
    }
    return res;
  }, [articles, query, filterChapter, filterTag, filterFav]);

  function updateArticle(updated) {
    setArticles(prev => prev.map(a => a.id === updated.id ? updated : a));
  }
  function toggleFavorite(id) {
    setArticles(prev => prev.map(a => a.id === id ? { ...a, favorite: !a.favorite } : a));
  }

  return html`
    <div className="h-full flex flex-col">
      <${SectionHeader} title="NEC Code Reference" subtitle="Search articles, add notes, tag by project. Click any article to annotate." />

      <!-- Filters -->
      <div className="flex flex-wrap gap-2 mb-4">
        <div className="relative flex-1 min-w-[200px]">
          <${Icon} d=${ICONS.search} size=${15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
          <input
            value=${query}
            onChange=${e => setQuery(e.target.value)}
            placeholder="Search articles, keywords, notes..."
            className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-9 pr-3 py-2 text-sm text-gray-200
              focus:outline-none focus:border-amber-500 placeholder-gray-600"
          />
        </div>
        <select value=${filterChapter} onChange=${e => setFilterChapter(e.target.value)}
          className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-300
            focus:outline-none focus:border-amber-500 min-w-[160px]">
          <option value="all">All Chapters</option>
          ${chapters.map(c => html`<option key=${c} value=${String(c)}>${CHAPTER_LABELS[c] || `Chapter ${c}`}</option>`)}
        </select>
        <select value=${filterTag} onChange=${e => setFilterTag(e.target.value)}
          className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-300
            focus:outline-none focus:border-amber-500 min-w-[130px]">
          <option value="all">All Tags</option>
          ${allTags.map(t => html`<option key=${t} value=${t}>${t}</option>`)}
        </select>
        <button onClick=${() => setFilterFav(f => !f)}
          className=${`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm border transition-colors
            ${filterFav ? 'bg-amber-500/15 border-amber-500/40 text-amber-400' : 'border-gray-700 text-gray-500 hover:text-gray-300 hover:border-gray-600'}`}>
          <${Icon} d=${ICONS.star} size=${14} />
          Favorites
        </button>
      </div>

      <!-- Count -->
      <div className="text-xs text-gray-600 mb-3">
        Showing ${filtered.length} of ${articles.length} articles
        ${filterFav ? html` · <span className="text-amber-500">Favorites only</span>` : ''}
      </div>

      <!-- Grid -->
      <div className="flex-1 overflow-y-auto">
        ${filtered.length === 0
          ? html`<div className="text-center py-16 text-gray-600">
              <${Icon} d=${ICONS.book} size=${32} className="mx-auto mb-3 opacity-30" />
              <div className="text-sm">No articles match your filters.</div>
            </div>`
          : html`<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
              ${filtered.map(a => html`
                <${ArticleCard} key=${a.id} article=${a}
                  onSelect=${setSelected} onToggleFavorite=${toggleFavorite} />`)}
            </div>`}
      </div>

      ${selectedArticle && html`
        <${ArticleModal}
          article=${selectedArticle}
          onClose=${() => setSelected(null)}
          onUpdate=${(updated) => { updateArticle(updated); setSelected(null); }}
          allTags=${allTags}
        />`}
    </div>`;
}

// ── Calculator: Conductor Sizing ──────────────────────────────────────────────
function ConductorSizingCalc() {
  const [form, setForm] = useState({
    loadAmps: '', material: 'copper', tempRating: '75',
    ambientTemp: '30', numCCC: '3',
  });
  const [result, setResult] = useState(null);
  const [error, setError]   = useState('');

  function set(k, v) { setForm(f => ({ ...f, [k]: v })); setResult(null); setError(''); }
  function run() {
    const { loadAmps, material, tempRating, ambientTemp, numCCC } = form;
    if (!loadAmps || isNaN(loadAmps)) { setError('Enter a valid load current.'); return; }
    const r = sizeConductor({
      loadAmps: parseFloat(loadAmps), material, tempRating,
      ambientTemp: parseFloat(ambientTemp), numCCC: parseInt(numCCC, 10),
    });
    if (r.error) { setError(r.error); setResult(null); }
    else { setResult(r); setError(''); }
  }

  return html`
    <div>
      <${SectionHeader} title="Conductor Sizing" subtitle="NEC 310.15 — determines minimum wire size with temperature and bundling derating applied." />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        <!-- Inputs -->
        <div className="bg-gray-800 rounded-xl p-5 border border-gray-700/60 space-y-4">
          <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wide">Inputs</h3>
          <${Input} label="Load Current" unit="A" type="number" min="0" step="0.1"
            value=${form.loadAmps} placeholder="e.g. 45"
            onChange=${e => set('loadAmps', e.target.value)} />
          <${Select} label="Conductor Material"
            value=${form.material} onChange=${e => set('material', e.target.value)}>
            <option value="copper">Copper</option>
            <option value="aluminum">Aluminum</option>
          </${Select}>
          <${Select} label="Temperature Rating of Terminals"
            value=${form.tempRating} onChange=${e => set('tempRating', e.target.value)}>
            <option value="60">60°C (older equipment)</option>
            <option value="75">75°C (most commercial equipment)</option>
            <option value="90">90°C (high-temp rated only)</option>
          </${Select}>
          <${Input} label="Ambient Temperature" unit="°C" type="number" min="10" max="70"
            value=${form.ambientTemp} placeholder="30"
            onChange=${e => set('ambientTemp', e.target.value)} />
          <${Input} label="Number of Current-Carrying Conductors" unit="in raceway" type="number" min="1"
            value=${form.numCCC} placeholder="3"
            onChange=${e => set('numCCC', e.target.value)} />
          <p className="text-xs text-gray-600 leading-relaxed">
            Neutral counts as CCC for 3-phase 4-wire non-linear loads or unbalanced circuits. Refer to 310.15(E) for parallel conductors.
          </p>
          <button onClick=${run}
            className="w-full bg-amber-500 text-gray-950 font-semibold rounded-lg py-2.5 text-sm hover:bg-amber-400 transition-colors">
            Calculate
          </button>
          ${error && html`
            <div className="flex items-start gap-2 bg-red-950/40 border border-red-800/50 rounded-lg p-3 text-sm text-red-300">
              <${Icon} d=${ICONS.alert} size=${15} className="mt-0.5 shrink-0" />
              ${error}
            </div>`}
        </div>

        <!-- Results -->
        <div className="space-y-4">
          ${result ? html`
            <div className="grid grid-cols-2 gap-3">
              <${ResultCard} label="Minimum Wire Size" value=${result.size} unit="AWG/kcmil" status="pass" />
              <${ResultCard} label="Adjusted Ampacity" value=${result.adjustedAmpacity} unit="A" status="pass" />
              <${ResultCard} label="Base Ampacity" value=${result.baseAmpacity} unit="A" />
              <${ResultCard} label="Temp. Correction" value=${result.tempFactor} unit="×" status=${result.tempFactor < 1 ? 'warn' : 'pass'} />
              <${ResultCard} label="Bundling Factor" value=${result.bundleFactor} unit="×" status=${result.bundleFactor < 1 ? 'warn' : 'pass'} />
              <${ResultCard} label="Next Std. OCPD" value=${result.nextOCPD} unit="A" />
            </div>
            ${result.warnings.length > 0 && html`
              <div className="bg-amber-950/30 border border-amber-800/40 rounded-lg p-4 space-y-1.5">
                <div className="text-xs font-semibold text-amber-400 uppercase tracking-wide mb-2">Engineering Notes</div>
                ${result.warnings.map((w, i) => html`
                  <div key=${i} className="flex items-start gap-2 text-sm text-amber-300/90">
                    <${Icon} d=${ICONS.info} size=${14} className="mt-0.5 shrink-0" />
                    ${w}
                  </div>`)}
              </div>`}
            <div className="bg-gray-800/60 rounded-lg p-4 border border-gray-700/50 font-mono text-xs text-gray-400 leading-relaxed">
              <div className="text-gray-500 mb-2">// Calculation path</div>
              <div>Load = ${result.loadAmps} A</div>
              <div>Base ampacity (Table 310.16, ${form.material}, ${form.tempRating}°C) = ${result.baseAmpacity} A</div>
              <div>Temp correction (${form.ambientTemp}°C ambient) = ×${result.tempFactor}</div>
              <div>Bundling factor (${form.numCCC} CCCs) = ×${result.bundleFactor}</div>
              <div>Adjusted = ${result.baseAmpacity} × ${result.tempFactor} × ${result.bundleFactor} = <span className="text-amber-400">${result.adjustedAmpacity} A</span></div>
              <div>→ Minimum: <span className="text-amber-400">${result.size} AWG ${form.material}</span></div>
            </div>` : html`
            <div className="bg-gray-800/40 rounded-xl p-8 border border-dashed border-gray-700 text-center">
              <${Icon} d=${ICONS.zap} size=${28} className="mx-auto mb-3 text-gray-700" />
              <div className="text-sm text-gray-600">Enter inputs and click Calculate</div>
              <div className="text-xs text-gray-700 mt-1">Results include derating per 310.15</div>
            </div>`}
        </div>
      </div>
    </div>`;
}

// ── Calculator: Conduit Fill ──────────────────────────────────────────────────
function ConduitFillCalc() {
  const [conduitType, setConduitType] = useState('EMT');
  const [conduitSize, setConduitSize] = useState('1');
  const [conductors, setConductors]   = useState([
    { id: 1, type: 'THHN/THWN-2', size: '12', qty: 3 }
  ]);
  const [result, setResult] = useState(null);

  const conduitSizes = Object.keys(CONDUIT_DATA[conduitType]?.sizes || {});
  const conductorTypes = Object.keys(CONDUCTOR_AREAS);

  function addRow() {
    setConductors(prev => [...prev, { id: Date.now(), type: 'THHN/THWN-2', size: '12', qty: 1 }]);
    setResult(null);
  }
  function removeRow(id) {
    setConductors(prev => prev.filter(c => c.id !== id));
    setResult(null);
  }
  function updateRow(id, key, val) {
    setConductors(prev => prev.map(c => c.id === id ? { ...c, [key]: key === 'qty' ? parseInt(val, 10) || 1 : val } : c));
    setResult(null);
  }
  function run() {
    const r = calcConduitFill({ conduitType, conduitSize, conductors }, CONDUIT_DATA, CONDUCTOR_AREAS);
    setResult(r);
  }

  const conduitInfo = CONDUIT_DATA[conduitType]?.sizes[conduitSize];

  return html`
    <div>
      <${SectionHeader} title="Conduit Fill Calculator" subtitle="NEC Chapter 9, Table 1 — 40% fill rule for 3+ conductors." />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        <!-- Inputs -->
        <div className="bg-gray-800 rounded-xl p-5 border border-gray-700/60 space-y-4">
          <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wide">Conduit Selection</h3>
          <div className="grid grid-cols-2 gap-3">
            <${Select} label="Conduit Type"
              value=${conduitType}
              onChange=${e => { setConduitType(e.target.value); setConduitSize('1'); setResult(null); }}>
              ${Object.keys(CONDUIT_DATA).map(t => html`<option key=${t} value=${t}>${t}</option>`)}
            </${Select}>
            <${Select} label="Trade Size" unit="in"
              value=${conduitSize}
              onChange=${e => { setConduitSize(e.target.value); setResult(null); }}>
              ${conduitSizes.map(s => html`<option key=${s} value=${s}>${s}"</option>`)}
            </${Select}>
          </div>
          ${conduitInfo && html`
            <div className="font-mono text-xs text-gray-500 bg-gray-900/60 rounded p-3 space-y-0.5">
              <div>ID: ${conduitInfo.id}" &nbsp;|&nbsp; Total area: ${conduitInfo.area} in²</div>
              <div>Max fill (40%): <span className="text-amber-400">${conduitInfo.fill40} in²</span> &nbsp;|&nbsp; 1-cond (53%): ${conduitInfo.fill1} in²</div>
            </div>`}

          <div className="border-t border-gray-700 pt-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wide">Conductors</h3>
              <button onClick=${addRow}
                className="flex items-center gap-1 text-xs text-amber-400 hover:text-amber-300">
                <${Icon} d=${ICONS.plus} size=${13} /> Add Row
              </button>
            </div>
            <div className="space-y-2">
              ${conductors.map(c => html`
                <div key=${c.id} className="flex gap-2 items-start">
                  <select value=${c.type} onChange=${e => updateRow(c.id, 'type', e.target.value)}
                    className="bg-gray-900 border border-gray-700 rounded px-2 py-1.5 text-xs text-gray-300
                      focus:outline-none focus:border-amber-500 flex-1">
                    ${conductorTypes.map(t => html`<option key=${t} value=${t}>${t}</option>`)}
                  </select>
                  <select value=${c.size} onChange=${e => updateRow(c.id, 'size', e.target.value)}
                    className="bg-gray-900 border border-gray-700 rounded px-2 py-1.5 text-xs text-gray-300
                      focus:outline-none focus:border-amber-500 w-20">
                    ${CONDUCTOR_SIZES.map(s => html`<option key=${s} value=${s}>${s} AWG</option>`)}
                  </select>
                  <input type="number" min="1" value=${c.qty}
                    onChange=${e => updateRow(c.id, 'qty', e.target.value)}
                    className="bg-gray-900 border border-gray-700 rounded px-2 py-1.5 text-xs text-gray-300
                      focus:outline-none focus:border-amber-500 w-16 text-center" />
                  <button onClick=${() => removeRow(c.id)} className="text-gray-700 hover:text-red-400 p-1.5">
                    <${Icon} d=${ICONS.trash} size=${13} />
                  </button>
                </div>`)}
            </div>
          </div>

          <button onClick=${run}
            className="w-full bg-amber-500 text-gray-950 font-semibold rounded-lg py-2.5 text-sm hover:bg-amber-400 transition-colors">
            Calculate Fill
          </button>
        </div>

        <!-- Results -->
        <div className="space-y-4">
          ${result && !result.error ? html`
            <div className="bg-gray-800 rounded-xl p-5 border ${result.passes ? 'border-green-800/60' : 'border-red-800/60'} space-y-4">
              <div className="flex items-center gap-3">
                <div className=${`text-4xl font-mono font-bold ${result.passes ? 'text-green-400' : 'text-red-400'}`}>
                  ${result.percentFill}%
                </div>
                <div>
                  <div className=${`text-sm font-semibold ${result.passes ? 'text-green-400' : 'text-red-400'}`}>
                    ${result.passes ? '✓ PASS' : '✗ FAIL'}
                  </div>
                  <div className="text-xs text-gray-500">${result.ruleApplied}</div>
                </div>
              </div>

              <!-- Fill bar -->
              <div>
                <div className="h-4 bg-gray-900 rounded-full overflow-hidden">
                  <div className=${`h-full rounded-full transition-all ${result.passes ? 'bg-green-500' : 'bg-red-500'}`}
                    style=${{ width: `${Math.min(result.percentFill, 100)}%` }} />
                </div>
                <div className="flex justify-between text-xs text-gray-600 mt-1">
                  <span>0%</span>
                  <span className="text-amber-500">Limit: ${result.ruleApplied.split('(')[0].trim()}</span>
                  <span>100%</span>
                </div>
              </div>

              <div className="font-mono text-xs space-y-1 text-gray-400">
                <div>Total conductor area: <span className="text-gray-200">${result.totalArea} in²</span></div>
                <div>Max allowed area: <span className="text-amber-400">${result.maxArea} in²</span></div>
                <div>Conduit total area: ${result.totalIntArea} in²</div>
              </div>

              <!-- Conductor breakdown -->
              <div className="border-t border-gray-700 pt-3 space-y-1">
                ${result.detail.map((d, i) => html`
                  <div key=${i} className="flex justify-between text-xs">
                    <span className="text-gray-500">${d.qty}× ${d.type} #${d.size} AWG</span>
                    <span className="font-mono ${d.error ? 'text-red-400' : 'text-gray-300'}">
                      ${d.error ? 'ERR' : `${d.area} × ${d.qty} = ${d.subtotal} in²`}
                    </span>
                  </div>`)}
              </div>
            </div>` : result?.error ? html`
            <div className="bg-red-950/30 border border-red-800/50 rounded-lg p-4 text-sm text-red-300">${result.error}</div>` : html`
            <div className="bg-gray-800/40 rounded-xl p-8 border border-dashed border-gray-700 text-center">
              <div className="text-sm text-gray-600">Add conductors and calculate</div>
            </div>`}
        </div>
      </div>
    </div>`;
}

// ── Calculator: Box Fill ──────────────────────────────────────────────────────
function BoxFillCalc() {
  const [boxId, setBoxId]     = useState(BOX_TYPES[0].id);
  const [customVol, setCustomVol] = useState('');
  const [conductors, setConductors] = useState([{ id: 1, size: '12', qty: 3 }]);
  const [hasClamps, setHasClamps] = useState(false);
  const [devices, setDevices]   = useState([]);
  const [grounds, setGrounds]   = useState([{ id: 1, size: '12', qty: 1 }]);
  const [result, setResult]     = useState(null);

  const selectedBox = BOX_TYPES.find(b => b.id === boxId);
  const boxVol = boxId === 'custom' ? parseFloat(customVol) : selectedBox?.volume;

  const wireSizes = ['6', '8', '10', '12', '14', '16', '18'];

  function addCond() { setConductors(prev => [...prev, { id: Date.now(), size: '12', qty: 1 }]); setResult(null); }
  function removeCond(id) { setConductors(prev => prev.filter(c => c.id !== id)); setResult(null); }
  function updateCond(id, k, v) { setConductors(prev => prev.map(c => c.id === id ? { ...c, [k]: k === 'qty' ? parseInt(v, 10) || 1 : v } : c)); setResult(null); }

  function addDevice() { setDevices(prev => [...prev, { id: Date.now(), size: '12' }]); setResult(null); }
  function removeDevice(id) { setDevices(prev => prev.filter(d => d.id !== id)); setResult(null); }
  function updateDevice(id, v) { setDevices(prev => prev.map(d => d.id === id ? { ...d, size: v } : d)); setResult(null); }

  function addGround() { setGrounds(prev => [...prev, { id: Date.now(), size: '12', qty: 1 }]); setResult(null); }
  function removeGround(id) { setGrounds(prev => prev.filter(g => g.id !== id)); setResult(null); }
  function updateGround(id, k, v) { setGrounds(prev => prev.map(g => g.id === id ? { ...g, [k]: k === 'qty' ? parseInt(v, 10) || 1 : v } : g)); setResult(null); }

  function run() {
    if (!boxVol || isNaN(boxVol)) { return; }
    const r = calcBoxFill({ boxVolume: boxVol, conductors, hasClamps, devices, grounds }, BOX_FILL_ALLOWANCES);
    setResult(r);
  }

  const RowInput = ({ items, onUpdate, onRemove, onAdd, addLabel, showQty = true }) => html`
    <div className="space-y-2">
      ${items.map(item => html`
        <div key=${item.id} className="flex gap-2 items-center">
          <select value=${item.size} onChange=${e => onUpdate(item.id, showQty ? 'size' : null, e.target.value)}
            className="bg-gray-900 border border-gray-700 rounded px-2 py-1.5 text-xs text-gray-300
              focus:outline-none focus:border-amber-500 flex-1">
            ${wireSizes.map(s => html`<option key=${s} value=${s}>${s === '6' || s === '8' ? `#${s} AWG` : `#${s} AWG`}</option>`)}
          </select>
          ${showQty && html`
            <input type="number" min="1" value=${item.qty}
              onChange=${e => onUpdate(item.id, 'qty', e.target.value)}
              className="bg-gray-900 border border-gray-700 rounded px-2 py-1.5 text-xs text-gray-300
                focus:outline-none focus:border-amber-500 w-16 text-center" />`}
          <button onClick=${() => onRemove(item.id)} className="text-gray-700 hover:text-red-400 p-1.5">
            <${Icon} d=${ICONS.trash} size=${13} />
          </button>
        </div>`)}
      <button onClick=${onAdd}
        className="flex items-center gap-1 text-xs text-amber-400 hover:text-amber-300">
        <${Icon} d=${ICONS.plus} size=${13} /> ${addLabel}
      </button>
    </div>`;

  return html`
    <div>
      <${SectionHeader} title="Box Fill Calculator" subtitle="NEC 314.16 — calculates required cubic inch volume vs. box capacity." />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        <!-- Inputs -->
        <div className="bg-gray-800 rounded-xl p-5 border border-gray-700/60 space-y-5">
          <div>
            <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wide mb-3">Box Type</h3>
            <select value=${boxId} onChange=${e => { setBoxId(e.target.value); setResult(null); }}
              className="w-full bg-gray-900 border border-gray-700 rounded px-3 py-2 text-sm text-gray-300
                focus:outline-none focus:border-amber-500">
              ${BOX_TYPES.map(b => html`<option key=${b.id} value=${b.id}>${b.name}${b.volume ? ` — ${b.volume} in³` : ''}</option>`)}
            </select>
            ${boxId === 'custom' && html`
              <${Input} label="Box Volume" unit="in³" type="number" min="0" step="0.1"
                value=${customVol} placeholder="e.g. 30.3"
                onChange=${e => { setCustomVol(e.target.value); setResult(null); }}
                className="mt-2" />`}
          </div>

          <div className="border-t border-gray-700 pt-4">
            <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wide mb-2">Conductors Entering/Exiting</h3>
            <p className="text-xs text-gray-600 mb-3">Count each conductor entering or exiting the box. Do NOT count pigtails.</p>
            <${RowInput} items=${conductors} onUpdate=${updateCond} onRemove=${removeCond} onAdd=${addCond} addLabel="Add Conductor" />
          </div>

          <div className="border-t border-gray-700 pt-4">
            <div className="flex items-center gap-3 mb-1">
              <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wide">Internal Clamps</h3>
              <label className="flex items-center gap-2 cursor-pointer ml-auto">
                <span className="text-xs text-gray-500">Present?</span>
                <div className="relative">
                  <input type="checkbox" className="sr-only" checked=${hasClamps}
                    onChange=${e => { setHasClamps(e.target.checked); setResult(null); }} />
                  <div className=${`w-9 h-5 rounded-full transition-colors ${hasClamps ? 'bg-amber-500' : 'bg-gray-700'}`} />
                  <div className=${`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform ${hasClamps ? 'translate-x-4' : 'translate-x-0'}`} />
                </div>
              </label>
            </div>
            <p className="text-xs text-gray-600">If cable clamps are internal, adds one allowance = largest conductor entering.</p>
          </div>

          <div className="border-t border-gray-700 pt-4">
            <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wide mb-2">Devices / Yokes</h3>
            <p className="text-xs text-gray-600 mb-3">Each device strap adds 2× allowance of largest connected conductor.</p>
            <${RowInput} items=${devices} onUpdate=${(id, _, v) => updateDevice(id, v)} onRemove=${removeDevice} onAdd=${addDevice} addLabel="Add Device" showQty=${false} />
          </div>

          <div className="border-t border-gray-700 pt-4">
            <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wide mb-2">Equipment Grounds (EGCs)</h3>
            <p className="text-xs text-gray-600 mb-3">All EGCs count as one combined allowance = largest EGC.</p>
            <${RowInput} items=${grounds} onUpdate=${updateGround} onRemove=${removeGround} onAdd=${addGround} addLabel="Add EGC" />
          </div>

          <button onClick=${run}
            className="w-full bg-amber-500 text-gray-950 font-semibold rounded-lg py-2.5 text-sm hover:bg-amber-400 transition-colors">
            Calculate Box Fill
          </button>
        </div>

        <!-- Results -->
        <div className="space-y-4">
          ${result ? html`
            <div className="bg-gray-800 rounded-xl p-5 border ${result.passes ? 'border-green-800/60' : 'border-red-800/60'} space-y-4">
              <div className="flex items-center gap-4">
                <div>
                  <div className="text-xs text-gray-500 mb-1">Required Volume</div>
                  <div className=${`font-mono text-3xl font-bold ${result.passes ? 'text-green-400' : 'text-red-400'}`}>
                    ${result.total} <span className="text-lg text-gray-500">in³</span>
                  </div>
                </div>
                <div className="text-gray-600 text-xl">/</div>
                <div>
                  <div className="text-xs text-gray-500 mb-1">Box Capacity</div>
                  <div className="font-mono text-3xl font-bold text-gray-300">${result.boxVolume} <span className="text-lg text-gray-500">in³</span></div>
                </div>
              </div>

              <div className=${`text-sm font-semibold ${result.passes ? 'text-green-400' : 'text-red-400'}`}>
                ${result.passes
                  ? `✓ PASS — ${result.margin} in³ remaining`
                  : `✗ FAIL — Exceeds capacity by ${Math.abs(result.margin)} in³`}
              </div>

              <!-- Fill bar -->
              <div className="h-4 bg-gray-900 rounded-full overflow-hidden">
                <div className=${`h-full rounded-full ${result.passes ? 'bg-green-500' : 'bg-red-500'}`}
                  style=${{ width: `${Math.min((result.total / result.boxVolume) * 100, 100)}%` }} />
              </div>

              <!-- Breakdown -->
              <div className="border-t border-gray-700 pt-3 space-y-1.5">
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Fill Breakdown</div>
                ${result.breakdown.map((b, i) => html`
                  <div key=${i} className="flex justify-between items-center text-xs">
                    <span className="text-gray-500">${b.label}</span>
                    <span className="font-mono text-gray-300">${b.value} in³</span>
                  </div>`)}
                <div className="flex justify-between items-center text-xs font-semibold border-t border-gray-700 pt-2 mt-2">
                  <span className="text-gray-400">TOTAL</span>
                  <span className="font-mono text-amber-400">${result.total} in³</span>
                </div>
              </div>
            </div>` : html`
            <div className="bg-gray-800/40 rounded-xl p-8 border border-dashed border-gray-700 text-center">
              <div className="text-sm text-gray-600">Select box and add conductors, then calculate</div>
            </div>`}
        </div>
      </div>
    </div>`;
}

// ── Calculator: Voltage Drop ──────────────────────────────────────────────────
function VoltageDropCalc() {
  const [form, setForm] = useState({
    conductorSize: '12', lengthFt: '', loadAmps: '', systemVoltage: '120',
    phase: 'single', material: 'copper', powerFactor: '1.0',
  });
  const [result, setResult] = useState(null);
  const [error, setError]   = useState('');

  function set(k, v) { setForm(f => ({ ...f, [k]: v })); setResult(null); setError(''); }
  function run() {
    const { conductorSize, lengthFt, loadAmps, systemVoltage, phase, material, powerFactor } = form;
    if (!lengthFt || !loadAmps) { setError('Enter conductor length and load current.'); return; }
    const r = calcVoltageDrop({
      conductorSize, lengthFt: parseFloat(lengthFt), loadAmps: parseFloat(loadAmps),
      systemVoltage: parseFloat(systemVoltage), phase, material,
      powerFactor: parseFloat(powerFactor) || 1.0,
    });
    if (r.error) { setError(r.error); setResult(null); }
    else { setResult(r); setError(''); }
  }

  return html`
    <div>
      <${SectionHeader} title="Voltage Drop Calculator" subtitle="Based on NEC informational notes to 210.19 and 215.2 — 3% branch, 5% combined recommendation." />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        <!-- Inputs -->
        <div className="bg-gray-800 rounded-xl p-5 border border-gray-700/60 space-y-4">
          <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wide">Inputs</h3>
          <div className="grid grid-cols-2 gap-3">
            <${Select} label="Conductor Size"
              value=${form.conductorSize} onChange=${e => set('conductorSize', e.target.value)}>
              ${CONDUCTOR_SIZES.map(s => html`<option key=${s} value=${s}>${s} AWG/kcmil</option>`)}
            </${Select}>
            <${Select} label="Material"
              value=${form.material} onChange=${e => set('material', e.target.value)}>
              <option value="copper">Copper</option>
              <option value="aluminum">Aluminum</option>
            </${Select}>
          </div>
          <${Input} label="One-Way Run Length" unit="ft" type="number" min="0" step="1"
            value=${form.lengthFt} placeholder="e.g. 150"
            onChange=${e => set('lengthFt', e.target.value)} />
          <${Input} label="Load Current" unit="A" type="number" min="0" step="0.1"
            value=${form.loadAmps} placeholder="e.g. 20"
            onChange=${e => set('loadAmps', e.target.value)} />
          <div className="grid grid-cols-2 gap-3">
            <${Select} label="System Voltage" unit="V"
              value=${form.systemVoltage} onChange=${e => set('systemVoltage', e.target.value)}>
              <option value="120">120 V</option>
              <option value="208">208 V</option>
              <option value="240">240 V</option>
              <option value="277">277 V</option>
              <option value="480">480 V</option>
              <option value="600">600 V</option>
            </${Select}>
            <${Select} label="Phase"
              value=${form.phase} onChange=${e => set('phase', e.target.value)}>
              <option value="single">Single Phase (×2)</option>
              <option value="three">Three Phase (×√3)</option>
            </${Select}>
          </div>
          <${Input} label="Power Factor" unit="0–1.0" type="number" min="0.1" max="1.0" step="0.01"
            value=${form.powerFactor} placeholder="1.0 (unity)"
            onChange=${e => set('powerFactor', e.target.value)} />
          <p className="text-xs text-gray-600 leading-relaxed">
            PF = 1.0 for resistive loads. Typical motor PF: 0.80–0.90. Lighting (LED): 0.90–0.95.
          </p>
          <button onClick=${run}
            className="w-full bg-amber-500 text-gray-950 font-semibold rounded-lg py-2.5 text-sm hover:bg-amber-400 transition-colors">
            Calculate Voltage Drop
          </button>
          ${error && html`
            <div className="bg-red-950/40 border border-red-800/50 rounded-lg p-3 text-sm text-red-300">${error}</div>`}
        </div>

        <!-- Results -->
        <div className="space-y-4">
          ${result ? html`
            <div className="grid grid-cols-2 gap-3">
              <${ResultCard} label="Voltage Drop" value=${result.vdVolts} unit="V"
                status=${result.passes3 ? 'pass' : result.passes5 ? 'warn' : 'fail'} />
              <${ResultCard} label="Drop %" value=${`${result.vdPercent}%`}
                status=${result.passes3 ? 'pass' : result.passes5 ? 'warn' : 'fail'} />
              <${ResultCard} label="End Voltage" value=${result.endVoltage} unit="V" />
              <${ResultCard} label="≤3% Branch" value=${result.passes3 ? 'PASS' : 'FAIL'}
                status=${result.passes3 ? 'pass' : 'fail'} />
            </div>

            <!-- Status banner -->
            <div className=${`rounded-lg p-4 border text-sm leading-relaxed
              ${result.passes3 ? 'bg-green-950/30 border-green-800/50 text-green-300'
                : result.passes5 ? 'bg-amber-950/30 border-amber-800/50 text-amber-300'
                : 'bg-red-950/30 border-red-800/50 text-red-300'}`}>
              <div className="flex items-start gap-2">
                <${Icon} d=${result.passes3 ? ICONS.check : ICONS.alert} size=${15} className="mt-0.5 shrink-0" />
                ${result.recommendation}
              </div>
            </div>

            <!-- Formula display -->
            <div className="bg-gray-800/60 rounded-lg p-4 border border-gray-700/50 font-mono text-xs text-gray-400 leading-relaxed">
              <div className="text-gray-500 mb-2">// ${result.method}</div>
              <div>Phase multiplier: ${form.phase === 'three' ? '√3 ≈ 1.732' : '2 (round trip)'}</div>
              <div>R = ${RESISTANCE_TABLE[form.material]?.[form.conductorSize] ?? 'N/A'} Ω/1000 ft</div>
              <div>VD = I × R × L/1000 × ${form.phase === 'three' ? '1.732' : '2'} × cos(θ) + reactance</div>
              <div>VD = ${form.loadAmps}A × ... = <span className="text-amber-400">${result.vdVolts} V</span></div>
              <div>%VD = ${result.vdVolts} / ${form.systemVoltage} × 100 = <span className="text-amber-400">${result.vdPercent}%</span></div>
            </div>` : html`
            <div className="bg-gray-800/40 rounded-xl p-8 border border-dashed border-gray-700 text-center">
              <div className="text-sm text-gray-600">Enter inputs and calculate</div>
              <div className="text-xs text-gray-700 mt-1">NEC recommendation: ≤3% branch / ≤5% combined</div>
            </div>`}
        </div>
      </div>
    </div>`;
}

// ── Quick Reference: Table 310.16 ─────────────────────────────────────────────
function Table31016Display() {
  const [material, setMaterial] = useState('copper');
  const [highlight, setHighlight] = useState(null);
  const ampData = TABLE_310_16[material];

  return html`
    <div>
      <${SectionHeader} title="Table 310.16 — Conductor Ampacity"
        subtitle="Ampacity of insulated conductors rated 0–2000V, not more than 3 current-carrying conductors in a raceway or cable, 30°C ambient." />
      <div className="flex gap-3 mb-4">
        <button onClick=${() => setMaterial('copper')}
          className=${`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors
            ${material === 'copper' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40' : 'border border-gray-700 text-gray-500 hover:text-gray-300'}`}>
          Copper
        </button>
        <button onClick=${() => setMaterial('aluminum')}
          className=${`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors
            ${material === 'aluminum' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/40' : 'border border-gray-700 text-gray-500 hover:text-gray-300'}`}>
          Aluminum / Copper-Clad Al
        </button>
      </div>
      <div className="overflow-x-auto rounded-xl border border-gray-700">
        <table className="w-full text-sm font-mono border-collapse">
          <thead>
            <tr className="bg-gray-800 text-gray-400 text-xs uppercase tracking-wider">
              <th className="px-4 py-3 text-left border-b border-gray-700">Size</th>
              <th className="px-4 py-3 text-center border-b border-l border-gray-700">60°C<br/><span className="font-normal normal-case">(140°F)</span></th>
              <th className="px-4 py-3 text-center border-b border-l border-gray-700">75°C<br/><span className="font-normal normal-case">(167°F)</span></th>
              <th className="px-4 py-3 text-center border-b border-l border-gray-700">90°C<br/><span className="font-normal normal-case">(194°F)</span></th>
            </tr>
          </thead>
          <tbody>
            ${CONDUCTOR_SIZES.map((size, i) => {
              const vals = [ampData[60][i], ampData[75][i], ampData[90][i]];
              if (vals[0] === null && vals[1] === null && vals[2] === null) return null;
              const isHighlighted = highlight === size;
              return html`
                <tr key=${size}
                  onClick=${() => setHighlight(isHighlighted ? null : size)}
                  className=${`border-b border-gray-800/60 cursor-pointer transition-colors
                    ${isHighlighted ? 'bg-amber-500/10' : 'hover:bg-gray-800/40'}
                    ${i % 2 === 0 ? 'bg-gray-900/30' : ''}`}>
                  <td className="px-4 py-2.5 font-semibold text-gray-200">
                    ${parseInt(size) >= 250 ? `${size} kcmil` : `${size} AWG`}
                  </td>
                  ${vals.map((v, j) => html`
                    <td key=${j} className="px-4 py-2.5 text-center border-l border-gray-800/60
                      ${v === null ? 'text-gray-700' : 'text-gray-300'}">
                      ${v === null ? '—' : `${v} A`}
                    </td>`)}
                </tr>`;
            })}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-gray-600 mt-3 leading-relaxed">
        Apply correction factors from Table 310.15(B)(1) for ambient temperatures other than 30°C.
        Apply adjustment factors from 310.15(C) for more than 3 current-carrying conductors.
        Most commercial equipment has 75°C terminals — use 75°C column for sizing.
      </p>
    </div>`;
}

// ── Quick Reference: Conduit Tables ──────────────────────────────────────────
function ConduitTablesDisplay() {
  const [conduitType, setConduitType] = useState('EMT');
  const data = CONDUIT_DATA[conduitType];

  return html`
    <div>
      <${SectionHeader} title="Chapter 9 Table 4 — Conduit Dimensions"
        subtitle="Maximum allowable conductor fill based on conduit type and trade size." />
      <div className="flex flex-wrap gap-2 mb-4">
        ${Object.keys(CONDUIT_DATA).map(t => html`
          <button key=${t} onClick=${() => setConduitType(t)}
            className=${`px-3 py-1.5 rounded-lg text-sm font-medium border transition-colors
              ${conduitType === t ? 'bg-amber-500/20 text-amber-400 border-amber-500/40' : 'border-gray-700 text-gray-500 hover:text-gray-300'}`}>
            ${t}
          </button>`)}
      </div>
      <div className="overflow-x-auto rounded-xl border border-gray-700">
        <table className="w-full text-sm font-mono">
          <thead>
            <tr className="bg-gray-800 text-gray-400 text-xs uppercase tracking-wider">
              <th className="px-4 py-3 text-left border-b border-gray-700">Trade Size</th>
              <th className="px-4 py-3 text-right border-b border-l border-gray-700">ID (in)</th>
              <th className="px-4 py-3 text-right border-b border-l border-gray-700">Total Area (in²)</th>
              <th className="px-4 py-3 text-right border-b border-l border-gray-700">1 Cond (53%)</th>
              <th className="px-4 py-3 text-right border-b border-l border-gray-700">2 Cond (31%)</th>
              <th className="px-4 py-3 text-right border-b border-l border-gray-700">3+ Cond (40%)</th>
            </tr>
          </thead>
          <tbody>
            ${Object.entries(data.sizes).map(([size, d], i) => html`
              <tr key=${size} className=${`border-b border-gray-800/60 ${i % 2 === 0 ? 'bg-gray-900/30' : ''}`}>
                <td className="px-4 py-2.5 font-semibold text-gray-200">${size}"</td>
                <td className="px-4 py-2.5 text-right text-gray-400 border-l border-gray-800/60">${d.id}</td>
                <td className="px-4 py-2.5 text-right text-gray-300 border-l border-gray-800/60">${d.area}</td>
                <td className="px-4 py-2.5 text-right text-gray-400 border-l border-gray-800/60">${d.fill1}</td>
                <td className="px-4 py-2.5 text-right text-gray-400 border-l border-gray-800/60">${d.fill2}</td>
                <td className="px-4 py-2.5 text-right text-amber-400 font-semibold border-l border-gray-800/60">${d.fill40}</td>
              </tr>`)}
          </tbody>
        </table>
      </div>
    </div>`;
}

// ── Quick Reference: Color Codes ─────────────────────────────────────────────
function ColorCodingDisplay() {
  return html`
    <div>
      <${SectionHeader} title="Conductor Color Codes"
        subtitle="NEC and NECA 230 color conventions. Note: NEC only mandates white/gray for neutral and green/bare for EGC. High-voltage color conventions are industry standard." />
      <div className="space-y-6">
        ${Object.entries(COLOR_CODES).map(([system, conductors]) => html`
          <div key=${system} className="bg-gray-800 rounded-xl border border-gray-700/60 overflow-hidden">
            <div className="px-5 py-3 bg-gray-700/40 border-b border-gray-700">
              <h3 className="text-sm font-semibold text-gray-200">${system}</h3>
            </div>
            <div className="divide-y divide-gray-800">
              ${conductors.map(c => html`
                <div key=${c.conductor} className="flex items-center gap-4 px-5 py-3">
                  <div className="w-8 h-8 rounded-lg border-2 border-gray-600 shrink-0 flex items-center justify-center"
                    style=${{ backgroundColor: c.hex }}>
                    ${c.hex === '#f1f5f9' && html`<div className="w-full h-full rounded-md border border-gray-400" />`}
                  </div>
                  <div>
                    <div className="text-sm text-gray-200">${c.conductor}</div>
                    <div className="text-xs text-gray-500">${c.color}</div>
                  </div>
                </div>`)}
            </div>
          </div>`)}
      </div>
    </div>`;
}

// ── Quick Reference: Breaker Rules ───────────────────────────────────────────
function BreakerRulesDisplay() {
  const rules = [
    {
      title: 'General Conductor Protection (240.4)',
      items: [
        '14 AWG Cu → max 15A OCPD',
        '12 AWG Cu → max 20A OCPD',
        '10 AWG Cu → max 30A OCPD',
        'For larger conductors: next standard size up allowed if conductor ampacity doesn\'t match standard OCPD rating (240.4(B))',
        'This "next size up" rule does NOT apply to 14, 12, or 10 AWG Cu',
      ]
    },
    {
      title: 'Motor Branch Circuit OCPDs (Table 430.52)',
      items: [
        'Inverse-Time Breaker: max 250% of FLA',
        'Time-Delay Fuse (Dual-Element): max 175% of FLA',
        'Non-Time-Delay Fuse (Single-Element): max 300% of FLA',
        'Instantaneous-Trip Breaker (MCP): max 800-1700% FLA (see 430.52(C)(3))',
        'If max doesn\'t correspond to a standard size, round UP to next standard size',
      ]
    },
    {
      title: 'Transformer OCPD (Table 450.3)',
      items: [
        'Primary ≤ 600V, impedance ≤ 6%: primary OCPD ≤ 125% of rated primary current',
        'Primary ≤ 600V, impedance > 6% and ≤ 10%: primary OCPD ≤ 125%, secondary ≤ 250%',
        'Smaller transformers (≤ 2A primary): primary OCPD ≤ 300%',
        'Secondary OCPD typically ≤ 125% of rated secondary current',
      ]
    },
    {
      title: 'Standard OCPD Sizes (240.6)',
      items: STANDARD_OCPD_SIZES.slice(0, 20).join('A, ') + 'A...',
      isList: false,
    },
    {
      title: 'Tap Rules (240.21)',
      items: [
        '10-ft Tap Rule: tap conductors ≤ 10 ft, ampacity ≥ 10% of upstream OCPD, terminate in single OCPD',
        '25-ft Tap Rule: tap conductors ≤ 25 ft, ampacity ≥ 1/3 of upstream OCPD, must be enclosed in approved raceway, terminate in single OCPD',
        'Transformer Secondary Tap: secondary conductors ≤ 10 ft and secondary OCPD rating ≤ ampacity, or if primary OCPD ≤ primary FLA, no secondary OCPD required per 450.3',
      ]
    },
    {
      title: 'GFCI Requirements (210.8)',
      items: [
        'Required in: bathrooms, garages, crawl spaces, unfinished basements, outdoors, rooftops, kitchens (within 6 ft of sink)',
        'Also: boathouses, boat hoists, bathtubs/shower areas, near swimming pools/spas',
        'Commercial: all 125V 15A and 20A receptacles in bathrooms, rooftops, and kitchens',
        'Industrial: some exemptions allowed per 210.8(B) with documented monthly testing and assured equipment grounding conductor program',
      ]
    },
  ];

  return html`
    <div>
      <${SectionHeader} title="Breaker Sizing Rules of Thumb"
        subtitle="Key sizing rules — always verify with the full NEC text for specific applications." />
      <div className="space-y-4">
        ${rules.map((r, i) => html`
          <div key=${i} className="bg-gray-800 rounded-xl border border-gray-700/60 overflow-hidden">
            <div className="px-5 py-3 bg-gray-700/40 border-b border-gray-700">
              <h3 className="text-sm font-semibold text-amber-400">${r.title}</h3>
            </div>
            <div className="px-5 py-4">
              ${r.isList === false
                ? html`<p className="text-sm font-mono text-gray-400 leading-relaxed">${r.items}</p>`
                : html`<ul className="space-y-2">
                    ${r.items.map((item, j) => html`
                      <li key=${j} className="flex items-start gap-2 text-sm text-gray-400">
                        <span className="text-amber-500 mt-0.5 shrink-0">›</span>
                        ${item}
                      </li>`)}
                  </ul>`}
            </div>
          </div>`)}
      </div>
    </div>`;
}

// ── Quick Reference: OCPD Coordination ───────────────────────────────────────
function OCPDBasicsDisplay() {
  const concepts = [
    {
      title: 'Selective Coordination',
      color: 'amber',
      body: `Selective coordination means only the OCPD closest to the fault operates, leaving upstream devices unaffected. Required for emergency systems (700.32), legally required standby (701.32), and critical operations power systems (708.54).\n\nAchieved by comparing time-current characteristics (TCC curves). Generally requires a ratio of 2:1 (sometimes up to 4:1) in rating between upstream and downstream devices for adequate separation.`,
    },
    {
      title: 'Series Rating',
      color: 'blue',
      body: `Series-rated systems use a listed combination of a main breaker and branch breakers rated to clear faults greater than the branch breaker's individual interrupting rating. Permitted under NEC 240.86. The combination must be listed and labeled. Saves cost vs. fully rated system but limits future flexibility. Common in residential/light commercial retrofits.`,
    },
    {
      title: 'Available Fault Current (AFC)',
      color: 'green',
      body: `Every OCPD must have an interrupting rating ≥ the available fault current at the point of application (110.9). Standard breakers: 10 kAIC. HVLJ (High-interrupting): 22–65 kAIC. Current-limiting fuses: 200 kAIC. Determine AFC using the utility short-circuit study or calculate: I_SC = kVA / (1.732 × V × Z%) where Z% is transformer impedance.`,
    },
    {
      title: 'Ground Fault vs. Arc Fault vs. Overcurrent',
      color: 'red',
      body: `Overcurrent protection: protects conductors and equipment from sustained overloads and short circuits.\nGFCI (Ground Fault Circuit Interrupter): detects ground faults ≥ 4–6 mA, trips within milliseconds. Protects persons.\nAFCI (Arc Fault Circuit Interrupter): detects arcing faults in wiring. Required for most 15A/20A branch circuits in dwelling units (210.12).\nGFPE (Ground Fault Protection of Equipment): protects high-power equipment from ground faults. Required on services 1000A and above at 480Y/277V (230.95).`,
    },
    {
      title: 'Coordination Study Basics',
      color: 'gray',
      body: `For commercial/industrial projects:\n1. Obtain utility short circuit data (SCA at POI)\n2. Calculate fault currents at each bus\n3. Plot TCC curves in coordination software (SKM, ETAP, EasyPower)\n4. Verify OCPDs are selective (no overlapping curves in the trip region)\n5. Verify all devices have adequate interrupting ratings\n6. Provide arc flash study (NFPA 70E) — often done simultaneously\n7. Document settings for adjustable trip breakers`,
    },
  ];

  const colorMap = {
    amber: 'border-amber-800/60 bg-amber-950/20',
    blue:  'border-blue-800/60 bg-blue-950/20',
    green: 'border-green-800/60 bg-green-950/20',
    red:   'border-red-800/60 bg-red-950/20',
    gray:  'border-gray-700 bg-gray-800',
  };
  const titleColor = {
    amber: 'text-amber-400', blue: 'text-blue-400',
    green: 'text-green-400', red: 'text-red-400', gray: 'text-gray-300',
  };

  return html`
    <div>
      <${SectionHeader} title="OCPD Coordination Basics"
        subtitle="Overcurrent protection device coordination principles for power distribution design." />
      <div className="space-y-4">
        ${concepts.map((c, i) => html`
          <div key=${i} className=${`rounded-xl border p-5 ${colorMap[c.color]}`}>
            <h3 className=${`text-sm font-semibold mb-3 ${titleColor[c.color]}`}>${c.title}</h3>
            <div className="text-sm text-gray-400 whitespace-pre-line leading-relaxed">${c.body}</div>
          </div>`)}
      </div>
    </div>`;
}

// ── Section routers ───────────────────────────────────────────────────────────
function Calculators({ sub }) {
  const map = {
    conductor: html`<${ConductorSizingCalc} />`,
    conduit:   html`<${ConduitFillCalc} />`,
    boxfill:   html`<${BoxFillCalc} />`,
    vdrop:     html`<${VoltageDropCalc} />`,
  };
  return map[sub] || map['conductor'];
}

function QuickReference({ sub }) {
  const map = {
    table31016:   html`<${Table31016Display} />`,
    conduitTables:html`<${ConduitTablesDisplay} />`,
    colorCodes:   html`<${ColorCodingDisplay} />`,
    breakerRules: html`<${BreakerRulesDisplay} />`,
    ocpdBasics:   html`<${OCPDBasicsDisplay} />`,
  };
  return map[sub] || map['table31016'];
}

// ── Root App ──────────────────────────────────────────────────────────────────
function App() {
  const [section, setSection]       = useState('reference');
  const [subSection, setSubSection] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Merge default articles with saved user data
  const [savedArticleData, setSavedArticleData] = useLocalStorage('nec_article_data', {});
  const articles = useMemo(() =>
    DEFAULT_ARTICLES.map(a => ({
      ...a,
      ...(savedArticleData[a.id] || {}),
    })), [savedArticleData]);

  function setArticles(updaterOrValue) {
    const next = typeof updaterOrValue === 'function' ? updaterOrValue(articles) : updaterOrValue;
    const patch = {};
    for (const a of next) {
      patch[a.id] = {
        fullText: a.fullText, notes: a.notes, tags: a.tags, favorite: a.favorite,
      };
    }
    setSavedArticleData(patch);
  }

  function setNav(sec, sub) {
    setSection(sec);
    setSubSection(sub);
  }

  function handleExport() {
    const exportData = {
      exportedAt: new Date().toISOString(),
      version: 'NEC Toolkit 1.0',
      articles: articles.map(a => ({
        articleNumber: a.articleNumber,
        title: a.title,
        favorite: a.favorite,
        tags: a.tags,
        notes: a.notes,
        fullText: a.fullText,
      })).filter(a => a.favorite || a.tags.length || a.notes || a.fullText),
    };
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nec-notes-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return html`
    <div className="flex h-screen bg-gray-950 text-gray-100 overflow-hidden">
      <!-- Mobile header -->
      <header className="lg:hidden fixed top-0 left-0 right-0 h-14 bg-gray-900 border-b border-gray-800
        flex items-center px-4 gap-3 z-10">
        <button onClick=${() => setSidebarOpen(true)} className="text-gray-400 hover:text-gray-200">
          <${Icon} d=${ICONS.menu} size=${20} />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-amber-500 rounded flex items-center justify-center">
            <${Icon} d=${ICONS.zap} size=${12} className="text-gray-950" />
          </div>
          <span className="text-sm font-semibold">NEC Toolkit</span>
        </div>
      </header>

      <!-- Sidebar -->
      <${Sidebar}
        section=${section} subSection=${subSection}
        setNav=${setNav}
        open=${sidebarOpen} setOpen=${setSidebarOpen}
        onExport=${handleExport}
      />

      <!-- Main -->
      <main className="flex-1 overflow-y-auto lg:ml-0">
        <div className="min-h-full p-4 lg:p-8 pt-18 lg:pt-8 max-w-6xl">
          ${section === 'reference' && html`
            <${NECReference} articles=${articles} setArticles=${setArticles} />`}
          ${section === 'calculators' && html`
            <${Calculators} sub=${subSection || 'conductor'} />`}
          ${section === 'quickref' && html`
            <${QuickReference} sub=${subSection || 'table31016'} />`}
        </div>
      </main>
    </div>`;
}

// ── Mount ─────────────────────────────────────────────────────────────────────
createRoot(document.getElementById('root')).render(html`<${App} />`);
