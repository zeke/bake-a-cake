import { readFileSync, readdirSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { lintCourse, parseComponents } from '@agentschools/course-spec';

const exercises = readdirSync(new URL('../exercises/', import.meta.url)).filter(file => file.endsWith('.md')).sort();
const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const body = file => read(`exercises/${file}`).replace(/^---\n[\s\S]*?\n---\n/, '');
const parsed = Object.fromEntries(exercises.map(file => [file, parseComponents(body(file))]));
const components = file => parsed[file].components.map(({ component }) => component);
const all = exercises.flatMap(components);
const ofType = type => all.filter(component => component.type === type);

test('the course lints clean against the pinned course-spec', () => {
  const files = { 'COURSE.md': read('COURSE.md') };
  for (const file of exercises) files[`exercises/${file}`] = read(`exercises/${file}`);
  assert.deepEqual(lintCourse(files), []);
});

test('every component parses, with no fallbacks or custom blocks', () => {
  for (const file of exercises) {
    const { problems, fallbacks, custom } = parsed[file];
    assert.deepEqual({ problems, fallbacks, custom }, { problems: [], fallbacks: [], custom: [] }, file);
  }
});

test('every section ends with a course-question', () => {
  assert.equal(exercises.length, 6);
  for (const file of exercises) {
    const sections = body(file).split(/\n---\n/);
    assert.equal(sections.length, 2, file);
    for (const section of sections) {
      const last = parseComponents(section).components.at(-1);
      assert.equal(last?.component.type, 'question', file);
      assert.equal(section.trimEnd().length, last.end, file);
      assert.ok(last.component.goal, file);
    }
  }
  assert.equal(ofType('question').length, 12);
});

test('preserves quiz IDs and choice order', () => {
  const choices = file => components(file).find(({ type, choices }) => type === 'quiz' && choices.length > 0).choices.map(({ id }) => id);
  assert.deepEqual(ofType('quiz').map(({ id }) => id), ['pan-lining', 'batter-stop-mixing', 'bake-readiness', 'check-again', 'serve-allergies']);
  assert.deepEqual(choices('02-preheat-the-oven.md'), ['wax-paper', 'baking-parchment']);
  assert.deepEqual(choices('03-prepare-the-batter.md'), ['perfectly-smooth', 'no-dry-flour', 'five-more-minutes']);
  assert.deepEqual(choices('04-bake-the-cake.md'), ['timer-rang', 'golden-top', 'center-set-skewer-clean', 'risen-above-pan']);
  assert.deepEqual(choices('06-serve-to-guests.md'), ['allergies-and-labels', 'nuts-only', 'small-slice-for-everyone', 'frosting-looks-fresh', 'eaten-cake-before']);
});

test('only the stop-mixing quiz is required', () => {
  assert.deepEqual(ofType('quiz').filter(({ required }) => required).map(({ id }) => id), ['batter-stop-mixing']);
});

test('the short-answer quiz has an answer and a rubric', () => {
  const quiz = ofType('quiz').find(({ id }) => id === 'check-again');
  assert.equal(quiz.choices.length, 0);
  assert.equal(quiz.answer, '3 to 5 minutes');
  assert.ok(quiz.rubric.length > 0);
});

test('uses matching and teach-backs', () => {
  assert.deepEqual(ofType('matching').map(({ id }) => id), ['equipment-uses', 'which-bowl']);
  assert.deepEqual(ofType('teach-back').map(({ id }) => id), ['why-cool-first', 'bake-again']);
});

test('media links point at files in the repo', () => {
  for (const file of exercises) {
    for (const match of read(`exercises/${file}`).matchAll(/(?:src|poster)="\.\.\/([^"<>]+)"/g)) {
      assert.ok(existsSync(new URL(`../${match[1]}`, import.meta.url)), match[1]);
    }
  }
});
