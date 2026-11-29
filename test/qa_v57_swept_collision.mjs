import assert from 'node:assert/strict';
import test from 'node:test';
import * as T from 'three';
import { BubbleManager } from '../src/bubbleManager.js';
import { HandAssociator } from '../src/handTracking.js';

function makeCamera() {
  const c = new T.PerspectiveCamera(48, 16 / 9, 0.1, 100);
  c.position.z = 7.5;
  c.updateMatrixWorld();
  return c;
}

function makeManager() {
  const scene = new T.Scene();
  const camera = makeCamera();
  const bm = new BubbleManager(scene, camera, { playPop() {} }, null);
  bm.createBubble(0);
  bm.activeBubble.spawnElapsed = 0.5;
  const p = bm.activeBubble.group.position.clone().project(camera);
  const bx = (p.x + 1) / 2;
  const by = (1 - p.y) / 2;
  return { bm, bx, by };
}

test('fast swipe tunneling across bubble pops via swept segment', () => {
  const { bm, bx, by } = makeManager();
  const left = Math.max(0.02, bx - 0.35);
  const right = Math.min(0.98, bx + 0.35);

  assert.equal(bm.checkHandCollisions([{ id: 1, hands: [{ side: 'left', x: left, y: by, isIndexTip: true, observed: true }] }]), false);
  assert.equal(bm.checkHandCollisions([{ id: 1, hands: [{ side: 'left', x: right, y: by, isIndexTip: true, observed: true }] }]), true);
  assert.equal(bm.activeBubble, null);
});

test('fast swipe still pops across a brief 1-frame motion-blur dropout', () => {
  const { bm, bx, by } = makeManager();
  const left = Math.max(0.02, bx - 0.35);
  const right = Math.min(0.98, bx + 0.35);

  assert.equal(bm.checkHandCollisions([{ id: 1, hands: [{ side: 'left', x: left, y: by, isIndexTip: true, observed: true }] }]), false);
  bm.update(0.033, 0.033);
  assert.equal(bm.checkHandCollisions([{ id: 1, hands: [] }]), false);
  bm.update(0.033, 0.066);
  assert.equal(bm.checkHandCollisions([{ id: 1, hands: [{ side: 'left', x: right, y: by, isIndexTip: true, observed: true }] }]), true);
});

test('stale tip gap over 220ms does not teleport-pop a bubble', () => {
  const { bm, bx, by } = makeManager();
  const left = Math.max(0.02, bx - 0.35);
  const right = Math.min(0.98, bx + 0.35);

  assert.equal(bm.checkHandCollisions([{ id: 1, hands: [{ side: 'left', x: left, y: by, isIndexTip: true, observed: true }] }]), false);
  for (let i = 0; i < 6; i++) bm.update(0.05, (i + 1) * 0.05);
  assert.equal(bm.checkHandCollisions([{ id: 1, hands: [{ side: 'left', x: right, y: by, isIndexTip: true, observed: true }] }]), false);
  assert.ok(bm.activeBubble);
});

test('pulling a protected-suppressed hand out of a bubble does not trigger swept pop', () => {
  const { bm, bx, by } = makeManager();
  bm.activeBubble.spawnElapsed = 0.02;
  bm.activeBubble.updateCount = 1;

  assert.equal(bm.checkHandCollisions([{ id: 1, hands: [{ side: 'left', x: bx, y: by, isIndexTip: true, observed: true }] }]), false);
  bm.activeBubble.spawnElapsed = 0.5;
  assert.equal(bm.checkHandCollisions([{ id: 1, hands: [{ side: 'left', x: Math.min(0.98, bx + 0.45), y: by, isIndexTip: true, observed: true }] }]), false);
  assert.ok(bm.activeBubble);
});

test('coop_heart supports swept swipe across center', () => {
  const scene = new T.Scene();
  const camera = makeCamera();
  const bm = new BubbleManager(scene, camera, { playPop() {} }, null);
  bm.setPlayerMode('coop');
  bm.createBubble(0, 'coop_heart');
  bm.activeBubble.spawnElapsed = 0.5;
  const p = bm.activeBubble.group.position.clone().project(camera);
  const bx = (p.x + 1) / 2;
  const by = (1 - p.y) / 2;

  assert.equal(bm.checkHandCollisions([{ id: 1, hands: [{ side: 'left', x: Math.max(0.02, bx - 0.35), y: by, isIndexTip: true, observed: true }] }]), false);
  assert.equal(bm.checkHandCollisions([{ id: 1, hands: [{ side: 'left', x: Math.min(0.98, bx + 0.35), y: by, isIndexTip: true, observed: true }] }]), true);
  assert.equal(bm.activeBubble, null);
});

test('HandAssociator keeps coop hands during fast 22% horizontal sweep', () => {
  const makeHand = (x) => {
    const a = Array.from({ length: 21 }, () => ({ x, y: 0.5, z: 0 }));
    a[8] = { x, y: 0.36, z: 0 };
    a[5] = { x: x - 0.025, y: 0.43 };
    a[17] = { x: x + 0.025, y: 0.44 };
    return a;
  };
  const associator = new HandAssociator();
  const identity = (p) => ({ x: p.x, y: p.y });
  const p1 = [
    { id: 1, centerX: 0.25, wrists: [{ side: 'left', x: 0.22, y: 0.5 }] },
    { id: 2, centerX: 0.75, wrists: [{ side: 'right', x: 0.78, y: 0.5 }] }
  ];
  associator.assign(p1, { landmarks: [makeHand(0.22), makeHand(0.78)] }, identity, 1000);
  assert.equal(p1[0].hands.length, 1);

  // Pose wrist is stale at 0.22 while hand moved quickly to 0.44 (delta = 0.22)
  const p2 = [
    { id: 1, centerX: 0.25, wrists: [{ side: 'left', x: 0.22, y: 0.5 }] },
    { id: 2, centerX: 0.75, wrists: [{ side: 'right', x: 0.78, y: 0.5 }] }
  ];
  associator.assign(p2, { landmarks: [makeHand(0.44), makeHand(0.78)] }, identity, 1040);
  assert.equal(p2[0].hands.length, 1);
  assert.ok(Math.abs(p2[0].hands[0].x - 0.44) < 1e-6);
});
