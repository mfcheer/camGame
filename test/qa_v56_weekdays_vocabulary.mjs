import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as THREE from 'three';
import { WORDS_LIST, WORDS_MAP, getWordById, getWordCn } from '../src/wordsConfig.js';
import { WEEKDAYS_WORDS } from '../src/weekdaysVocabulary.js';
import { libraryWords, WORD_CATEGORIES } from '../src/wordLibrary.js';
import { BubbleManager } from '../src/bubbleManager.js';
import { AudioManager } from '../src/audioManager.js';

const EXPECTED_DAYS = [
  ['monday', '星期一'],
  ['tuesday', '星期二'],
  ['wednesday', '星期三'],
  ['thursday', '星期四'],
  ['friday', '星期五'],
  ['saturday', '星期六'],
  ['sunday', '星期日']
];

test('1. 星期一到星期日 7 个词条登记、别名解析与分类排序完整', () => {
  assert.equal(WEEKDAYS_WORDS.length, 7);
  assert.equal(WORDS_LIST.length, 133);
  assert.equal(WORDS_MAP.size, 133);
  assert.ok(WORD_CATEGORIES.some(([id, label]) => id === 'weekdays' && label === '认识星期'));

  for (const [id, zh] of EXPECTED_DAYS) {
    const word = getWordById(id);
    assert.ok(word, `${id} 应存在于词库`);
    assert.equal(word.id, id);
    assert.equal(word.word, id);
    assert.equal(word.zh, zh);
    assert.equal(getWordCn(id), zh);
    assert.equal(word.category, 'weekdays');
    assert.equal(getWordById(`${id}s`)?.id, id, `${id}s 别名应解析到 ${id}`);
    assert.equal(getWordById(id.toUpperCase())?.id, id, `${id.toUpperCase()} 应解析到 ${id}`);
  }

  const ordered = libraryWords('weekdays');
  assert.deepEqual(ordered.map(w => w.id), EXPECTED_DAYS.map(([id]) => id));
});

test('2. 星期单词插画 SVG 与三端配音资源完整', () => {
  const manifest = JSON.parse(fs.readFileSync('public/images/words/words-manifest.json', 'utf8'));
  assert.equal(manifest.length, 133);
  const audio = new AudioManager();

  for (const word of WEEKDAYS_WORDS) {
    const svgPath = 'public' + word.image;
    const svg = fs.readFileSync(svgPath, 'utf8');
    assert.ok(svg.includes('<svg') && svg.includes(`aria-label="${word.id}"`), `${svgPath} 应为有效 SVG`);
    assert.ok(!svg.includes('<script'), `${svgPath} 不应包含脚本`);

    for (const p of [word.audio, word.reviewAudio, `/audio/words/zh/${word.id}.mp3`]) {
      assert.ok(fs.statSync('public' + p).size > 2000, `${word.id}: ${p}`);
    }
    assert.equal(audio.getWordAudioUrl(word.id, { review: true }), word.reviewAudio);
    assert.equal(audio.getWordAudioUrl(word.id, { lang: 'zh' }), `/audio/words/zh/${word.id}.mp3`);
    assert.equal(audio.getWordAudioUrl(word.id), word.audio);

    const entry = manifest.find(item => item.id === word.id);
    assert.ok(entry, `manifest 应包含 ${word.id}`);
    assert.equal(entry.category, 'weekdays');
    assert.equal(entry.zh, word.zh);
  }
});

test('3. 星期主题泡泡与偶数成对轮次可正常生成并播报', () => {
  const camera = new THREE.PerspectiveCamera(48, 1280 / 720, 0.1, 100);
  camera.position.z = 7.5;
  camera.updateMatrixWorld();

  const calls = [];
  const bm = new BubbleManager(new THREE.Scene(), camera, {
    playPop() {},
    playWord: (id, opts) => calls.push([id, opts.lang, opts.review])
  }, null);

  for (const [id] of EXPECTED_DAYS) {
    bm.createBubble(0, 'normal', id);
    assert.equal(bm.activeBubble.word.id, id);
    bm.popBubble(0.5, 0.5);
  }
  assert.equal(calls.length, 7);
  assert.deepEqual(calls.map(c => c[0]), EXPECTED_DAYS.map(([id]) => id));

  const originalRandom = Math.random;
  try {
    const cats = [...new Set(WORDS_LIST.map(w => w.category))];
    const idx = cats.indexOf('weekdays');
    Math.random = () => (idx + 0.1) / cats.length;
    bm.clear();
    bm.beginWordRound(8);
    const nonPhrase = bm.wordPool.filter(w => w.kind !== 'phrase');
    assert.ok(nonPhrase.length >= 3);
    assert.ok(nonPhrase.every(w => w.category === 'weekdays'));
  } finally {
    Math.random = originalRandom;
  }
});
