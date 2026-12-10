#!/usr/bin/env node
/**
 * buildGrammar.js — generates syntaxes/xbasepp.json (TextMate grammar)
 * from data/language.json (command list) plus a fixed template of language
 * constructs. Run after extract.js whenever the data changes.
 */
'use strict';

const fs = require('fs');
const path = require('path');

const DATA = path.join(__dirname, '..', 'data', 'language.json');
const OUT = path.join(__dirname, '..', 'syntaxes', 'xbasepp.json');

const lang = JSON.parse(fs.readFileSync(DATA, 'utf8'));

// ---- command alternation from the symbol database ----
const KEYWORDS = new Set([
  'IF', 'ELSE', 'ELSEIF', 'ENDIF', 'DO', 'WHILE', 'ENDDO', 'FOR', 'ENDFOR', 'NEXT',
  'SCAN', 'ENDSCAN', 'SWITCH', 'CASE', 'OTHER', 'ENDSWITCH', 'EXIT', 'LOOP', 'RETURN',
  'QUIT', 'TEXT', 'ENDTEXT', 'LOCAL', 'PUBLIC', 'PRIVATE', 'STATIC', 'SHARED', 'FIELD',
  'MEMVAR', 'PARAMETERS', 'VAR', 'METHOD', 'CLASS', 'ENDCLASS', 'EXPORTED', 'PROTECTED',
  'HIDDEN', 'FUNCTION', 'PROCEDURE', 'NIL', 'SELF', 'SUPER',
]);

const commands = [];
for (const key of Object.keys(lang.entries)) {
  const e = lang.entries[key];
  if (e.kind !== 'command' || key.startsWith('@')) continue;
  const upper = key.toUpperCase();
  if (KEYWORDS.has(upper)) continue;
  if (!/^[A-Z][A-Z0-9_]*( [A-Z0-9_]+)*$/.test(upper)) continue;
  commands.push(upper);
}
// longest first so multi-word commands win over single words
commands.sort((a, b) => b.length - a.length);
const commandAlt = commands.map((c) => c.replace(/ /g, '\\s+')).join('|');

