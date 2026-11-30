import { readFileSync, readdirSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';
import { test } from 'node:test';

const exercises = readdirSync(new URL('../exercises/', import.meta.url)).filter(file => file.endsWith('.md')).sort();
const read = file => readFileSync(new URL(`../exercises/${file}`, import.meta.url), 'utf8');
const ids = (markdown, tag) => [...markdown.matchAll(new RegExp(`<${tag} id="([^"]+)"`, 'g'))].map(match => match[1]);

test('every section ends with a course-question', () => {
  assert.equal(exercises.length, 6);
  for (const file of exercises) {
    const body = read(file).replace(/^---\n[\s\S]*?\n---\n/, '');
    assert.equal((body.match(/^# /gm) ?? []).length, 1);
    const sections = body.split(/\n---\n/);
    assert.equal(sections.length, 2, file);
    for (const section of sections) assert.match(section.trim(), /<\/course-question>$/, file);
  }
});

test('preserves quiz IDs, choice order and media links', () => {
  const quizzes = exercises.flatMap(file => ids(read(file), 'course-quiz'));
  assert.deepEqual(quizzes, ['pan-lining', 'batter-stop-mixing', 'bake-readiness', 'check-again', 'serve-allergies']);
  const choices = file => ids(read(file), 'choice');
  assert.deepEqual(choices('02-preheat-the-oven.md'), ['wax-paper', 'baking-parchment']);
  assert.deepEqual(choices('03-prepare-the-batter.md'), ['perfectly-smooth', 'no-dry-flour', 'five-more-minutes']);
  assert.deepEqual(choices('04-bake-the-cake.md'), ['timer-rang', 'golden-top', 'center-set-skewer-clean', 'risen-above-pan']);
  assert.deepEqual(choices('06-serve-to-guests.md'), ['allergies-and-labels', 'nuts-only', 'small-slice-for-everyone', 'frosting-looks-fresh', 'eaten-cake-before']);
  assert.match(read('03-prepare-the-batter.md'), /<course-quiz id="batter-stop-mixing" required>/);
  for (const file of exercises) {
    for (const match of read(file).matchAll(/(?:src|poster)="\.\.\/([^"<>]+)"/g)) {
      assert.ok(existsSync(new URL(`../${match[1]}`, import.meta.url)), match[1]);
    }
  }
});

test('uses every spec component', () => {
  const all = exercises.map(read).join('\n');
  assert.deepEqual(ids(all, 'course-matching'), ['equipment-uses', 'which-bowl']);
  assert.deepEqual(ids(all, 'course-teach-back'), ['why-cool-first', 'bake-again']);
  assert.equal(ids(all, 'course-question').length, 12);
});
