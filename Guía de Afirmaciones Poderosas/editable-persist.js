(function () {
  'use strict';

  /**
   * Unique storage prefix for this guide to avoid key collisions across documents.
   * @type {string}
   */
  const STORAGE_PREFIX = 'gafp_';

  /**
   * Make an element editable and persist its content to localStorage.
   * @param {HTMLElement} el - Target element.
   * @param {string} key - Unique key suffix.
   * @returns {void}
   */
  function makeEditable(el, key) {
    if (!el || !key) return;
    el.setAttribute('contenteditable', 'true');
    el.setAttribute('spellcheck', 'true');
    el.dataset.storageKey = key;

    const fullKey = STORAGE_PREFIX + key;
    const saved = localStorage.getItem(fullKey);
    if (saved !== null) {
      el.innerHTML = saved;
    }

    el.addEventListener('input', function () {
      localStorage.setItem(fullKey, el.innerHTML);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    // 1) Author name block
    const authorEl = document.querySelector('.author-space strong');
    if (authorEl) makeEditable(authorEl, 'author_name');

    // 2) Affirmation templates
    const templates = document.querySelectorAll('.affirmation-template');
    templates.forEach(function (el, idx) {
      makeEditable(el, `affirmation_template_${idx}`);
    });

    // 3) Note lines INSIDE notes sections
    const notesSections = document.querySelectorAll('.notes-section');
    notesSections.forEach(function (section, sIdx) {
      const lines = section.querySelectorAll('.note-line');
      lines.forEach(function (line, lIdx) {
        makeEditable(line, `notes_section_${sIdx}_line_${lIdx}`);
      });
    });

    // 4) Note lines INSIDE exercise blocks, excluding those already in notes sections
    const exerciseBlocks = document.querySelectorAll('.exercise-block');
    exerciseBlocks.forEach(function (block, bIdx) {
      const lines = block.querySelectorAll('.note-line');
      let lineCounter = 0;
      lines.forEach(function (line) {
        if (line.closest('.notes-section')) return; // Skip; handled above
        makeEditable(line, `exercise_block_${bIdx}_line_${lineCounter}`);
        lineCounter++;
      });
    });
  });
})();
