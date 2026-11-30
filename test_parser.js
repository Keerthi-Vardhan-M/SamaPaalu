// Test file for product parser — saved as UTF-8
'use strict';

const STOP_EN = /^(total|material|cost|rupee|rs|member|group|day|deadline|delivery|order|quote|price|rate|buyer|offer)$/i;
const STOP_HI = /^(का|के|की|में|है|आया|ऑर्डर|आदेश|कुल|सामग्री)$/;
const STOP_KN = /^(ಆದೇಶ|ಬಂದಿದೆ|ಸಾಮಗ್ರಿ|ಖರ್ಚು|ಸದಸ್ಯರು|ದಿನ|ಒಟ್ಟು)$/;

function product(text) {
  // \S+ works across Kannada, Hindi and Latin Unicode
  const m  = text.match(/(\d[\d,]*)\s+((?:\S+\s*){1,6})/u);
  if (m) {
    const words = m[2].trim().split(/\s+/);
    const kept  = [];
    for (const w of words) {
      if (STOP_EN.test(w) || STOP_HI.test(w) || STOP_KN.test(w) || /^\d/.test(w)) break;
      kept.push(w);
    }
    if (kept.length > 0) return kept.join(' ');
  }
  return null;
}

const tests = [
  ['EN',  '500 cotton bags  total material cost 17500 rupees  12 members  10 days',   'cotton bags'],
  ['KN',  '500 ಹತ್ತಿ ಚೀಲ ಆದೇಶ ಬಂದಿದೆ. ಒಟ್ಟು ಸಾಮಗ್ರಿ ಖರ್ಚು 17500',                   'ಹತ್ತಿ ಚೀಲ'],
  ['HI',  '500 कपड़े की थैली का ऑर्डर आया है',                                        'कपड़े'],
  ['EN2', '200 jute bags total cost 5000 rupees',                                       'jute bags'],
  ['KN2', '500 ಹತ್ತಿ ಬ್ಯಾಗ್ 17500 ರೂಪಾಯಿ ಸಾಮಗ್ರಿ 12 ಸದಸ್ಯರು',                        'ಹತ್ತಿ ಬ್ಯಾಗ್'],
];

let pass = 0;
tests.forEach(([lang, text, expected]) => {
  const got = product(text);
  const ok  = got === expected;
  console.log(`${ok ? '✅' : '❌'} ${lang}: got="${got}" expected="${expected}"`);
  if (ok) pass++;
});
console.log(`\n${pass}/${tests.length} passed`);
