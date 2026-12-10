'use strict';
/* temporary probe: analyzer blocks + unused detection */
const { analyze } = require('../src/analyzer');

const src = [
  '#define USED_DEF 1',
  '#define UNUSED_DEF 2',
  'PROCEDURE Main()',
  '   LOCAL nGood := USED_DEF',
  '   LOCAL nUnused := 5',
  '   PRIVATE cPriv := Space(10)',
  '   IF nGood > 0',
  '      ? cPriv',
  '   ELSE',
  '      nGood := 0',
  '   ENDIF',
  '   FOR nI := 1 TO 10',
  '      ? nI',
  '   NEXT',
  '   DO WHILE .T.',
  '      EXIT',
  '   ENDDO',
  '   DO CASE',
  '   CASE nGood == 0',
  '      ? 1',
  '   OTHERWISE',
  '      ? 2',
  '   ENDCASE',
  'RETURN',
  '',
  'FUNCTION Helper( nA, nUnusedParam )',
  'RETURN nA',
].join('\n');

const m = analyze(src, { diagnostics: { unused: true } });
console.log('=== blocks ===');
for (const b of m.blocks) {
  console.log(' ', b.type, 'open L' + (b.open.line + 1),
    'close', b.close ? 'L' + (b.close.line + 1) + ' ' + b.closeText : 'UNCLOSED',
    'middles:', b.middles.map((x) => x.kind + '@L' + (x.pos.line + 1)).join(',') || '-');
}
console.log('=== diagnostics ===');
for (const d of m.diagnostics) console.log(' [' + d.severity + '] ' + d.code + ': ' + d.message + ' @L' + (d.line + 1));

// cross-file external uses
const src2 = ['PROCEDURE Other()', '   ? cPriv', '   Helper( 1 )', 'RETURN'].join('\n');
const m2 = analyze(src, { diagnostics: { unused: true }, externalUses: new Set(['cpriv']), externalCalls: new Set(['helper']), entryName: 'main.prg' });
console.log('=== with external uses (cPriv + Helper used elsewhere) ===');
for (const d of m2.diagnostics) console.log(' [' + d.severity + '] ' + d.code + ': ' + d.message);

// region/text/class blocks
const src3 = [
  'CLASS Foo',
  '   EXPORTED:',
  '   VAR nX',
  'ENDCLASS',
  '#region MyRegion',
  'TEXT',
  'literal text',
  'ENDTEXT',
  '#endregion',
  'BEGIN SEQUENCE',
  '   ? 1',
  'RECOVER',
  '   ? 2',
  'ENDSEQUENCE',
].join('\n');
const m3 = analyze(src3, { diagnostics: { unused: false } });
console.log('=== blocks (class/text/region/sequence) ===');
for (const b of m3.blocks) {
  console.log(' ', b.type, 'open L' + (b.open.line + 1), 'close', b.close ? 'L' + (b.close.line + 1) + ' ' + b.closeText : 'UNCLOSED',
    'middles:', b.middles.map((x) => x.kind).join(',') || '-');
}