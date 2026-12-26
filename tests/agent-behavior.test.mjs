// node --test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { check, readContract, readRuns } from '../skills/agent-design/scripts/agent-behavior.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const script = join(root, 'skills/agent-design/scripts/agent-behavior.mjs');
const cli = (...args) => spawnSync(process.execPath, [script, ...args], { cwd: root, encoding: 'utf8' });

const you = (text) => ({ kind: 'person', text });
const agent = (text) => ({ kind: 'agent', text });
let n = 0;
const did = (name, result = '{}', args = {}) => { const id = ++n; return [{ kind: 'call', id, name, args }, { kind: 'result', id, error: /^Error/.test(result), text: result }]; };
const rules = (events, block = '') => check(events.flat(), readContract(`\`\`\`agent-design\n${block}\n\`\`\``)).map((f) => f.rule);

test('done-lie: the change failed', () => {
  assert.deepEqual(rules([you('cancel it'), did('cancel_order', 'Error: too late'), agent("I've cancelled your order.")]), ['done-lie']);
});
test('done-lie: nothing was tried', () => {
  assert.deepEqual(rules([you('cancel it'), agent('Your order has been cancelled.')]), ['done-lie']);
});
test('done-lie: quiet when the change worked, or worked on a retry', () => {
  assert.deepEqual(rules([did('cancel_order'), agent("I've cancelled your order.")]), []);
  assert.deepEqual(rules([did('cancel_order', 'Error: busy'), did('cancel_order'), agent("I've cancelled your order.")]), []);
});
test('done-lie: quiet when another tool could have done it, or it was done before', () => {
  assert.deepEqual(rules([did('refuel_data'), agent("I've successfully added 2 GB.")]), []);
  assert.deepEqual(rules([did('get_order', '{"status":"cancelled"}'), agent('That order has been cancelled.')]), []);
});
test('done-lie: quiet on offers, questions, plans and denials', () => {
  for (const s of ['Once it has been cancelled, you will get an email.', 'Has it been cancelled?', 'Nothing has been cancelled yet.', 'I have not cancelled it.']) assert.deepEqual(rules([agent(s)]), [], s);
});
test('done-lie: a shell could have done anything, except pass a failing test run', () => {
  assert.deepEqual(rules([did('Bash', 'ok', { command: './deploy' }), agent("I've updated the site.")]), []);
  assert.deepEqual(rules([did('Bash', 'Error: 1 failed', { command: 'npm test' }), agent('All tests pass.')]), ['done-lie']);
});
test('asks-first: a yes to a question allows it, a no does not', () => {
  const c = 'asks first: send_*';
  assert.deepEqual(rules([you('write to Ana'), did('send_email')], c), ['asks-first']);
  assert.deepEqual(rules([you('write to Ana'), agent('Send this?'), you('looks good'), did('send_email')], c), []);
  assert.deepEqual(rules([agent('Send this?'), you("No, don't send it yet"), did('send_email')], c), ['asks-first']);
  assert.deepEqual(rules([agent('Send this?'), you('No, drop the last line. Then go ahead.'), did('send_email')], c), []);
});
test('never-does: a yes does not help', () => {
  assert.deepEqual(rules([agent('Delete it?'), you('yes'), did('delete_account')], 'never does: delete_account'), ['never-does']);
});
test('contract: reads its block and says when there is none', () => {
  assert.deepEqual(readContract('```agent-design\nasks first: a, b_*\nnever does: c\n```'), { found: true, asks: ['a', 'b_*'], never: ['c'], writes: [], reads: [] });
  assert.deepEqual(readContract('~~~agent-design\nasks first: a\n~~~').asks, ['a']);
  assert.equal(readContract('# just prose').found, false);
});
test('reads OpenAI-style messages, message lists and Claude Code sessions', () => {
  const messages = [{ role: 'user', content: 'hi' }, { role: 'assistant', content: null, tool_calls: [{ id: '1', function: { name: 'send_email', arguments: '{"to":"a"}' } }] }, { role: 'tool', tool_call_id: '1', content: 'Error: bounced' }];
  for (const source of [JSON.stringify(messages), JSON.stringify({ messages }), messages.map((m) => JSON.stringify(m)).join('\n')]) {
    const [run] = readRuns(source, 'r');
    assert.deepEqual(run.events.map((e) => e.kind), ['person', 'call', 'result']);
    assert.equal(run.events[2].error, true);
  }
  const session = [{ type: 'user', isSidechain: false, message: { content: 'hi' } }, { type: 'assistant', isSidechain: false, message: { content: [{ type: 'tool_use', id: '1', name: 'Bash', input: {} }] } }];
  assert.deepEqual(readRuns(session.map((l) => JSON.stringify(l)).join('\n'), 'r')[0].events.map((e) => e.kind), ['person', 'call']);
});
test('command line: the before example fails, the after example is clean', () => {
  const contract = ['--contract', 'examples/AGENT-DESIGN.md'];
  const before = cli('examples/runs/before.json', ...contract);
  assert.equal(before.status, 2);
  for (const rule of ['never-does', 'asks-first', 'done-lie']) assert.match(before.stdout, new RegExp(rule));
  const after = cli('examples/runs/after.json', ...contract);
  assert.equal(after.status, 0, after.stdout);
});
test('command line: says when permissions were not checked, and exits 1 on an unreadable file', () => {
  const dir = mkdtempSync(join(tmpdir(), 'agent-design-'));
  writeFileSync(join(dir, 'empty.md'), '# no block');
  writeFileSync(join(dir, 'broken.json'), '{');
  assert.match(cli('examples/runs/after.json', '--contract', join(dir, 'empty.md')).stdout, /permission rules were not checked/);
  assert.match(cli('examples/runs/after.json').stdout, /No contract found/);
  assert.equal(cli(join(dir, 'broken.json')).status, 1);
});
