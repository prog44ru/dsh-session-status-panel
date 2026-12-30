import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const source = fs.readFileSync(new URL('./client.js', import.meta.url), 'utf8');
let definition;
globalThis.window = {
  __ModuleLoader__: {
    load(def) { definition = def; },
  },
  localStorage: {
    getItem(key) { return key === 'dsh-session-status-panel.pinned.v2' ? '1' : null; },
    setItem() {},
  },
};
vm.runInThisContext(source, { filename: 'client.js' });
assert.ok(definition, 'client bundle defines a ModuleLoader entry');

const fakeReact = {
  useMemo(fn) { return fn(); },
  useState(initial) { return [typeof initial === 'function' ? initial() : initial, () => {}]; },
  useEffect() {},
  createElement(type, props, ...children) {
    return { type, props: { ...(props || {}), children: children.length <= 1 ? children[0] : children } };
  },
};

let captured;
const opened = [];
const moduleValue = definition.factory((name) => {
  if (name === 'react') return fakeReact;
  assert.equal(name, 'react-dom');
  return { createPortal(node) { return node; } };
});
const ctx = {
  effect(fn) { return fn(); },
  locale: { register() { return () => {}; } },
  uiWorkspace: { openSession(id) { opened.push(id); } },
  slots: {
    inject(_key, callback) { return callback(); },
    register(options, component) { captured = { options, component }; return () => {}; },
  },
};
moduleValue.apply(ctx);
assert.ok(captured, 'slot registration happened');
assert.equal(captured.options.name, 'sidebar.session.action');
assert.equal(captured.options.id, 'session-status-panel');
assert.deepEqual([...moduleValue.inject], ['slots', 'locale', 'uiWorkspace', 'uiSession:sessionStatus']);

const list = {
  ids: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p'],
  byId: {
    a: { id: 'a', displayTitle: 'Approval session', origin: 'main', blank: false, updatedAt: 100, running: false, retainedBy: {} },
    b: { id: 'b', displayTitle: 'Question session', origin: 'main', blank: false, updatedAt: 400, running: false, retainedBy: {} },
    c: { id: 'c', displayTitle: 'Unread session', origin: 'main', blank: false, updatedAt: 500, running: false, retainedBy: {} },
    d: { id: 'd', displayTitle: 'Running session', origin: 'main', blank: false, updatedAt: 600, running: true, retainedBy: {} },
    e: { id: 'e', displayTitle: 'Idle session E', origin: 'main', blank: false, updatedAt: 700, running: false, retainedBy: {} },
    f: { id: 'f', displayTitle: 'Archived session', origin: 'main', blank: false, updatedAt: 800, running: false, retainedBy: {} },
    g: { id: 'g', displayTitle: 'Subagent session', origin: 'subagent', blank: false, updatedAt: 900, running: true, retainedBy: {} },
    h: { id: 'h', displayTitle: 'Blank session', origin: 'main', blank: true, updatedAt: 950, running: false, retainedBy: {} },
    i: { id: 'i', displayTitle: 'Failed unread session', origin: 'main', blank: false, updatedAt: 300, running: false, retainedBy: {} },
    j: { id: 'j', displayTitle: 'Action and unread session', origin: 'main', blank: false, updatedAt: 200, running: false, retainedBy: {} },
    k: { id: 'k', displayTitle: 'Idle session K', origin: 'main', blank: false, updatedAt: 750, running: false, retainedBy: {}, cwd: 'C:\\work\\Gamma' },
    l: { id: 'l', displayTitle: 'Idle session L', origin: 'main', blank: false, updatedAt: 650, running: false, retainedBy: {} },
    m: { id: 'm', displayTitle: 'Idle session M', origin: 'main', blank: false, updatedAt: 550, running: false, retainedBy: {} },
    n: { id: 'n', displayTitle: 'Idle session N', origin: 'main', blank: false, updatedAt: 450, running: false, retainedBy: {} },
    o: { id: 'o', displayTitle: 'Idle session O', origin: 'main', blank: false, updatedAt: 350, running: false, retainedBy: {} },
    p: { id: 'p', displayTitle: 'Idle session P', origin: 'main', blank: false, updatedAt: 250, running: false, retainedBy: {} },
  },
};
const statuses = new Map([
  ['a', { running: false, pendingInteraction: { kind: 'approval' }, completionUnread: false, completionFailed: false }],
  ['b', { running: false, pendingInteraction: { kind: 'question' }, completionUnread: false, completionFailed: false }],
  ['c', { running: false, completionUnread: true, completionFailed: false }],
  ['d', { running: true, completionUnread: false, completionFailed: false }],
  ['e', { running: false, completionUnread: false, completionFailed: false }],
  ['f', { running: false, completionUnread: true, completionFailed: false }],
  ['g', { running: true, completionUnread: false, completionFailed: false }],
  ['h', { running: false, completionUnread: false, completionFailed: false }],
  ['i', { running: false, completionUnread: true, completionFailed: true }],
  ['j', { running: false, pendingInteraction: { kind: 'plan-review' }, completionUnread: true, completionFailed: true }],
]);