const grammar = {
  $schema: 'https://raw.githubusercontent.com/martinring/tmlanguage/master/tmlanguage.json',
  name: 'Xbase++',
  scopeName: 'source.xbasepp',
  fileTypes: ['prg', 'ch'],
  patterns: [
    { include: '#preprocessor' },
    { include: '#comments' },
    { include: '#strings' },
    { include: '#codeblock' },
    { include: '#numbers' },
    { include: '#logicals' },
    { include: '#classdef' },
    { include: '#declarations' },
    { include: '#vio' },
    { include: '#keywords' },
    { include: '#commands' },
    { include: '#operators' },
    { include: '#membercall' },
    { include: '#member' },
    { include: '#fncall' },
    { include: '#macro' },
    { include: '#language' },
  ],
  repository: {
    preprocessor: {
      patterns: [
        {
          // #define NAME <value>
          match: '^\\s*(#\\s*define)\\s+([A-Za-z_][A-Za-z0-9_]*)(.*)$',
          captures: {
            '1': { name: 'keyword.control.directive.xbasepp' },
            '2': { name: 'variable.other.constant.xbasepp' },
            '3': { name: 'meta.directive.value.xbasepp' },
          },
        },
        {
          // #include "file" / <file>
          match: '^\\s*(#\\s*include)\\s*("([^"]*)"|<([^>]*)>)',
          captures: {
            '1': { name: 'keyword.control.directive.xbasepp' },
            '2': { name: 'string.quoted.other.xbasepp' },
          },
        },
        {
          match: '^\\s*(#)\\s*(define|undef|ifdef|ifndef|if|elif|else|endif|include|command|xcommand|translate|xtranslate|pragma|region|endregion|page|stdout|error)\\b',
          captures: {
            '1': { name: 'punctuation.definition.directive.xbasepp' },
            '2': { name: 'keyword.control.directive.xbasepp' },
          },
        },
      ],
    },
    comments: {
      patterns: [
        { name: 'comment.block.xbasepp', begin: '/\\*', end: '\\*/' },
        { match: '//.*$', name: 'comment.line.double-slash.xbasepp' },
        { match: '&&.*$', name: 'comment.line.ampersand.xbasepp' },
        { match: '^\\s*(\\*)(?!\\/).*$', captures: { '1': { name: 'punctuation.definition.comment.xbasepp' } }, name: 'comment.line.xbasepp' },
        { match: '^\\s*(NOTE)\\b.*$', captures: { '1': { name: 'punctuation.definition.comment.xbasepp' } }, name: 'comment.line.note.xbasepp' },
      ],
    },
    strings: {
      patterns: [
        { name: 'string.quoted.double.xbasepp', begin: '"', end: '"', patterns: [{ name: 'constant.character.escape.xbasepp', match: '""' }] },
        { name: 'string.quoted.single.xbasepp', begin: "'", end: "'", patterns: [{ name: 'constant.character.escape.xbasepp', match: "''" }] },
      ],
    },
    codeblock: {
      patterns: [
        {
          match: '(\\{\\|)([^|\\r\\n]*)(\\|)',
          captures: {
            '1': { name: 'punctuation.definition.block.begin.xbasepp' },
            '2': { name: 'variable.parameter.xbasepp' },
            '3': { name: 'punctuation.definition.block.end.xbasepp' },
          },
        },
      ],
    },
    numbers: {
      match: '\\b\\d+(\\.\\d+)?([eE][+-]?\\d+)?\\b|\\B\\.\\d+\\b',
      name: 'constant.numeric.xbasepp',
    },
    logicals: {
      match: '\\.(?i:T|F|NULL)\\.',
      name: 'constant.language.xbasepp',
    },
    classdef: {
      patterns: [
        {
          match: '^\\s*(CLASS)\\s+([A-Za-z_][A-Za-z0-9_]*)(\\s+([A-Za-z_][A-Za-z0-9_]*))?',
          captures: {
            '1': { name: 'keyword.control.class.xbasepp' },
            '2': { name: 'entity.name.type.class.xbasepp' },
            '4': { name: 'entity.other.inherited-class.xbasepp' },
          },
        },
        { match: '^\\s*(ENDCLASS)\\b', name: 'keyword.control.class.xbasepp' },
        {
          match: '^\\s*(EXPORTED|PROTECTED|HIDDEN)\\s*(:)',
          captures: {
            '1': { name: 'keyword.control.visibility.xbasepp' },
            '2': { name: 'punctuation.separator.visibility.xbasepp' },
          },
        },
        { match: '^\\s*(VAR)\\b', name: 'keyword.declaration.var.xbasepp' },
      ],
    },
    declarations: {
      patterns: [
        {
          match: '^\\s*(FUNCTION|PROCEDURE)\\s+([A-Za-z_][A-Za-z0-9_]*)',
          captures: {
            '1': { name: 'keyword.declaration.xbasepp' },
            '2': { name: 'entity.name.function.xbasepp' },
          },
        },
        {
          match: '^\\s*(METHOD)\\s+([A-Za-z_][A-Za-z0-9_]*(?::[A-Za-z_][A-Za-z0-9_]*)?)',
          captures: {
            '1': { name: 'keyword.declaration.method.xbasepp' },
            '2': { name: 'entity.name.function.xbasepp' },
          },
        },
      ],
    },
    vio: {
      patterns: [
        {
          match: '(@\\b[^\\r\\n]*?\\b)(?i:SAY|GET|BOX|PROMPT|MENU|CLEAR|TO)\\b',
          captures: {
            '1': { name: 'keyword.operator.vio.xbasepp' },
            '2': { name: 'support.function.vio.xbasepp' },
          },
        },
        { match: '(?<!\\w)(@)\\s*(?=[A-Za-z0-9_(])', name: 'keyword.operator.vio.xbasepp' },
      ],
    },
    keywords: {
      match: '\\b(?i:ELSEIF|ENDIF|ENDCASE|ENDDO|ENDFOR|ENDSCAN|ENDCLASS|ENDTEXT|WHILE|SCAN|OTHER|OTHERWISE|PARAMETERS|MEMVAR|LOCAL|FIELD|STATIC|SHARED|PUBLIC|PRIVATE|CASE|EXIT|LOOP|QUIT|TEXT|ELSE|FOR|NEXT|DO|IF)\\b',
      name: 'keyword.control.xbasepp',
    },
    commands: {
      match: '\\b(?i:' + commandAlt + ')\\b',
      name: 'keyword.control.command.xbasepp',
    },
    operators: {
      patterns: [
        { match: '\\.(?i:AND|OR|NOT)\\.', name: 'keyword.operator.logical.xbasepp' },
        {
          match: '(:=|->|\\*\\*|\\+\\*|\\*\\+|[!=<>+\\-*/%]=|==|!=|<>|<=|>=|[+\\-*/%=<>])',
          name: 'keyword.operator.xbasepp',
        },
      ],
    },
    membercall: {
      match: '([A-Za-z_][A-Za-z0-9_]*)\\s*(:)\\s*([A-Za-z_][A-Za-z0-9_]*)\\s*(?=\\()',
      captures: {
        '1': { name: 'variable.other.object.xbasepp' },
        '2': { name: 'punctuation.separator.message.xbasepp' },
        '3': { name: 'entity.name.function.xbasepp' },
      },
    },
    member: {
      match: '([A-Za-z_][A-Za-z0-9_]*)\\s*(:)\\s*([A-Za-z_][A-Za-z0-9_]*)',
      captures: {
        '1': { name: 'variable.other.object.xbasepp' },
        '2': { name: 'punctuation.separator.message.xbasepp' },
        '3': { name: 'variable.property.xbasepp' },
      },
    },
    fncall: {
      match: '\\b([A-Za-z_][A-Za-z0-9_]*)(?=\\s*\\()',
      name: 'entity.name.function.call.xbasepp',
    },
    macro: {
      match: '&[A-Za-z_][A-Za-z0-9_]*',
      name: 'variable.language.macro.xbasepp',
    },
    language: {
      match: '\\b(?i:NIL|SELF|SUPER)\\b',
      name: 'variable.language.xbasepp',
    },
  },
};

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(grammar, null, 2));
console.log('xbasepp.json written:', commands.length, 'commands in grammar');