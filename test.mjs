// Prüft den Rechenteil aus index.html: node test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('index.html', import.meta.url), 'utf8');
const code = html.slice(html.indexOf('/* Rechnen'), html.indexOf('/* Wenigste'));
const { cent, kursZahl, inEuro, bilanz } = new Function(code + 'return{cent,kursZahl,inEuro,bilanz}')();

assert.equal(inEuro(cent('1.123'), kursZahl('11,23')), 10000);
assert.equal(inEuro(cent('100+23,50'), kursZahl('11.23')), 1100);
assert.equal(kursZahl('11.234'), 11.234);
for (const s of ['', ' ', '0', '0,0', '-11', 'abc', '1.123,4', '11,']) assert.ok(Number.isNaN(kursZahl(s)), s);
assert.ok(!(inEuro(cent('100'), kursZahl('')) > 0));

const leute = ['a', 'b', 'c'].map(id => ({ id }));
const sek = { id: 'x', p: 'a', m: 'b', sek: 100000, kurs: 11.23, c: inEuro(100000, 11.23), v: { a: 33333, b: 33333, c: 33334 } };
const nur = bilanz(leute, [sek]);
assert.equal(sek.c, 8905);
assert.equal(nur.ant.a + nur.ant.b + nur.ant.c, 8905);
assert.equal(nur.summe, 8905);

const mix = bilanz(leute, [sek, { id: 'y', p: 'b', m: 'g', c: 1000, v: { a: 1, b: 1, c: 1 } }, { id: 'z', k: 'z', p: 'c', an: 'a', c: 500 }]);
assert.equal(mix.s.a + mix.s.b + mix.s.c, 0);
assert.equal(mix.summe, 9905);
console.log('ok');
