const IGNORED_TAGS = new Set([
  'SCRIPT', 'STYLE', 'NOSCRIPT', 'SVG', 'PATH', 'CIRCLE', 'RECT', 'CODE', 'PRE'
]);

const trackedNodes = new Set();

export function translateNodeTree(rootNode, dict) {
  if (!rootNode || typeof document === 'undefined') return;
  const walker = document.createTreeWalker(
    rootNode,
    NodeFilter.SHOW_TEXT,
    {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        if (IGNORED_TAGS.has(parent.tagName)) return NodeFilter.FILTER_REJECT;
        if (parent.closest('.lang-selector') || parent.closest('.notranslate')) {
          return NodeFilter.FILTER_REJECT;
        }
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_SKIP;
        return NodeFilter.FILTER_ACCEPT;
      }
    },
    false
  );

  let currentNode;
  while ((currentNode = walker.nextNode())) {
    if (typeof currentNode._origEnText === 'undefined') {
      currentNode._origEnText = currentNode.nodeValue;
      trackedNodes.add(currentNode);
    } else if (
      currentNode._lastMrText !== currentNode.nodeValue &&
      currentNode.nodeValue !== currentNode._origEnText
    ) {
      // React updated this text node to new English text; capture new original
      currentNode._origEnText = currentNode.nodeValue;
    }

    const orig = currentNode._origEnText;
    const trimmed = orig.trim();

    if (dict && Object.prototype.hasOwnProperty.call(dict, trimmed)) {
      const leading = orig.match(/^\s*/)[0];
      const trailing = orig.match(/\s*$/)[0];
      const nextVal = leading + dict[trimmed] + trailing;
      if (currentNode.nodeValue !== nextVal) {
        currentNode.nodeValue = nextVal;
      }
      currentNode._lastMrText = nextVal;
    }
  }
}

export function restoreNodeTree() {
  trackedNodes.forEach((node) => {
    if (!node.isConnected) {
      trackedNodes.delete(node);
      return;
    }
    if (typeof node._origEnText !== 'undefined' && node.nodeValue !== node._origEnText) {
      // Only restore if node still holds the Marathi translation we set
      if (node._lastMrText === node.nodeValue) {
        node.nodeValue = node._origEnText;
      }
    }
  });
}

export function translateAttributes(dict) {
  document.querySelectorAll('[data-txt]').forEach((el) => {
    if (!el.hasAttribute('data-en-txt')) {
      el.setAttribute('data-en-txt', el.getAttribute('data-txt'));
    }
    const orig = el.getAttribute('data-en-txt').trim();
    if (dict && Object.prototype.hasOwnProperty.call(dict, orig)) {
      const tr = dict[orig];
      el.setAttribute('data-txt', tr);
      el.textContent = tr;
    }
  });

  document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach((el) => {
    if (!el.hasAttribute('data-en-placeholder')) {
      el.setAttribute('data-en-placeholder', el.getAttribute('placeholder'));
    }
    const orig = el.getAttribute('data-en-placeholder').trim();
    if (dict && Object.prototype.hasOwnProperty.call(dict, orig)) {
      el.setAttribute('placeholder', dict[orig]);
    }
  });

  document.querySelectorAll('[aria-label]').forEach((el) => {
    if (el.classList.contains('lang-pill') || el.classList.contains('lang-selector')) return;
    if (!el.hasAttribute('data-en-aria')) {
      el.setAttribute('data-en-aria', el.getAttribute('aria-label'));
    }
    const orig = el.getAttribute('data-en-aria').trim();
    if (dict && Object.prototype.hasOwnProperty.call(dict, orig)) {
      el.setAttribute('aria-label', dict[orig]);
    }
  });
}

export function restoreAttributes() {
  document.querySelectorAll('[data-en-txt]').forEach((el) => {
    const orig = el.getAttribute('data-en-txt');
    el.setAttribute('data-txt', orig);
    el.textContent = orig;
  });

  document.querySelectorAll('[data-en-placeholder]').forEach((el) => {
    el.setAttribute('placeholder', el.getAttribute('data-en-placeholder'));
  });

  document.querySelectorAll('[data-en-aria]').forEach((el) => {
    el.setAttribute('aria-label', el.getAttribute('data-en-aria'));
  });
}

export function updateBilingualImages(lang) {
  document.querySelectorAll('[data-src-mr][data-src-en]').forEach((el) => {
    const targetSrc = lang === 'mr' ? el.getAttribute('data-src-mr') : el.getAttribute('data-src-en');
    if (targetSrc && el.getAttribute('src') !== targetSrc) {
      el.setAttribute('src', targetSrc);
    }
  });

  document.querySelectorAll('[data-img-src-mr][data-img-src-en]').forEach((el) => {
    const targetSrc = lang === 'mr' ? el.getAttribute('data-img-src-mr') : el.getAttribute('data-img-src-en');
    if (targetSrc) {
      el.setAttribute('data-img-src', targetSrc);
    }
  });
}

export function applyLanguageToDom(lang, dict) {
  if (typeof document === 'undefined') return;
  if (lang === 'mr') {
    document.documentElement.lang = 'mr';
    document.body.classList.add('lang-mr');
    translateNodeTree(document.body, dict);
    translateAttributes(dict);
  } else {
    document.documentElement.lang = 'en';
    document.body.classList.remove('lang-mr');
    restoreNodeTree();
    restoreAttributes();
  }
  updateBilingualImages(lang);
}
