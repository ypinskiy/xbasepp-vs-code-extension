'use strict';
/**
 * diagnostics.js — semantic diagnostics for Xbase++ source.
 *
 * Runs the analyzer over the live document (debounced) and publishes
 * squiggles for:
 *   - undefined variables            (error)
 *   - variables out of scope         (error)   — local to another function
 *   - use-before-declaration         (warning)
 *   - type mismatches vs. the n/c/d/l/a/o prefix convention (warning)
 *   - unknown function calls         (warning, off by default)
 *   - unused variables/parameters/#defines (warning/hint, on by default)
 *   - unused functions               (hint, off by default)
 *
 * No vscode dependency in the analysis itself; this module only adapts
 * analyzer output to the VS Code diagnostics API.
 */
const { analyze } = require('./analyzer');

const SEVERITIES = {
  error: 'Error',
  warning: 'Warning',
  info: 'Information',
  hint: 'Hint',
};

function createDiagnosticsProvider(vscode, deps) {
  const { db, classIndex, sourceIndex, getDiagConfig, output } = deps;

  const collection = vscode.languages.createDiagnosticCollection('xbasepp');

  /** Build the known-symbol sets used to suppress false positives. */
  function knownSets() {
    const knownFunctions = new Set();
    const knownClasses = new Set();
    const knownCommands = new Set();

    if (db) {
      for (const [, e] of db.byName) {
        const l = e.name.toLowerCase();
        if (e.kind === 'command' || e.kind === 'vio') knownCommands.add(l);
        else knownFunctions.add(l);
      }
      for (const [l] of db.classes) knownClasses.add(l);
    }
    if (classIndex) {
      for (const cls of classIndex.classNames()) knownClasses.add(cls.name.toLowerCase());
      for (const [m] of classIndex.methodOwners) knownFunctions.add(m);
    }
    if (sourceIndex) {
      for (const [, locs] of sourceIndex.functions) {
        for (const loc of locs) knownFunctions.add(loc.name.toLowerCase());
      }
      for (const [, locs] of sourceIndex.classes) {
        for (const loc of locs) knownClasses.add(loc.name.toLowerCase());
      }
    }
    return { knownFunctions, knownClasses, knownCommands };
  }

  function toVsCodeDiagnostic(d, sevMap) {
    const range = new vscode.Range(d.line, d.char, d.line, d.endChar);
    const diag = new vscode.Diagnostic(range, d.message, sevMap[d.severity] || vscode.DiagnosticSeverity.Warning);
    diag.code = d.code;
    diag.source = 'Xbase++';
    return diag;
  }

  /** Analyze one document and publish its diagnostics. */
  function analyzeDocument(document) {
    if (!document || document.languageId !== 'xbasepp') return;
    const text = document.getText();
    if (text.length > 2 * 1024 * 1024) return; // skip huge files

    const cfg = (typeof getDiagConfig === 'function' ? getDiagConfig() : null) || {};
    if (cfg.enabled === false) {
      collection.delete(document.uri);
      return;
    }

    const sevMap = {
      Error: vscode.DiagnosticSeverity.Error,
      Warning: vscode.DiagnosticSeverity.Warning,
      Information: vscode.DiagnosticSeverity.Information,
      Hint: vscode.DiagnosticSeverity.Hint,
    };

    try {
      const sets = knownSets();
      // cross-file usage: PUBLIC/PRIVATE variables and functions referenced
      // from other files must not be flagged as unused
      const elsewhere = sourceIndex && typeof sourceIndex.namesUsedElsewhere === 'function'
        ? sourceIndex.namesUsedElsewhere(document.uri.toString())
        : { uses: new Set(), calls: new Set() };
      const base = document.uri.fsPath || document.uri.path || '';
      const model = analyze(text, {
        knownFunctions: sets.knownFunctions,
        knownClasses: sets.knownClasses,
        knownCommands: sets.knownCommands,
        classResolver: classIndex
          ? (name) => classIndex.resolveReceiver(name)
          : null,
        externalUses: elsewhere.uses,
        externalCalls: elsewhere.calls,
        entryName: base.split(/[\\/]/).pop() || '',
        diagnostics: {
          variables: cfg.variables !== false,
          typeMismatch: cfg.typeMismatch !== false,
          unknownFunctions: cfg.unknownFunctions === true,
          unused: cfg.unusedSymbols !== false,
          unusedFunctions: cfg.unusedFunctions === true,
        },
      });
      const diags = model.diagnostics.map((d) => toVsCodeDiagnostic(d, sevMap));
      collection.set(document.uri, diags);
    } catch (e) {
      if (output) output.appendLine('Diagnostics error: ' + (e && e.message ? e.message : e));
    }
  }

  /* debounce per document */
  const timers = new Map();
  function schedule(document) {
    const key = document.uri.toString();
    const prev = timers.get(key);
    if (prev) clearTimeout(prev);
    timers.set(key, setTimeout(() => {
      timers.delete(key);
      // re-fetch the (possibly changed) document
      const doc = vscode.workspace.textDocuments.find((d) => d.uri.toString() === key);
      if (doc) analyzeDocument(doc);
    }, 350));
  }

  function clearAll() {
    collection.clear();
    for (const [, t] of timers) clearTimeout(t);
    timers.clear();
  }

  function forget(uri) {
    const key = uri.toString();
    const t = timers.get(key);
    if (t) { clearTimeout(t); timers.delete(key); }
    collection.delete(uri);
  }

  return { collection, analyzeDocument, schedule, clearAll, forget, knownSets };
}

module.exports = { createDiagnosticsProvider };