const element = captured.component({
  wide: true,
  children: { type: 'new-session-child' },
  useSessions: selector => selector(list),
  useSessionStatus: selector => selector(statuses),
  useWorkspaces: selector => selector({
    archivedSessionIds: ['f'],
    items: [
      { workspaceId: 'w1', title: 'Alpha', sessionIds: ['a', 'c', 'e', 'i'] },
      { workspaceId: 'w2', title: 'Beta', sessionIds: ['b', 'j'] },
    ],
  }),
  openSession: id => opened.push(id),
  t: key => ({ title: 'title', 'group.action': 'action', 'group.unread': 'unread', 'group.running': 'running', 'group.recent': 'recent', 'pending.approval': 'approval', 'pending.question': 'question', 'pending.planReview': 'plan', 'pending.other': 'other', failed: 'error', pin: 'pin', unpin: 'unpin' })[key] || key,
});
assert.equal(element.type, 'div');
assert.equal(element.props.className, 'dsh-ssp-slot');
assert.equal(element.props.children[1].type, 'new-session-child');

const actionPanel = element.props.children[2];
assert.ok(actionPanel && typeof actionPanel.type === 'function');
assert.deepEqual(actionPanel.props.groups.action.map(item => item.id), ['b', 'j', 'a']);
assert.deepEqual(actionPanel.props.groups.unread.map(item => item.id), ['c', 'i']);
assert.deepEqual(actionPanel.props.groups.running.map(item => item.id), ['d']);
assert.deepEqual(actionPanel.props.groups.recent.map(item => item.id), ['k', 'e', 'l', 'm', 'n']);
assert.equal(actionPanel.props.groups.unread.find(item => item.id === 'i').failed, true);
assert.equal(actionPanel.props.groups.action.find(item => item.id === 'j').pendingKind, 'plan-review');

const rendered = render(actionPanel);
assert.equal(rendered.props.role, 'region');
const groups = rendered.props.children.flat(Infinity)
  .filter(child => child && child.type === 'div' && child.props.className === 'dsh-ssp-group');
assert.equal(groups.length, 4);
assert.deepEqual(groups.map(group => group.props.children[0].props.children[0].props.children), ['action', 'unread', 'running', 'recent']);
const firstRow = groups[0].props.children[1][0];
firstRow.props.onClick();
assert.deepEqual(opened, ['b']);
assert.match(JSON.stringify(rendered), /Failed unread session/);
assert.match(JSON.stringify(rendered), /#Alpha|#Beta|#Gamma/);
assert.match(JSON.stringify(rendered), /#Gamma/);
assert.match(JSON.stringify(rendered), /"aria-label":"unpin"/);
assert.match(JSON.stringify(rendered), /"className":"dsh-ssp-heading","children":"title"/);
assert.match(JSON.stringify(rendered), /dsh-ssp-spinner/);
assert.doesNotMatch(JSON.stringify(rendered), /Archived session|Subagent session|Blank session|Idle session O|Idle session P/);

const rail = captured.component({
  wide: false,
  children: { type: 'new-session-child' },
  useSessions: selector => selector(list),
  useSessionStatus: selector => selector(statuses),
  useWorkspaces: selector => selector({ archivedSessionIds: [], items: [] }),
  openSession: id => opened.push(id),
  t: key => key,
});
assert.equal(rail.type, 'new-session-child');
console.log('ok: groups, ordering, filtering, click, rail fallback');

function render(node) {
  if (node == null || typeof node !== 'object') return node;
  if (Array.isArray(node)) return node.map(render);
  if (typeof node.type === 'function') return render(node.type(node.props));
  const children = node.props.children;
  const nextChildren = Array.isArray(children) ? children.map(render) : render(children);
  return { type: node.type, props: { ...node.props, children: nextChildren } };
}
