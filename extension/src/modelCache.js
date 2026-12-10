'use strict';
/**
 * modelCache.js — per-document analyzer model cache.
 *
 * Several providers (hover, definition, references, rename, diagnostics)
 * all need the semantic model of the same document. The cache keys on
 * document URI + version so the analyzer runs at most once per edit.
 */
const { analyze } = require('./analyzer');

function createModelCache(getKnownSets) {
  /** @type {Map<string, {version: number, model: object}>} */
  const cache = new Map();

  return {
    /**
     * Get (or compute) the analysis model for a text document.
     * @param {{uri: {toString(): string}, version: number, getText(): string}} document
     */
    get(document) {
      const key = document.uri.toString();
      const ent = cache.get(key);
      if (ent && ent.version === document.version) return ent.model;
      const opts = Object.assign(
        { diagnostics: { variables: false, typeMismatch: false, unknownFunctions: false, unused: false, unusedFunctions: false } },
        getKnownSets ? getKnownSets() : {}
      );
      const model = analyze(document.getText(), opts);
      cache.set(key, { version: document.version, model });
      return model;
    },

    /** Get the model with diagnostics enabled (used by the diagnostics provider). */
    getForDiagnostics(document, diagConfig) {
      const key = document.uri.toString() + '#diag';
      const ent = cache.get(key);
      if (ent && ent.version === document.version) return ent.model;
      const opts = Object.assign(
        {},
        getKnownSets ? getKnownSets() : {},
        { diagnostics: diagConfig }
      );
      const model = analyze(document.getText(), opts);
      cache.set(key, { version: document.version, model });
      return model;
    },

    clear() { cache.clear(); },
    forget(uri) {
      const key = uri.toString();
      cache.delete(key);
      cache.delete(key + '#diag');
    },
  };
}

module.exports = { createModelCache };